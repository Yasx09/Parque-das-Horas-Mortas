class Collectibles {
    constructor() {
        this.time = 0;
        this.gems = World.createGemSpots(100).map(({ x, y }, index) => ({
            x,
            y,
            phase: index * 0.57,
            collected: false
        }));
        this.key = { x: 464, y: 92 };
        this.count = 0;
        this.keyCollected = false;
    }

    update(player, delta) {
        this.time += delta;
        for (const gem of this.gems) {
            const gemY = this.gemY(gem);
            if (gem.collected || Math.hypot(player.x - gem.x, player.y - gemY) > 18) continue;
            gem.collected = true;
            this.count++;
        }

        if (this.count === this.gems.length && !this.keyCollected &&
            Math.hypot(player.x - this.key.x, player.y - this.key.y) < 20) {
            this.keyCollected = true;
        }
    }

    gemY(gem) {
        return gem.y + Math.sin(this.time * 2 + gem.phase) * 3;
    }

    draw(ctx) {
        for (const gem of this.gems) {
            if (gem.collected) continue;
            const x = Math.round(gem.x);
            const y = Math.round(this.gemY(gem));
            if (Sprites.drawGem(ctx, x, y)) continue;
            ctx.fillStyle = "rgba(219, 66, 131, 0.22)";
            ctx.fillRect(x - 9, y - 9, 18, 18);
            ctx.fillStyle = "#8b3e9f";
            ctx.fillRect(x - 4, y - 7, 8, 14);
            ctx.fillRect(x - 7, y - 3, 14, 7);
            ctx.fillStyle = "#e69cdd";
            ctx.fillRect(x - 2, y - 5, 4, 10);
            ctx.fillRect(x - 5, y - 2, 10, 4);
            ctx.fillStyle = "#fff0f8";
            ctx.fillRect(x - 1, y - 4, 2, 3);
        }

        if (this.count < this.gems.length || this.keyCollected) return;

        const x = Math.round(this.key.x);
        const y = Math.round(this.key.y);
        if (Sprites.drawKey(ctx, x, y)) return;
        ctx.fillStyle = "rgba(233, 178, 80, 0.24)";
        ctx.fillRect(x - 11, y - 11, 22, 22);
        ctx.fillStyle = "#f0bf62";
        ctx.fillRect(x - 7, y - 6, 12, 4);
        ctx.fillRect(x - 2, y - 3, 4, 10);
        ctx.fillRect(x + 1, y + 3, 8, 3);
        ctx.fillRect(x + 6, y + 4, 3, 6);
        ctx.fillStyle = "#fff0bb";
        ctx.fillRect(x - 6, y - 5, 4, 2);
    }
}
