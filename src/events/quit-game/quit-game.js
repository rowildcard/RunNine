function quitGame() {
    // alert the user all progress will be lost and ask if they want to quit the game.
    const quitGame = confirm("Are you sure you want to quit the game? All progress will be lost.");
    if (quitGame) {
        // If the user confirms, redirect to the home page.
        window.location.replace("../../../index.html");
    }
}