const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const gameOverScreen = document.getElementById("gameOverScreen");
const finalScoreDisplay = document.getElementById("finalScore");

let isGameRunning = false;
let highScore = 0;

// Canvas size
canvas.width = 800;
canvas.height = 600;

// Grid
const gridSize = 20;
const tileCountX = canvas.width / gridSize;
const tileCountY = canvas.height / gridSize;

// Game variables
let snake, food, direction, score, speed, changingDirection;

// Reset Game Function
function resetGame(){
    snake = [{ x: 10, y: 10 }];
    food = { x: 5, y: 7 };
    direction = "RIGHT";
    score = 0;
    speed = 100;
    changingDirection = false;

    scoreDisplay.textContent = score;
    placeFood();
}

// Draw
function draw() {
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00FF00";
    snake.forEach(segment => {
        ctx.fillRect(
            segment.x * gridSize,
            segment.y * gridSize,
            gridSize - 2,
            gridSize - 2
        );
    });

    ctx.fillStyle = "#FF0000";
    ctx.fillRect(
        food.x * gridSize,
        food.y * gridSize,
        gridSize - 2,
        gridSize - 2
    );
}

// Move
function move() {
    let head = { ...snake[0] };

    if (direction === "UP") head.y--;
    if (direction === "DOWN") head.y++;
    if (direction === "LEFT") head.x--;
    if (direction === "RIGHT") head.x++;

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;

        if(score > highScore){
            highScore = score;
            highScoreDisplay.textContent = highScore;
        }

        placeFood();

        if (speed > 50) speed -= 2;
    } else {
        snake.pop();
    }
}

// 🎮 Controls
document.addEventListener("keydown", (event) => {
    if (changingDirection) return;
    changingDirection = true;

    const key = event.key;

    if (key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

// Collision
function checkCollision() {
    const head = snake[0];

    if (
        head.x < 0 || head.x >= tileCountX ||
        head.y < 0 || head.y >= tileCountY
    ) return true;

    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }

    return false;
}

// Food
function placeFood() {
    let valid = false;

    while (!valid) {
        food.x = Math.floor(Math.random() * tileCountX);
        food.y = Math.floor(Math.random() * tileCountY);

        valid = !snake.some(segment =>
            segment.x === food.x && segment.y === food.y
        );
    }
}

// End Game
function endGame(){
    isGameRunning = false;
    finalScoreDisplay.textContent = score;
    gameOverScreen.style.display = "flex";
}

// Game Loop
function gameLoop() {
    if (!isGameRunning) return;

    changingDirection = false;

    move();

    if (checkCollision()) {
        endGame();
        return;
    }

    draw();

    setTimeout(gameLoop, speed);
}

//Start Button
startBtn.addEventListener("click", () => {
    if (!isGameRunning) {
        resetGame();
        gameOverScreen.style.display = "none";
        isGameRunning = true;
        gameLoop();
    }
});

// Restart Button
restartBtn.addEventListener("click", () => {
    resetGame();
    gameOverScreen.style.display = "none";
    isGameRunning = true;
    gameLoop();
});

// Initial setup
resetGame();