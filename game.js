const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const gameOverEl = document.getElementById('game-over');
const finalScoreEl = document.getElementById('final-score');
const youWinEl = document.getElementById('you-win');
const winScoreEl = document.getElementById('win-score');
const restartBtn = document.getElementById('restart-btn');
const restartBtnWin = document.getElementById('restart-btn-win');

// Game constants
const TILE_SIZE = 20;
const ROWS = 31;
const COLS = 28;

// 0: empty, 1: wall, 2: pellet, 3: power pellet, 4: ghost door
const initialMap = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,4,4,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,0,2,0,0,0,1,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,3,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,3,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]; // One row was removed to make it 30. Let's add back one to make 31 if needed.
// Wait, initialMap has 30 rows. We'll adjust canvas or map later. Let's just use it as is.
// Actually, let's fix it to 31 rows by duplicating the last row if we have to, or just setting ROWS to 30.
// Let's set ROWS to map length dynamically.

let map = [];
let score = 0;
let lives = 3;
let gameOver = false;
let gameWon = false;
let animationId;
let powerPelletTimer = 0;
let totalPellets = 0;

const COLORS = {
    wall: '#1a1a3a',
    wallBorder: '#45f3ff',
    pellet: '#ffee00',
    powerPellet: '#ff0055',
    pacman: '#ffee00',
    ghosts: ['#ff0000', '#ffb8ff', '#00ffff', '#ffb852'],
    scaredGhost: '#0000ff',
    scaredGhostFlicker: '#ffffff'
};

class Entity {
    constructor(x, y, speed, color) {
        this.x = x;
        this.y = y;
        this.speed = speed;
        this.color = color;
        this.radius = TILE_SIZE / 2 - 2;
        this.vx = 0;
        this.vy = 0;
        this.nextVx = 0;
        this.nextVy = 0;
    }

