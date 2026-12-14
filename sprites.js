const Sprites = (() => {
    const sheet = new Image();
    const playerSheet = new Image();
    const enemySheet = new Image();
    const scenerySheet = new Image();
    const buildingsSheet = new Image();
    const playerFrameWidth = 100;
    const playerFrameHeight = 122;
    const enemyFrameWidth = 95;
    const enemyFrameHeight = 118;
    let loaded = false;
    let loadPromise;
    const characterFrames = { player: [], bear: [] };

    const buildingFrames = {
        ticket: { x: 5, y: 11, width: 205, height: 297 },
        carousel: { x: 327, y: 2, width: 264, height: 318 },
        games: { x: 694, y: 11, width: 265, height: 295 },
        maintenance: { x: 1053, y: 17, width: 297, height: 287 }
    };

    const sceneryFrames = {
        treeBloom: { x: 0, y: 0, width: 252, height: 324 },
        treeRound: { x: 250, y: 8, width: 238, height: 310 },
        treeDead: { x: 488, y: 12, width: 224, height: 312 },
        treeWillow: { x: 716, y: 8, width: 216, height: 316 },
        treePine: { x: 920, y: 8, width: 184, height: 314 },
        lamp: { x: 1096, y: 28, width: 104, height: 292 },
        lampTriple: { x: 1212, y: 36, width: 144, height: 286 },
        bush: { x: 14, y: 328, width: 126, height: 108 },
        bushSmall: { x: 140, y: 328, width: 112, height: 100 },
        bushFlowers: { x: 260, y: 340, width: 100, height: 92 },
        bushWide: { x: 364, y: 320, width: 146, height: 112 },
        bushDark: { x: 516, y: 316, width: 156, height: 112 },
        bushTall: { x: 680, y: 324, width: 84, height: 132 },
        fence: { x: 768, y: 324, width: 256, height: 132 },
        bench: { x: 788, y: 464, width: 220, height: 96 },
        stone: { x: 486, y: 436, width: 106, height: 68 },
        grass: { x: 204, y: 438, width: 76, height: 76 },
        signpost: { x: 358, y: 588, width: 132, height: 180 },
        fountain: { x: 778, y: 592, width: 200, height: 176 }
    };

    function load() {
        if (loadPromise) return loadPromise;

        loadPromise = Promise.all([
            loadImage(sheet, "assets/parque-sprites.png"),
            loadImage(playerSheet, "assets/player.png"),
            loadImage(enemySheet, "assets/enemis.png"),
            loadImage(scenerySheet, "assets/coisas.png"),
            loadImage(buildingsSheet, "assets/casas.png")
        ]).then(() => {
            for (let direction = 0; direction < 4; direction++) {
                for (let frame = 0; frame < 4; frame++) {
                    characterFrames.player[direction * 4 + frame] = createPlayerFrame(frame, direction);
                    characterFrames.bear[direction * 4 + frame] = createEnemyFrame(frame, direction);
                }
            }
            loaded = true;
        });

        return loadPromise;
    }

    function loadImage(image, source) {
        return new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = () => reject(new Error(`Não foi possível carregar ${source}.`));
            image.src = source;
        });
    }

    function createPlayerFrame(frame, direction) {
        const canvas = document.createElement("canvas");
        canvas.width = playerFrameWidth;
        canvas.height = playerFrameHeight;
        const frameContext = canvas.getContext("2d");
        frameContext.drawImage(
            playerSheet,
            frame * playerFrameWidth,
            direction * playerFrameHeight,
            playerFrameWidth,
            playerFrameHeight,
            0,
            0,
            playerFrameWidth,
            playerFrameHeight
        );
        return canvas;
    }

    function createEnemyFrame(frame, direction) {
        const canvas = document.createElement("canvas");
        canvas.width = enemyFrameWidth;
        canvas.height = enemyFrameHeight;
        const frameContext = canvas.getContext("2d");
        const sourceY = direction * enemyFrameHeight;
        const sourceHeight = Math.min(enemyFrameHeight, enemySheet.naturalHeight - sourceY);
        frameContext.drawImage(
            enemySheet,
            frame * enemyFrameWidth,
            sourceY,
            enemyFrameWidth,
            sourceHeight,
            0,
            0,
            enemyFrameWidth,
            sourceHeight
        );
        return canvas;
    }

    function drawFrame(ctx, type, actor) {
        if (!loaded) return false;
        const frame = Math.max(0, Math.min(3, actor.frame || 0));
        const direction = Math.max(0, Math.min(3, actor.direction || 0));
        const width = 40;
        const height = type === "player" ? 49 : 50;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(
            characterFrames[type][direction * 4 + frame],
            Math.round(actor.x - width / 2),
            Math.round(actor.y - height + 10),
            width,
            height
        );
        return true;
    }

    function drawCrop(ctx, source, x, y, width, height) {
        return drawFromSheet(ctx, sheet, source, x, y, width, height);
    }

    function drawFromSheet(ctx, sourceSheet, source, x, y, width, height) {
        if (!loaded) return false;
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(sourceSheet, source.x, source.y, source.width, source.height, x, y, width, height);
        return true;
    }

    function drawPlayer(ctx, player) {
        return drawFrame(ctx, "player", player);
    }

    function drawBear(ctx, enemy) {
        return drawFrame(ctx, "bear", enemy);
    }

    function drawGem(ctx, x, y) {
        return drawCrop(ctx, { x: 24, y: 384, width: 104, height: 120 }, x - 10, y - 12, 20, 24);
    }

    function drawKey(ctx, x, y) {
        return drawCrop(ctx, { x: 152, y: 384, width: 104, height: 128 }, x - 12, y - 15, 24, 30);
    }

    function drawGate(ctx, isOpen) {
        const source = isOpen
            ? { x: 448, y: 368, width: 160, height: 128 }
            : { x: 288, y: 368, width: 160, height: 128 };
        return drawCrop(ctx, source, 420, 0, 80, 64);
    }

    function drawBuilding(ctx, name, x, y, width, height) {
        const source = buildingFrames[name];
        if (!source) throw new Error(`Sprite de construção desconhecido: ${name}.`);
        return drawFromSheet(ctx, buildingsSheet, source, x, y, width, height);
    }

    function drawScenery(ctx, name, x, y, width, height) {
        if (!loaded) return false;
        const source = sceneryFrames[name];
        if (!source) throw new Error(`Sprite de cenário desconhecido: ${name}.`);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(scenerySheet, source.x, source.y, source.width, source.height, x, y, width, height);
        return true;
    }

    return { load, drawPlayer, drawBear, drawGem, drawKey, drawGate, drawBuilding, drawScenery };
})();
