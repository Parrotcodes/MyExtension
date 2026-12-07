(() => {
  if (window.__PM_GAMES__) return;

  function mountGames(container, shadowRoot) {
    let activeGame = "tictactoe";
    let snakeLoop = null;
    let snakeDir = { x: 1, y: 0 };
    let snakeNextDir = { x: 1, y: 0 };

    container.innerHTML = `
      <style>
        .pm-game-tabs {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          margin-bottom: 10px;
        }
        .pm-game-tab {
          background: rgba(255,255,255,0.06);
          border: 1px solid transparent;
          border-radius: 7px;
          color: #cbd5e1;
          font-size: 11px;
          font-weight: 600;
          padding: 6px 4px;
          cursor: pointer;
        }
        .pm-game-tab.active {
          background: #3b82f6;
          color: #fff;
        }
        .pm-game-stage {
          background: #0f172a;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
        .pm-game-status {
          font-size: 12px;
          font-weight: 600;
          color: #e2e8f0;
          display: flex;
          justify-content: space-between;
          width: 100%;
        }
        .pm-ttt-grid {
          display: grid;
          grid-template-columns: repeat(3, 56px);
          gap: 5px;
        }
        .pm-ttt-cell {
          width: 56px;
          height: 56px;
          background: #1e293b;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 8px;
          color: #f8fafc;
          font-size: 24px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pm-ttt-cell:hover { background: #334155; }
        .pm-mem-grid {
          display: grid;
          grid-template-columns: repeat(4, 44px);
          gap: 5px;
        }
        .pm-mem-card {
          width: 44px;
          height: 44px;
          background: #1e293b;
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 7px;
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
        }
        .pm-mem-card.flipped, .pm-mem-card.matched {
          background: #334155;
          color: #fff;
        }
        .pm-mem-card.matched {
          border-color: #22c55e;
          background: rgba(34,197,94,0.18);
        }
        .pm-game-btn {
          background: rgba(255,255,255,0.1);
          color: #f8fafc;
          border: none;
          border-radius: 6px;
          padding: 5px 12px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }
        .pm-game-btn:hover { background: rgba(255,255,255,0.2); }
        .pm-dpad {
          display: grid;
          grid-template-columns: repeat(3, 30px);
          gap: 3px;
        }
        .pm-dpad button {
          height: 26px;
          background: #1e293b;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 5px;
          color: #f8fafc;
          cursor: pointer;
          font-size: 12px;
        }
        .pm-dpad button:hover { background: #334155; }
      </style>
      <div class="pm-game-tabs">
        <button class="pm-game-tab active" data-game="tictactoe">Tic-Tac-Toe</button>
        <button class="pm-game-tab" data-game="snake">Snake</button>
        <button class="pm-game-tab" data-game="memory">Memory</button>
      </div>
      <div class="pm-game-stage" id="pm-game-stage"></div>
    `;

    const stage = container.querySelector("#pm-game-stage");

    function stopSnake() {
      clearInterval(snakeLoop);
      snakeLoop = null;
    }

    // --- 1. TIC-TAC-TOE ---
    let tttScores = { you: 0, ai: 0 };
    function renderTicTacToe() {
      stopSnake();
      let board = Array(9).fill("");
      let over = false;
      const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];

      function checkWin(b, p) {
        return wins.some(([a, c, d]) => b[a] === p && b[c] === p && b[d] === p);
      }

      function aiMove() {
        const empty = board.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
        if (!empty.length) return;
        // Win if possible, else block, else center, else random
        for (const p of ["O", "X"]) {
          for (const idx of empty) {
            board[idx] = p;
            if (checkWin(board, p)) {
              board[idx] = "O";
              return;
            }
            board[idx] = "";
          }
        }
        if (board[4] === "") {
          board[4] = "O";
          return;
        }
        board[empty[Math.floor(Math.random() * empty.length)]] = "O";
      }

      function draw(statusText = "Your turn (X)") {
        stage.innerHTML = `
          <div class="pm-game-status">
            <span>${statusText}</span>
            <span>You ${tttScores.you} - ${tttScores.ai} AI</span>
          </div>
          <div class="pm-ttt-grid">
            ${board
              .map(
                (v, i) =>
                  `<button class="pm-ttt-cell" data-idx="${i}" style="color:${
                    v === "X" ? "#ef4444" : "#38bdf8"
                  }">${v}</button>`
              )
              .join("")}
          </div>
          <button class="pm-game-btn" id="pm-ttt-reset">New Round</button>
        `;

        stage.querySelector("#pm-ttt-reset").addEventListener("click", () => renderTicTacToe());
        stage.querySelectorAll(".pm-ttt-cell").forEach((cell) => {
          cell.addEventListener("click", () => {
            const idx = Number(cell.dataset.idx);
            if (over || board[idx] !== "") return;
            board[idx] = "X";
            if (checkWin(board, "X")) {
              over = true;
              tttScores.you++;
              draw("You win!");
              return;
            }
            if (board.every((v) => v !== "")) {
              over = true;
              draw("Draw!");
              return;
            }
            aiMove();
            if (checkWin(board, "O")) {
              over = true;
              tttScores.ai++;
              draw("AI wins!");
              return;
            }
            if (board.every((v) => v !== "")) {
              over = true;
              draw("Draw!");
              return;
            }
            draw("Your turn (X)");
          });
        });
      }
      draw();
    }

    // --- 2. SNAKE ---
    let snakeBest = 0;
    function renderSnake() {
      stopSnake();
      const gridSize = 14;
      const cell = 13;
      const size = gridSize * cell;
      let snake = [{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }];
      snakeDir = { x: 1, y: 0 };
      snakeNextDir = { x: 1, y: 0 };
      let food = { x: 10, y: 7 };
      let score = 0;
      let gameOver = false;

      stage.innerHTML = `
        <div class="pm-game-status">
          <span id="pm-snake-score">Score: 0</span>
          <span id="pm-snake-best">Best: ${snakeBest}</span>
        </div>
        <canvas id="pm-snake-canvas" width="${size}" height="${size}" style="border-radius:6px;background:#020617;"></canvas>
        <div class="pm-dpad">
          <div></div><button data-dir="up">▲</button><div></div>
          <button data-dir="left">◀</button><button data-dir="down">▼</button><button data-dir="right">▶</button>
        </div>
        <button class="pm-game-btn" id="pm-snake-reset">Restart</button>
      `;

      const cvs = stage.querySelector("#pm-snake-canvas");
      const ctx = cvs.getContext("2d");

      function spawnFood() {
        do {
          food = {
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
          };
        } while (snake.some((s) => s.x === food.x && s.y === food.y));
      }

      function setDir(nx, ny) {
        if (snakeDir.x === -nx && snakeDir.y === -ny) return;
        snakeNextDir = { x: nx, y: ny };
      }

      stage.querySelectorAll("[data-dir]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const d = btn.dataset.dir;
          if (d === "up") setDir(0, -1);
          if (d === "down") setDir(0, 1);
          if (d === "left") setDir(-1, 0);
          if (d === "right") setDir(1, 0);
        });
      });

      stage.querySelector("#pm-snake-reset").addEventListener("click", () => renderSnake());

      function step() {
        if (gameOver) return;
        snakeDir = snakeNextDir;
        const head = {
          x: (snake[0].x + snakeDir.x + gridSize) % gridSize,
          y: (snake[0].y + snakeDir.y + gridSize) % gridSize
        };

        if (snake.some((s) => s.x === head.x && s.y === head.y)) {
          gameOver = true;
          stopSnake();
          ctx.fillStyle = "rgba(0,0,0,0.6)";
          ctx.fillRect(0, 0, size, size);
          ctx.fillStyle = "#ef4444";
          ctx.font = "bold 16px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Game Over!", size / 2, size / 2);
          return;
        }

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score++;
          if (score > snakeBest) snakeBest = score;
          stage.querySelector("#pm-snake-score").textContent = `Score: ${score}`;
          stage.querySelector("#pm-snake-best").textContent = `Best: ${snakeBest}`;
          spawnFood();
        } else {
          snake.pop();
        }

        ctx.clearRect(0, 0, size, size);
        ctx.fillStyle = "#ef4444";
        ctx.beginPath();
        ctx.arc(food.x * cell + cell / 2, food.y * cell + cell / 2, cell / 2.4, 0, Math.PI * 2);
        ctx.fill();

        snake.forEach((seg, idx) => {
          ctx.fillStyle = idx === 0 ? "#4ade80" : "#22c55e";
          ctx.fillRect(seg.x * cell + 1, seg.y * cell + 1, cell - 2, cell - 2);
        });
      }

      snakeLoop = setInterval(step, 140);
      step();
    }

    // --- 3. MEMORY MATCH ---
    let memBest = null;
    function renderMemory() {
      stopSnake();
      const pairs = ["🚀", "🎯", "🔥", "💡", "⭐", "🎨", "🧩", "🎧"];
      const deck = [...pairs, ...pairs].sort(() => Math.random() - 0.5);
      let flipped = [];
      let matched = new Set();
      let moves = 0;
      let locked = false;

      function draw() {
        stage.innerHTML = `
          <div class="pm-game-status">
            <span>Moves: ${moves}</span>
            <span>Best: ${memBest ?? "-"}</span>
          </div>
          <div class="pm-mem-grid">
            ${deck
              .map((em, i) => {
                const isFlip = flipped.includes(i);
                const isMatch = matched.has(i);
                return `<button class="pm-mem-card ${isFlip ? "flipped" : ""} ${
                  isMatch ? "matched" : ""
                }" data-idx="${i}">${isFlip || isMatch ? em : "?"}</button>`;
              })
              .join("")}
          </div>
          <button class="pm-game-btn" id="pm-mem-reset">Shuffle</button>
        `;

        stage.querySelector("#pm-mem-reset").addEventListener("click", () => renderMemory());
        stage.querySelectorAll(".pm-mem-card").forEach((card) => {
          card.addEventListener("click", () => {
            const idx = Number(card.dataset.idx);
            if (locked || flipped.includes(idx) || matched.has(idx)) return;
            flipped.push(idx);
            draw();

            if (flipped.length === 2) {
              moves++;
              locked = true;
              const [a, b] = flipped;
              if (deck[a] === deck[b]) {
                matched.add(a);
                matched.add(b);
                flipped = [];
                locked = false;
                if (matched.size === deck.length) {
                  if (memBest === null || moves < memBest) memBest = moves;
                }
                draw();
              } else {
                setTimeout(() => {
                  flipped = [];
                  locked = false;
                  draw();
                }, 550);
              }
            }
          });
        });
      }
      draw();
    }

    function switchGame(name) {
      activeGame = name;
      container.querySelectorAll(".pm-game-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.game === name);
      });
      if (name === "tictactoe") renderTicTacToe();
      else if (name === "snake") renderSnake();
      else renderMemory();
    }

    container.querySelectorAll(".pm-game-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchGame(tab.dataset.game));
    });

    // Keyboard support for Snake when Games panel is visible
    const onKey = (e) => {
      if (activeGame !== "snake" || container.getClientRects().length === 0) return;
      if (e.key === "ArrowUp") { e.preventDefault(); if (snakeDir.y !== 1) snakeNextDir = { x: 0, y: -1 }; }
      if (e.key === "ArrowDown") { e.preventDefault(); if (snakeDir.y !== -1) snakeNextDir = { x: 0, y: 1 }; }
      if (e.key === "ArrowLeft") { e.preventDefault(); if (snakeDir.x !== 1) snakeNextDir = { x: -1, y: 0 }; }
      if (e.key === "ArrowRight") { e.preventDefault(); if (snakeDir.x !== -1) snakeNextDir = { x: 1, y: 0 }; }
    };
    window.addEventListener("keydown", onKey);

    switchGame("tictactoe");
    return {
      destroy() {
        stopSnake();
        window.removeEventListener("keydown", onKey);
      }
    };
  }

  window.__PM_GAMES__ = { mountGames };
})();