    checkCollision(vx, vy) {
        // Calculate bounding box based on proposed movement
        const nextX = this.x + vx;
        const nextY = this.y + vy;
        
        // Allow tunnel wrapping
        if (nextX < 0 || nextX > canvas.width) return false;

        const margin = this.radius * 0.8;
        
        const top = Math.floor((nextY - margin) / TILE_SIZE);
        const bottom = Math.floor((nextY + margin) / TILE_SIZE);
        const left = Math.floor((nextX - margin) / TILE_SIZE);
        const right = Math.floor((nextX + margin) / TILE_SIZE);

        for (let r = top; r <= bottom; r++) {
            for (let c = left; c <= right; c++) {
                if (r >= 0 && r < map.length && c >= 0 && c < map[0].length) {
                    if (map[r][c] === 1 || map[r][c] === 4) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    move() {
        // Try to change direction
        if (this.nextVx !== 0 || this.nextVy !== 0) {
            // Only allow turn if centered in a tile or if reversing
            const isCenteredX = (this.x % TILE_SIZE) > (TILE_SIZE / 2 - this.speed) && (this.x % TILE_SIZE) < (TILE_SIZE / 2 + this.speed);
            const isCenteredY = (this.y % TILE_SIZE) > (TILE_SIZE / 2 - this.speed) && (this.y % TILE_SIZE) < (TILE_SIZE / 2 + this.speed);
            
            // Allow reversing instantly
            const isReversing = (this.nextVx !== 0 && this.nextVx === -this.vx) || (this.nextVy !== 0 && this.nextVy === -this.vy);

            if ((isCenteredX && isCenteredY) || isReversing || (this.vx === 0 && this.vy === 0)) {
                if (!this.checkCollision(this.nextVx, this.nextVy)) {
                    // Snap to grid before turning if not reversing
                    if (!isReversing) {
                        if (this.nextVx !== 0) this.y = Math.floor(this.y / TILE_SIZE) * TILE_SIZE + TILE_SIZE / 2;
                        if (this.nextVy !== 0) this.x = Math.floor(this.x / TILE_SIZE) * TILE_SIZE + TILE_SIZE / 2;
                    }
                    this.vx = this.nextVx;
                    this.vy = this.nextVy;
                }
            }
        }

        // Apply movement if no collision
        if (!this.checkCollision(this.vx, this.vy)) {
            this.x += this.vx;
            this.y += this.vy;
        } else {
            // Snap to grid on collision
            this.vx = 0;
            this.vy = 0;
            this.x = Math.floor(this.x / TILE_SIZE) * TILE_SIZE + TILE_SIZE / 2;
            this.y = Math.floor(this.y / TILE_SIZE) * TILE_SIZE + TILE_SIZE / 2;
        }

        // Tunnel wrapping
        if (this.x < -this.radius) this.x = canvas.width + this.radius;
        if (this.x > canvas.width + this.radius) this.x = -this.radius;
    }
}

class PacMan extends Entity {
    constructor(x, y) {
        super(x, y, 2.5, COLORS.pacman);
        this.mouthOpen = 0;
        this.mouthDir = 1;
        this.angle = 0;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Determine rotation based on direction
        if (this.vx > 0) this.angle = 0;
        if (this.vx < 0) this.angle = Math.PI;
        if (this.vy > 0) this.angle = Math.PI / 2;
        if (this.vy < 0) this.angle = -Math.PI / 2;
        
        ctx.rotate(this.angle);

        // Animate mouth
        if (this.vx !== 0 || this.vy !== 0) {
            this.mouthOpen += 0.1 * this.mouthDir;
            if (this.mouthOpen >= 0.5 || this.mouthOpen <= 0) {
                this.mouthDir *= -1;
            }
        } else {
            this.mouthOpen = 0.2; // Keep slightly open when still
        }

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, this.mouthOpen * Math.PI, (2 - this.mouthOpen) * Math.PI);
        ctx.lineTo(0, 0);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.closePath();
        
        // Neon glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        
        ctx.restore();
    }

    eat() {
        const gridX = Math.floor(this.x / TILE_SIZE);
        const gridY = Math.floor(this.y / TILE_SIZE);
        
        if (gridX >= 0 && gridX < map[0].length && gridY >= 0 && gridY < map.length) {
            if (map[gridY][gridX] === 2) {
                map[gridY][gridX] = 0;
                score += 10;
                totalPellets--;
                scoreEl.innerText = score;
            } else if (map[gridY][gridX] === 3) {
                map[gridY][gridX] = 0;
                score += 50;
                totalPellets--;
                scoreEl.innerText = score;
                powerPelletTimer = 300; // ~5 seconds at 60fps
                ghosts.forEach(g => g.makeScared());
            }
        }
        
        if (totalPellets === 0) {
            winGame();
        }
    }
    
    update() {
        this.move();
        this.eat();
    }
}

class Ghost extends Entity {
    constructor(x, y, color) {
        super(x, y, 2, color);
        this.isScared = false;
        this.spawnX = x;
        this.spawnY = y;
        this.directionTimer = 0;
    }

    makeScared() {
        this.isScared = true;
        this.speed = 1;
        // Reverse direction
        this.vx = -this.vx;
        this.vy = -this.vy;
        this.nextVx = this.vx;
        this.nextVy = this.vy;
    }

    reset() {
        this.x = this.spawnX;
        this.y = this.spawnY;
        this.isScared = false;
        this.speed = 2;
        this.vx = 0;
        this.vy = 0;
        this.nextVx = 0;
        this.nextVy = 0;
    }

    updateAI() {
        this.directionTimer++;
        // Change direction occasionally or when stopped
        if (this.directionTimer > 60 || (this.vx === 0 && this.vy === 0)) {
            this.directionTimer = 0;
            
            // Simple random AI for now
            const directions = [
                { vx: this.speed, vy: 0 },
                { vx: -this.speed, vy: 0 },
                { vx: 0, vy: this.speed },
                { vx: 0, vy: -this.speed }
            ];
            
            // Remove opposite direction to prevent ping-ponging, unless stuck
            const validDirections = directions.filter(d => {
                if (this.vx > 0 && d.vx < 0) return false;
                if (this.vx < 0 && d.vx > 0) return false;
                if (this.vy > 0 && d.vy < 0) return false;
                if (this.vy < 0 && d.vy > 0) return false;
                return !this.checkCollision(d.vx, d.vy);
            });

            if (validDirections.length > 0) {
                const choice = validDirections[Math.floor(Math.random() * validDirections.length)];
                this.nextVx = choice.vx;
                this.nextVy = choice.vy;
            } else {
                // If stuck, reverse
                this.nextVx = -this.vx;
                this.nextVy = -this.vy;
            }
        }
    }

    update() {
        if (!this.isScared) this.speed = 2; // Restore speed if not scared
        this.updateAI();
        this.move();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        let currentColor = this.color;
        if (this.isScared) {
            currentColor = powerPelletTimer < 60 && Math.floor(Date.now() / 200) % 2 === 0 ? COLORS.scaredGhostFlicker : COLORS.scaredGhost;
        }

        ctx.fillStyle = currentColor;
        ctx.shadowBlur = 10;
        ctx.shadowColor = currentColor;
        
        // Draw ghost body
        ctx.beginPath();
        ctx.arc(0, -2, this.radius, Math.PI, 0);
        ctx.lineTo(this.radius, this.radius);
        
        // Wavy bottom
        ctx.lineTo(this.radius / 3, this.radius - 3);
        ctx.lineTo(-this.radius / 3, this.radius);
        ctx.lineTo(-this.radius, this.radius - 3);
        ctx.closePath();
        ctx.fill();

        // Eyes
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(-3, -3, 3, 0, Math.PI * 2);
        ctx.arc(3, -3, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = this.isScared ? '#ffb852' : 'blue';
        ctx.beginPath();
        
        // Eye direction
        let ex = 0; let ey = 0;
        if (!this.isScared) {
            if (this.vx > 0) ex = 1;
            if (this.vx < 0) ex = -1;
            if (this.vy > 0) ey = 1;
            if (this.vy < 0) ey = -1;
        }

        ctx.arc(-3 + ex, -3 + ey, 1.5, 0, Math.PI * 2);
        ctx.arc(3 + ex, -3 + ey, 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

let pacman;
let ghosts = [];

function initGame() {
    // Deep copy the initial map
    map = initialMap.map(row => [...row]);
    
    // Adjust canvas size based on map
    canvas.width = map[0].length * TILE_SIZE;
    canvas.height = map.length * TILE_SIZE;

    score = 0;
    lives = 3;
    scoreEl.innerText = score;
    livesEl.innerText = lives;
    gameOver = false;
    gameWon = false;
    gameOverEl.classList.add('hidden');
    youWinEl.classList.add('hidden');
    
    // Count pellets
    totalPellets = 0;
    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            if (map[r][c] === 2 || map[r][c] === 3) totalPellets++;
        }
    }

    resetPositions();
    
    if (animationId) cancelAnimationFrame(animationId);
    gameLoop();
}

function resetPositions() {
    pacman = new PacMan(14 * TILE_SIZE + TILE_SIZE / 2, 22 * TILE_SIZE + TILE_SIZE / 2);
    
    ghosts = [
        new Ghost(13 * TILE_SIZE + TILE_SIZE / 2, 11 * TILE_SIZE + TILE_SIZE / 2, COLORS.ghosts[0]), // Blinky
        new Ghost(14 * TILE_SIZE + TILE_SIZE / 2, 11 * TILE_SIZE + TILE_SIZE / 2, COLORS.ghosts[1]), // Pinky
        new Ghost(13 * TILE_SIZE + TILE_SIZE / 2, 13 * TILE_SIZE + TILE_SIZE / 2, COLORS.ghosts[2]), // Inky
        new Ghost(14 * TILE_SIZE + TILE_SIZE / 2, 13 * TILE_SIZE + TILE_SIZE / 2, COLORS.ghosts[3])  // Clyde
    ];
}

function drawMap() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'; // Trail effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let r = 0; r < map.length; r++) {
        for (let c = 0; c < map[r].length; c++) {
            const x = c * TILE_SIZE;
            const y = r * TILE_SIZE;

            if (map[r][c] === 1) {
                // Draw Wall
                ctx.fillStyle = COLORS.wall;
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.strokeStyle = COLORS.wallBorder;
                ctx.lineWidth = 1;
                ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
            } else if (map[r][c] === 2) {
                // Draw Pellet
                ctx.fillStyle = COLORS.pellet;
                ctx.beginPath();
                ctx.arc(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 3, 0, Math.PI * 2);
                ctx.fill();
            } else if (map[r][c] === 3) {
                // Draw Power Pellet
                ctx.fillStyle = COLORS.powerPellet;
                ctx.shadowBlur = 10;
                ctx.shadowColor = COLORS.powerPellet;
                ctx.beginPath();
                ctx.arc(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0; // Reset
            } else if (map[r][c] === 4) {
                // Draw Ghost Door
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(x, y + TILE_SIZE/2 - 2, TILE_SIZE, 4);
            }
        }
    }
}

function checkGhostCollisions() {
    for (let i = 0; i < ghosts.length; i++) {
        const ghost = ghosts[i];
        const dist = Math.hypot(pacman.x - ghost.x, pacman.y - ghost.y);
        
        if (dist < pacman.radius + ghost.radius) {
            if (ghost.isScared) {
                // Eat ghost
                score += 200;
                scoreEl.innerText = score;
                ghost.reset();
            } else {
                // Lose life
                lives--;
                livesEl.innerText = lives;
                if (lives <= 0) {
                    endGame();
                } else {
                    resetPositions();
                }
                return; // Stop checking further collisions this frame
            }
        }
    }
}

function update() {
    if (gameOver || gameWon) return;

    if (powerPelletTimer > 0) {
        powerPelletTimer--;
        if (powerPelletTimer === 0) {
            ghosts.forEach(g => g.isScared = false);
        }
    }

    pacman.update();
    ghosts.forEach(ghost => ghost.update());
    checkGhostCollisions();
}

function draw() {
    drawMap();
    if (!gameOver && !gameWon) {
        pacman.draw();
        ghosts.forEach(ghost => ghost.draw());
    }
}

function gameLoop() {
    update();
    draw();
    if (!gameOver && !gameWon) {
        animationId = requestAnimationFrame(gameLoop);
    }
}

function endGame() {
    gameOver = true;
    finalScoreEl.innerText = score;
    gameOverEl.classList.remove('hidden');
}

function winGame() {
    gameWon = true;
    winScoreEl.innerText = score;
    youWinEl.classList.remove('hidden');
}

// Input Handling
window.addEventListener('keydown', (e) => {
    if (gameOver || gameWon) return;
    
    switch(e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            pacman.nextVx = 0;
            pacman.nextVy = -pacman.speed;
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            pacman.nextVx = 0;
            pacman.nextVy = pacman.speed;
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            pacman.nextVx = -pacman.speed;
            pacman.nextVy = 0;
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            pacman.nextVx = pacman.speed;
            pacman.nextVy = 0;
            break;
    }
});

restartBtn.addEventListener('click', initGame);
restartBtnWin.addEventListener('click', initGame);

// Start game
initGame();
