class Menu extends Phaser.Scene {
    constructor() {
        super("Menu");
    }

    preload() {
        // Carga imágenes
        this.load.image("boton", "Assets1/PLAY.png");
        this.load.image("boton1", "Assets1/EXIT.png");
        this.load.image("fondo", "Assets1/primer_frame.png");
        this.load.image("logo", "Assets1/LOGO.png");

        // Carga música
        this.load.audio("musicaFondo", "assets/musica.mp3");
    }

    create() {
        // Reproducir música solo si no existe ya
        if (!this.sound.get("musicaFondo")) {
            this.musica = this.sound.add("musicaFondo", { loop: true, volume: 0.5 });
            this.musica.play();
        }

        // Fondo
        this.add.image(400, 430, "fondo").setOrigin(0.5, 0.5).setScale(2.7);

        // Imagen arriba del botón
        this.add.image(780, 300, "logo").setOrigin(0.5).setScale(0.5);

        // Botón
        const boton = this.add.image(580, 600, "boton").setInteractive().setScale(0.2);

        const boton1 = this.add.image(1000, 600, "boton1").setInteractive().setScale(0.2);


        // Click en botón -> pasar a nivel1
        boton.on("pointerdown", () => {
            this.scene.start("Controles"); // Cambia a tu escena de juego
        });

        boton1.on("pointerdown", () => {
            window.location.href = "https://www.google.com";
        });


        // Efectos hover
        // Efecto zoom suave al pasar el mouse
        boton.on("pointerover", () => {
            boton.setScale(0.25);   // Aumenta el tamaño (10%)
        });

        // Volver al tamaño normal al quitar el mouse
        boton.on("pointerout", () => {
            boton.setScale(0.2);     // Vuelve a la escala original
        });


        boton1.on("pointerover", () => {
            boton1.setScale(0.25);   // Aumenta el tamaño (10%)
        });

        // Volver al tamaño normal al quitar el mouse
        boton1.on("pointerout", () => {
            boton1.setScale(0.2);     // Vuelve a la escala original
        });



    }
}
