const table = document.getElementById("table-container");
const size = 10;
const fragment = document.createDocumentFragment();

// // Dynamic color settings
// const colorSets = ["#00838f", "#f9633b", "#6b8f3a"]; // teal, orange, green
// const colorOfTile = "#f4f9ff";   // white
// const colorOfBlank = "#ded5c3";  // vanilla
// const colorOfHint = "#8cacd3";     // light blue
// const colorOfLocked = "#2f3e86";   // dark blue
// const colorOfSelected = "#ffbf00"; // gold

// --------------------
// 1.1 Build a table
// --------------------
for (let r = 0; r < size; r++) {
    // Blank row between each row of cells
    const tr0 = document.createElement("tr");
    fragment.appendChild(tr0);

    const tr = document.createElement("tr");

    for (let c = 0; c < size; c++) {
        const td = document.createElement("td");
        td.dataset.row = r;
        td.dataset.col = c;
        td.textContent = `${r},${c}`; // Optional visual label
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