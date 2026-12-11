export const numColsOnBoard = 9;    // also the number of blank tiles in the game
export const numRowsOnBoard = 10;

// All about the game pieces -----
//
export const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
export const numSequencesInSet = 3;
export const setTileBackground = "#ffffff";
export const blankTileBackground = "#ede5d5";
export const blankTileValue = -1;

export const cellState = Object.freeze({
    none: 0,
    hint: 1,
    locked: 2,
    selected: 3
});

export const validStates = new Set(Object.values(cellState));

// All about EVENTS -----
//
export const borderColor = Object.freeze({
    deselected: "#cccccc",
    selected: "#ffbf00", 
    hint: "#b4c997",
    locked: "#005249"
});

export const moveInProgress = false;   // Is a tile currently selected. 