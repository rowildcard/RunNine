const table = document.getElementById("table-container");
const fragment = document.createDocumentFragment();

const boardRows = 10;
const boardCols = 9;
const setColors = ["f9633b", "6b8f3a", "0086bb"];
const tileSelected = 0;
const tileHinted = 1;
const tileLocked = 2;
var tileValue = 0;

// --------------------
// 1.1 Build a table
// --------------------
for (let r = 0; r < boardRows; r++) {
    // Blank row between each row of cells
    const tr = document.createElement("tr");
    fragment.appendChild(tr);

    console.log("Cols = " + boardCols);
    for (let c = 0; c < boardCols; c++) {
        const td = document.createElement("td");
        td.dataset.row = r;
        td.dataset.col = c;
        tileValue =  r * (boardRows - 1) + c;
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