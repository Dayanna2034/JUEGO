class EscenaFinal extends Phaser.Scene {
    constructor() {
        super("EscenaFinal");
    }

preload() {
        // Aquí cargas la imagen SOLO para esta escena
        this.load.image("finalFondo0", "assets/sol.png");
        this.load.audio("musicafinal", "assets/finalmusic.mp3");
    }

create(data) {

      // Detener la música actual del menú
        this.sound.stopAll();

        // Reproducir música del nivel 2
        this.musica = this.sound.add("musicafinal", {
            loop: true,
            volume: 0.5
        });

        this.musica.play();

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // 📌 Imagen de fondo a pantalla completa
        const fondo = this.add.image(width / 2, height / 2, "finalFondo0");
    // 🟦 PANEL NEGRO TRANSLÚCIDO ENCIMA DEL FONDO
    const panel = this.add.rectangle(
        width / 2,
        height / 2,
        width,
        height,
        0x000000,
        0.55 // <- Transparencia (0 = transparente, 1 = sólido)
    );
        // Ajustar tamaño de la imagen al tamaño de la cámara
        fondo.setDisplaySize(width, height);

        // 📌 Texto épico del final
        this.add.text(width / 2, height * 0.2,
            "¡¡Has derrotado a Noctharion, Señor del Abismo!!",
            {
                fontSize: "45px",
                color: "#ffffff",
                align: "center"
            }
        ).setOrigin(0.5);

        // 📌 Texto pequeño
        this.add.text(width / 2, height * 0.35,
            "Restauraste la paz del pueblo...",
            {
                fontSize: "35px",
                color: "#dddddd",
                align: "center"
            }
        ).setOrigin(0.5);

        // 📌 Botón para reiniciar
        const boton = this.add.text(width / 2, height * 0.7,
            "Continuar",
            {
                fontSize: "34px",
                color: "#ffcc00",
                backgroundColor: "#00000099",
                padding: { left: 10, right: 10, top: 5, bottom: 5 }
            }
        )
        .setOrigin(0.5)
        .setInteractive();

        boton.on("pointerdown", () => {
            this.scene.start("nivel1"); // Cambia por tu escena inicial
        });

        // 🔥 Efecto de hover
        boton.on("pointerover", () => boton.setStyle({ color: "#ffffff" }));
        boton.on("pointerout", () => boton.setStyle({ color: "#ffcc00" }));
    }
}