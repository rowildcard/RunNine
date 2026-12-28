import * as con from './constants.js';

export function getRowCol(index) {
    let row = Math.trunc(index + con.numColsOnBoard)/con.numRowsOnBoard;
    rowColPairIndexes.push(row);
    let col = index - (row * con.numColsOnBoard);
    rowColPairIndexes.push(col);
    return rowColPairIndexes;
}

// Find all the blank tiles on the board.
//   - Return an array of the index location on the game board.
export function findAllblankTileIndexes(tiles) {
    let blankIndexes = [];

    for (let i = 0; i < tiles.length; i++) {
        if (tiles[i].value == con.blankTileValue) {
            blankIndexes.push(i);
        }
    }
    return(blankIndexes);
}

