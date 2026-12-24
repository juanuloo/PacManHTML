import { Pacman } from "../models/Pacman.js";
import { Animation } from "../models/animation.js";
import { Player } from "../models/Player.js";

const canvas = document.getElementById("dots");
const ctx = canvas.getContext("2d");

const player = document.getElementById("player");
const rect = player.getBoundingClientRect();
const sprite = document.getElementById("sprite");
const map = document.getElementById("map")

const PACMAN =  new Pacman(24, canvas, player, sprite);
const PLAYER = new Player(player, sprite, PACMAN);


// AIR = 0, WALL = 1, DOT = 2, POWER-UP = 3, FRUIT = 4

canvas.width = PACMAN.map[0].length * PACMAN.TILE_SIZE;
canvas.height = PACMAN.map.length * PACMAN.TILE_SIZE;

map.width = PACMAN.map[0].length * PACMAN.TILE_SIZE;
map.height = canvas.height = PACMAN.map.length * PACMAN.TILE_SIZE;

function paint() {
    for (let y = 0; y < PACMAN.map.length; y++) {
        for (let x = 0; x < PACMAN.map[y].length; x++) {

            const tile = PACMAN.map[y][x];

            const posX = x * PACMAN.TILE_SIZE;
            const posY = y * PACMAN.TILE_SIZE;

            switch (tile) {

                case PACMAN.TILEIDS.AIR:
                    ctx.fillStyle = "black";
                    break;

                case PACMAN.TILEIDS.WALL:
                    ctx.fillStyle = "blue";
                    break;

                case PACMAN.TILEIDS.DOT:
                    ctx.fillStyle = "black";
                    break;

                case PACMAN.TILEIDS.POWERUP:
                    ctx.fillStyle = "black";
                    break;

                case PACMAN.TILEIDS.FRUIT:
                    ctx.fillStyle = "black";
                    break;
            }

            ctx.fillRect(posX, posY, PACMAN.TILE_SIZE, PACMAN.TILE_SIZE);

            if (tile === PACMAN.TILEIDS.DOT) {
                ctx.fillStyle = "white";
                ctx.beginPath();
                ctx.arc(
                    posX + PACMAN.TILE_SIZE / 2,
                    posY + PACMAN.TILE_SIZE / 2,
                    3,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }

            if (tile === PACMAN.TILEIDS.POWERUP) {
                ctx.fillStyle = "white";
                ctx.beginPath();
                ctx.arc(
                    posX + PACMAN.TILE_SIZE / 2,
                    posY + PACMAN.TILE_SIZE / 2,
                    9,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }
    }

    console.log(player.style.left, player.style.top);

    ctx.fillStyle = "green";
    ctx.fillRect(rect.left, rect.top, rect.width, rect.height);

    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        3,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

document.addEventListener("keydown", (e) => {
    if (e.code === "KeyA" || e.code === "ArrowLeft") {
        //ANIMATION.switch_animation("playerLeft");
        PLAYER.switch_direction("left");
    }

    if (e.code === "KeyD" || e.code === "ArrowRight") {
        //ANIMATION.switch_animation("playerRight");
        PLAYER.switch_direction("right");
    }

    if (e.code === "KeyW" || e.code === "ArrowUp") {
        //ANIMATION.switch_animation("playerUp");
        PLAYER.switch_direction("up");
    }

    if (e.code === "KeyS" || e.code === "ArrowDown") {
        //ANIMATION.switch_animation("playerDown");
        PLAYER.switch_direction("down");
    }
})

paint();
PACMAN.initialize();
PLAYER.initialize();