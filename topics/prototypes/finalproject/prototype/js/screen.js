/**
 * Word Reveal Game Prototype
 * Name: Alejandro
 *
 * Type a word and press ENTER to reveal it. Incorrect words are added to the game.
 * UI logic is in here.
 */

/**
 * Draws the background
 */
function drawBackground() {
    background("#d7eff2");
}

/**
 * Displays the remaining time
 */
function drawTimer() {
    fill("#164e63");
    textSize(16);
    textAlign(CENTER, CENTER);

    if (!timer.started) {
        text("Time: 0:40 (starts when you type)", width / 2, 40);
    } else if (timer.finished) {
        text("Time's up!", width / 2, 95);
    } else {
        let elapsed = (millis() - timer.startTime) / 1000;
        let remaining = max(0, timer.duration - floor(elapsed));

        let minutes = floor(remaining / 60);
        let seconds = remaining % 60;

        let timeText = minutes + ":" + nf(seconds, 2);

        text("Time: " + timeText, width / 2, 95);
    }
}

/**
 * Draws each word name
 */
function drawWords() {
    textAlign(CENTER, CENTER);
    textSize(19);

    // Goes through every word in the array
    for (let word of words) {
        drawWord(word, "#9bb9bd");
    }
}

/**
 * Draws the incorrect words added by the player
 */
function drawMistakes() {
    textAlign(CENTER, CENTER);
    textSize(17);

    // Goes through every mistake in the array
    for (let mistake of mistakes) {
        drawWord(mistake, "#d97757");
    }
}

/**
 * Draws an individual word
 */
function drawWord(word, hiddenColor) {
    // Hides bombs that have already exploded
    if (word.bombExploded) {
        return;
    }

    // Changes the word color depending on its state
    if (word.revealed) {
        fill("#008000");
    } else {
        fill(hiddenColor);
    }

    // Displays the word
    text(word.displayText || word.text, word.x, word.y);

    // Displays the countdown for active time bombs
    if (word.isBomb && !word.revealed && !word.bombExploded && timer.started) {

        // Calculates the remaining bomb time
        let elapsed = (millis() - word.bombStartTime) / 1000;
        let remaining = max(0, bombSettings.duration - floor(elapsed));

        // Displays the countdown below the word
        fill("#d62828");
        textSize(13);
        text("BOMB: " + remaining, word.x, word.y + 18);

        // Restores the regular text size
        textSize(19);
    }
}

/**
 * Displays the player's current input
 */
function drawTypingArea() {
    fill("#102a43");
    textSize(20);
    textAlign(CENTER, CENTER);

    if (timer.finished) {
        text("Game over!", width / 2, 650);
    } else {
        text("Type: " + typing.currentWord + "_", width / 2, 650);
    }
}

/**
 * Displays the number of words revealed
 */
function drawProgress() {
    fill("#486581");
    textSize(14);
    textAlign(CENTER, CENTER);

    // Uses the persistent progress counters from script.js
    text(
        progress.revealed + " / " + progress.total + " words revealed",
        width / 2,
        680
    );
}

/**
 * Displays the game over screen
 */
function drawGameOverScreen() {
    drawBackground();

    // Uses the persistent progress counters from script.js
    let revealedCount = progress.revealed;
    let totalWords = progress.total;

    fill("#164e63");
    textAlign(CENTER, CENTER);

    textSize(36);

    if (revealedCount === totalWords) {
        text("YOU WON! :D", width / 2, 180);
    } else {
        text("TIME'S UP! :]", width / 2, 180);
    }

    textSize(20);
    text("Your final score", width / 2, 250);

    textSize(48);
    text(revealedCount + " / " + totalWords, width / 2, 320);

    textSize(18);
    text("words revealed", width / 2, 360);

    fill("#486581");
    textSize(14);
    text("Thanks for playing! :D", width / 2, 500);

    // Draws the restart button
    push();

    rectMode(CENTER);
    fill(6, 57, 47);
    stroke(255);
    rect(width / 2, 450, 180, 50, 10);

    noStroke();
    fill(255);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("RESTART", width / 2, 450);

    pop();
}

/**
 * Displays the main menu and explains the game rules
 */
function drawMenuScreen() {

    // Background
    background("#d7eff2");

    // Game title
    fill("#164e63");
    textSize(48);
    textAlign(CENTER, CENTER);
    text("REVEAL THE WORDS", width / 2, 130);

    // Short introduction
    fill("#486581");
    textSize(19);
    text(
        "How many words can you reveal before you run out of time?",
        width / 2,
        205
    );

    // Game instructions
    fill("#164e63");
    textSize(23);
    text("INSTRUCTIONS", width / 2, 300);

    fill("#486581");
    textSize(17);

    text("1. You start the game with 40 seconds.", width / 2, 350);
    text("2. Pay attention to capital letters, spaces and hyphens!", width / 2, 385);
    text("3. Mispelled words are added onto the screen for you to guess.", width / 2, 420);
    text("4. Some revealed words give +1 or +5 seconds. Mistakes hit you with a -5 seconds", width / 2, 455);
    text("5. After some time backward words, bomb words (-5 seconds if not typed on time) and overlapping words appear.", width / 2, 485);
    

    // Start button
    push();

    rectMode(CENTER);
    fill(6, 57, 47);
    noStroke();
    rect(width / 2, 555, 200, 60, 12);

    fill(255);
    textSize(22);
    text("START GAME", width / 2, 555);

    pop();
}