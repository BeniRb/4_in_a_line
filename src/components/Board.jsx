import "../board.css";
import Column from "./Column";
import checkWinner from "../utils/checkWinner";

function Board(props) {

  
 const {board,setBoard,currentPlayer,setCurrentPlayer,winner,setWinner,history,setHistory,undoAvailable,setUndoAvailable,redScore, setRedScore,yellowScore, setYellowScore} = props;
  const handleColumnClick = (colIndex) => {
    if (winner) return;

    setHistory(prev =>[...prev,board]);
    setUndoAvailable(true);
    setTimeout(() => {
      setUndoAvailable(false);
    }, 5000);

    const newBoard = board.map((row) => [...row]);

    for (let row = 5; row >= 0; row--) {
      if (!newBoard[row][colIndex]) {
        newBoard[row][colIndex] = currentPlayer;

        setBoard(newBoard);

        if(currentPlayer === "red"){
          setRedScore(redScore + 1);
        }
        else{
          setYellowScore(yellowScore + 1);
        }

        if (checkWinner(newBoard, row, colIndex, currentPlayer)) {
          setWinner(currentPlayer);
        } else {
          setCurrentPlayer(currentPlayer === "red" ? "yellow" : "red");
        }

        return;
      }
    }
  };

  return (
    <>
      <div className="columns-layout">
        <div className="board">

          {Array.from({ length: 7 }).map((_, colIndex) => {
            const columnData = board.map(row => row[colIndex]);

            return (
              <Column
                key={colIndex}
                column={columnData}
                colIndex={colIndex}
                onColumnClick={handleColumnClick}
              />
            );
          })}

        </div>
      </div>

      {winner && <h2 className="winner">Winner: {winner}</h2>}
    </>
  );
}

export default Board;
