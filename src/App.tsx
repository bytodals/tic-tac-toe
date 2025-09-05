import React, { useState } from "react";
import "./App.css";

import img1 from "./assets/images/static.jpg";
import img2 from "./assets/images/cat.jpg";
import img3 from "./assets/images/no signal.jpg";
import img4 from "./assets/images/question.jpg";
import img5 from "./assets/images/play.jpg";
import img6 from "./assets/images/again.jpg";
import img7 from "./assets/images/dimension.jpg";


const images = [img1, img2, img3, img4, img5, img6, img7];
type Player = "X" | "O" | null;

const App: React.FC = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [cellImages, setCellImages] = useState<string[]>(Array(9).fill(""));

  const [isXNext, setIsXNext] = useState<boolean>(true);

  const handleClick = (index: number) => {
    if (board[index]) return; 

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";

    const newImages = [...cellImages];
    newImages[index] = images[Math.floor(Math.random() * images.length)];

    setBoard(newBoard);
    setCellImages(newImages);
    setIsXNext(!isXNext);
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setCellImages(Array(9).fill(""));
    setIsXNext(true);
  };

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <div className="board">
        {board.map((cell, i) => (
          <div
            key={i}
            className="square"
            onClick={() => handleClick(i)}
            style={{
              backgroundImage: cellImages[i] ? `url(${cellImages[i]})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {cell}
          </div>
        ))}
      </div>
      <button className="restart-btn" onClick={handleRestart}>
        Restart
      </button>
    </div>
  );
};

export default App;