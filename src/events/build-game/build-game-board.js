import Tile from '../class-tile.js';
import * as con from '../constants.js';

// Used to build the game board table.
const fragment = document.createDocumentFragment();
const table = document.getElementById("table-container");

// get User Settings
let hintSetting = sessionStorage.getItem("hintSetting");
let shuffleSetting = sessionStorage.getItem("shuffleSetting");
let slideSetting = sessionStorage.getItem("slideSetting");
let timerSetting = sessionStorage.getItem("timerSetting");
let undoSetting = sessionStorage.getItem("undoSetting");
let toggle = document.getElementById('hint-group');
    // In sessionStorage hintSetting is probably being saved as a string and not bool.
    toggle.checked = (hintSetting === true || hintSetting === 'true');

// Tile actions and states.
let noTileSelected = -1;
let selectedTileIndex = noTileSelected;    // no tile is currently selected
let previousCellLocked = false;
let previousColor = "#000000";
let blankTileIndexes = [];
let hintIndexes = [];
let dropZone = con.zoneIs.drop;

// TODO: a temporary parameter to build the game with test data instead of a random deal.
let useTestData = false;

// ==========================================================

buildTheGame();

// Steps for setting up the game board:
// 1. buildGameTiles()
//    i. shuffleGameTiles()
// 2. findAllBlankTileIndexes()
// 3. buildGameBoard()
//    i. updateSettings()
// 
// EVENTS -------------------
// Click tile           onClick(processTileClick(cell, tiles))
// Drag Start tile      TODO
// Drag Over tile       TODO
// Drop tile            TODO
//
// HELPERS ------------------
// int[] = findHints (selectedIndex, selectedRow, selectedCol, tiles)
// int[] = searchForTile (color, value, tiles)
//         highlightTile (cell)
//         undoTileHighlight (cell)
//         lockTile (cell, tile)
//         unlockTile()
// ==========================================================
//

// METHODS --------------------------------------------------

// Build the game.
function buildTheGame() {
    let tiles = [];

    tiles = buildGameTiles(useTestData);
    blankTileIndexes = findAllblankTileIndexes(tiles);
    buildGameBoard(tiles);
}

