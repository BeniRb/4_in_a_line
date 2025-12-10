import Cell from "./Cell";
import "../board.css";

function Column(props) {

  const { column, colIndex, onColumnClick } = props;
  
  return (
    <div 
      className="column"
      onClick={() => onColumnClick(colIndex)}
    >
      {column.map((cell, rowIndex) => (
        <Cell 
          key={rowIndex} 
          value={cell} 
          onClick={() => onColumnClick(colIndex)} 
        />
      ))}
    </div>
  );
}

export default Column;
