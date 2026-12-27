const boardEl = document.getElementById('game-board');
const statusEl = document.getElementById('game-status');
const scoreEl = document.getElementById('current-score');
const highScoreEl = document.getElementById('high-score');
const restartBtn = document.getElementById('restart-btn');
const touchControls = document.getElementById('touch-controls');
const menuBtns = document.querySelectorAll('.menu-btn');

let activeGame = 'snake';
let currentScore = 0;
let snakeTimer = null;

function getHighScore(game) {
  return Number(localStorage.getItem(`arcade_hub_hs_${game}`) || 0);
}

function updateScore(newScore) {
  currentScore = newScore;
  scoreEl.textContent = currentScore;
  const best = getHighScore(activeGame);
  if (currentScore > best) {
    localStorage.setItem(`arcade_hub_hs_${activeGame}`, String(currentScore));
    highScoreEl.textContent = currentScore;
  } else {
    highScoreEl.textContent = best;
  }
}

function loadGame(game) {
  clearInterval(snakeTimer);
  snakeTimer = null;
  activeGame = game;
  menuBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.game === game));
  updateScore(0);

  if (game === 'snake') initSnake();
  else if (game === 'tictactoe') initTicTacToe();
  else if (game === 'memory') initMemory();
  else if (game === '2048') init2048();
}

menuBtns.forEach(btn => {
  btn.addEventListener('click', () => loadGame(btn.dataset.game));
});
restartBtn.addEventListener('click', () => loadGame(activeGame));

// ==================== 1. SNAKE ====================
let snake = [];
let snakeDir = { x: 1, y: 0 };
let nextDir = { x: 1, y: 0 };
let food = { x: 8, y: 8 };
let snakeAlive = true;

function initSnake() {
  touchControls.classList.remove('hidden');
  statusEl.textContent = 'Use Arrow Keys, WASD, or D-Pad to move';
  snake = [{ x: 5, y: 8 }, { x: 4, y: 8 }, { x: 3, y: 8 }];
  snakeDir = { x: 1, y: 0 };
  nextDir = { x: 1, y: 0 };
  snakeAlive = true;
  spawnFood();
  renderSnake();
  snakeTimer = setInterval(stepSnake, 140);
}

function spawnFood() {
  do {
    food = { x: Math.floor(Math.random() * 16), y: Math.floor(Math.random() * 16) };
  } while (snake.some(s => s.x === food.x && s.y === food.y));
}

function stepSnake() {
  if (!snakeAlive) return;
  snakeDir = nextDir;
  const head = { x: snake[0].x + snakeDir.x, y: snake[0].y + snakeDir.y };

  if (head.x < 0 || head.x >= 16 || head.y < 0 || head.y >= 16 ||
      snake.some(s => s.x === head.x && s.y === head.y)) {
    snakeAlive = false;
    clearInterval(snakeTimer);
    statusEl.textContent = 'Game Over! Click Restart to play again.';
    return;
  }

  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    updateScore(currentScore + 10);
    spawnFood();
  } else {
    snake.pop();
  }
  renderSnake();
}

function renderSnake() {
  boardEl.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'snake-grid';
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const cell = document.createElement('div');
      cell.className = 'snake-cell';
      if (snake[0].x === x && snake[0].y === y) cell.classList.add('snake-head');
      else if (snake.some(s => s.x === x && s.y === y)) cell.classList.add('snake-body');
      else if (food.x === x && food.y === y) cell.classList.add('snake-food');
      grid.appendChild(cell);
    }
  }
  boardEl.appendChild(grid);
}

// ==================== 2. TIC-TAC-TOE (with AI) ====================
let tttBoard = [];
let tttOver = false;
const winLines = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function initTicTacToe() {
  touchControls.classList.add('hidden');
  tttBoard = Array(9).fill('');
  tttOver = false;
  statusEl.textContent = 'Your turn (X) vs Neon AI (O)';
  renderTicTacToe();
}

function checkWinner(board, player) {
  return winLines.find(line => line.every(i => board[i] === player)) || null;
}

