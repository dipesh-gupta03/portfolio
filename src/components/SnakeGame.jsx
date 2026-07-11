import React, { useState, useEffect, useRef, useCallback } from "react";

const COLS = 20;
const ROWS = 14;
const TICK_MS = 130;

export default function SnakeGame() {
  const [snake, setSnake] = useState([{ x: 9, y: 7 }]);
  const [food, setFood] = useState({ x: 14, y: 7 });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | running | glitching | over
  const dirRef = useRef({ x: 1, y: 0 });
  const nextDirRef = useRef({ x: 1, y: 0 });
  const snakeRef = useRef(snake);
  const intervalRef = useRef(null);

  const randCell = useCallback((occupied) => {
    let c;
    do {
      c = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    } while (occupied.some((o) => o.x === c.x && o.y === c.y));
    return c;
  }, []);

  const startGame = () => {
    const initial = [{ x: 9, y: 7 }];
    snakeRef.current = initial;
    setSnake(initial);
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    setFood(randCell(initial));
    setScore(0);
    setPhase("running");
  };

  useEffect(() => {
    const onKey = (e) => {
      if (phase !== "running") {
        if (e.key === "Enter" || e.key === " ") startGame();
        return;
      }
      const d = dirRef.current;
      const map = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 },
        s: { x: 0, y: 1 },
        a: { x: -1, y: 0 },
        d: { x: 1, y: 0 },
      };
      const nd = map[e.key];
      if (nd && !(nd.x === -d.x && nd.y === -d.y)) {
        nextDirRef.current = nd;
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  useEffect(() => {
    if (phase !== "running") {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      dirRef.current = nextDirRef.current;
      const cur = snakeRef.current;
      const head = cur[0];
      const nh = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y };

      const hitWall = nh.x < 0 || nh.x >= COLS || nh.y < 0 || nh.y >= ROWS;
      const hitSelf = cur.some((s) => s.x === nh.x && s.y === nh.y);

      if (hitWall || hitSelf) {
        setPhase("glitching");
        clearInterval(intervalRef.current);
        setTimeout(() => setPhase("over"), 1000);
        return;
      }

      let ns = [nh, ...cur];
      if (nh.x === food.x && nh.y === food.y) {
        setScore((s) => {
          const ns2 = s + 10;
          setBest((b) => Math.max(b, ns2));
          return ns2;
        });
        setFood(randCell(ns));
      } else {
        ns.pop();
      }
      snakeRef.current = ns;
      setSnake(ns);
    }, TICK_MS);
    return () => clearInterval(intervalRef.current);
  }, [phase, food, randCell]);

  const cells = new Set(snake.map((s) => `${s.x},${s.y}`));

  return (
    <div className={`snake-wrap ${phase === "glitching" ? "screen-shake" : ""}`}>
      <div className="snake-hud">
        <span>SCORE: {String(score).padStart(4, "0")}</span>
        <span>BEST: {String(best).padStart(4, "0")}</span>
      </div>
      <div className="snake-board">
        {Array.from({ length: ROWS }).map((_, y) =>
          Array.from({ length: COLS }).map((_, x) => {
            const isHead = snake[0] && snake[0].x === x && snake[0].y === y;
            const isBody = !isHead && cells.has(`${x},${y}`);
            const isFood = food.x === x && food.y === y;
            return (
              <div
                key={`${x}-${y}`}
                className={
                  "cell" +
                  (isHead ? " head" : "") +
                  (isBody ? " body" : "") +
                  (isFood ? " food" : "")
                }
              />
            );
          })
        )}

        {phase !== "running" && (
          <div className="snake-overlay">
            {phase === "idle" && (
              <>
                <div className="overlay-title">TRAINING SIMULATOR</div>
                <div className="overlay-sub">ARROWS / WASD TO MOVE</div>
                <button className="btn-cyber" onClick={startGame}>
                  INITIALIZE
                </button>
              </>
            )}
            {phase === "glitching" && (
              <div className="cyberpsycho-flash">CYBERPSYCHOSIS DETECTED</div>
            )}
            {phase === "over" && (
              <>
                <div className="overlay-title danger">SYSTEM COMPROMISED</div>
                <div className="overlay-sub">FINAL SCORE: {score}</div>
                <button className="btn-cyber" onClick={startGame}>
                  REBOOT
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
