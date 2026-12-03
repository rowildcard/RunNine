const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

const numColsOnBoard = 9;    // also the number of blank tiles in the game
const numRowsOnBoard = 10;

const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
const blankTileColor = "#ede5d5";

const hintIndex = 1;
const lockedIndex = 2;
const selectedIndex = 0;

const numSequencesInSet = 3;
const numBlankTiles = 9;

class Tile {
    constructor(color, value) {
        color = color;
        value = value;
    }
}
var tileObj = new Tile(0, 0);
var tiles = [];

// -----------------
// Setup the game
// -----------------
updateSettings();
buildGameBoard();
buildGameTiles();
shuffleGameTiles();
dealGameTiles();

// METHODS ---------

// TODO: Update the button settings on the board with the user's preferences. 
function updateSettings() {

}

// Build game board.
function buildGameBoard() {
    for (let r = 0; r < numRowsOnBoard; r++) {
        // Blank row between each row of cells
        const tr = document.createElement("tr");
        fragment.appendChild(tr);

        for (let c = 0; c < numColsOnBoard; c++) {
            const td = document.createElement("td");
            td.dataset.row = r;
            td.dataset.col = c;
            tileValue =  r * (numRowsOnBoard - 1) + c;
            td.dataset.index = tileValue; 
            td.textContent = `${tileValue}`; // Optional visual label
            tr.appendChild(td);
        }
        fragment.appendChild(tr);
    }
    table.appendChild(fragment);

    // Example: Handle clicks on any cell
    table.addEventListener("click", (e) => {
        const cell = e.target.closest("td");
        if (!cell) return;

        console.log(`Row: ${cell.dataset.row}, Col: ${cell.dataset.col}`);
    });
}

// Build the game tiles.
function buildGameTiles() {
    for(i = 0; i < setColors.length; i++) {
        for(j = 0; j < numSequencesInSet; j++) {
            for(x = 0; x < numColsOnBoard; x++) {
                tileObj.color = setColors[i];
                tileObj.value = x;
                tiles.push(tileObj);
                console.log(tileObj.color + " " + tileObj.value);
            }
        }
    }
    for(x = 0; x < numColsOnBoard; x++) {
        tileObj.color = blankTileColor;
        tileObj.value = x;
        tiles.push(tileObj);
        console.log(tileObj.color + " " + tileObj.value);
    }
}
console.log("number of tiles = " + tiles.length);
console.log("print tiles " + tiles);

console.log("Tile is " + tiles[0].color + " value = " + tiles[0].value);
console.log("Tile is " + tiles[1].color + " value = " + tiles[1].value);
console.log("Tile is " + tiles[2].color + " value = " + tiles[2].value);

for(i = 0; i < tiles.length; i++) {
    console.log("Tile is " + tiles[i].color + " with value = " + tiles[i].value);
}

// TODO: Shuffle game tiles.
function shuffleGameTiles() {

}

// TODO: Deal game tiles.
function dealGameTiles() {

}