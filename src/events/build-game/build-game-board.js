import Tile from '../class-tile.js';
import * as con from '../constants.js';

const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

// TODO: a temporary parameter to build the game with test data instead of a random deal.
let useTestData = false;
let selectedTileIndex = -1; // no tile is currently selected
let previousCellLocked = false;
let previousColor = "#000000";
let dropZone = con.zoneIs.drop;

// ==========================================================
//                     Setup the game
//
// Steps for setting up the game board:
// 1. updateSettings()
// 2. buildGameTiles()
// 3. shuffleGameTiles()
// 4. buildGameBoard()
//    - Lock any tiles that happen to fall into place.
//    - add event listeners for cell clicks
// ==========================================================
//
updateSettings();
buildGameTiles(useTestData);

// METHODS ---------

// Add user's settings to the game board. 
function updateSettings() {
    // get user settings from local storage
    const hintSetting = localStorage.getItem("hintSetting");
    const shuffleSetting = localStorage.getItem("shuffleSetting");
    const slideSetting = localStorage.getItem("slideSetting");
    const timerSetting = localStorage.getItem("timerSetting");
    const undoSetting = localStorage.getItem("undoSetting");

    const toggle = document.getElementById('hint-group');
    // In localStorage hintSetting is probably being saved as a string and not bool.
    toggle.checked = (hintSetting === true || hintSetting === 'true');

    if (shuffleSetting == 1) {
        document.getElementById("shuffle-count").textContent = `${shuffleSetting} Shuffle`;
    } else {
        document.getElementById("shuffle-count").textContent = `${shuffleSetting} Shuffles`;
    }
    if (slideSetting == 1) {
        document.getElementById("slide-count").textContent = `${slideSetting} Slide`;
    } else {
        document.getElementById("slide-count").textContent = `${slideSetting} Slides`;
    }
    if (undoSetting == 1) {
        document.getElementById("undo-count").textContent = `${undoSetting} Undo`;
    } else {
        document.getElementById("undo-count").textContent = `${undoSetting} Undos`;
    }
}

// Build the game tiles.
//  - This function builds an array of Tile objects. These are the game pieces. 
//  - There are a total of 90 tiles in the game. 
//  - 81 of them are colored and numbered, and 9 of them are blank.
//  - The tiles are created in order but then shuffled before being dealt.
function buildGameTiles(testing) {
    let tiles = [];
    let tileIndex = 0;

    if (!testing) {
        // Add colored tiles...
        for (let i = 0; i < con.setColors.length; i++) { // assign the tile color...
            for (let j = 0; j < con.numOfSets; j++) { // ...for each set
                for (let x = 0; x < con.numColsOnBoard; x++) { // assign the tile value
                    let tileObj = new Tile(con.setColors[i], x+1, con.cellState.none, con.setImages[tileIndex]);
                    tiles.push(tileObj);
                    tileIndex++;
                }
            }
        }
        // Add blank tiles...
        for (let y = 0; y < con.numColsOnBoard; y++) { // add the blank tiles
            let tileObj = new Tile(con.blankTileBackground, con.blankTileValue, con.cellState.none, con.blankImage);
            tiles.push(tileObj);
        }

        // Shuffle the tiles and then build the game board and deal the tiles.
        if (tiles.length !== con.numColsOnBoard * con.numRowsOnBoard) {
            console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
            return;
        } else {
            if (!testing) {
                buildGameBoard(shuffleGameTiles(tiles));
            }
            else { buildGameBoard(tiles);
            }
        }
    }
    else { buildTestTiles(); 
    }
}

