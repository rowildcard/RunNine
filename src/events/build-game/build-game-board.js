const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

const numColsOnBoard = 9;    // also the number of blank tiles in the game
const numRowsOnBoard = 10;

const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
const setTileBackground = "#ffffff";
const blankTileBackground = "#ede5d5";
const blankTileValue = -1;

const hintIndex = 1;
const lockedIndex = 2;
const selectedIndex = 0;

const numSequencesInSet = 3;

class Tile {
    constructor(color, value) {
        this.color = color;
        this.value = value;
    }
}

// -----------------
// Setup the game
// -----------------
updateSettings();
buildGameTiles();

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
                let tileObj = new Tile(setColors[i], x);
                tiles.push(tileObj);
                tileIndex++;
            }
        }
    }
    for(let y = 0; y < numColsOnBoard; y++) { // add the blank tiles
        let tileObj = new Tile(blankTileBackground, blankTileValue);
        tiles.push(tileObj);
        tileIndex++;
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
        let tr = document.createElement("tr");
        fragment.appendChild(tr);

        for (let c = 0; c < numColsOnBoard; c++) {
            let td = document.createElement("td");
            td.dataset.row = r;
            td.dataset.col = c;
            td.dataset.index = tilesIndex;
            if (tiles[tilesIndex].value === blankTileValue) {
                td.style.backgroundColor = blankTileBackground;
            } else {
                td.style.backgroundColor = setTileBackground;
                td.textContent = tiles[tilesIndex].value;
                td.style.color = tiles[tilesIndex].color;
            }
            tr.appendChild(td);
            tilesIndex++;
        }
        fragment.appendChild(tr);
    }
    table.appendChild(fragment);

    // Example: Handle clicks on any cell
    table.addEventListener("click", (e) => {
        const cell = e.target.closest("td");
        if (!cell) return;

        console.log(`Row: ${cell.dataset.row}, Col: ${cell.dataset.col}, Index: ${cell.dataset.index}`);
    });
}

// TODO: Shuffle game tiles.
function shuffleGameTiles() {
    
}
