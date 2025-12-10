import React from "react";


function checkWinner(board, startRow, startCol, player) {

  const directionsToWin=[
    [0,1], 
    [1,0],
    [1,1],
    [1,-1]
  ];

  for (let i =0; i < directionsToWin.length; i++) {
    const rowStep = directionsToWin[i][0];
    const colStep = directionsToWin[i][1];
    let count = 1;

    //cheking forward
    let currentRow = startRow + rowStep;
    let currentCol = startCol + colStep;
    while(
      currentRow >= 0 && currentRow < 6 && currentCol >= 0 && currentCol < 7 && board[currentRow][currentCol] === player) {
        count++;
        currentRow += rowStep;
        currentCol += colStep;
      }


    //checking backward
    currentRow = startRow - rowStep;
    currentCol = startCol - colStep; 
    while( currentRow >= 0 && currentRow< 6 && currentCol >= 0 && currentCol < 7 && board[currentRow][currentCol] === player) {
      count++;
      currentRow-= rowStep;
      currentCol-= colStep;
    }
    if(count >=4) {
      return true;
    }
  }
  return false;
}
export default checkWinner;