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
document.getElementById("hard-shuffles").textContent = `${hardSettings.numOfShuffles} shuffles, max`;

// Slides
document.getElementById("easy-slides").textContent = `${easySettings.numOfSlides} slides, max`; 
document.getElementById("normal-slides").textContent = `${normalSettings.numOfSlides} slides, max`;
document.getElementById("hard-slides").textContent = `${hardSettings.numOfSlides} slides, max`;

// Timer
document.getElementById("easy-timer").textContent = `${easySettings.timerLimit} minutes time limit`;
document.getElementById("normal-timer").textContent = `${normalSettings.timerLimit} minutes time limit`;
document.getElementById("hard-timer").textContent = `${hardSettings.timerLimit} minutes time limit`;

// Undos
document.getElementById("easy-undos").textContent = `${easySettings.numOfUndos} undos, max`;
document.getElementById("normal-undos").textContent = `${normalSettings.numOfUndos} undos, max`;
document.getElementById("hard-undos").textContent = `${hardSettings.numOfUndos} undos, max`; 