// Build the game tiles
//  - This function builds an array of Tile objects. These are the game pieces. 
//  - There are a total of 90 tiles in the game. 
//  - 81 of them are colored and numbered; 9 of them are blank.
//  - The tiles are created in order but are shuffled at the end of the function.
//  - There is a temporary flag, "testing", that uses test data during development.
function buildGameTiles(testing) {
    let tiles = [];
    let tileIndex = 0;

    if (!testing) {
        // Add colored tiles...
        for (let i = 0; i < con.setColors.length; i++) {    // assign the tile color...
            for (let j = 0; j < con.numOfSets; j++) {       // ...for each set
                for (let x = 0; x < con.numColsOnBoard; x++) {      // assign the tile value
                    let tileObj = new Tile(con.setColors[i], x+1, con.cellState.none, con.setImages[tileIndex]);
                    tiles.push(tileObj);
                    tileIndex++;
                }
            }
        }
        // Add blank tiles...
        for (let y = 0; y < con.numColsOnBoard; y++) {      // add the blank tiles
            let tileObj = new Tile(con.blankTileBackground, con.blankTileValue, con.cellState.none, con.blankImage);
            tiles.push(tileObj);
        }

        // Shuffle the tiles and then build the game board.
        if (tiles.length == con.numColsOnBoard * con.numRowsOnBoard) {
            if (!testing) {
                return(shuffleGameTiles(tiles));
            }
            else { 
                return(tiles);
            }
        // The game tiles were not build correctly.
        } else {
            console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
            return;
        }
    }
    else { buildTestTiles(); 
    }
    return(tiles);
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
    let tiles4 = new Tile("#0086bb", 5, 0, "../../assets/tiles/tile-green-5.jpg");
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

    if (tiles.length == con.numColsOnBoard * con.numRowsOnBoard) {
        buildGameBoard(tiles);
    } else {
        console.error("Error:buildGameTiles: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
        return;
    }
}

// Shuffle game tiles
// - Shuffles the tiles array so the game board is different each game.
function shuffleGameTiles(tiles) {

    for (let x = 0; x < 5; x++) {       // Shuffle the tiles multiple times for better randomness.
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
    }
    return tiles;
}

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

        // --------------------------------------------------
        // 1. Update action buttons with player's settings.
        // --------------------------------------------------
        // - There are special actions a player can use in the game. 
        // - On the home screen the player can determine the max num of each they can use.
        // - The special action buttons on the game board show how many the player has. 
        // let shuffleButton = document.getElementById("shuffle-count-button");
        // let slideButton = document.getElementById("slide-count-button");
        // let undoButton = document.getElementById("undo-count-button");
        let shuffleButton = document.getElementById("shuffle-button");
        let slideButton = document.getElementById("slide-button");
        let undoButton = document.getElementById("undo-button");
        let clearButton = document.getElementById("clear-button");
        let quitButton = document.getElementById("quit-button");

        updateShuffleButtonCount(shuffleButton);
        updateSlideButtonCount(slideButton);
        updateUndoButtonCount(undoButton);

        document.getElementById("timer-widget").textContent = `${timerSetting} min`;

        // LISTEN: Shuffle button
        shuffleButton.addEventListener("click", (e) => {
            shuffleTiles();
        });

        // LISTEN: Slide button
        slideButton.addEventListener("click", (e) => {
            slideTiles();
        });

        // LISTEN: Undo button
        undoButton.addEventListener("click", (e) => {
            undoLastMove();
        });

        // LISTEN: Clear button
        clearButton.addEventListener("click", (e) => {
            clearAllHighlights();
        });

        // LISTEN: Quit Button
        quitButton.addEventListener("click", (e) => {
            quitGame();
        });

        // --------------------------------------------------
        // 2. Build the game board and 'deal' the tiles.
        // --------------------------------------------------
        for (let r = 0; r < con.numRowsOnBoard; r++) {
            unlockTile();   // Reset the lock flags.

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
                            // ...AND the tile color matches the previous tile... then lock the tile.
                            if ((previousCellLocked) && (tiles[tilesIndex].color == previousColor)) {
                                lockTile(td, tiles[tilesIndex]);
                            }
                            // ...otherwise, the lock ends.
                            else { 
                                unlockTile();
                            }
                        }
                    }
                    // ... otherwise, the lock ends.
                    else { 
                        unlockTile();
                    }
                }

                // Build the <img> tag with the image's:
                // data-image = tiles index
                // id         = indicates this tile is a drop zone
                // draggable  = if the cell is locked it is not draggable
                let html = `<img class="image--tile" data-img="${tilesIndex}" id="${dropZone}" src="${tiles[tilesIndex].asset}" draggable="${!previousCellLocked}" alt="Game Tile">`;
                td.innerHTML = html;
                tr.appendChild(td);
                tilesIndex++;
            }
            fragment.appendChild(tr);
        }
        table.appendChild(fragment);

        // LISTEN: Click
        // - If a tile is clicked, highlight it.
        table.addEventListener("click", (e) => {
            const cell = e.target.closest("td");
            if (!cell || cell.classList.contains("locked")) {
                return;
            } else {
                processTileClick(cell, tiles);
            }
        });
        // LISTEN: Dragstart
        // - The player has started dragging a tile.
        table.addEventListener("dragstart", (e) => {
            if (e.target.tagName === 'IMG') {
                draggedImage = e.target;
                console.log("dragged image = " + draggedImage.dataset.img);
            }
        });
        // LISTEN: Dragover
        // - The player has dragged a tile over a drop zone.
        table.addEventListener("dragover", (e) => {
            e.preventDefault();
        });
        // LISTEN: Drop
        // - The player has dropped the dragged tile.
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

    // ...otherwise building the game tiles object failed.
    } else {
        console.error("Error:buildGameBoard: The number of tiles does not match the number of cells on the board. Length of tiles: " + tiles.length + ", expected: " + (con.numColsOnBoard * con.numRowsOnBoard));
        return;
    }
}

