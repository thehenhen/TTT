let board;
let currentPlayer = "X";
let gameOver = true;
let vsBot = false;

let modal, titleText, bodyText, twoBtn, botBtn, againBtn;

function setup() {
    createCanvas(300, 300);

    resetGame();
    gameOver = true;
    modal = document.getElementById("modal");
    titleText = document.getElementById("modal-title");
    bodyText = document.getElementById("modal-text");
    twoBtn = document.getElementById("twoPlayerBtn");
    botBtn = document.getElementById("botBtn");

    twoBtn.onclick = () => startGame(false);
    botBtn.onclick = () => startGame(true);

    showStartMenu();
}

function startGame(bot) {
    vsBot = bot;
    resetGame();
    hideModal();
}

function resetGame() {
    board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];
    currentPlayer = "X";
    gameOver = false;
}

function draw() {
    background(30);
    drawGrid();
    drawMarks();
}

function drawGrid() {
    stroke(255);
    strokeWeight(4);
    line(100, 0, 100, height);
    line(200, 0, 200, height);
    line(0, 100, width, 100);
    line(0, 200, width, 200);
}

function drawMarks() {
    textAlign(CENTER, CENTER);
    textSize(64);
    noStroke();
    fill(255);

    for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
            text(board[y][x], x * 100 + 50, y * 100 + 50);
        }
    }
}

function mousePressed() {
    if (gameOver) return;

    let x = floor(mouseX / 100);
    let y = floor(mouseY / 100);

    if (x < 0 || x > 2 || y < 0 || y > 2) {
        return;
    }
    if (board[y][x] !== ""){
        return;
    }

    makeMove(x, y);

    if (vsBot && !gameOver && currentPlayer === "O") {
        setTimeout(botMove, 250);
    }
}

function makeMove(x, y) {
    board[y][x] = currentPlayer;

    if (checkWin(currentPlayer)) {
        endGame(currentPlayer + " wins!");
        return;
    }

    if (isDraw()) {
        endGame("Draw!");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function botMove() {
    let empty = [];

    for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
            if (board[y][x] === "") empty.push({ x, y });
        }
    }

    if (empty.length === 0) return;

    let choice = random(empty);
    makeMove(choice.x, choice.y);
}

function checkWin(p) {
    for (let i = 0; i < 3; i++) {
        if (board[i][0] === p && board[i][1] === p && board[i][2] === p) return true;
        if (board[0][i] === p && board[1][i] === p && board[2][i] === p) return true;
    }

    if (board[0][0] === p && board[1][1] === p && board[2][2] === p) return true;
    if (board[0][2] === p && board[1][1] === p && board[2][0] === p) return true;

    return false;
}

function isDraw() {
    for (let row of board) {
        for (let cell of row) {
            if (cell === "") return false;
        }
    }
    return true;
}

/* -------- MODAL CONTROL -------- */

function showStartMenu() {
    gameOver = true;
    modal.style.display = "flex";
    titleText.textContent = "Tic Tac Toe";
    bodyText.textContent = "Choose a mode";
    twoBtn.style.display = "inline-block";
    botBtn.style.display = "inline-block";
}

function endGame(text) {
    gameOver = true;
    modal.style.display = "flex";
    titleText.textContent = "Game Over";
    bodyText.textContent = text;
    twoBtn.style.display = "inline-block";
    botBtn.style.display = "inline-block";
}

function hideModal() {
    modal.style.display = "none";
}
