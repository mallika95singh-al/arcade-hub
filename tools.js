(() => {
  'use strict';

  // === Top-Level Navigation (Games vs AI & Tools) ===
  const navTabBtns = document.querySelectorAll('.nav-tab-btn');
  const gamesSection = document.getElementById('games-section');
  const toolsSection = document.getElementById('tools-section');

  navTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;
      navTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      if (target === 'tools') {
        gamesSection?.classList.add('hidden');
        toolsSection?.classList.remove('hidden');
      } else {
        toolsSection?.classList.add('hidden');
        gamesSection?.classList.remove('hidden');
      }
    });
  });

  // === Tool Sub-Tabs ===
  const toolTabBtns = document.querySelectorAll('.tool-tab-btn');
  const toolPanels = document.querySelectorAll('.tool-panel');

  toolTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const toolId = btn.dataset.tool;
      toolTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      toolPanels.forEach((panel) => {
        panel.classList.toggle('hidden', panel.id !== `tool-${toolId}`);
      });
    });
  });

  // === 1. Smart AI Assistant (Offline Chatbot) ===
  const chatMessages = document.getElementById('ai-chat-messages');
  const chatForm = document.getElementById('ai-chat-form');
  const chatInput = document.getElementById('ai-chat-input');
  const aiChips = document.querySelectorAll('.ai-chip');

  const programmingFacts = [
    'The first computer bug was an actual moth found in the Harvard Mark II computer in 1947.',
    'JavaScript was created in just 10 days by Brendan Eich in May 1995.',
    'Python was named after the comedy group Monty Python, not the snake.',
    'Git was created by Linus Torvalds in 2005 to manage Linux kernel development.',
    'The first website ever created (info.cern.ch) went live on August 6, 1991.',
    'CSS stands for Cascading Style Sheets, first proposed by Hakon Wium Lie in 1994.'
  ];

  const quotes = [
    '"First, solve the problem. Then, write the code." - John Johnson',
    '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
    '"Simplicity is the soul of efficiency." - Austin Freeman',
    '"Make it work, make it right, make it fast." - Kent Beck',
    '"The only way to learn a new programming language is by writing programs in it." - Dennis Ritchie'
  ];

  const gameTips = {
    snake: 'Snake Tip: Stay near the edges early on, plan turns ahead, and avoid trapping yourself in tight loops!',
    tictactoe: 'Tic-Tac-Toe Tip: Control the center square first, then aim for corners to create double-threat forks.',
    memory: 'Memory Match Tip: Scan cards row-by-row and mentally group pairs by color or symbol position.',
    '2048': '2048 Tip: Keep your highest tile locked in one corner and avoid swiping in the opposite direction!'
  };

  function appendMessage(sender, text) {
    if (!chatMessages) return;
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;
    msg.textContent = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function trySolveMath(input) {
    const cleaned = input
      .toLowerCase()
      .replace(/^(what is|calculate|solve|eval|math)\s*/i, '')
      .replace(/x/g, '*')
      .replace(/\^/g, '**')
      .trim();
    if (!cleaned || !/^[0-9+\-*/().%\s*]+$/.test(cleaned) || !/[0-9]/.test(cleaned)) {
      return null;
    }
    try {
      const result = Function(`"use strict"; return (${cleaned});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        return `Result: ${Number(result.toFixed(8))}`;
      }
    } catch {
      return null;
    }
    return null;
  }

  function getAiReply(raw) {
    const text = raw.trim().toLowerCase();
    if (!text) return 'Ask me anything—math expressions, game tips, coding facts, or quotes!';

    const mathAns = trySolveMath(raw);
    if (mathAns) return mathAns;

    if (/\b(hi|hello|hey|namaste|yo)\b/.test(text)) {
      return 'Hey there! I am your offline Arcade Hub AI. Ask me to solve math (e.g. 24*7), share game tips, programming facts, or a quote!';
    }
    if (text.includes('snake')) return gameTips.snake;
    if (text.includes('tic') || text.includes('tac')) return gameTips.tictactoe;
    if (text.includes('memory')) return gameTips.memory;
    if (text.includes('2048')) return gameTips['2048'];
    if (text.includes('tip') || text.includes('game')) {
      const keys = Object.keys(gameTips);
      return gameTips[keys[Math.floor(Math.random() * keys.length)]];
    }
    if (text.includes('fact') || text.includes('code') || text.includes('programming')) {
      return `Fact: ${programmingFacts[Math.floor(Math.random() * programmingFacts.length)]}`;
    }
    if (text.includes('quote') || text.includes('motivat')) {
      return quotes[Math.floor(Math.random() * quotes.length)];
    }
    if (text.includes('time')) {
      return `Current local time: ${new Date().toLocaleTimeString()}`;
    }
    if (text.includes('date') || text.includes('day')) {
      return `Today's date: ${new Date().toLocaleDateString()}`;
    }
    if (text.includes('help') || text.includes('what can you do')) {
      return 'I work 100% offline! Try: "25 * 14 + 10", "Snake tip", "2048 tip", "programming fact", "quote", or "time".';
    }
    return 'Interesting! I work offline—try asking me a math problem (like 128/4), a game tip (Snake, 2048, Tic-Tac-Toe, Memory), a programming fact, or a quote.';
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = chatInput.value.trim();
      if (!q) return;
      appendMessage('user', q);
      chatInput.value = '';
      setTimeout(() => appendMessage('bot', getAiReply(q)), 180);
    });
  }

  aiChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt || chip.textContent;
      appendMessage('user', prompt);
      setTimeout(() => appendMessage('bot', getAiReply(prompt)), 180);
    });
  });

  // === 2. Password Generator ===
  const pwOutput = document.getElementById('pw-output');
  const pwLength = document.getElementById('pw-length');
  const pwLengthVal = document.getElementById('pw-length-val');
  const pwUpper = document.getElementById('pw-upper');
  const pwLower = document.getElementById('pw-lower');
  const pwNumbers = document.getElementById('pw-numbers');
  const pwSymbols = document.getElementById('pw-symbols');
  const pwGenerateBtn = document.getElementById('pw-generate-btn');
  const pwCopyBtn = document.getElementById('pw-copy-btn');
  const pwCopyStatus = document.getElementById('pw-copy-status');
  const pwStrengthBar = document.getElementById('pw-strength-bar');
  const pwStrengthLabel = document.getElementById('pw-strength-label');

  function updateStrength(pwd) {
    if (!pwStrengthBar || !pwStrengthLabel) return;
    let score = 0;
    if (pwd.length >= 10) score++;
    if (pwd.length >= 14) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    let label = 'Weak';
    let color = '#ff2a85';
    let width = '25%';
    if (score >= 5) {
      label = 'Very Strong';
      color = '#39ff14';
      width = '100%';
    } else if (score === 4) {
      label = 'Strong';
      color = '#00f3ff';
      width = '75%';
    } else if (score === 3) {
      label = 'Medium';
      color = '#b829ff';
      width = '50%';
    }
    pwStrengthBar.style.width = width;
    pwStrengthBar.style.backgroundColor = color;
    pwStrengthLabel.textContent = `Strength: ${label}`;
    pwStrengthLabel.style.color = color;
  }

  function generatePassword() {
    if (!pwOutput || !pwLength) return;
    const len = parseInt(pwLength.value, 10) || 16;
    if (pwLengthVal) pwLengthVal.textContent = String(len);

    let charset = '';
    if (pwUpper?.checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (pwLower?.checked) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (pwNumbers?.checked) charset += '0123456789';
    if (pwSymbols?.checked) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!charset) {
      charset = 'abcdefghijklmnopqrstuvwxyz0123456789';
      if (pwLower) pwLower.checked = true;
    }

    let result = '';
    const array = new Uint32Array(len);
    window.crypto.getRandomValues(array);
    for (let i = 0; i < len; i++) {
      result += charset[array[i] % charset.length];
    }
    pwOutput.value = result;
    updateStrength(result);
  }

  if (pwLength) {
    pwLength.addEventListener('input', generatePassword);
  }
  [pwUpper, pwLower, pwNumbers, pwSymbols].forEach((el) => {
    el?.addEventListener('change', generatePassword);
  });
  pwGenerateBtn?.addEventListener('click', generatePassword);

  pwCopyBtn?.addEventListener('click', async () => {
    if (!pwOutput?.value) return;
    try {
      await navigator.clipboard.writeText(pwOutput.value);
    } catch {
      pwOutput.select();
      document.execCommand('copy');
    }
    if (pwCopyStatus) {
      pwCopyStatus.textContent = 'Copied!';
      setTimeout(() => {
        pwCopyStatus.textContent = '';
      }, 1800);
    }
  });

  generatePassword();

  // === 3. QR Code Generator ===
  const qrInput = document.getElementById('qr-input');
  const qrGenerateBtn = document.getElementById('qr-generate-btn');
  const qrImg = document.getElementById('qr-img');
  const qrDownloadBtn = document.getElementById('qr-download-btn');
  const qrStatus = document.getElementById('qr-status');
  let currentQrUrl = '';

  function generateQr() {
    if (!qrInput || !qrImg) return;
    const value = qrInput.value.trim();
    if (!value) {
      if (qrStatus) qrStatus.textContent = 'Please enter text or a URL first.';
      return;
    }
    currentQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(value)}`;
    qrImg.src = currentQrUrl;
    qrImg.classList.remove('hidden');
    if (qrDownloadBtn) qrDownloadBtn.classList.remove('hidden');
    if (qrStatus) qrStatus.textContent = 'QR code ready!';
  }

  qrGenerateBtn?.addEventListener('click', generateQr);
  qrInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') generateQr();
  });

  qrDownloadBtn?.addEventListener('click', async () => {
    if (!currentQrUrl) return;
    try {
      const resp = await fetch(currentQrUrl);
      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = 'arcade-hub-qr.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(currentQrUrl, '_blank', 'noopener');
    }
  });

  // === 4. Smart Calculator ===
  const calcDisplay = document.getElementById('calc-display');
  const calcHistory = document.getElementById('calc-history');
  const calcBtns = document.querySelectorAll('.calc-btn');
  let calcExpr = '';

  function renderCalc(val) {
    if (calcDisplay) calcDisplay.textContent = val || '0';
  }

  function evaluateCalc() {
    if (!calcExpr) return;
    try {
      const sanitized = calcExpr.replace(/[^0-9+\-*/.%()]/g, '');
      const result = Function(`"use strict"; return (${sanitized});`)();
      if (typeof result === 'number' && Number.isFinite(result)) {
        if (calcHistory) calcHistory.textContent = `${calcExpr} =`;
        calcExpr = String(Number(result.toFixed(8)));
        renderCalc(calcExpr);
      } else {
        renderCalc('Error');
        calcExpr = '';
      }
    } catch {
      renderCalc('Error');
      calcExpr = '';
    }
  }

  calcBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const val = btn.dataset.val;
      if (action === 'clear') {
        calcExpr = '';
        if (calcHistory) calcHistory.textContent = '';
        renderCalc('0');
      } else if (action === 'backspace') {
        calcExpr = calcExpr.slice(0, -1);
        renderCalc(calcExpr);
      } else if (action === 'percent') {
        if (calcExpr) {
          try {
            const cur = Function(`"use strict"; return (${calcExpr});`)();
            calcExpr = String(Number((cur / 100).toFixed(8)));
            renderCalc(calcExpr);
          } catch {
            renderCalc('Error');
            calcExpr = '';
          }
        }
      } else if (action === 'equals') {
        evaluateCalc();
      } else if (val) {
        calcExpr += val;
        renderCalc(calcExpr);
      }
    });
  });

  // === 5. Quick Notes (Auto-Saved) ===
  const notesArea = document.getElementById('notes-area');
  const notesStatus = document.getElementById('notes-status');
  const notesCount = document.getElementById('notes-count');
  const notesClearBtn = document.getElementById('notes-clear-btn');
  const NOTES_KEY = 'arcadeHub_quickNotes';

  function updateNotesMeta(text) {
    if (!notesCount) return;
    const chars = text.length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    notesCount.textContent = `${words} words • ${chars} chars`;
  }

  if (notesArea) {
    const saved = localStorage.getItem(NOTES_KEY) || '';
    notesArea.value = saved;
    updateNotesMeta(saved);

    notesArea.addEventListener('input', () => {
      const val = notesArea.value;
      localStorage.setItem(NOTES_KEY, val);
      updateNotesMeta(val);
      if (notesStatus) notesStatus.textContent = 'Auto-saved';
    });
  }

  notesClearBtn?.addEventListener('click', () => {
    if (!notesArea) return;
    notesArea.value = '';
    localStorage.removeItem(NOTES_KEY);
    updateNotesMeta('');
    if (notesStatus) notesStatus.textContent = 'Cleared';
  });
})();
