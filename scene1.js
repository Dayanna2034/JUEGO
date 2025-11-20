class scene1 extends Phaser.Scene {

    constructor() {
        super("nivel1");
    }

    preload() {
        this.load.image("Fondo", "Assets1/primer_frame.png");
        this.load.spritesheet("jugador", "./assets/elisa1.png", { frameWidth: 143, frameHeight: 144 });
        this.load.spritesheet("jugador2", "./assets/atacacion.png", { frameWidth: 200, frameHeight: 144 });

     
        this.load.spritesheet("puerta", "./assets/puerta.png", { frameWidth: 200, frameHeight: 250 });

        this.load.image("Pisos", "Assets1/Tiles.png"); // donde estan los patrones
        this.load.tilemapTiledJSON("tilemap", "Assets1/OBSTACULOS1.json"); // donde esta el archivo json

        this.load.image('corazon', './assets/corazon.png');
        this.load.image('key', './assets/key.png');
        this.load.image('coin', 'Assets1/Moneda.png');

        this.load.image("npcPortrait", "./assets/elisare.png");
        this.load.audio("musicalvl2", "assets/lvl2music.mp3");
    }

    create() {

        // Detener la música actual del menú
        this.sound.stopAll();

        // Reproducir música del nivel 2
        this.musica = this.sound.add("musicalvl2", {
            loop: true,
            volume: 0.7
        });
        this.musica.play();

        // Fondo
        let fondoImg = this.add.image(745, 450, "Fondo");
        fondoImg.setScale(2.8);

        // Mapa de Tiled
        let map = this.make.tilemap({ key: "tilemap" });
        let tileset = map.addTilesetImage("Tiles", "Pisos");
        let fondo = map.createLayer("Capa de patrones 1", tileset);
        fondo.setCollisionByProperty({ colision: true });

        // === JUGADOR ===
        this.jugador = this.physics.add.sprite(500, 500, "jugador");
        this.jugador.setScale(0.8);
        this.jugador.setCollideWorldBounds(true);
        this.jugador.body.setSize(90, 90);
        this.jugador.setDepth(1);

        // Colisión jugador–mapa (suelo/plataformas del tilemap)
        this.physics.add.collider(this.jugador, fondo);

        // === LLAVE ===
        this.key = this.physics.add.sprite(50, 100, "key");
        this.key.setScale(0.14);
        this.key.body.setAllowGravity(false);
        this.key.body.setSize(300, 500);
        this.key.setCollideWorldBounds(false);
        this.tweens.add({
            targets: this.key,
            y: this.key.y - 10,
            duration: 800,
            yoyo: true,
            repeat: -1
        });
        this.physics.add.overlap(this.jugador, this.key, this.recogerLlave, null, this);

        // === MONEDAS ===
        let posicionesMonedas = [
            { x: 510, y: 150 },
            { x: 50, y: 220 },
            { x: 320, y: 450 },
            { x: 820, y: 450 },
            { x: 930, y: 200 }
        ];

        this.coins = this.physics.add.group();
        posicionesMonedas.forEach(pos => {
            let coin = this.coins.create(pos.x, pos.y, 'coin');
            coin.setScale(0.035);
            coin.body.setSize(400, 380);
            coin.body.setAllowGravity(true);
            coin.setCollideWorldBounds(true);
            coin.setBounce(0.3);
        });

        // colisiones monedas
        this.physics.add.collider(this.coins, fondo);
        this.physics.add.overlap(this.jugador, this.coins, this.recogerMoneda, null, this);

        // === VIDA ===
        this.newvida = this.physics.add.sprite(700, 500, "corazon");
        this.newvida.setScale(0.08);
        this.newvida.body.setAllowGravity(false);
        this.newvida.setCollideWorldBounds(false);

        this.tweens.add({
            targets: this.newvida,
            y: this.newvida.y - 10,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        this.physics.add.overlap(this.jugador, this.newvida, this.recogerVida, null, this);

        this.vida = 3;
        this.inmune = false;
        this.muerto = false;
        this.tieneLlave = false;

        // Hitbox ataque (puedes dejarlo aunque ya no haya enemigos)
        this.hitbox = this.physics.add.sprite(0, 0, null);
        this.hitbox.setSize(50, 50);
        this.hitbox.setVisible(false);
        this.hitbox.body.enable = false;

        // === HUD Puntaje ===
        this.score = 0;
        this.scoreText = this.add.text(900, 40, 'Puntaje: 0', {
            fontSize: '30px',
            fill: '#ffffff'
        });
        this.scoreText.setScrollFactor(0);

        // === HUD Llave ===
        this.keyHUD = this.add.sprite(800, 50, "key");
        this.keyHUD.setScale(0.15);
        this.keyHUD.setScrollFactor(0);

        this.keyText = this.add.text(830, 40, '0', {
            fontSize: '30px',
            fill: '#ffffff'
        });
        this.keyText.setScrollFactor(0);

        this.keyHUD.setTint(0x555555);

        // === Animaciones jugador ===
        this.anims.create({
            key: "izquierda",
            frames: this.anims.generateFrameNumbers("jugador", { start: 9, end: 16 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "quieto",
            frames: [{ key: "jugador", frame: 0 }],
            frameRate: 1
        });

        this.anims.create({
            key: "derecha",
            frames: this.anims.generateFrameNumbers("jugador", { start: 10, end: 16 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "saltar",
            frames: this.anims.generateFrameNumbers("jugador", { start: 6, end: 8 }),
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: "agacharse",
            frames: this.anims.generateFrameNumbers("jugador", { start: 4, end: 4 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "atacar",
            frames: this.anims.generateFrameNumbers("jugador2", { start: 3, end: 3 }),
            frameRate: 10,
            repeat: 0
        });

        // === Controles ===
        this.cursors = this.input.keyboard.createCursorKeys();
        this.qKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);

        // === Púas (muerte instantánea) ===
        const puas = this.add.rectangle(572, 880, 150, 40, 0x000000, 0);
        this.physics.add.existing(puas, true);
        this.physics.add.overlap(this.jugador, puas, this.muerteInstantanea, null, this);

        // === Plataformas extras con rectángulos invisibles (si las quieres mantener) ===
        const plataformas = [
            { x: 1070, y: 795, width: 850, height: 250 },
            { x: 120, y: 840, width: 270, height: 250 },
            { x: 320, y: 680, width: 100, height: 20 },
            { x: 640, y: 640, width: 500, height: 20 },
            { x: 150, y: 568, width: 170, height: 20 },
            { x: 110, y: 410, width: 75, height: 20 },
            { x: 190, y: 460, width: 75, height: 20 },
            { x: 300, y: 515, width: 50, height: 20 },
            { x: 390, y: 575, width: 50, height: 20 }
        ];

        plataformas.forEach(plataforma => {
            const rect = this.add.rectangle(
                plataforma.x,
                plataforma.y,
                plataforma.width,
                plataforma.height,
                0x000000,
                0
            );
            this.physics.add.existing(rect, true);
            this.physics.add.collider(this.jugador, rect);
            this.physics.add.collider(this.coins, rect);
        });

        // === Corazones del HUD ===
        this.corazones = this.add.group();
        for (let i = 0; i < this.vida; i++) {
            const heart = this.add.image(30 + i * 40, 40, 'corazon');
            heart.setScrollFactor(0);
            heart.setScale(0.09);
            this.corazones.add(heart);
        }
    }

    recogerLlave(jugador, llave) {
        this.tieneLlave = true;
        llave.destroy();
        console.log("Llave recogida");

        this.keyHUD.clearTint();
        this.keyHUD.setTint(0xffffff);
        this.keyText.setText('1');
    }

    recogerMoneda(jugador, coin) {
        coin.disableBody(true, true);
        this.score += 10;
        this.scoreText.setText('Puntaje: ' + this.score);
    }

    recogerVida(jugador, newvida) {
        this.vida++;
        newvida.destroy();

        const heart = this.add.image(30 + (this.vida - 1) * 40, 40, 'corazon');
        heart.setScrollFactor(0);
        heart.setScale(0.09);
        this.corazones.add(heart);
    }

    atacar() {
        this.jugador.play("atacar", true);

        this.hitbox.body.enable = true;
        this.hitbox.setVisible(false);

        const offset = this.jugador.flipX ? -40 : 40;
        this.hitbox.setPosition(
            this.jugador.x + offset,
            this.jugador.y
        );

        this.time.delayedCall(200, () => {
            this.hitbox.body.enable = false;
        });
    }

    muerteInstantanea(jugador, puas) {
        this.muerto = true;
        jugador.setTint(0xff0000);
        jugador.setVelocity(0);
        jugador.anims.stop();
        console.log("¡Has muerto por las púas!");

        // ❌ Antes cambiaba de escena a "gameOver".
        // Ahora solo se queda muerto en la misma escena.
    }

    update() {

        const onGround = this.jugador.body.touching.down;

        if (this.muerto) {
            this.jugador.setVelocity(0);
            return;
        }

        // Ataque con Q
        if (Phaser.Input.Keyboard.JustDown(this.qKey)) {
            this.jugador.setVelocityX(0);
            this.atacar();
            this.jugador.anims.play("atacar", true);
            return;
        }

        // Movimiento del jugador
        if (this.cursors.left.isDown) {
            this.jugador.setVelocityX(-160);
            if (onGround) this.jugador.anims.play("izquierda", true);
            this.jugador.setFlipX(true);
        }
        else if (this.cursors.right.isDown) {
            this.jugador.setVelocityX(160);
            if (onGround) this.jugador.anims.play("derecha", true);
            this.jugador.setFlipX(false);
        }
        else if (this.cursors.down.isDown && onGround) {
            this.jugador.setVelocityX(0);
            this.jugador.anims.play("agacharse", true);
        }
        else {
            this.jugador.setVelocityX(0);
            if (onGround) this.jugador.anims.play("quieto");
        }

        if (this.cursors.up.isDown && onGround) {
            this.jugador.setVelocityY(-420);
            this.jugador.anims.play("saltar", true);
        }

        if (!onGround && this.jugador.body.velocity.y > 0) {
            this.jugador.anims.play("saltar", true);
        }
    }
}
