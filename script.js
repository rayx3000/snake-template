class SnakeGame {
    boardbackground = "rgb(30, 120, 30)";
    snakeColor = "rgba(30, 120, 96, 1)";
    snakeBorder = "black";
    foodColor = "orange";
    running = false;
    xVelocity = unitSize;
    yVelocity = 0;
    foodX;
    foodY;
    score = 0;
    snake = [
        { x: unitSize * 4, y: 0 },
        { x: unitSize * 3, y: 0 },
        { x: unitSize * 2, y: 0 },
        { x: unitSize, y: 0 },
        { x: 0, y: 0 }
    ];

    constructor(gameboard, scoretext, resetbtn) {
        this.gameboard = gameboard;
        this.ctx = this.gameboard.getContext("2d");
        this.scoretext = scoretext;
        this.resetbtn = resetbtn;

        window.addEventListener("keydown", this.changeDirection.bind(this));
        this.resetbtn.addEventListener("click", this.resetGame.bind(this));
    }

    start() {
        if (!this.running) {
            this.gameStart();
        }
    }
    
    gameStart() {
        this.running = true;
        this.scoretext.textContent = this.score;
        this.createFood();
        this.nextTick(); 
    }
    
    nextTick() {
        if (this.running) {
            setTimeout(() => {
                this.clearBoard();
                this.drawFood();
                this.moveSnake();
                this.drawSnake();
                this.checkGameOver();
                this.nextTick(); 
            }, 75);
        } else {
            this.displayGameOver();
        }
    }

    clearBoard() {
        this.ctx.fillStyle = this.boardbackground;
        this.ctx.fillRect(0, 0, gameWidth, gameHeight);
    }

    createFood() {
        const randomFood = (min, max) => {
            return Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
        };
        this.foodX = randomFood(0, gameWidth - unitSize);
        this.foodY = randomFood(0, gameHeight - unitSize);
    }

    drawFood() {
        this.ctx.fillStyle = this.foodColor;
        this.ctx.fillRect(this.foodX, this.foodY, unitSize, unitSize);
    }

    moveSnake() {
        const head = {
            x: this.snake[0].x + this.xVelocity,
            y: this.snake[0].y + this.yVelocity
        };

        this.snake.unshift(head);
        if (this.snake[0].x === this.foodX && this.snake[0].y === this.foodY) {
            this.score += 1;
            this.scoretext.textContent = this.score;
            this.createFood();
        } else {
            this.snake.pop();
        }
    }

    drawSnake() {
        this.ctx.fillStyle = this.snakeColor;
        this.ctx.strokeStyle = this.snakeBorder;
        this.snake.forEach(snakePart => {
            this.ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
            this.ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);
        });
    }

    changeDirection(event) {
        const keyPressed = event.keyCode;
        const LEFT = 65;
        const UP = 87;   
        const RIGHT = 68;
        const DOWN = 83;

        const goingUp = (this.yVelocity === -unitSize);
        const goingDown = (this.yVelocity === unitSize);
        const goingLeft = (this.xVelocity === -unitSize);
        const goingRight = (this.xVelocity === unitSize);

        switch (true) {
            case (keyPressed === LEFT && !goingRight):
                this.xVelocity = -unitSize;
                this.yVelocity = 0;
                break;
            case (keyPressed === UP && !goingDown):
                this.xVelocity = 0;
                this.yVelocity = -unitSize;
                break;
            case (keyPressed === RIGHT && !goingLeft):
                this.xVelocity = unitSize;
                this.yVelocity = 0;
                break;
            case (keyPressed === DOWN && !goingUp):
                this.xVelocity = 0;
                this.yVelocity = unitSize;
                break;
        }
    }

    checkGameOver() {
        if (this.snake[0].x < 0 || this.snake[0].x >= gameWidth ||
            this.snake[0].y < 0 || this.snake[0].y >= gameHeight) {
            this.running = false;
        }

        for (let i = 1; i < this.snake.length; i += 1) {
            if (this.snake[i].x === this.snake[0].x && this.snake[i].y === this.snake[0].y) {
                this.running = false;
            }
        }
    }

    displayGameOver() {
        this.ctx.font = "50px MV Boli";
        this.ctx.fillStyle = "red";
        this.ctx.textAlign = "center";
        this.ctx.fillText("GAME OVER!!", gameWidth / 2, gameHeight / 2);
        this.running = false;
    }

    resetGame() {
        this.score = 0;
        this.xVelocity = unitSize;
        this.yVelocity = 0;
        this.snake = [
            { x: unitSize * 4, y: 0 },
            { x: unitSize * 3, y: 0 },
            { x: unitSize * 2, y: 0 },
            { x: unitSize, y: 0 },
            { x: 0, y: 0 }
        ];
        this.gameStart();
    }
}

const gameboard = document.querySelector("#gameboard");
const scoretext = document.querySelector("#scoretxt");
const startbtn = document.querySelector("#startbtn");
const resetbtn = document.querySelector("#resetbtn");

const unitSize = 25;
const gameWidth = gameboard.width;
const gameHeight = gameboard.height;

const game = new SnakeGame(gameboard, scoretext, resetbtn);

startbtn.addEventListener("click", () => game.start());