// ===============================================
//  TEST DATA
// ===============================================
function buildTestTiles() {
    "../../assets/tiles/tile-green-1.jpg";
    let tiles0 = new Tile("#0086bb", 1, 0, "../../assets/tiles/tile-green-1.jpg");
    let tiles1 = new Tile("#0086bb", 2, 0, "../../assets/tiles/tile-green-2.jpg");
    let tiles2 = new Tile("#0086bb", 3, 0, "../../assets/tiles/tile-green-3.jpg");
    let tiles3 = new Tile("#0086bb", 4, 0, "../../assets/tiles/tile-green-4.jpg");
    let tiles4 = new Tile("#ffffff", 5, 0, "../../assets/tiles/tile-green-5.jpg");
    let tiles5 = new Tile("#0086bb", 6, 0, "../../assets/tiles/tile-green-6.jpg");
    let tiles6 = new Tile("#0086bb", 7, 0, "../../assets/tiles/tile-green-7.jpg");
    let tiles7 = new Tile("#0086bb", 8, 0, "../../assets/tiles/tile-green-8.jpg");
    let tiles8 = new Tile("#0086bb", 9, 0, "../../assets/tiles/tile-green-9.jpg");
    let tiles = [];

    for (let i = 0; i < con.numRowsOnBoard; i++) {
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
    if (tiles.length !== con.numColsOnBoard * con.numRowsOnBoard) {
        console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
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
    let tilesIndex = 0;
    let draggedImage = null;
    let targetImage = null;
    // ---------------------------------------------------------------------------------
    // if the game pieces were created correctly, proceed with building the game board.
    // ---------------------------------------------------------------------------------
    if (tiles.length == con.numColsOnBoard * con.numRowsOnBoard) {
        for (let r = 0; r < con.numRowsOnBoard; r++) {
            unlockTile();   // initialize the lock flags

            let tr = document.createElement("tr");

            for (let c = 0; c < con.numColsOnBoard; c++) {
                let td = document.createElement("td");
                td.dataset.row = r;
                td.dataset.col = c;
                td.dataset.index = tilesIndex;
                td.textContent = tiles[tilesIndex].value;
                
                // If the tile is NOT blank...
                if (tiles[tilesIndex].value != con.blankTileValue) {

                    // Check for locks --------------------------
                    //   - If the tile value falls into sequence to the previous tile...
                    if ((c+1) == tiles[tilesIndex].value) {
                        if (c == 0) { 
                            lockTile(td, tiles[tilesIndex]);
                        }
                        else {
                            // ...AND the tile color matches the previous tile... lock the tile.
                            if ((previousCellLocked) && (tiles[tilesIndex].color == previousColor)) {
                                lockTile(td, tiles[tilesIndex]);
                            }
                            // ...otherwise, the lock ends.
                            else { unlockTile();
                            }
                        }
                    }
                    else { unlockTile();
                    }
                }

                let html = `<img class="image--tile" data-img="${tilesIndex}" id="${dropZone}" src="${tiles[tilesIndex].asset}" draggable="${!previousCellLocked}" alt="Game Tile">`;
                console.log("html = " + html);
                td.innerHTML = html;
                tr.appendChild(td);
                tilesIndex++;
            }
            fragment.appendChild(tr);
        }
        table.appendChild(fragment);

        // LISTEN: Click
        // - If a cell is clicked, highlight it.
        table.addEventListener("click", (e) => {
            const cell = e.target.closest("td");
            if (!cell || cell.classList.contains("locked")) {
                return;
            } else {
                processCellClick(cell, tiles);
            }
        });
        // - If image is dragged
        table.addEventListener("dragstart", (e) => {
            if (e.target.tagName === 'IMG') {
                draggedImage = e.target;
                console.log("dragged image = " + draggedImage.dataset.img);
            }
        });
        // - If image is dragged over
        table.addEventListener("dragover", (e) => {
            e.preventDefault();
        });
        // - If image is dropped
        table.addEventListener("drop", (e) => {
            e.preventDefault();
            if (e.target.tagName === 'IMG') {
                targetImage = e.target;
                if (targetImage.id == con.zoneIs.drop) {
                    console.log("drop location = " + targetImage.dataset.img);
                    // switchTiles(draggedImage, targetImage) {
                    //  let i = targetImage.dataset.index;
                    //  let j = draggedImage.dataset.index;
                    //  let temp = tiles[j];
                    //  tiles[j] = tiles[i];
                    //  tiles[i] = temp;
                }
            }
        });
    // ... else build-game-tiles() FAILED.
    } else {
        console.error("Error:buildGameBoard: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
        return;
    }
}

// EVENT: Cell Clicked
//  - This function is called when a cell is clicked. 
//  - Selected tiles get a colored border. 
//  - Only one tile can be selected at a time. 
function processCellClick(cell, tiles) {
    const index = cell.dataset.index;
    const tile = tiles[index];

    // If the tile is already selected, deselect it.
    if (tile.state === con.cellState.selected) {
        tile.state = con.cellState.none;
        undoTileHighlight(cell);
        selectedTileIndex = -1; // Reset the selected tile index
    } 
    else {
        // if another tile on the board is already selected, deselect it first.
        if (selectedTileIndex !== -1) {
            tiles[selectedTileIndex].state = con.cellState.none;
            const previousCell = table.querySelector(`td[data-index="${selectedTileIndex}"]`);
            undoTileHighlight(previousCell);
            selectedTileIndex = -1; // Reset the selected tile index
        }
        tile.state = con.cellState.selected;
        highlightTile(cell, "#ffbf00");
        selectedTileIndex = index; // Update the selected tile index
    }
}

// Lock a tile in place
//  - A tile is locked when it is placed correctly in sequence. 
function lockTile(cell, tile) {
    highlightTile(cell, con.borderColor.locked);
    cell.classList.add("locked");
    cell.style.cursor = "not-allowed";
    tile.state = con.cellState.locked;
    dropZone = con.zoneIs.doNotDrop;
    previousCellLocked = true;
    previousColor = tile.color;
}

function unlockTile() {
    previousCellLocked = false;
    previousColor = "no color";
    dropZone = con.zoneIs.drop;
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