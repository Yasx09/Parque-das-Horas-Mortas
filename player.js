class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 18;
        this.height = 20;
        this.speed = 155;
        this.facingX = 0;
        this.facingY = 1;
        this.direction = 0;
        this.frame = 0;
        this.animationTime = 0;
    }

    update(delta, input, gateOpen) {
        let moveX = Number(input.right) - Number(input.left);
        let moveY = Number(input.down) - Number(input.up);
        const length = Math.hypot(moveX, moveY);

        if (length === 0) {
            this.frame = 0;
            this.animationTime = 0;
            return;
        }

        moveX /= length;
        moveY /= length;
        this.facingX = moveX;
        this.facingY = moveY;
        this.direction = Math.abs(moveX) > Math.abs(moveY)
            ? (moveX < 0 ? 1 : 2)
            : (moveY < 0 ? 3 : 0);
        this.animationTime += delta;
        this.frame = 1 + Math.floor(this.animationTime * 8) % 3;

        const distance = this.speed * delta;
        const nextX = this.x + moveX * distance;
        if (!World.collides(nextX, this.y, this.width, this.height, gateOpen)) {
            this.x = nextX;
        }

        const nextY = this.y + moveY * distance;
        if (!World.collides(this.x, nextY, this.width, this.height, gateOpen)) {
            this.y = nextY;
        }
    }

    draw(ctx) {
        if (Sprites.drawPlayer(ctx, this)) return;

        const x = Math.round(this.x);
        const y = Math.round(this.y);

        ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
        ctx.fillRect(x - 9, y + 7, 18, 6);
        ctx.fillStyle = "#17151e";
        ctx.fillRect(x - 6, y + 2, 5, 9);
        ctx.fillRect(x + 2, y + 2, 5, 9);
        ctx.fillStyle = "#716179";
        ctx.fillRect(x - 7, y - 6, 14, 11);
        ctx.fillStyle = "#b58bba";
        ctx.fillRect(x - 6, y - 10, 12, 8);
        ctx.fillStyle = "#17131e";
        ctx.fillRect(x - 5, y - 12, 11, 4);
        ctx.fillRect(x - 3, y - 14, 7, 3);

        const eyeX = Math.round(this.facingX);
        const eyeY = Math.round(this.facingY);
        ctx.fillStyle = "#e7b5cf";
        ctx.fillRect(x - 3 + eyeX, y - 8 + eyeY, 2, 2);
        ctx.fillRect(x + 2 + eyeX, y - 8 + eyeY, 2, 2);
    }
}
