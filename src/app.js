import { settings } from './events/obj-settings.js';

const difficultyLevel = Object.freeze({
    easy: "easy",
    medium: "medium",
    hard: "hard"
});

const easyIndex = 0;
const normalIndex = 1;
const hardIndex = 2;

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
let e = document.getElementById("easy-shuffle-input");
e.value = shuffleOptions[easyIndex];
e = document.getElementById("normal-shuffle-input");
e.value = shuffleOptions[normalIndex];
e = document.getElementById("hard-shuffle-input");
e.value = shuffleOptions[hardIndex];

document.getElementById("easy-shuffle-label").textContent = `${shuffleOptions[easyIndex]} shuffles, max`;
document.getElementById("normal-shuffle-label").textContent = `${shuffleOptions[normalIndex]} shuffles, max`;
document.getElementById("hard-shuffle-label").textContent = `${shuffleOptions[hardIndex]} shuffle, max`;

// Slides
document.getElementById("easy-slide-input").value = slideOptions[easyIndex];
document.getElementById("normal-slide-input").value = slideOptions[normalIndex];
document.getElementById("hard-slide-input").value = slideOptions[hardIndex];

document.getElementById("easy-slide-label").textContent = `${slideOptions[easyIndex]} slides, max`; 
document.getElementById("normal-slide-label").textContent = `${slideOptions[normalIndex]} slides, max`;
document.getElementById("hard-slide-label").textContent = `${slideOptions[hardIndex]} slide, max`;

// Timer
document.getElementById("easy-timer-input").value = timerOptions[easyIndex];
document.getElementById("normal-timer-input").value = timerOptions[normalIndex];
document.getElementById("hard-timer-input").value = timerOptions[hardIndex];

document.getElementById("easy-timer-label").textContent = `${timerOptions[easyIndex]}-minute time limit`;
document.getElementById("normal-timer-label").textContent = `${timerOptions[normalIndex]}-minute time limit`;
document.getElementById("hard-timer-label").textContent = `${timerOptions[hardIndex]}-minute time limit`;

// Undos
document.getElementById("easy-undo-input").value = undoOptions[easyIndex];
document.getElementById("normal-undo-input").value = undoOptions[normalIndex];
document.getElementById("hard-undo-input").value = undoOptions[hardIndex];

document.getElementById("easy-undo-label").textContent = `${undoOptions[easyIndex]} undos, max`;
document.getElementById("normal-undo-label").textContent = `${undoOptions[normalIndex]} undos, max`;
document.getElementById("hard-undo-label").textContent = `${undoOptions[hardIndex]} undos, max`; 

//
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

    // Save the user's choices to localStorage
    localStorage.setItem("hintSetting", hintSetting);
    localStorage.setItem("shuffleSetting", shuffleChoice);
    localStorage.setItem("slideSetting", slideChoice);
    localStorage.setItem("timerSetting", timerChoice);
    localStorage.setItem("undoSetting", undoChoice);

    // Build the game board page
    window.location.replace('./src/events/build-game/build-game-board.html');
});