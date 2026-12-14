const World = (() => {
    const width = 960;
    const height = 640;
    const tileSize = 32;

    const trees = [
        { name: "treeBloom", x: 28, y: 28, width: 72, height: 92 },
        { name: "treeRound", x: 144, y: 36, width: 62, height: 80 },
        { name: "treeDead", x: 301, y: 38, width: 58, height: 80 },
        { name: "treeWillow", x: 687, y: 38, width: 58, height: 84 },
        { name: "treePine", x: 846, y: 32, width: 52, height: 88 },
        { name: "treeBloom", x: 22, y: 375, width: 55, height: 72 },
        { name: "treeRound", x: 300, y: 350, width: 48, height: 62 },
        { name: "treeWillow", x: 693, y: 347, width: 54, height: 80 },
        { name: "treeRound", x: 831, y: 376, width: 61, height: 80 }
    ];

    const buildings = [
        { name: "ticket", x: 287, y: 150, width: 74, height: 108, roof: "#40334c", accent: "#9d718e" },
        { name: "carousel", x: 630, y: 150, width: 90, height: 108, roof: "#303543", accent: "#806a9d" },
        { name: "games", x: 169, y: 394, width: 98, height: 108, roof: "#3d3038", accent: "#ad6574" },
        { name: "maintenance", x: 526, y: 397, width: 108, height: 104, roof: "#35303e", accent: "#8d709f" }
    ];

    const scenery = [
        { name: "lamp", x: 398, y: 190, width: 30, height: 84, collider: { x: 408, y: 260, width: 10, height: 14 } },
        { name: "lampTriple", x: 755, y: 188, width: 42, height: 84, collider: { x: 769, y: 258, width: 14, height: 14 } },
        { name: "bush", x: 102, y: 190, width: 52, height: 44, collider: { x: 108, y: 204, width: 40, height: 28 } },
        { name: "bushSmall", x: 211, y: 206, width: 40, height: 36, collider: { x: 216, y: 218, width: 30, height: 22 } },
        { name: "bushFlowers", x: 756, y: 237, width: 44, height: 40, collider: { x: 761, y: 250, width: 34, height: 24 } },
        { name: "bushWide", x: 46, y: 470, width: 48, height: 37, collider: { x: 51, y: 482, width: 38, height: 23 } },
        { name: "bushDark", x: 768, y: 470, width: 50, height: 36, collider: { x: 773, y: 482, width: 40, height: 22 } },
        { name: "bushTall", x: 356, y: 397, width: 25, height: 40, collider: { x: 359, y: 410, width: 19, height: 25 } },
        { name: "grass", x: 392, y: 425, width: 32, height: 32 },
        { name: "stone", x: 310, y: 450, width: 45, height: 29, collider: { x: 314, y: 456, width: 37, height: 21 } },
        { name: "stone", x: 670, y: 475, width: 46, height: 30, collider: { x: 674, y: 481, width: 38, height: 22 } },
        { name: "bench", x: 65, y: 214, width: 74, height: 33, collider: { x: 70, y: 231, width: 64, height: 13 } },
        { name: "bench", x: 780, y: 350, width: 74, height: 33, collider: { x: 785, y: 367, width: 64, height: 13 } },
        { name: "fence", x: 42, y: 574, width: 110, height: 57, collider: { x: 44, y: 592, width: 106, height: 28 } },
        { name: "fence", x: 810, y: 574, width: 110, height: 57, collider: { x: 812, y: 592, width: 106, height: 28 } },
        { name: "signpost", x: 830, y: 460, width: 44, height: 60, collider: { x: 843, y: 496, width: 18, height: 20 } },
        { name: "fountain", x: 690, y: 442, width: 84, height: 74, collider: { x: 702, y: 479, width: 60, height: 30 } }
    ];

    const obstacles = [
        { x: 0, y: 0, width: 410, height: 20 },
        { x: 510, y: 0, width: 450, height: 20 },
        { x: 0, y: 620, width: 960, height: 20 },
        { x: 0, y: 0, width: 20, height: 640 },
        { x: 940, y: 0, width: 20, height: 640 },
        ...buildings.map((building) => ({
            x: building.x + 3,
            y: building.y + 16,
            width: building.width - 6,
            height: building.height - 18
        })),
        ...trees.map((tree) => ({
            x: tree.x + tree.width * 0.12,
            y: tree.y + tree.height * 0.14,
            width: tree.width * 0.76,
            height: tree.height * 0.82
        })),
        ...scenery.filter((prop) => prop.collider).map((prop) => prop.collider)
    ];

    function drawPath(ctx, x, y, width, height) {
        ctx.fillStyle = "#29242c";
        ctx.fillRect(x, y, width, height);
        ctx.fillStyle = "rgba(151, 123, 149, 0.08)";
        for (let tileY = y; tileY < y + height; tileY += tileSize) {
            for (let tileX = x; tileX < x + width; tileX += tileSize) {
                if (((tileX / tileSize) + (tileY / tileSize)) % 2 === 0) {
                    ctx.fillRect(tileX + 2, tileY + 2, 2, 2);
                }
            }
        }
    }

    function drawBuilding(ctx, name, x, y, width, height, roof, accent) {
        if (Sprites.drawBuilding(ctx, name, x, y, width, height)) return;

        ctx.fillStyle = "#100f17";
        ctx.fillRect(x - 5, y + 7, width + 10, height + 5);
        ctx.fillStyle = "#342c3b";
        ctx.fillRect(x, y, width, height);
        ctx.fillStyle = roof;
        ctx.fillRect(x + 5, y + 5, width - 10, height - 19);
        ctx.fillStyle = accent;
        ctx.fillRect(x + 10, y + 10, width - 20, 4);
        ctx.fillStyle = "#15121d";
        ctx.fillRect(x + width / 2 - 7, y + height - 31, 14, 25);
        ctx.fillStyle = "rgba(218, 112, 147, 0.42)";
        ctx.fillRect(x + width / 2 - 2, y + height - 18, 2, 2);
    }

    function drawTreeFallback(ctx, x, y, width, height) {
        ctx.fillStyle = "#121018";
        ctx.fillRect(x + width * 0.42, y + height * 0.55, width * 0.18, height * 0.48);
        ctx.fillStyle = "#20202a";
        ctx.fillRect(x + width * 0.08, y + height * 0.22, width * 0.44, height * 0.42);
        ctx.fillRect(x + width * 0.34, y + height * 0.08, width * 0.5, height * 0.5);
        ctx.fillRect(x + width * 0.52, y + height * 0.34, width * 0.36, height * 0.32);
        ctx.fillStyle = "#30243a";
        ctx.fillRect(x + width * 0.32, y + height * 0.19, width * 0.12, height * 0.08);
    }

    function drawGate(ctx, isOpen) {
        if (Sprites.drawGate(ctx, isOpen)) return;

        ctx.fillStyle = "#100d15";
        ctx.fillRect(420, 0, 80, 20);
        ctx.fillStyle = "#4a394e";
        ctx.fillRect(420, 0, 6, 56);
        ctx.fillRect(494, 0, 6, 56);
        ctx.fillStyle = isOpen ? "#915da0" : "#755268";
        ctx.fillRect(418, 48, 10, 8);
        ctx.fillRect(492, 48, 10, 8);

        if (isOpen) {
            ctx.fillStyle = "rgba(191, 122, 207, 0.35)";
            ctx.fillRect(428, 10, 4, 34);
            ctx.fillRect(488, 10, 4, 34);
            ctx.fillStyle = "rgba(151, 92, 176, 0.2)";
            ctx.fillRect(432, 0, 56, 10);
        } else {
            ctx.fillStyle = "#a34d70";
            for (let x = 430; x < 494; x += 14) {
                ctx.fillRect(x, 12, 4, 40);
            }
            ctx.fillStyle = "#d39a45";
            ctx.fillRect(456, 20, 5, 9);
            ctx.fillRect(460, 23, 3, 5);
        }
    }

    function draw(ctx, gateOpen) {
        ctx.fillStyle = "#171b20";
        ctx.fillRect(0, 0, width, height);

        for (let y = 0; y < height; y += tileSize) {
            for (let x = 0; x < width; x += tileSize) {
                ctx.fillStyle = ((x / tileSize + y / tileSize) % 2 === 0) ? "#191d22" : "#1b1e23";
                ctx.fillRect(x, y, tileSize, tileSize);
                ctx.fillStyle = "rgba(135, 145, 147, 0.08)";
                ctx.fillRect(x + 7, y + 9, 2, 2);
                ctx.fillRect(x + 23, y + 24, 2, 2);
            }
        }

        drawPath(ctx, 32, 286, 896, 58);
        drawPath(ctx, 430, 32, 58, 576);
        drawPath(ctx, 32, 526, 896, 50);

        for (const building of buildings) {
            drawBuilding(ctx, building.name, building.x, building.y, building.width, building.height, building.roof, building.accent);
        }

        for (const tree of trees) {
            if (!Sprites.drawScenery(ctx, tree.name, tree.x, tree.y, tree.width, tree.height)) {
                drawTreeFallback(ctx, tree.x, tree.y, tree.width, tree.height);
            }
        }

        for (const prop of scenery) {
            Sprites.drawScenery(ctx, prop.name, prop.x, prop.y, prop.width, prop.height);
        }

        ctx.fillStyle = "#665171";
        ctx.fillRect(510, 66, 6, 20);
        ctx.fillRect(510, 82, 6, 4);
        ctx.fillStyle = "#d299bd";
        ctx.fillRect(512, 70, 2, 4);
        ctx.fillStyle = "#aaa0b2";
        ctx.font = "10px monospace";
        ctx.fillText("SAÍDA", 500, 60);

        drawGate(ctx, gateOpen);

        ctx.strokeStyle = "rgba(157, 127, 168, 0.32)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, 20);
        ctx.lineTo(410, 20);
        ctx.moveTo(510, 20);
        ctx.lineTo(width - 20, 20);
        ctx.moveTo(20, 20);
        ctx.lineTo(20, height - 20);
        ctx.moveTo(width - 20, 20);
        ctx.lineTo(width - 20, height - 20);
        ctx.moveTo(20, height - 20);
        ctx.lineTo(width - 20, height - 20);
        ctx.stroke();

        const vignette = ctx.createRadialGradient(width / 2, height / 2, 140, width / 2, height / 2, 600);
        vignette.addColorStop(0, "rgba(4, 5, 12, 0.02)");
        vignette.addColorStop(1, "rgba(4, 5, 12, 0.62)");
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
    }

    function collides(x, y, playerWidth, playerHeight, gateOpen) {
        const left = x - playerWidth / 2;
        const right = x + playerWidth / 2;
        const top = y - playerHeight / 2;
        const bottom = y + playerHeight / 2;

        const hitsObstacle = obstacles.some((obstacle) =>
            left < obstacle.x + obstacle.width &&
            right > obstacle.x &&
            top < obstacle.y + obstacle.height &&
            bottom > obstacle.y
        );

        const hitsGate = !gateOpen &&
            left < 510 &&
            right > 410 &&
            top < 20 &&
            bottom > 0;

        return hitsObstacle || hitsGate;
    }

    function findNextStep(startX, startY, targetX, targetY, actorWidth = 18, actorHeight = 20) {
        const columns = width / tileSize;
        const rows = height / tileSize;
        const toCell = (x, y) => ({
            column: Math.max(0, Math.min(columns - 1, Math.floor(x / tileSize))),
            row: Math.max(0, Math.min(rows - 1, Math.floor(y / tileSize)))
        });
        const start = toCell(startX, startY);
        const target = toCell(targetX, targetY);
        const startIndex = start.row * columns + start.column;
        const targetIndex = target.row * columns + target.column;
        const previous = new Int32Array(columns * rows);
        previous.fill(-1);
        const queue = new Int32Array(columns * rows);
        let queueHead = 0;
        let queueTail = 0;
        previous[startIndex] = startIndex;
        queue[queueTail++] = startIndex;

        while (queueHead < queueTail && previous[targetIndex] === -1) {
            const current = queue[queueHead++];
            const column = current % columns;
            const row = Math.floor(current / columns);
            const neighbors = [
                [column + 1, row],
                [column - 1, row],
                [column, row + 1],
                [column, row - 1]
            ];

            for (const [nextColumn, nextRow] of neighbors) {
                if (nextColumn < 0 || nextColumn >= columns || nextRow < 0 || nextRow >= rows) continue;
                const next = nextRow * columns + nextColumn;
                if (previous[next] !== -1) continue;

                const centerX = nextColumn * tileSize + tileSize / 2;
                const centerY = nextRow * tileSize + tileSize / 2;
                if (collides(centerX, centerY, actorWidth, actorHeight, false)) continue;
                previous[next] = current;
                queue[queueTail++] = next;
            }
        }

        if (previous[targetIndex] === -1) return { x: targetX, y: targetY };

        let next = targetIndex;
        while (previous[next] !== startIndex && next !== startIndex) {
            next = previous[next];
        }

        if (next === startIndex) return { x: targetX, y: targetY };
        return {
            x: (next % columns) * tileSize + tileSize / 2,
            y: Math.floor(next / columns) * tileSize + tileSize / 2
        };
    }

    function createGemSpots(amount) {
        const spots = [];
        const key = { x: 464, y: 92 };

        for (let row = 1; row < height / tileSize - 1; row++) {
            for (let column = 1; column < width / tileSize - 1; column++) {
                const x = column * tileSize + tileSize / 2;
                const y = row * tileSize + tileSize / 2;
                const nearStart = Math.hypot(x - 106, y - 316) < 80;
                const nearKey = Math.hypot(x - key.x, y - key.y) < 32;
                if (!nearStart && !nearKey && !collides(x, y, 18, 20, false)) {
                    spots.push({ x, y });
                }
            }
        }

        let seed = 2612026;
        const random = () => {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            return seed / 4294967296;
        };
        for (let index = spots.length - 1; index > 0; index--) {
            const other = Math.floor(random() * (index + 1));
            [spots[index], spots[other]] = [spots[other], spots[index]];
        }

        if (spots.length < amount) {
            throw new Error(`O mapa possui apenas ${spots.length} espaços para joias; ${amount} foram solicitados.`);
        }
        return spots.slice(0, amount);
    }

    return { width, height, draw, collides, findNextStep, createGemSpots };
})();