// EVENT: Cell Clicked
//  - Find the possible moves for the tile selected.
//     - If Hints are on, highlight the possible moves.
//  - When a tile is clicked it is 'selected'.
//  - Cell is the <td> element that contains the tile.
//  - Cell of the selected tile gets a border highlight. 
//  - Only one tile can be selected at a time. 
function processTileClick(cell, tiles) {
    const index = cell.dataset.index;
    const tile = tiles[index];

    // If the tile is already selected, deselect it.
    if (tile.state === con.cellState.selected) {
        tile.state = con.cellState.none;
        undoTileHighlight(cell);
        selectedTileIndex = noTileSelected; // Reset the selected tile index
    } 
    else {
        // if another tile on the board is already selected, deselect it first.
        if (selectedTileIndex !== noTileSelected) {
            tiles[selectedTileIndex].state = con.cellState.none;
            const previousCell = table.querySelector(`td[data-index="${selectedTileIndex}"]`);
            undoTileHighlight(previousCell);
            selectedTileIndex = noTileSelected; // Reset the selected tile index
        }
        // Highlight the cell for the selected tile.
        tile.state = con.cellState.selected;
        highlightTile(cell, con.borderColor.selected);
        selectedTileIndex = index; // Update the selected tile index.
    }

    // Before looking for hints for the selected tile, remove highlights for any prior hints. 
    for (const i of hintIndexes) {
        const cell = table.querySelector(`td[data-index="${i}"]`);
        undoTileHighlight(cell);
    }
    // Get hints.
    hintIndexes  = findHintIndexes(Number(cell.dataset.index), Number(cell.dataset.col), tiles);

    // Highlight the hints.
    if (hintIndexes.length > 0) {
        console.log("there are hints");
        for (const i of hintIndexes) {
            const cell = table.querySelector(`td[data-index="${i}"]`);
            highlightTile(cell, con.borderColor.hint);
        }
    } else {
        console.log("THERE ARE NO HINTS for value = " + tile.value);
    }
}

// EVENT: Shuffle button clicked
function shuffleTiles(tiles) {
    shuffleSetting--;
    let shuffleButton = document.getElementById("shuffle-button");
    updateShuffleButtonCount(shuffleButton);
    if (shuffleSetting == 0) {
        shuffleButton.disabled = true;
    }
}

// EVENT: Slide button clicked
function slideTiles(tiles) {
    slideSetting--;
    let slideButton = document.getElementById("slide-button");
    updateSlideButtonCount(slideButton);
    if (slideSetting == 0) {
        slideButton.disabled = true;
    }
}

// EVENT: Undo button clicked
function undoLastMove(undo, tiles) {
    undoSetting--;
    let undoButton = document.getElementById("undo-button");
    updateUndoButtonCount(undoButton);
    if (undoSetting == 0) {
        undoButton.disabled = true;
    }
}

// EVENT: Clear all highlights
function clearAllHighlights() {
    const r = confirm("Clear all highlights.");
}

// EVENT: Quit the game
function quitGame() {
    const r = confirm("Are you sure you want to quit the game? All progress will be lost.");
    if (quitGame) {
        // If the user confirms, redirect to the home page.
        window.location.replace("../../../index.html");
    }
}

