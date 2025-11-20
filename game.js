var config = {
    type: Phaser.AUTO,

    // Tamaño base del juego (tu resolución de diseño)
    width: 1500,
    height: 900,

    // 🔥 Escalado automático a cualquier pantalla
    scale: {
        mode: Phaser.Scale.FIT,              // Ajusta todo el juego a la pantalla
        autoCenter: Phaser.Scale.CENTER_BOTH // Lo centra en la ventana
    },

    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 800 },
            debug: true
        }
    },

    // Escenas del juego
    scene: [Menu, Controles, scene1, GameOver, scene1_22, EscenaFinal]
};

var game = new Phaser.Game(config);

var jugador;
var Enemigos;
