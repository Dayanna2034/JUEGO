class Controles extends Phaser.Scene {
    constructor() {
        super("Controles");
    }

preload() {
        this.load.image("finalFondo", "Assets1/primer_frame.png");
        this.load.image("controles", "Assets1/Instrucciones.png");
        this.load.image("botonContinue", "Assets1/Continue.png");
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fondo
        const fondo = this.add.image(width / 2, height / 2, "finalFondo");
        fondo.setDisplaySize(width, height);

        // Panel oscuro
        const panel = this.add.rectangle(
            width / 2, height / 2,
            width, height,
            0x000000, 0.55
        );


        // Imagen de controles
        const controlesImg = this.add.image(width / 2, height * 0.49, "controles");
        controlesImg.setDepth(10);
        controlesImg.setScale(0.8);


        // Botón
        const botonContinue = this.add.image(760, 830, "botonContinue").setInteractive().setScale(0.15).setDepth(20);

           // Click en botón -> pasar a nivel1
        botonContinue.on("pointerdown", () => {
            this.scene.start("nivel1"); // Cambia a tu escena de juego
        });

       // Efectos hover
        // Efecto zoom suave al pasar el mouse
        botonContinue.on("pointerover", () => {
            botonContinue.setScale(0.2);   // Aumenta el tamaño (10%)
        });

        // Volver al tamaño normal al quitar el mouse
        botonContinue.on("pointerout", () => {
            botonContinue.setScale(0.15);     // Vuelve a la escala original
        });

        
    }
}