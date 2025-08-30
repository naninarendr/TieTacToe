import React, { useState } from 'react';
import circle_icon from '../Assets/circle.png';
import cross_icon from '../Assets/cross.png';
import './TicTacToe.css';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill("")); // 9 empty cells
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState(null);

  // Winning combinations (rows, cols, diagonals)
  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ];

  const checkWinner = (newBoard) => {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c]) {
        setWinner(newBoard[a]);
        setLock(true);
        return;
      }
    }
    // If all 9 cells are filled & no winner → Draw
    if (!newBoard.includes("") && !winner) {
      setWinner("draw");
      setLock(true);
    }
  };

  const toggle = (num) => {
    if (lock || board[num] !== "") return; // Prevent overwrite or locked game

    const newBoard = [...board];
    if (count % 2 === 0) {
      newBoard[num] = "x";
    } else {
      newBoard[num] = "o";
    }

    setBoard(newBoard);
    setCount(count + 1);
    checkWinner(newBoard);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setCount(0);
    setLock(false);
    setWinner(null);
  };

  return (
    <div className="container">
      <div className="title">Tic Tac Toe Game In <span>React</span></div>

      {winner && (
        <div className="winner">
          {winner === "draw" ? "It's a Draw! 😐" : `Player ${winner.toUpperCase()} Wins 🎉`}
        </div>
      )}

      <div className="board">
        {board.map((val, index) => (
          <div key={index} className="boxes" onClick={() => toggle(index)}>
            {val === "x" && <img src={cross_icon} alt="X" />}
            {val === "o" && <img src={circle_icon} alt="O" />}
          </div>
        ))}
      </div>
      
      <button className="reset" onClick={resetGame}>Reset</button>
    </div>
  );
};

export default TicTacToe;
