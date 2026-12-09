const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

const numColsOnBoard = 9;    // also the number of blank tiles in the game
const numRowsOnBoard = 10;

const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
const numSequencesInSet = 3;
const setTileBackground = "#ffffff";
const blankTileBackground = "#ede5d5";
const blankTileValue = -1;

const borderColor = Object.freeze({
    deselected: "#cccccc",
    selected: "#ffbf00", 
    hint: "#b4c997",
    locked: "#005249"
});

const cellState = Object.freeze({
    none: 0,
    hint: 1,
    locked: 2,
    selected: 3
});

const validStates = new Set(Object.values(cellState));

class Tile {
    #color;
    #value;
    #state;

    constructor(color, value, state = cellState.none) {
        this.color = color;
        this.value = value;
        this.state = state; // Triggers the setter below for initial validation
    }

    get color() {
        return this.#color;
    }
    get value() {
        return this.#value ;
    }
    get state() {
        return this.#state;
    }
    set color(newColor) {
        this.#color = newColor;
    }
    set value(newValue) {
        this.#value = newValue;
    }
    set state(newState) {
        if (!validStates.has(newState)) {
            throw new Error(`Invalid tile state: "${newState}". Expected a value from cellState.`);
        }
        this.#state = newState;
    }
}

const moveInProgress = false;
let selectedTileIndex = -1;

// -----------------
// Setup the game
//
// Steps for setting up the game board:
// 1. updateSettings()
// 2. buildGameTiles()
// 3. shuffleGameTiles()
// 4. buildGameBoard()
// 5. lock any tiles that are already in the correct position (if any)
// 6. add event listeners for cell clicks
//
// -----------------
updateSettings();
buildGameTiles();

// METHODS ---------

// TODO: Update the button settings on the board with the user's preferences. 
// Add user's settings to the game board. 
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
                let tileObj = new Tile(setColors[i], x+1, cellState.none);
                tiles.push(tileObj);
                tileIndex++;
            }
        }
    }
    for(let y = 0; y < numColsOnBoard; y++) { // add the blank tiles
        let tileObj = new Tile(blankTileBackground, blankTileValue, cellState.none);
        tiles.push(tileObj);
        tileIndex++;
    }

    // Build the game board with the tiles.
    if (tiles.length !== numColsOnBoard * numRowsOnBoard) {
        console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (numColsOnBoard * numRowsOnBoard));
        return;
    } else {
        buildGameBoard(shuffleGameTiles(tiles));
    }
}

// Shuffle game tiles. -----------------------------------------------------------------
// - This function will shuffle the tiles so that the game board is different each time.
// - The tiles array passed in should be a constant and is not shuffled. Instead, a new array of shuffled tile indices is returned.
// - Required: buildGameTiles() must be called before this function is called, so that the tiles array exists.
function shuffleGameTiles(tiles) {

    for (let x = 0; x < 5; x++) {  // Shuffle the tiles twice for better randomness.
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            // shuffledTilesByIndex.push(j);
            // console.log('Shuffled index: ' + j);
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
    }
    return tiles;
}

// Build the game board and deal the tiles.
//  - The game board is a 10x9 table of cells. 
//  - Each cell will be dealt a tile from the tiles array. 
function buildGameBoard(tiles) {
    var tileValue = 0;
    var tilesIndex = 0;

    // Build the game board with the tiles.
    if (tiles.length !== numColsOnBoard * numRowsOnBoard) {
        console.error("Error:buildGameBoard: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (numColsOnBoard * numRowsOnBoard));
        return;
    } else {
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

        // If a cell is clicked, highlight it.
        table.addEventListener("click", (e) => {
            const cell = e.target.closest("td");
            if (!cell) {
                return;
            } else {
                processCellClick(cell, tiles);
            }
        });
    }
}

// EVENT: Cell Clicked
//  - This function is called when a cell is clicked. It will highlight the cell and update the selected tile index.
//  - If a tile is already selected, it will deselect it first before selecting the new tile.
function processCellClick(cell, tiles) {
    const index = cell.dataset.index;
    const tile = tiles[index];

    if (tile.value == 1) {
        highlightTile(cell, borderColor.locked);
        return;
    }
    if (tile.value == 2) {
        highlightTile(cell, borderColor.hint);
        return;
    }

    if (tile.state === cellState.selected) {
        // If the tile is already selected, deselect it.
        tile.state = cellState.none;
        undoTileHighlight(cell);
        selectedTileIndex = -1; // Reset the selected tile index
    } 
    else {
        // if another tile on the board is already selected, deselect it first.
        if (selectedTileIndex !== -1) {
            // deselect the previous tile
            tiles[selectedTileIndex].state = cellState.none;
            const previousCell = table.querySelector(`td[data-index="${selectedTileIndex}"]`);
            undoTileHighlight(previousCell);
            selectedTileIndex = -1; // Reset the selected tile index
        }
        tile.state = cellState.selected;
        highlightTile(cell, "#ffbf00");
        selectedTileIndex = index; // Update the selected tile index
    }
}

// I need to figure out an intuitive move process for the player since I'm not using drag and drop.
//
// Determine which action to perform for a cell click event.
//
// If(moveInProgress) { 
//      if (validMove(one of the tiles selected is blank)) { 
//          moveTile();    
//          unhighlightTile(all); 
//          moveInProgress = false; 
//          disable Move button;} 
//      else { 
//          moveInProgress = true; 
//          highlightTile(); 
//          enable Move button; }
// else {
//      highlightTile();}

// Highlight a table cell.
//  - Change the border color of 'cell' to the 'highlightColor'. 
function highlightTile(cell, highlightColor) {
    cell.style.boxShadow = "inset 0 0 0 4px " + highlightColor;
}

// Remove the highlight from a table cell.
function undoTileHighlight(cell) {
    cell.style.boxShadow = "none";
}