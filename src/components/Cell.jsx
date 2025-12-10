import "../board.css";

function Cell(props) {
  return (
    <div className="cell" onClick={props.onClick}>
      {props.value && <div className={"disc " + props.value}/>}
    </div>
  );
}

export default Cell;
