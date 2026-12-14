(() => {
    const canvas = document.getElementById("game-canvas");
    const ctx = canvas.getContext("2d");
    const introScreen = document.getElementById("intro-screen");
    const startButton = document.getElementById("start-button");
    const menuButton = document.getElementById("menu-button");
    const screenEyebrow = document.getElementById("screen-eyebrow");
    const screenTitle = document.getElementById("screen-title");
    const screenDescription = document.getElementById("screen-description");
    const jumpscareScreen = document.getElementById("jumpscare-screen");
    const hud = document.getElementById("hud");
    const crystalCounter = document.getElementById("crystal-counter");
    const enemyCounter = document.getElementById("enemy-counter");
    const objectiveText = document.getElementById("objective-text");
    const jumpscareAudio = new Audio();
    jumpscareAudio.preload = "none";
    jumpscareAudio.src = "assets/audio/grito_urso.mp3";
    const input = { up: false, down: false, left: false, right: false };
    let player = new Player(106, 316);
    let collectibles = new Collectibles();
    let enemies = [];
    let gameState = "intro";
    let previousTime = 0;
    let jumpscareTimer = null;

    const keyDirections = {
        ArrowUp: "up",
        w: "up",
        W: "up",
        ArrowDown: "down",
        s: "down",
        S: "down",
        ArrowLeft: "left",
        a: "left",
        A: "left",
        ArrowRight: "right",
        d: "right",
        D: "right"
    };

    function render() {
        World.draw(ctx, collectibles.keyCollected);
        collectibles.draw(ctx);
        for (const enemy of enemies) enemy.draw(ctx);
        player.draw(ctx);
    }

    function clearInput() {
        input.up = false;
        input.down = false;
        input.left = false;
        input.right = false;
    }

    function updateHud() {
        crystalCounter.textContent = `Joias: ${collectibles.count}/${collectibles.gems.length}`;
        enemyCounter.textContent = `Criaturas: ${enemies.length}`;

        if (collectibles.count < collectibles.gems.length) {
            objectiveText.textContent = "Encontre 100 joias; a cada 10, outra criatura aparece.";
        } else if (!collectibles.keyCollected) {
            objectiveText.textContent = "A chave apareceu perto do píer. Pegue-a!";
        } else {
            objectiveText.textContent = "Portão aberto: alcance a saída no topo!";
        }
    }

    function addEnemy() {
        const available = [];
        for (let y = 48; y < World.height - 32; y += 48) {
            for (let x = 48; x < World.width - 32; x += 48) {
                if (
                    !World.collides(x, y, 22, 24, false) &&
                    Math.hypot(x - player.x, y - player.y) > 140 &&
                    enemies.every((enemy) => Math.hypot(x - enemy.x, y - enemy.y) > 48)
                ) {
                    available.push({ x, y });
                }
            }
        }

        if (available.length === 0) {
            throw new Error("Não há pontos seguros disponíveis para criar outra criatura.");
        }

        available.sort((first, second) =>
            Math.hypot(second.x - player.x, second.y - player.y) -
            Math.hypot(first.x - player.x, first.y - player.y)
        );
        const spawn = available[0];
        enemies.push(new Enemy(spawn.x, spawn.y, enemies.length));
    }

    function endGame() {
        gameState = "won";
        clearInput();
        hud.hidden = true;
        screenEyebrow.textContent = "Você saiu do parque";
        screenTitle.textContent = "Você conseguiu escapar.";
        screenDescription.textContent =
            "A chave girou no portão. Atrás de você, as luzes do parque se apagaram.";
        startButton.textContent = "Jogar novamente";
        menuButton.hidden = true;
        introScreen.hidden = false;
    }

    function playJumpscareSound() {
        jumpscareAudio.pause();
        jumpscareAudio.currentTime = 0;
        const playback = jumpscareAudio.play();
        if (playback && typeof playback.catch === "function") {
            playback.catch((error) => {
                console.warn("Não foi possível reproduzir assets/audio/grito_urso.mp3.", error);
            });
        }
    }

    function stopJumpscareSound() {
        jumpscareAudio.pause();
        jumpscareAudio.currentTime = 0;
    }

    function triggerJumpscare() {
        if (gameState !== "playing") return;

        gameState = "jumpscare";
        clearInput();
        hud.hidden = true;
        jumpscareScreen.hidden = false;
        jumpscareScreen.setAttribute("aria-hidden", "false");
        jumpscareScreen.classList.add("jumpscare-active");
        playJumpscareSound();
        jumpscareTimer = window.setTimeout(showGameOver, 2000);
    }

    function showGameOver() {
        if (gameState !== "jumpscare") return;

        jumpscareTimer = null;
        gameState = "lost";
        stopJumpscareSound();
        jumpscareScreen.hidden = true;
        jumpscareScreen.setAttribute("aria-hidden", "true");
        jumpscareScreen.classList.remove("jumpscare-active");
        hud.hidden = true;
        screenEyebrow.textContent = "A madrugada ficou em silêncio";
        screenTitle.textContent = "O urso encontrou você.";
        screenDescription.textContent =
            `Você coletou ${collectibles.count} de 100 joias. Tente novamente ou volte ao menu.`;
        startButton.textContent = "Tentar novamente";
        menuButton.hidden = false;
        introScreen.hidden = false;
    }

    function resetGame() {
        if (jumpscareTimer !== null) {
            window.clearTimeout(jumpscareTimer);
            jumpscareTimer = null;
        }
        stopJumpscareSound();
        jumpscareScreen.hidden = true;
        jumpscareScreen.setAttribute("aria-hidden", "true");
        jumpscareScreen.classList.remove("jumpscare-active");
        player = new Player(106, 316);
        collectibles = new Collectibles();
        enemies = [];
        gameState = "playing";
        clearInput();
        introScreen.hidden = true;
        hud.hidden = false;
        menuButton.hidden = true;
        updateHud();
        previousTime = performance.now();
        canvas.focus();
        render();
        requestAnimationFrame(update);
    }

    function showMenu() {
        if (jumpscareTimer !== null) {
            window.clearTimeout(jumpscareTimer);
            jumpscareTimer = null;
        }
        stopJumpscareSound();
        jumpscareScreen.hidden = true;
        jumpscareScreen.setAttribute("aria-hidden", "true");
        jumpscareScreen.classList.remove("jumpscare-active");
        gameState = "intro";
        clearInput();
        hud.hidden = true;
        screenEyebrow.textContent = "02:47 — a última volta";
        screenTitle.textContent = "O parque ainda está acordado.";
        screenDescription.textContent =
            "Colete 100 joias para revelar a chave. Pegue-a e alcance o portão no topo antes que as criaturas encontrem você.";
        startButton.textContent = "Entrar no parque";
        menuButton.hidden = true;
        introScreen.hidden = false;
    }

    function update(time) {
        if (gameState !== "playing") return;

        const delta = Math.min((time - previousTime) / 1000, 0.05);
        previousTime = time;
        player.update(delta, input, collectibles.keyCollected);
        collectibles.update(player, delta);

        const desiredEnemyCount = Math.floor(collectibles.count / 10);
        while (enemies.length < desiredEnemyCount) addEnemy();

        for (const enemy of enemies) {
            enemy.update(delta, player);
            if (enemy.touches(player)) {
                triggerJumpscare();
                return;
            }
        }

        if (collectibles.keyCollected && player.y < -10 && player.x > 430 && player.x < 490) {
            render();
            endGame();
            return;
        }

        updateHud();
        render();
        requestAnimationFrame(update);
    }

    startButton.addEventListener("click", resetGame);
    menuButton.addEventListener("click", showMenu);

    window.addEventListener("keydown", (event) => {
        const direction = keyDirections[event.key];
        if (!direction) return;
        event.preventDefault();
        if (gameState === "playing") input[direction] = true;
    });

    window.addEventListener("keyup", (event) => {
        const direction = keyDirections[event.key];
        if (direction) input[direction] = false;
    });

    window.addEventListener("blur", clearInput);

    render();
    Sprites.load().then(() => {
        startButton.disabled = false;
        render();
    }).catch((error) => {
        screenDescription.textContent = `Erro ao carregar as artes do jogo: ${error.message}`;
        console.error(error);
    });
})();
