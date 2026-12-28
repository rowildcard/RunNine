const difficultyLevel = Object.freeze({
    easy: "easy",
    medium: "medium",
    hard: "hard"
});

const easy = 0;
const normal = 1;
const hard = 2;

const hintOptions = [true, true, false];
const shuffleOptions = [3, 2, 1];
const slideOptions = [5, 2, 1];
const timerOptions = [60, 30, 15];
const undoOptions = [10, 5, 2];

// -------------------------------------------
// Iinitialize the Settings on the Home Page
// -------------------------------------------
// Hints
document.getElementById("hints-status").textContent = `On`;

// Shuffles
let element = document.getElementById("easy-shuffle-input");
element.value = shuffleOptions[easy];
element = document.getElementById("normal-shuffle-input");
element.value = shuffleOptions[normal];
element = document.getElementById("hard-shuffle-input");
element.value = shuffleOptions[hard];

document.getElementById("easy-shuffle-label").textContent = `${shuffleOptions[easy]} shuffles, max`;
document.getElementById("normal-shuffle-label").textContent = `${shuffleOptions[normal]} shuffles, max`;
document.getElementById("hard-shuffle-label").textContent = `${shuffleOptions[hard]} shuffle, max`;

// Slides
document.getElementById("easy-slide-input").value = slideOptions[easy];
document.getElementById("normal-slide-input").value = slideOptions[normal];
document.getElementById("hard-slide-input").value = slideOptions[hard];

document.getElementById("easy-slide-label").textContent = `${slideOptions[easy]} slides, max`; 
document.getElementById("normal-slide-label").textContent = `${slideOptions[normal]} slides, max`;
document.getElementById("hard-slide-label").textContent = `${slideOptions[hard]} slide, max`;

// Timer
document.getElementById("easy-timer-input").value = timerOptions[easy];
document.getElementById("normal-timer-input").value = timerOptions[normal];
document.getElementById("hard-timer-input").value = timerOptions[hard];

document.getElementById("easy-timer-label").textContent = `${timerOptions[easy]}-minute time limit`;
document.getElementById("normal-timer-label").textContent = `${timerOptions[normal]}-minute time limit`;
document.getElementById("hard-timer-label").textContent = `${timerOptions[hard]}-minute time limit`;

// Undos
document.getElementById("easy-undo-input").value = undoOptions[easy];
document.getElementById("normal-undo-input").value = undoOptions[normal];
document.getElementById("hard-undo-input").value = undoOptions[hard];

document.getElementById("easy-undo-label").textContent = `${undoOptions[easy]} undos, max`;
document.getElementById("normal-undo-label").textContent = `${undoOptions[normal]} undos, max`;
document.getElementById("hard-undo-label").textContent = `${undoOptions[hard]} undos, max`; 

// EVENT: Start button
//   - get the player's game settings
//   - open the game board
//
document.getElementById("start-button").addEventListener("click", (e) => {
    e.preventDefault();

    // Get the user's selections
    const toggle = document.getElementById('hint-group');
    const hintSetting = toggle.checked;
    const shuffleChoice = document.querySelector('input[name="shuffle-group"]:checked')?.value;
    const slideChoice = document.querySelector('input[name="slide-group"]:checked')?.value;
    const timerChoice = document.querySelector('input[name="timer-group"]:checked')?.value;
    const undoChoice = document.querySelector('input[name="undo-group"]:checked')?.value;

    // Save the user's choices to sessionStorage
    sessionStorage.setItem("hintSetting", hintSetting);
    sessionStorage.setItem("shuffleSetting", shuffleChoice);
    sessionStorage.setItem("slideSetting", slideChoice);
    sessionStorage.setItem("timerSetting", timerChoice);
    sessionStorage.setItem("undoSetting", undoChoice);

    // Build the game board page
    window.location.replace('./src/events/build-game/build-game-board.html');
});