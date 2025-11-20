class scene1_22 extends Phaser.Scene {

    constructor() {
        super("nivel2");
    }

    preload() {
        this.load.image("fondo2", "./assets/final.jpg");
        this.load.spritesheet("jugador", "./assets/elisa1.png", { frameWidth: 143, frameHeight: 144 });
        this.load.spritesheet("jugador2", "./assets/atacacion.png", { frameWidth: 200, frameHeight: 144 });

        this.load.spritesheet("dragon", "./assets/dragon.png", { frameWidth: 661, frameHeight: 377 });
        this.load.spritesheet("puerta", "./assets/puerta.png", { frameWidth: 200, frameHeight: 250 });

        this.load.image('corazon', './assets/corazon.png');
        this.load.image('key', './assets/key.png');
        this.load.image('coin', './assets/coin.png');

        this.load.image("npcPortrait", "./assets/elisare.png");
        // Cargar el sonido ambiental (música de fondo)
        //this.load.audio("sonidoAmbiental", "./assets/musicaa.mp3");
        this.load.audio("musicaNivel2", "assets/batallamusica.mp3");
    }

    create() {
        // Detener la música actual del menú
        this.sound.stopAll();

        // Reproducir música del nivel 2
        this.musica = this.sound.add("musicaNivel2", {
            loop: true,
            volume: 0.7
        });

        this.musica.play();
        // Fondo
        var fondo = this.add.image(745, 450, "fondo2");
        fondo.setScale(1.3);


        // === JUGADOR ===
        this.jugador = this.physics.add.sprite(60, 500, "jugador");
        this.jugador.setScale(0.8);
        this.jugador.setCollideWorldBounds(true);
        this.jugador.body.setSize(90, 90);  // ancho y alto del hitbox
        //this.jugador.body.setOffset(10, 10); // desplazamiento dentro del sprite
        this.jugador.setDepth(1);

        // === Dragon ===
        this.dragon = this.physics.add.sprite(1300, 400, "dragon");
        this.dragon.setScale(0.9);
        this.dragon.setCollideWorldBounds(true);
        this.dragon.body.setSize(400, 250);  // ancho y alto del hitbot
        this.dragon.setDepth(0);




        // === MONEDA ===
        let posicionesMonedas = [
            { x: 510, y: 150 },
            { x: 1200, y: 220 },
            { x: 320, y: 450 },
            { x: 820, y: 450 },

        ];
        this.coins = this.physics.add.group();// Crear grupo de monedas con física
        posicionesMonedas.forEach(pos => {
            let coin = this.coins.create(pos.x, pos.y, 'coin');
            coin.setScale(0.12);
            coin.body.setSize(400, 380);
            coin.body.setAllowGravity(true);       // Para que caiga
            coin.setCollideWorldBounds(true);      // Para que no salga del mundo
            coin.setBounce(0.3);                    // Opcional: que rebote un poco
        });
        // Colisión jugador-moneda
        this.physics.add.overlap(this.jugador, this.coins, this.recogerMoneda, null, this);


        // === VIDA ===
        this.newvida = this.physics.add.sprite(700, 500, "corazon");
        this.newvida.setScale(0.08);

        // ✨ Hacer que flote
        this.newvida.body.setAllowGravity(false);  // no cae
        this.newvida.setCollideWorldBounds(false); // no choca con bordes

        this.tweens.add({
            targets: this.newvida,
            y: this.newvida.y - 10,
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        this.physics.add.overlap(this.jugador, this.newvida, this.recogerVida, null, this);


        this.vida = 3; // por ejemplo 3 vidas
        this.inmune = false; // para no recibir daño varias veces por segundo
        this.muerto = false;
        this.tieneLlave = false;

        //hitbox ataque       
        this.hitbox = this.physics.add.sprite(0, 0, null);
        this.hitbox.setSize(50, 50); // tamaño del hitbox del ataque
        this.hitbox.setVisible(false);
        this.hitbox.body.enable = false;

        // === HUD de puntaje ===
        this.score = 0;  // puntaje inicial
        this.scoreText = this.add.text(1200, 40, 'Puntaje: 0', {
            fontSize: '30px',
            fill: '#ffffff'  // color amarillo para que destaque
        });
        this.scoreText.setScrollFactor(0);  // que no se mueva con la cámara    


        // === Animaciones ===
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

        // Animación de saltar
        this.anims.create({
            key: "saltar",
            frames: this.anims.generateFrameNumbers("jugador", { start: 6, end: 8 }),
            frameRate: 10,
            repeat: 0
        });

        // Animación de agacharse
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
        // === anamacion puerta ===
        this.anims.create({
            key: "abrir",
            frames: this.anims.generateFrameNumbers("puerta", { start: 0, end: 3 }),
            frameRate: 10,
            repeat: 0
        });


        // === ANIMACIONES DE Dragon ===


        this.anims.create({
            key: "dragon_mover",
            frames: this.anims.generateFrameNumbers("dragon", { start: 3, end: 11 }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: "dragon_quieto",
            frames: [{ key: "dragon", frame: 0 }],
            frameRate: 1
        });

        this.anims.create({
            key: "dragon_atacar",
            frames: this.anims.generateFrameNumbers("dragon", { start: 12, end: 20 }), // Ajusta según tu hoja de sprites
            frameRate: 10,
            repeat: 0
        });

         this.anims.create({
            key: "dragon_idle",
            frames: this.anims.generateFrameNumbers("dragon", { start: 0, end: 3 }), // Ajusta según tu hoja de sprites
            frameRate: 10,
            repeat: 0
        });

        this.anims.create({
            key: "dragon_morir",
            frames: this.anims.generateFrameNumbers("dragon", { start: 28, end: 33 }), 
            frameRate: 10,
            repeat: 0
        });

        
        // === Controles ===
        this.cursors = this.input.keyboard.createCursorKeys();
        this.qKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);


        //perdiendo la razon XD
        const plataformas = [
            { x: 800, y: 795, width: 1600, height: 330 },

        ];



        plataformas.forEach(plataforma => {
            const rect = this.add.rectangle(plataforma.x, plataforma.y, plataforma.width, plataforma.height, 0x000000, 0);
            this.physics.add.existing(rect, true);

            // jugadores y monedas
            this.physics.add.collider(this.jugador, rect);
            this.physics.add.collider(this.coins, rect);
            this.physics.add.collider(this.dragon, rect);
        });

        // Crear grupo de corazones
        this.corazones = this.add.group();

        for (let i = 0; i < this.vida; i++) {
            const heart = this.add.image(30 + i * 40, 40, 'corazon');
            heart.setScrollFactor(0);
            heart.setScale(0.09);
            this.corazones.add(heart);
        }
        // === CUADRO DE TEXTO ===
        // Cuadro de diálogo
        this.cajaDialogo = this.add.rectangle(750, 780, 800, 150, 0x000000, 0.85);
        this.cajaDialogo.setDepth(10);
        this.cajaDialogo.setStrokeStyle(4, 0xffffff); // borde blanco estilo retro
        this.cajaDialogo.setVisible(false);

        // Retrato del personaje
        this.retrato = this.add.image(450, 780, "npcPortrait");
        this.retrato.setScale(0.28);
        this.retrato.setDepth(11);
        this.retrato.setVisible(false);

        // Texto "Presiona espacio para cerrar"
        this.textoCerrar = this.add.text(820, 820, "Presiona ESPACIO para cerrar", {
            fontSize: "18px",
            fill: "#aaaaaa",
            fontStyle: "italic"
        });
        this.textoCerrar.setDepth(11);
        this.textoCerrar.setVisible(false);

        // Texto del diálogo con espacio a la derecha
        this.textoDialogo = this.add.text(550, 740, "", {
            fontSize: "22px",
            fill: "#ffffff",
            wordWrap: { width: 1000 }
        });
        this.textoDialogo.setDepth(11);
        this.textoDialogo.setVisible(false);


        this.time.delayedCall(300, () => {
            this.mostrarDialogo("Finalmente ha llegado la hora, el punto\ndébil del Dragón es su cabeza");
            this.textoCerrar.setVisible(true);  // Mostrar el texto de cierre
        });

        this.input.keyboard.on("keydown-SPACE", () => {
            this.cajaDialogo.setVisible(false);
            this.retrato.setVisible(false);
            this.textoDialogo.setVisible(false);
            this.textoCerrar.setVisible(false);  // Ocultar texto de cierre
        });
        this.estaAtacando = false;  // Bandera para saber si el dragón está atacando

// === DRAGON ===
    this.dragonVida = 5;  // Vida inicial del dragón
    this.dragonVidaMax = 5;
    this.dragonActivo = true;  
this.dragonMurio = false;
        // En el método `create()`, ya tienes el hitbox para el ataque del dragón, ahora lo gestionamos:
        this.hitboxDragon = this.physics.add.sprite(0, 0, null); // hitbox vacío
        this.hitboxDragon.setSize(70, 100); // Ajusta el tamaño del hitbox según lo que necesites
        this.hitboxDragon.setVisible(false); // Lo dejamos invisible por ahora
        this.hitboxDragon.body.setAllowGravity(false);
        // Detecta colisión entre el hitbox del dragón y el jugador
        this.physics.add.overlap(this.hitboxDragon, this.jugador, this.danarJugador, null, this);


    this.hitboxCabezaDragon = this.physics.add.sprite(this.dragon.x, this.dragon.y - 100, null);  // Posición de la cabeza
    this.hitboxCabezaDragon.setSize(50, 70);  // Tamaño adecuado para la cabeza
    this.hitboxCabezaDragon.setVisible(false);  // Lo dejamos invisible
    this.hitboxCabezaDragon.body.setAllowGravity(false);  // Desactivamos la gravedad

    // Habilitar la detección de colisiones
    this.physics.add.overlap(this.hitbox, this.hitboxCabezaDragon, this.danarDragon, null, this);

// === DRAGON BARRA===
    this.dragonBar = this.add.graphics();
this.dragonBar.setScrollFactor(0); // que no se mueva con la cámara

this.actualizarBarraDragonFija();
// Texto del jefe
this.dragonNombreText = this.add.text(450, 100, "Noctharion: Señor del Abismo", {
    fontSize: "32px",
    color: "#ffffff",
    fontStyle: "bold"
});
this.dragonNombreText.setScrollFactor(0); // que no se mueva con la cámara

        
}

irEscenaFinal() {
    this.time.delayedCall(800, () => {
        this.scene.start("EscenaFinal");
    });
}



actualizarBarraDragonFija() {
    const x = 450;  
    const y = 150;   
    const width = 500;
    const height = 20;

    const porcentaje = this.dragonVida / this.dragonVidaMax;

    this.dragonBar.clear();

    // Fondo
    this.dragonBar.fillStyle(0x000000, 0.7);
    this.dragonBar.fillRect(x, y, width, height);

    // Vida roja
    this.dragonBar.fillStyle(0xff0000);
    this.dragonBar.fillRect(x, y, width * porcentaje, height);
}


soltarMonedas(x, y) {
    for (let i = 0; i < 15; i++) {   // cuántas monedas quieres
        let coin = this.coins.create(x, y, 'coin');

        coin.setScale(0.12);
        coin.body.setSize(400, 380);

        coin.body.setAllowGravity(true);  
        coin.setBounce(0.6);              // buen rebote
        coin.setCollideWorldBounds(true);

        // Velocidad aleatoria para que "explote"
        coin.setVelocity(
            Phaser.Math.Between(-200, 200),
            Phaser.Math.Between(-300, -150)
        );
    }
}


danarDragon() {


if (!this.dragonActivo) return;
    if (this.dragonInmune) return;

    this.dragonInmune = true;

    if (this.dragonVida > 0) {
        this.dragonVida--;

        // Efecto rojo
        this.dragon.setTint(0xff0000);
        this.time.delayedCall(150, () => this.dragon.clearTint());

        // Quitar inmunidad
        this.time.delayedCall(250, () => { this.dragonInmune = false; });

        // Si muere:
        if (this.dragonVida <= 0) {

            this.dragonActivo = false;
            this.dragon.setVelocity(0);
            this.dragon.body.enable = false;

            this.hitboxDragon.body.enable = false;
            this.hitboxCabezaDragon.body.enable = false;

            // ▶️ 1. Animación de morir
            this.dragon.anims.play("dragon_morir", true);

            // Esperar a que termine la animación
            this.dragon.once("animationcomplete-dragon_morir", () => {

                // 🕒 2. Esperar un momento antes de soltar monedas y destruir
                this.time.delayedCall(600, () => {  // 800 ms = 0.8 segundos
                        
                    // 💰 3. Soltar monedas (más lento)
                    this.soltarMonedas(this.dragon.x, this.dragon.y - 50);

                    // 💥 4. Destruir dragón e hitboxes
                    this.dragon.destroy();
                    this.hitboxDragon.destroy();
                    this.hitboxCabezaDragon.destroy();
                });
            });
        }
    }
}

mostrarGameOver() {
    // Pasar el nombre del nivel o cualquier dato que necesites a la escena Game Over
    this.scene.start("gameOver", { nivelActual: this.scene.key }); // Cambia "gameOver" por el nombre de tu escena de Game Over
}



// Función que maneja el daño al jugador

danarJugador() {
    const agachado = (this.jugador.anims.currentAnim && this.jugador.anims.currentAnim.key === "agacharse");
    const atacando = (this.jugador.anims.currentAnim && this.jugador.anims.currentAnim.key === "atacar");

    if (agachado || atacando) {
        return;
    }

    if (!this.inmune && !this.muerto) {
        // El jugador recibe daño
        this.vida--;  // Decrementa la vida del jugador
        this.inmune = true;  // Hacer al jugador inmune por un tiempo


        this.corazones.getChildren().forEach((heart, index) => {
            if (index >= this.vida) {
                heart.setAlpha(0.2);  // Reduce la visibilidad de los corazones restantes
            }
        });

        this.jugador.setTint(0xff0000);  // El jugador se pone rojo para indicar que recibió daño

        // Verifica si el jugador murió
        if (this.vida <= 0) {
            this.muerto = true;
            this.jugador.setAlpha(0);  
            console.log("¡Has muerto!");
              this.mostrarGameOver();
        }

        // Desactiva la inmunidad después de 1 segundo
        this.time.delayedCall(1000, () => {
            this.inmune = false;
            this.time.delayedCall(30, () => {
                this.jugador.clearTint();  // El jugador vuelve a su color original
            });
        });
    }
}


moverDragonHaciaJugador() {
  // ⛔ DETENER movimiento y animaciones si ya murió
 if (!this.dragon) return;

    // 🔥 muerto definitivo
    if (this.dragonMurio) return;

    // ⚰️ Está muriendo → no se mueve, pero deja animación de morir correr
    if (this.dragonVida <= 0) {
        this.dragon.setVelocityX(0);
        return;
    }


    const distanciaX = Math.abs(this.jugador.x - this.dragon.x);
    const rangoDeDetencion = 300;
    const velocidadDragon = 50;
    const tiempoDePausa = 2000;

    // Movimiento hacia el jugador
    if (distanciaX > rangoDeDetencion && !this.estaEnPausa) {
        if (this.jugador.x < this.dragon.x) {
            this.dragon.setVelocityX(-velocidadDragon);
            this.dragon.setFlipX(true);
            this.dragon.anims.play("dragon_mover", true);
        } else {
            this.dragon.setVelocityX(velocidadDragon);
            this.dragon.setFlipX(false);
            this.dragon.anims.play("dragon_mover", true);
        }
    }

    // Ataque
    else if (distanciaX <= rangoDeDetencion && !this.estaEnPausa && !this.estaAtacando) {
        this.dragon.setVelocityX(0);
        this.dragon.anims.play("dragon_atacar", true);

        this.hitboxDragon.body.enable = true;
        const offset = this.dragon.flipX ? -180 : 180;
        this.hitboxDragon.setPosition(this.dragon.x + offset, this.dragon.y);

        this.hitboxDragon.setVisible(true);

        this.time.delayedCall(200, () => {
            this.hitboxDragon.body.enable = false;
            this.hitboxDragon.setVisible(false);
        });

        this.estaAtacando = true;
        this.estaEnPausa = true;

        setTimeout(() => {
            this.estaEnPausa = false;
            this.estaAtacando = false;
        }, tiempoDePausa);
    }
}

    mostrarDialogo(texto) {
        if (this.dialogoActivo) return;

        this.dialogoActivo = true;
        this.cajaDialogo.setVisible(true);
        this.retrato.setVisible(true);
        this.textoDialogo.setVisible(true);

        this.textoDialogo.setText("");

        let i = 0;
        this.tiempoDialogo = this.time.addEvent({
            delay: 35, // velocidad de escritura
            callback: () => {
                this.textoDialogo.setText(texto.substring(0, i));

                i++;
                if (i > texto.length) {
                    this.tiempoDialogo.remove();
                    this.dialogoActivo = false;
                }
            },
            loop: true
        });
    }





    recogerMoneda(jugador, coin) {
        coin.disableBody(true, true);  // hace desaparecer la moneda

        // Sumar 10 puntos
        this.score += 10;
        this.scoreText.setText('Puntaje: ' + this.score);
        // ✔️ Revisar si llegó a 190
    if (this.score >= 190) {
        this.scene.start("EscenaFinal");
    }
    
    }



    recogerVida(jugador, newvida) {
        this.vida++; // aumentar vida
        newvida.destroy();

        // Agregar un corazón nuevo al HUD
        const heart = this.add.image(30 + (this.vida - 1) * 40, 40, 'corazon');
        heart.setScrollFactor(0);
        heart.setScale(0.09);
        this.corazones.add(heart);
    }

    atacar() {
        this.jugador.play("atacar", true);

        // Activar hitbox durante el ataque
        this.hitbox.body.enable = true;
        this.hitbox.setVisible(false);

        // Posicionar hitbox frente al jugador
        const offset = this.jugador.flipX ? -40 : 40;

        this.hitbox.setPosition(
            this.jugador.x + offset,
            this.jugador.y
        );

        // Desactivar hitbox después de 200ms
        this.time.delayedCall(200, () => {
            this.hitbox.body.enable = false;
        });
    }

golpeJugador(jugador, bat) {
        // Ignorar si el murciélago ya murió

        const agachado = (jugador.anims.currentAnim && jugador.anims.currentAnim.key === "agacharse");

        // No recibir daño si está atacando
        const atacando = (jugador.anims.currentAnim && jugador.anims.currentAnim.key === "atacar");

        // SI agachado O atacando → NO recibir daño
        if (agachado || atacando) {
            return;
        }

        // Ignorar si el jugador está inmune
        if (this.inmune) return;

        // Aplicar daño
        this.vida--;
        console.log("Vida:", this.vida);

        // Ocultar un corazón
        const heartsArray = this.corazones.getChildren();
        if (heartsArray[this.vida]) {
            heartsArray[this.vida].setVisible(false);
        }

        // Pequeño "golpe" hacia atrás
        const direccion = (jugador.x < bat.x) ? -1 : 1;
        jugador.setVelocityX(-200 * direccion);

        // Efecto de daño (parpadeo)
        jugador.setTint(0xff0000);

        this.inmune = true;

        // Quitar efecto de daño después de 500ms
        this.time.delayedCall(500, () => {
            jugador.clearTint();
        });

        // Quitar inmunidad después de 1000ms
        this.time.delayedCall(1000, () => {
            this.inmune = false;
        });

        // Revisar si el jugador muere
        if (this.vida <= 0) {
            this.muerto = true;
            jugador.setTint(0x000000);
            jugador.setVelocity(0);
            jugador.anims.stop();
            console.log("¡Has muerto!");
            // Esperar 1 seg y mostrar pantalla Game Over
            this.time.delayedCall(1000, () => {
                this.scene.start("gameOver", { nivelActual: this.scene.key });
            });
        }

    }


update() {
    // Actualiza la barra para que siga al dragón
this.actualizarBarraDragonFija();

// Actualizar hitbox y movimiento solo si el dragón existe y sigue activo
if (this.dragon && this.dragon.active) {
    // Offset cambia según hacia dónde mira el dragón
    const offsetCabeza = this.dragon.flipX ? -170 : 170;

    this.hitboxCabezaDragon.setPosition(
        this.dragon.x + offsetCabeza,
        this.dragon.y - 30
    );

    this.moverDragonHaciaJugador();
}


         // Ajusta según la cabeza del dragón
        // Reproducir música ambiental de fondo en bucle
        //this.sonidoAmbiental = this.sound.add("sonidoAmbiental", { loop: true, volume: 0.5 });  // Ajusta el volumen si es necesario
        //this.sonidoAmbiental.play();

        const onGround = this.jugador.body.touching.down;

        // Bloquear movimiento cuando el jugador muere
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




        // ============================
        //   MOVIMIENTO DEL JUGADOR
        // ============================
        if (this.jugador.anims.currentAnim && this.jugador.anims.currentAnim.key === "atacar") {
            if (this.jugador.anims.isPlaying) {
                return;
            }
        }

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
