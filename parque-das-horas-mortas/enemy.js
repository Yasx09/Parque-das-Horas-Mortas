class Enemy {
    constructor(x, y, variant) {
        this.x = x;
        this.y = y;
        this.width = 22;
        this.height = 24;
        this.speed = 67 + (variant % 3) * 4;
        this.variant = variant;
        this.direction = 0;
        this.frame = 0;
        this.animationTime = 0;
        this.pathTimer = 0;
        this.waypoint = { x, y };
    }

    update(delta, player) {
        this.pathTimer -= delta;
        if (this.pathTimer <= 0) {
            this.waypoint = World.findNextStep(
                this.x,
                this.y,
                player.x,
                player.y,
                this.width,
                this.height
            );
            this.pathTimer = 0.45;
        }

        const differenceX = this.waypoint.x - this.x;
        const differenceY = this.waypoint.y - this.y;
        const distance = Math.hypot(differenceX, differenceY);
        if (distance < 2) return;

        const step = Math.min(this.speed * delta, distance);
        const moveX = differenceX / distance * step;
        const moveY = differenceY / distance * step;
        this.direction = Math.abs(moveX) > Math.abs(moveY)
            ? (moveX < 0 ? 1 : 2)
            : (moveY < 0 ? 3 : 0);
        this.animationTime += delta;
        this.frame = 1 + Math.floor(this.animationTime * 7) % 3;
        const nextX = this.x + moveX;
        if (!World.collides(nextX, this.y, this.width, this.height, false)) {
            this.x = nextX;
        }

        const nextY = this.y + moveY;
        if (!World.collides(this.x, nextY, this.width, this.height, false)) {
            this.y = nextY;
        }
    }

    touches(player) {
        return Math.hypot(this.x - player.x, this.y - player.y) < 19;
    }

    draw(ctx) {
        if (Sprites.drawBear(ctx, this)) return;

        const x = Math.round(this.x);
        const y = Math.round(this.y);
        const accents = ["#b43d67", "#93469f", "#c04b4b"];
        const accent = accents[this.variant % accents.length];

        ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
        ctx.fillRect(x - 11, y + 7, 22, 6);
        ctx.fillStyle = "#141019";
        ctx.fillRect(x - 8, y - 7, 16, 16);
        ctx.fillRect(x - 11, y - 11, 22, 9);
        ctx.fillStyle = accent;
        ctx.fillRect(x - 8, y - 9, 16, 3);
        ctx.fillRect(x - 6, y - 14, 3, 5);
        ctx.fillRect(x + 3, y - 15, 3, 6);
        ctx.fillStyle = "#f4b2cb";
        ctx.fillRect(x - 5, y - 4, 3, 3);
        ctx.fillRect(x + 2, y - 4, 3, 3);
        ctx.fillStyle = "#1a111a";
        ctx.fillRect(x - 4, y - 3, 1, 2);
        ctx.fillRect(x + 3, y - 3, 1, 2);
        ctx.fillStyle = "#29202d";
        ctx.fillRect(x - 7, y + 6, 5, 6);
        ctx.fillRect(x + 3, y + 6, 5, 6);
    }
}