// UTILITY: Update count on Shuffle button.
function updateShuffleButtonCount(buttonElement) {
    // If the number of shuffles is = 1
    if (shuffleSetting == 1) {
        // ... use the singular text, "Shuffle" on the button. 
        buttonElement.innerText = `${shuffleSetting} Shuffle`;
    } else {
        // ... otherwise use the plural form, "Shuffles".
        buttonElement.innerText = `${shuffleSetting} Shuffles`;
    }
}
// UTILITY: Update count on Slide button.
function updateSlideButtonCount(buttonElement) {
    if (slideSetting == 1) {
        buttonElement.textContent = `${slideSetting} Slide`;
    } else {
        buttonElement.textContent = `${slideSetting} Slides`;
    }
}
// UTILITY: Update count on Undo button.
function updateUndoButtonCount(buttonElement) {
    if (undoSetting == 1) {
        buttonElement.textContent = `${undoSetting} Undo`;
    } else {
        buttonElement.textContent = `${undoSetting} Undos`;
    }
}
// UTILITY: Find hints for a selected tile.
// - If a blank tile is selected, hints include "What tiles can move here?"
// - If a valued tile is selected, hints include "Where can this tile move to?"
function findHintIndexes(selectedIndex, selectedCol, tiles) {
    let leftTile = null;
    let hintTileIndexes = [];
    const selectedTileValue = tiles[selectedIndex].value;
    const selectedTileColor = tiles[selectedIndex].color;
    const colOneTileIndexes = con.columnIndexes[0];

    // If the selected tile is blank...
    if (selectedTileValue == con.blankTileValue) {

        // ... find all the tiles that can move into this blank spot.
        if (selectedCol == 0) {
            // If the first cell in a row is blank, any color tile of value 1 can move there.
            hintTileIndexes = searchForTile(con.anyColor, 1, tiles);
        } else {
            leftTile = tiles[selectedIndex - 1];
            hintTileIndexes = searchForTile(leftTile.color, leftTile.value + 1, tiles);
        }
    }
    // ...the selected tile is not blank.
    else {
        if (selectedTileValue == 1) {
            // See if there are any blank tiles in column 1.
            for (const blankIndex of blankTileIndexes) {
                for (const colOneIndex of colOneTileIndexes) {
                    if (blankIndex == colOneIndex) {
                        hintTileIndexes.push(blankIndex);
                    }
                };
            };
        } 
        else {
            // Find all the tiles of the same color with a value that comes BEFORE the selected tile. 
            let possibleTileIndexes = searchForTile(selectedTileColor, tiles[selectedIndex].value - 1, tiles);
            for (const possibleIndex of possibleTileIndexes) {
                // Is there a blank to the right of a possible tile where the selected tile can move to?
                if ((blankTileIndexes.includes(possibleIndex + 1)) && (!colOneTileIndexes.includes(possibleIndex + 1))) {
                    hintTileIndexes.push(possibleIndex + 1);
                }
            }
        }
    }
    return hintTileIndexes;
}
// UTILITY: Search for a tile
//   - Search for tile(s) on the board with a given color and value.
function searchForTile(color, value, tiles) {
    let fountTileIndexes = [];

    tiles.forEach((tile, index) => {
        if ( ((tile.color == color) || (color == con.anyColor)) && (tile.value == value) && (tile.state != con.cellState.locked)) {
            fountTileIndexes.push(index);
        };
    });
    return fountTileIndexes;
}
// UTILITY: Highlight a table cell.
//  - Change the border color of 'cell' to the 'highlightColor'. 
function highlightTile(cell, highlightColor) {
    cell.style.boxShadow = "inset 0 0 0 6px " + highlightColor;
}
// UTILITY: Remove the highlight from a table cell.
function undoTileHighlight(cell) {
    cell.style.boxShadow = "none";
}
// UTILITY: Lock a tile in place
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
// UTILITY: Unlock a tile
function unlockTile() {
    previousCellLocked = false;
    previousColor = "no color";
    dropZone = con.zoneIs.drop;
}
// UTILITY: Given a tile's index find its row and column.
function getRowCol(index) {
    let row = Math.trunc(index + con.numColsOnBoard)/con.numRowsOnBoard;
    rowColPairIndexes.push(row);
    let col = index - (row * con.numColsOnBoard);
    rowColPairIndexes.push(col);
    return rowColPairIndexes;
}
// UTILITY: Given the row and column, return the table index
function getIndexFromRowCol(r, c) {
    return(r * (con.numRowsOnBoard - 1) + c);
}
// UTILITY: Find all the blank tiles on the board.
//   - Return an array of the index location on the game board.
function findAllblankTileIndexes(tiles) {
    let blankIndexes = [];

    for (let i = 0; i < tiles.length; i++) {
        if (tiles[i].value == con.blankTileValue) {
            blankIndexes.push(i);
        }
    }
    return(blankIndexes);
}