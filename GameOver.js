class GameOver extends Phaser.Scene {
    constructor() {
        super("gameOver");
    }

    create(data) {
        const nivel = data.nivelActual; // nivel donde moriste

        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fondo negro translúcido
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);

        // Texto de GAME OVER
        this.add.text(width / 2, height / 2 - 100, "GAME OVER", {
            fontSize: "80px",
            color: "#ff3333",
            fontStyle: "bold",
        }).setOrigin(0.5);

        // Botón de reiniciar
        const boton = this.add.text(width / 2, height / 2 + 50, "REINICIAR", {
            fontSize: "50px",
            color: "#ffffff",
            backgroundColor: "#444444",
            padding: { x: 40, y: 20 }
        }).setOrigin(0.5).setInteractive();

        // Animación simple al pasar el mouse
        boton.on("pointerover", () => {
            boton.setStyle({ backgroundColor: "#666666" });
        });

        boton.on("pointerout", () => {
            boton.setStyle({ backgroundColor: "#444444" });
        });

        // Volver al nivel correspondiente
        boton.on("pointerdown", () => {
            this.scene.start(nivel); // reinicia el nivel donde moriste
        });
    }
}