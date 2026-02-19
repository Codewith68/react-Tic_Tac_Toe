import { useMemo, useState } from "react";
import Card from "../Card/Card";
import "./grid.css";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(cells) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return { winner: cells[a], line };
    }
  }
  return null;
}

function Grid({ numberOfCards }) {
  const [cells, setCells] = useState(Array(numberOfCards).fill(""));
  const [isCrossTurn, setIsCrossTurn] = useState(false);

  const result = useMemo(() => getWinner(cells), [cells]);
  const isDraw = !result && cells.every(Boolean);

  function play(index) {
    if (cells[index] || result) {
      return;
    }

    const nextCells = [...cells];
    nextCells[index] = isCrossTurn ? "cross" : "circle";
    setCells(nextCells);
    setIsCrossTurn((prev) => !prev);
  }

  function resetGame() {
    setCells(Array(numberOfCards).fill(""));
    setIsCrossTurn(false);
  }

  const statusText = result
    ? `Winner: ${result.winner === "cross" ? "X" : "O"}`
    : isDraw
      ? "Draw: No signal winner"
      : `Current turn: ${isCrossTurn ? "X" : "O"}`;

  return (
    <section className="game-shell">
      <h2 className="turn-highlight">{statusText}</h2>
      <div className="grid">
        {cells.map((iconName, idx) => (
          <Card
            key={idx}
            iconName={iconName}
            onPlay={() => play(idx)}
            isDisabled={Boolean(iconName) || Boolean(result)}
            isWinning={Boolean(result?.line.includes(idx))}
          />
        ))}
      </div>
      <button type="button" className="reset-btn" onClick={resetGame}>
        Reboot Match
      </button>
    </section>
  );
}

export default Grid;