function findBestAIMove() {
  for (let i = 0; i < 9; i++) {
    if (!tttBoard[i]) {
      tttBoard[i] = 'O';
      if (checkWinner(tttBoard, 'O')) { tttBoard[i] = ''; return i; }
      tttBoard[i] = '';
    }
  }
  for (let i = 0; i < 9; i++) {
    if (!tttBoard[i]) {
      tttBoard[i] = 'X';
      if (checkWinner(tttBoard, 'X')) { tttBoard[i] = ''; return i; }
      tttBoard[i] = '';
    }
  }
  if (!tttBoard[4]) return 4;
  const corners = [0, 2, 6, 8].filter(i => !tttBoard[i]);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  const empty = tttBoard.map((v, i) => v ? -1 : i).filter(i => i !== -1);
  return empty[Math.floor(Math.random() * empty.length)];
}

function handleTTTClick(idx) {
  if (tttOver || tttBoard[idx]) return;
  tttBoard[idx] = 'X';
  const xWin = checkWinner(tttBoard, 'X');
  if (xWin) {
    tttOver = true;
    updateScore(currentScore + 10);
    statusEl.textContent = 'You Win! (+10 pts)';
    renderTicTacToe(xWin);
    return;
  }
  if (tttBoard.every(Boolean)) {
    tttOver = true;
    statusEl.textContent = "It's a Draw!";
    renderTicTacToe();
    return;
  }

  const aiIdx = findBestAIMove();
  if (aiIdx !== undefined) tttBoard[aiIdx] = 'O';
  const oWin = checkWinner(tttBoard, 'O');
  if (oWin) {
    tttOver = true;
    statusEl.textContent = 'AI Wins! Try again.';
    renderTicTacToe(oWin);
    return;
  }
  if (tttBoard.every(Boolean)) {
    tttOver = true;
    statusEl.textContent = "It's a Draw!";
  }
  renderTicTacToe();
}

function renderTicTacToe(winLine = null) {
  boardEl.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'ttt-grid';
  tttBoard.forEach((val, idx) => {
    const btn = document.createElement('button');
    btn.className = 'ttt-cell';
    if (val === 'X') btn.classList.add('ttt-x');
    if (val === 'O') btn.classList.add('ttt-o');
    if (winLine && winLine.includes(idx)) btn.classList.add('ttt-win');
    btn.textContent = val;
    btn.disabled = Boolean(val) || tttOver;
    btn.addEventListener('click', () => handleTTTClick(idx));
    grid.appendChild(btn);
  });
  boardEl.appendChild(grid);
}

// ==================== 3. MEMORY MATCH ====================
const emojis = ['🚀', '👾', '⚡', '🔥', '💎', '🎮', '🌙', '⭐'];
let memCards = [];
let flippedIdx = [];
let matchedCount = 0;
let memLocked = false;

function initMemory() {
  touchControls.classList.add('hidden');
  memCards = [...emojis, ...emojis]
    .sort(() => Math.random() - 0.5)
    .map(symbol => ({ symbol, flipped: false, matched: false }));
  flippedIdx = [];
  matchedCount = 0;
  memLocked = false;
  statusEl.textContent = 'Find all 8 matching pairs!';
  renderMemory();
}

function handleMemClick(idx) {
  const card = memCards[idx];
  if (memLocked || card.flipped || card.matched) return;
  card.flipped = true;
  flippedIdx.push(idx);
  renderMemory();

  if (flippedIdx.length === 2) {
    memLocked = true;
    const [a, b] = flippedIdx;
    if (memCards[a].symbol === memCards[b].symbol) {
      memCards[a].matched = memCards[b].matched = true;
      matchedCount += 2;
      updateScore(currentScore + 20);
      flippedIdx = [];
      memLocked = false;
      if (matchedCount === memCards.length) {
        statusEl.textContent = 'All Pairs Matched! You Win!';
      }
      renderMemory();
    } else {
      setTimeout(() => {
        memCards[a].flipped = false;
        memCards[b].flipped = false;
        flippedIdx = [];
        memLocked = false;
        renderMemory();
      }, 650);
    }
  }
}

function renderMemory() {
  boardEl.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'memory-grid';
  memCards.forEach((card, idx) => {
    const btn = document.createElement('button');
    btn.className = 'memory-card';
    if (card.flipped) btn.classList.add('flipped');
    if (card.matched) btn.classList.add('matched');
    btn.textContent = card.flipped || card.matched ? card.symbol : '?';
    btn.addEventListener('click', () => handleMemClick(idx));
    grid.appendChild(btn);
  });
  boardEl.appendChild(grid);
}

