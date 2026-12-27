# Arcade Hub & AI Tools

Free, open-source browser games and offline AI & utility tools platform featuring **Snake**, **Tic-Tac-Toe**, **Memory Match**, **2048**, plus a built-in **Smart AI Assistant** and **4 Client-Side Utility Tools** in a responsive neon dark-mode design.

## Overview

Arcade Hub & AI Tools brings four classic, lightweight browser games together with everyday productivity and AI tools in a single, distraction-free interface. Built with pure HTML5, CSS3, and vanilla JavaScript, it requires no build tools or API keys and runs directly in any modern desktop or mobile browser.

## Games Included

1. **Snake** - Guide the glowing neon snake to eat food, grow longer, and avoid colliding with walls or yourself.
2. **Tic-Tac-Toe** - Play against a smart AI opponent on a 3x3 grid. Try to get three in a row before the AI does!
3. **Memory Match** - Flip cards to find matching pairs in as few moves as possible.
4. **2048** - Slide and merge numbered tiles on a 4x4 grid to reach the elusive 2048 tile.

## AI Assistant & Utility Tools

Switch to the **AI & Tools** tab in the top navigation bar to access five client-side tools powered by `tools.js`:

1. **Smart AI Assistant (Offline Chatbot)**
   - Works 100% offline in the browser with no API key required.
   - Solves math expressions (e.g., `24 * 15 + 10`), provides game strategy tips (Snake, Tic-Tac-Toe, Memory Match, 2048), shares programming facts and quotes, and responds to everyday prompts.
   - Includes quick-prompt chips for instant interaction.
2. **Password Generator**
   - Adjustable length slider (6 to 32 characters) using cryptographically secure `window.crypto.getRandomValues`.
   - Toggles for uppercase, lowercase, numbers, and symbols.
   - Real-time password strength indicator and one-click copy button.
3. **QR Code Generator**
   - Instant QR code generation for any text or URL via `api.qrserver.com`.
   - One-click **Download QR PNG** option.
4. **Smart Calculator**
   - Clean neon keypad supporting basic arithmetic (`+`, `-`, `*`, `/`), decimals, percentage (`%`), backspace, and clear.
5. **Quick Notes (Auto-Saved)**
   - Fast scratchpad that automatically saves notes to `localStorage` with live word and character counts.

## How to Play & Use

1. Open `index.html` in any modern web browser.
2. Use the top navigation tabs (**Games** / **AI & Tools**) to switch between the arcade and utility tools.
3. High scores and Quick Notes are saved automatically in your browser's `localStorage`.

## Project Structure

- `index.html` - Main layout, top navigation tabs, game stage, and AI & Tools UI.
- `style.css` - Neon dark-mode styling, responsive layout, chat window, sliders, and calculator grid.
- `games.js` - Game logic for Snake, Tic-Tac-Toe, Memory Match, and 2048.
- `tools.js` - Client-side logic for the Smart AI Assistant, Password Generator, QR Code Generator, Smart Calculator, and Quick Notes.
- `README.md` - Project documentation.
