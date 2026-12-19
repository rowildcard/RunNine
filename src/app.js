import { settings } from './events/obj-settings.js';

console.log("---> app.js");

const difficultyLevel = Object.freeze({
    easy: "easy",
    medium: "medium",
    hard: "hard"
});

let difficulty = localStorage.getItem('difficulty');
let showHints = true;

class GameSettings {
    constructor(showHints, numOfShuffles, numOfSlides, timerLimit, numOfUndos) {
        this.showHints = showHints;
        this.numOfShuffles = numOfShuffles;
        this.numOfSlides = numOfSlides;
        this.timerLimit = timerLimit;
        this.numOfUndos = numOfUndos;
    }
}

const easySettings = new GameSettings(true, 3, 5, 60, 10);
const normalSettings = new GameSettings(true, 2, 2, 30, 5);
const hardSettings = new GameSettings(false, 1, 1, 15, 2);
let customSettings = normalSettings;

// Hints
document.getElementById("hints-status").textContent = `On`;

// Shuffles
document.getElementById("easy-shuffles").textContent = `${easySettings.numOfShuffles} shuffles, max`;
document.getElementById("normal-shuffles").textContent = `${normalSettings.numOfShuffles} shuffles, max`;
document.getElementById("hard-shuffles").textContent = `${hardSettings.numOfShuffles} shuffle, max`;

// Slides
document.getElementById("easy-slides").textContent = `${easySettings.numOfSlides} slides, max`; 
document.getElementById("normal-slides").textContent = `${normalSettings.numOfSlides} slides, max`;
document.getElementById("hard-slides").textContent = `${hardSettings.numOfSlides} slide, max`;

// Timer
document.getElementById("easy-timer").textContent = `${easySettings.timerLimit}-minute time limit`;
document.getElementById("normal-timer").textContent = `${normalSettings.timerLimit}-minute time limit`;
document.getElementById("hard-timer").textContent = `${hardSettings.timerLimit}-minute time limit`;

// Undos
document.getElementById("easy-undos").textContent = `${easySettings.numOfUndos} undos, max`;
document.getElementById("normal-undos").textContent = `${normalSettings.numOfUndos} undos, max`;
document.getElementById("hard-undos").textContent = `${hardSettings.numOfUndos} undos, max`; 

//
// EVENT: Start button
//
document.getElementById("start-button").addEventListener("click", (e) => {
    e.preventDefault();

    // settings.userHintSetting = document.querySelector('input[name="shuffle-group"]:checked')?.value;
    settings.userHintSetting = true;
    settings.userShuffleSetting = document.querySelector('input[name="shuffle-group"]:checked')?.value;
    settings.userSlideSetting = document.querySelector('input[name="slide-group"]:checked')?.value;
    settings.userTimerSetting = document.querySelector('input[name="timer-group"]:checked')?.value;
    settings.userUndoSetting = document.querySelector('input[name="undo-group"]:checked')?.value;

    console.log("shuffle selected = " + settings.userShuffleSetting);
    console.log("shuffle selected = " + settings.userSlideSetting);
    console.log("shuffle selected = " + settings.userTimerSetting);
    console.log("shuffle selected = " + settings.userUndoSetting);

    // 4. replace page with build-game-board.html
});