// ==================== 4. 2048 ====================
let grid2048 = [];

function init2048() {
  touchControls.classList.remove('hidden');
  grid2048 = Array.from({ length: 4 }, () => Array(4).fill(0));
  spawnTile2048();
  spawnTile2048();
  statusEl.textContent = 'Use Arrow Keys, WASD, or D-Pad to merge tiles!';
  render2048();
}

function spawnTile2048() {
  const empty = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid2048[r][c] === 0) empty.push([r, c]);
    }
  }
  if (!empty.length) return;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  grid2048[r][c] = Math.random() < 0.9 ? 2 : 4;
}

function slideRow(row) {
  let arr = row.filter(v => v !== 0);
  let gained = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === arr[i + 1]) {
      arr[i] *= 2;
      gained += arr[i];
      arr.splice(i + 1, 1);
    }
  }
  while (arr.length < 4) arr.push(0);
  return { arr, gained };
}

function move2048(dir) {
  const before = JSON.stringify(grid2048);
  let totalGain = 0;

  if (dir === 'LEFT' || dir === 'RIGHT') {
    for (let r = 0; r < 4; r++) {
      let row = dir === 'RIGHT' ? [...grid2048[r]].reverse() : [...grid2048[r]];
      const { arr, gained } = slideRow(row);
      totalGain += gained;
      grid2048[r] = dir === 'RIGHT' ? arr.reverse() : arr;
    }
  } else {
    for (let c = 0; c < 4; c++) {
      let col = [grid2048[0][c], grid2048[1][c], grid2048[2][c], grid2048[3][c]];
      if (dir === 'DOWN') col.reverse();
      const { arr, gained } = slideRow(col);
      totalGain += gained;
      const finalCol = dir === 'DOWN' ? arr.reverse() : arr;
      for (let r = 0; r < 4; r++) grid2048[r][c] = finalCol[r];
    }
  }

  if (JSON.stringify(grid2048) !== before) {
    if (totalGain > 0) updateScore(currentScore + totalGain);
    spawnTile2048();
    render2048();
    if (is2048GameOver()) {
      statusEl.textContent = 'No moves left! Game Over.';
    }
  }
}

function is2048GameOver() {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid2048[r][c] === 0) return false;
      if (r < 3 && grid2048[r][c] === grid2048[r + 1][c]) return false;
      if (c < 3 && grid2048[r][c] === grid2048[r][c + 1]) return false;
    }
  }
  return true;
}

function render2048() {
  boardEl.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'grid-2048';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const val = grid2048[r][c];
      const tile = document.createElement('div');
      tile.className = 'tile-2048';
      if (val > 0) {
        tile.textContent = val;
        tile.classList.add(val >= 2048 ? 'tile-2048-win' : `tile-${val}`);
      }
      grid.appendChild(tile);
    }
  }
  boardEl.appendChild(grid);
}

// ==================== INPUT HANDLERS ====================
function handleDirection(dir) {
  if (activeGame === 'snake') {
    if (dir === 'UP' && snakeDir.y !== 1) nextDir = { x: 0, y: -1 };
    else if (dir === 'DOWN' && snakeDir.y !== -1) nextDir = { x: 0, y: 1 };
    else if (dir === 'LEFT' && snakeDir.x !== 1) nextDir = { x: -1, y: 0 };
    else if (dir === 'RIGHT' && snakeDir.x !== -1) nextDir = { x: 1, y: 0 };
  } else if (activeGame === '2048') {
    move2048(dir);
  }
}

document.addEventListener('keydown', e => {
  const keyMap = {
    ArrowUp: 'UP', w: 'UP', W: 'UP',
    ArrowDown: 'DOWN', s: 'DOWN', S: 'DOWN',
    ArrowLeft: 'LEFT', a: 'LEFT', A: 'LEFT',
    ArrowRight: 'RIGHT', d: 'RIGHT', D: 'RIGHT'
  };
  const dir = keyMap[e.key];
  if (dir && (activeGame === 'snake' || activeGame === '2048')) {
    e.preventDefault();
    handleDirection(dir);
  }
});

document.querySelectorAll('.dpad-btn').forEach(btn => {
  btn.addEventListener('click', () => handleDirection(btn.dataset.dir));
});

loadGame('snake');
