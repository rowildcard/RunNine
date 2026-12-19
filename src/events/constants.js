// All about Settings -----
// export let userHintSettings = normalSettings;
// export let userShuffleSetting = normalSettings;
// export let userSlideSetting = normalSettings;
// export let userTimerSetting = normalSettings;
// export let userUndoSetting = normalSettings;

//
// All about the game board -----
//
export const numColsOnBoard = 9;    // also the number of blank tiles in the game
export const numRowsOnBoard = 10;
//
// All about the game pieces -----
//
export const setColors = ["#f9633b", "#6b8f3a", "#0086bb"];
export const numOfSets = 3;
export const numSequencesInSet = 3;
export const blankTileValue = -1;

export const cellState = Object.freeze({
    none: 0,
    hint: 1,
    locked: 2,
    selected: 3
});
export const validStates = new Set(Object.values(cellState));

//
// All about EVENTS -----
//
export const borderColor = Object.freeze({
    deselected: "#cccccc",
    selected: "#ffbf00", 
    hint: "#b4c997",
    locked: "#005249"
});

// Drag and Drop setup ------
//
export const zoneIs = Object.freeze({
    drop: "drop-zone",
    doNotDrop: "do-not-drop"
});

export const dragItemId = "drag-item";
export const dropZoneId = "drop-zone";

// Tile Images
//   - Build an array containing the path to each game piece image. 
const assetsTilesPath = "../../assets/tiles/";
const setColorPath = ["tile-blue-", "tile-orange-", "tile-green-"];
export const blankImage = assetsTilesPath + "tile-blank-0.jpg";
let imageArray = []

for (let x = 0; x < numOfSets; x++) {
    for (let y = 0; y < numSequencesInSet; y++) {
        for (let z = 1; z <= numColsOnBoard; z++) {
            let pathName = assetsTilesPath + setColorPath[x] + z + ".jpg";
            imageArray.push(pathName);
        }
    }
}
//   - Also add one row of blank images.
for (let i = 0; i < numColsOnBoard; i++) {
    imageArray.push(blankImage);
}

export const setImages = imageArray;
