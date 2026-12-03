const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

const numColsOnBoard = 9;    // also the number of blank tiles in the game
const numRowsOnBoard = 10;

const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
const blankTileColor = "#ede5d5";
const blankTileValue = 0;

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

// -----------------
// Setup the game
// -----------------
updateSettings();
buildGameTiles();
shuffleGameTiles();
dealGameTiles();

// METHODS ---------

// TODO: Update the button settings on the board with the user's preferences. 
function updateSettings() {
}

// Build the game tiles.
//  - This function builds an unchanging array of Tile objects. These are the game pieces. 
//  - There are a total of 90 tiles in the game. 
//  - 81 of them are colored and numbered, and 9 of them are blank.
function buildGameTiles() {
    let tiles = [];
    let tileIndex = 0;

    for(let i = 0; i < setColors.length; i++) { // assign the tile color...
        for(let j = 0; j < numSequencesInSet; j++) { // ...for each set
            for(let x = 0; x < numColsOnBoard; x++) { // assign the tile value
                let tileObj = new Tile(0, 0);
                tileObj.color = setColors[i];
                tileObj.value = x;
                tiles.push(tileObj);
                console.log(tileObj.color + " " + tileObj.value + " at index " + tileIndex);
                tileIndex++;
            }
        }
    }
    for(let y = 0; y < numColsOnBoard; y++) { // add the blank tiles
        let tileObj = new Tile(0, 0);
        tileObj.color = blankTileColor;
        tileObj.value = blankTileValue;
        tiles.push(tileObj);
        console.log(tileObj.color + " " + tileObj.value + " at index " + tileIndex);
        tileIndex++;
    }

    console.log("number of tiles = " + tiles.length);
    console.log("print tiles " + tiles);

    console.log("Tile is " + tiles[0].color + " value = " + tiles[0].value);
    console.log("Tile is " + tiles[1].color + " value = " + tiles[1].value);
    console.log("Tile is " + tiles[2].color + " value = " + tiles[2].value);

    for(let i = 0; i < tiles.length; i++) {
        console.log("Tile is " + tiles[i].color + " with value = " + tiles[i].value);
    }

    // Build the game board with the tiles.
    buildGameBoard(tiles);
}

// Build the game board and deal the tiles.
//  - The game board is a 10x9 table of cells. 
//  - Each cell will be dealt a tile from the tiles array. 
function buildGameBoard(tiles) {
    var tileValue = 0;
    var tilesIndex = 0;

    for (let r = 0; r < numRowsOnBoard; r++) {
        // Blank row between each row of cells
        const tr = document.createElement("tr");
        fragment.appendChild(tr);

        for (let c = 0; c < numColsOnBoard; c++) {
            const td = document.createElement("td");
            td.dataset.row = r;
            td.dataset.col = c;
            td.dataset.index = tilesIndex;
            td.textContent = tiles[tilesIndex].value;
            td.color = tiles[tilesIndex].color;
            tr.appendChild(td);
        }
        fragment.appendChild(tr);
        tilesIndex++;
    }
    table.appendChild(fragment);

    // Example: Handle clicks on any cell
    table.addEventListener("click", (e) => {
        const cell = e.target.closest("td");
        if (!cell) return;

        console.log(`Row: ${cell.dataset.row}, Col: ${cell.dataset.col}`);
    });
}

// TODO: Shuffle game tiles.
function shuffleGameTiles() {

}

// TODO: Deal game tiles.
function dealGameTiles() {

}