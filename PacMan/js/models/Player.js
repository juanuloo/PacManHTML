import { Animation } from "./animation.js"

export class Player {
    constructor(player, sprite, game) {
        this.player = player;
        this.playerRect = player.getBoundingClientRect();

        this.game = game;

        this.animation = new Animation(sprite);

        this.running = false;

        this.direction = null;
        this.nextDirection = null;

        this.position = [
            this.playerRect.left + this.playerRect.width / 2,
            this.playerRect.top + this.playerRect.height / 2
        ];

        console.log(this.position);
        this.velocity = 2;
    }

    initialize() {
        this.running = true;
        this.update();
    }

    switch_direction(direction) {
        this.nextDirection = direction;
    }

    update() {
        // Is program running?

        if (!this.running) return;

        if (this.nextDirection !== null) {
            const centerOfCell = this.alignPosition(this.position);

            console.log(Math.abs(this.player.position[1] - centerOfCell[1]));

            if ((this.nextDirection === "up" || this.nextDirection === "down") && Math.abs(this.position[0] - centerOfCell[0]) < 4) {
                this.position = centerOfCell;
                this.direction = this.player.nextDirection;
                this.nextDirection = null;
            }
            else if (((this.nextDirection === "right" || this.nextDirection === "left") && Math.abs(this.position[1] - centerOfCell[1]) < 4)) {
                this.position = centerOfCell;
                this.direction = this.player.nextDirection;
                this.nextDirection = null;
            }
        }

        console.log(this.position);

        // Is the player trying to turn? If so, is the player aligned with the grid? If so, switch direction, otherwise, wait

        // What direction is the player trying to turn?

        switch (this.direction) {
            case "right":
                this.moveRight();
                break;

            case "left":
                this.moveLeft();
                break;

            case "up":
                this.moveUp();
                break;

            case "down":
                this.moveDown();
                break;
        }

        // Update player's position

        this.player.style.left = `${this.position[0] - this.playerRect.width / 2}px`;
        this.player.style.top = `${this.position[1] - this.playerRect.height / 2}px`;
    }

    moveRight() {
        this.position[0] += this.velocity;
    }

    moveLeft() {
        this.position[0] -= this.velocity;
    }

    moveUp() {
        this.position[1] -= this.velocity;
    }

    moveDown() {
        this.position[1] += this.velocity;
    }

    stop() {
        this.running = false;
    }
}