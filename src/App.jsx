import "./App.css";
import Board from "./components/Board";
import { useState, useEffect } from "react";

function App() {
  // const emptyBoard = [
  //   [null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null],
  //   [null, null, null, null, null, null, null],
  // ];
  const emptyboard = [];
  for (let i=0;i<6;i++){
    emptyboard.push(Array(7).fill(null));
  }
  const [board, setBoard] = useState(Array.from ({length:6}, () => Array(7).fill(null)));
  const [currentPlayer, setCurrentPlayer] = useState("red");
  const [winner, setWinner] = useState(null);
  const [history, setHistory] = useState([]);
  const [undoAvailable, setUndoAvailable] = useState(false);
  const [timer, setTimer] = useState(10);
  const [redScore, setRedScore] = useState(0);
  const [yellowScore, setYellowScore] = useState(0);

  useEffect(() => {
    setTimer(10);

    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          clearInterval(countdown);
          handleTimeExpired();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [currentPlayer]);

  const handleTimeExpired = () => {
    setCurrentPlayer(currentPlayer === "red" ? "yellow" : "red");
  };

  const undoMove = () => {
    if (!undoAvailable || history.length === 0) return;

    const previousBoard = history[history.length - 1];
    setBoard(previousBoard);

    setHistory((prev) => prev.slice(0, prev.length - 1));

    setUndoAvailable(false);
    setWinner(null);
    setCurrentPlayer(currentPlayer === "red" ? "yellow" : "red");
  };


  const resetGame = () => {
    setBoard(emptyboard);
    setCurrentPlayer("red");
    setWinner(null);
    setHistory([]);
    setUndoAvailable(false);
  };

  return (
    <div className="app">
      <h1 className="game-title">Connect 4</h1>
      {!winner && <h2 className="turn-text">Turn: {currentPlayer}</h2>}
      <h2>Red:{redScore} | Yellow:{yellowScore}</h2>

      <Board
        board={board}
        setBoard={setBoard}
        currentPlayer={currentPlayer}
        setCurrentPlayer={setCurrentPlayer}
        winner={winner}
        setWinner={setWinner}
        history={history}
        setHistory={setHistory}
        undoAvailable={undoAvailable}
        setUndoAvailable={setUndoAvailable}
        redScore={redScore}
        setRedScore={setRedScore}
        yellowScore={yellowScore}
        setYellowScore={setYellowScore}
      />
      {!winner && <h2>Time Left: {timer}s</h2>}
      {winner &&<button
        onClick={resetGame}
        className="reset-btn"
        disabled={!winner}>Restart Game</button>}

      {!winner && <button
        disabled={!undoAvailable}
        onClick={undoMove}>Undo Move</button>}
    </div>
  );
};

export default App;
