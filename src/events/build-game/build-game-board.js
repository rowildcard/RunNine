const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

const numColsOnBoard = 9;    // also the number of blank tiles in the game
const numRowsOnBoard = 10;

// All about the game pieces -----
//
const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
const numSequencesInSet = 3;
const setTileBackground = "#ffffff";
const blankTileBackground = "#ede5d5";
const blankTileValue = -1;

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

// All about EVENTS -----
//
const borderColor = Object.freeze({
    deselected: "#cccccc",
    selected: "#ffbf00", 
    hint: "#b4c997",
    locked: "#005249"
});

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
let useTestData = false;    // TODO: a temporary parameter to build the game with test data instead of random values.

updateSettings();
buildGameTiles(useTestData);

// METHODS ---------

// TODO: Update the button settings on the board with the user's preferences. 
// Add user's settings to the game board. 
function updateSettings() {
}

// Build the game tiles.
//  - This function builds an array of Tile objects. These are the game pieces. 
//  - There are a total of 90 tiles in the game. 
//  - 81 of them are colored and numbered, and 9 of them are blank.
//  - The tiles are created in order but then shuffled before being dealt.
function buildGameTiles(testing) {
    let tiles = [];

    if(!testing) {
        for(let i = 0; i < setColors.length; i++) { // assign the tile color...
            for(let j = 0; j < numSequencesInSet; j++) { // ...for each set
                for(let x = 0; x < numColsOnBoard; x++) { // assign the tile value
                    let tileObj = new Tile(setColors[i], x+1, cellState.none);
                    tiles.push(tileObj);
                }
            }
        }
        for(let y = 0; y < numColsOnBoard; y++) { // add the blank tiles
            let tileObj = new Tile(blankTileBackground, blankTileValue, cellState.none);
            tiles.push(tileObj);
        }

        // Shuffle the tiles and then build the game board and deal the tiles.
        if (tiles.length !== numColsOnBoard * numRowsOnBoard) {
            console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (numColsOnBoard * numRowsOnBoard));
            return;
        } else {
            if (!testing) {
                buildGameBoard(shuffleGameTiles(tiles));
            }
            else {
                buildGameBoard(tiles);
            }
        }
    }
    else { 
        buildTestTiles(); 
    }
}

// ===============================================
//  TEST DATA
// ===============================================
function buildTestTiles() {
    let tiles0 = new Tile("red", 1, 0);
    let tiles1 = new Tile("red", 2, 0);
    let tiles2 = new Tile("red", 3, 0);
    let tiles3 = new Tile("red", 4, 0);
    let tiles4 = new Tile("red", 5, 0);
    let tiles5 = new Tile("red", 6, 0);
    let tiles6 = new Tile("red", 7, 0);
    let tiles7 = new Tile("red", 8, 0);
    let tiles8 = new Tile("red", 9, 0);
    let tiles = [];

    for(let i = 0; i < numRowsOnBoard; i++) {
        tiles.push(tiles0);
        tiles.push(tiles1);
        tiles.push(tiles2);
        tiles.push(tiles3);
        tiles.push(tiles4);
        tiles.push(tiles5);
        tiles.push(tiles6);
        tiles.push(tiles7);
        tiles.push(tiles8);
    }

    // Shuffle the tiles and then build the game board and deal the tiles.
    if (tiles.length !== numColsOnBoard * numRowsOnBoard) {
        console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (numColsOnBoard * numRowsOnBoard));
        return;
    } else {
        buildGameBoard(tiles);
    }
}

// Shuffle game tiles. -----------------------------------------------------------------
// - Shuffles the tiles so that the game board is different each time.
// - Required: buildGameTiles() must be called before this function is called, so that the tiles array exists.
function shuffleGameTiles(tiles) {

    for (let x = 0; x < 5; x++) {  // Shuffle the tiles multiple times for better randomness.
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
    }
    return tiles;
}

// EVENT: Game started.
// Build the game board and deal the tiles.
//  - The game board is a 10x9 table of cells. 
//  - Each cell will be dealt a tile from the tiles array. 
function buildGameBoard(tiles) {
    var tilesIndex = 0;
    let previousCellLocked = false;
    let previousColor = "#000000";

    if (tiles.length !== numColsOnBoard * numRowsOnBoard) {
        console.error("Error:buildGameBoard: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (numColsOnBoard * numRowsOnBoard));
        return;
    } else {
        for (let r = 0; r < numRowsOnBoard; r++) {
            // Blank row between each row of cells
            previousCellLocked = false;
            let tr = document.createElement("tr");
            fragment.appendChild(tr);

            for (let c = 0; c < numColsOnBoard; c++) {
                let td = document.createElement("td");
                td.dataset.row = r;
                td.dataset.col = c;
                td.dataset.index = tilesIndex;
                
                // If the tile is blank...
                if (tiles[tilesIndex].value === blankTileValue) {
                    td.style.backgroundColor = blankTileBackground;
                // If the tile is NOT blank...
                } else {
                    // Check for locks ---
                    if ((c+1) == tiles[tilesIndex].value) {
                        if (c == 0) { 
                            previousColor = tiles[tilesIndex].color;
                            previousCellLocked = true; 
                            lockTile(td);
                            tiles[tilesIndex].state = cellState.locked;
                        }
                        else {
                            if ((previousCellLocked) && (tiles[tilesIndex].color == previousColor)) {
                                lockTile(td);
                                tiles[tilesIndex].state = cellState.locked;
                            }
                            else {
                                previousCellLocked = false;
                                previousColor = "no color";
                            }
                        }
                    }
                    else { previousCellLocked = false; }

                    if (!previousCellLocked) {
                        td.style.backgroundColor = setTileBackground;

                    }
                    td.textContent = tiles[tilesIndex].value;
                    td.style.color = tiles[tilesIndex].color;
                }
                tr.appendChild(td);
                tilesIndex++;
            }
            previousCellLocked = false;
            fragment.appendChild(tr);
        }
        table.appendChild(fragment);

        // If a cell is clicked, highlight it.
        table.addEventListener("click", (e) => {
            const cell = e.target.closest("td");
            if (!cell || cell.classList.contains("locked")) {
                return;
            } else {
                processCellClick(cell, tiles);
            }
        });
    }
}

// EVENT: Cell Clicked
//  - This function is called when a cell is clicked. 
//  - Selected tiles get a colored border. 
//  - Only one tile can be selected at a time. 
function processCellClick(cell, tiles) {
    const index = cell.dataset.index;
    const tile = tiles[index];

    // This is test code to see what the "hint" border color looks like.
    if (tile.value == 2) {
        highlightTile(cell, borderColor.hint);
        return;
    }

    // If the tile is already selected, deselect it.
    if (tile.state === cellState.selected) {
        tile.state = cellState.none;
        undoTileHighlight(cell);
        selectedTileIndex = -1; // Reset the selected tile index
    } 
    else {
        // if another tile on the board is already selected, deselect it first.
        if (selectedTileIndex !== -1) {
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

// Lock a tile in place
//  - A tile is locked when it is placed correctly in sequence. 
function lockTile(cell) {
    highlightTile(cell, borderColor.locked);
    cell.classList.add("locked");
    cell.style.cursor = "not-allowed";
    cell.style.backgroundColor = "#f4f9ff";
}

// Highlight a table cell.
//  - Change the border color of 'cell' to the 'highlightColor'. 
function highlightTile(cell, highlightColor) {
    cell.style.boxShadow = "inset 0 0 0 4px " + highlightColor;
}

// Remove the highlight from a table cell.
function undoTileHighlight(cell) {
    cell.style.boxShadow = "none";
}