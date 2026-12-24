export class Animation {
    constructor(sprite) {
        this.sprite = sprite;
        this.frame = 0;

        this.last_time = 0;
        this.velocity = 100;

        this.timer = null;

        this.start = false;
        this.current_animation = null;

        this.direction = 1;
    }

    initialize() {
        if (this.start) return;

        this.start = true;
        this.timer = setInterval(() => this.update(), this.velocity);
    }

    switch_animation(animation) {
        if (this.current_animation === animation) return;

        this.current_animation = animation;
        this.frame = 0;
        this.last_time = 0;
    }

    update() {
        if (!this.start) return;

            switch (this.current_animation) {
                case "playerRight":
                    this.player_right();
                    break;

                case "playerLeft":
                    this.player_left();
                    break;

                case "playerUp":
                    this.player_up();
                    break;

                case "playerDown":
                    this.player_down();
                    break;

                case "playerDie":
                    this.frame %= 12;
                    this.player_die();
                    break;
            }

            this.frame++;

            if (this.current_animation !== "playerDie") {
                this.frame %= 3;
            }
    }

    player_right() {
        this.sprite.style.backgroundPosition = `${-this.frame * 16}px 0`;
    }

    player_left() {
        this.sprite.style.backgroundPosition = this.frame === 2 ? `${-this.frame * 16}px 0` : `${-this.frame * 16}px -16px`;
    }

    player_up() {
        this.sprite.style.backgroundPosition = this.frame === 2 ? `${-this.frame * 16}px 0` : `${-this.frame * 16}px -32px`;
    }

    player_down() {
        this.sprite.style.backgroundPosition = this.frame === 2 ? `${-this.frame * 16}px 0` : `${-this.frame * 16}px -48px`;
    }

    player_die() {
        this.sprite.style.backgroundPosition = `${-this.frame * 16 - 32}px 0`;
    }

    stop() {
        this.start = false;
        clearInterval(this.timer);
        this.timer = null;
    }
}