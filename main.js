var juego = new Phaser.Game(1280, 720, );

var fondo, music;

var text, text1, text2, text3, text4, text5, text6, text7;
var personaje, personaje2, personaje3, personaje4;

var PrimerEdo = {

    preload: function () {
        juego.load.image('fondo', 'img/fondo.jpg.jpeg');
        juego.load.audio('musica', 'audio/temazo.mp3');
        juego.load.spritesheet('personaje', 'img/personaje3.png', 108, 140);
        juego.load.spritesheet('btn1', 'img/botones.png', 193, 71);
    },
 
    create: function () {
        function Myfunction() {
            console.log("Ouch!");

            juego.state.add('edodos', segundoEdo);
            juego.state.start('edodos');
        }
        fondo = juego.add.tileSprite(0, 0, 1280, 720, 'fondo');

        juego.add.button(543, 324.5, 'btn1', Myfunction,this,0,1,2);
 
        music = juego.add.audio('musica');
        music.addMarker('intro', 0, 3.7, 1, true);
        music.play('intro');

        text = juego.add.text(0, 0, 'Eduardo Garcia', { font: '30px Arial', fill: '#fff' });
        text.setTextBounds(500, 30, 120, 120);

        text1 = juego.add.text(0, 0, 'holaaaaaa', { font: '30px Arial', fill: '#fff' });
        text1.setTextBounds(100, 30, 280, 120);

        text2 = juego.add.text(0, 0, 'texto 3', { font: '30px Arial', fill: '#fff' });
        text2.setTextBounds(100, 30, 280, 920);

        text3 = juego.add.text(0, 0, 'Texto 4', { font: '30px Arial', fill: '#fff' });
        text3.setTextBounds(900, 30, 280, 120);

        text4 = juego.add.text(0, 0, 'Texto 5', { font: '30px Arial', fill: '#fff' });
        text4.setTextBounds(900, 30, 780, 920);

        text5 = juego.add.text(0, 0, 'Texto 6', { font: '30px Arial', fill: '#fff' });
        text5.setTextBounds(500, 30, 420, 920);

        text6 = juego.add.text(0, 0, 'Texto 7', { font: '30px Arial', fill: '#fff' });
        text6.setTextBounds(900, 30, 280, 720);

        text7 = juego.add.text(0, 0, 'Texto 8', { font: '30px Arial', fill: '#fff' });
        text7.setTextBounds(100, 30, 280, 720);

        personaje = juego.add.sprite(950, 50, 'personaje');
        personaje.animations.add('izquierda', [8,9,19], 10, true);
        personaje.animations.play('izquierda');

        personaje2 = juego.add.sprite(950, 500, 'personaje');
        personaje2.animations.add('arriba', [0,1,2], 10, true);
        personaje2.animations.play('arriba');

        personaje3 = juego.add.sprite(50, 500, 'personaje');
        personaje3.animations.add('derecha', [0,1,2], 10, true);
        personaje3.animations.play('derecha');

        personaje4 = juego.add.sprite(50, 50, 'personaje');
        personaje4.animations.add('abajo', [8,9,10], 10, true);
        personaje4.animations.play('abajo');

       
    },

    update: function () {

        fondo.tilePosition.x -= 1;

        // Movimiento
        personaje.x -= 5;     // izquierda
        personaje2.y -= 5;    // arriba
        personaje3.x += 5;    // derecha
        personaje4.y += 5;    // abajo

        // Reaparecer al salir de pantalla
        if (personaje.x < -personaje.width) {
            personaje.x = juego.width;
        }

        if (personaje2.y < -personaje2.height) {
            personaje2.y = juego.height;
        }

        if (personaje3.x > juego.width) {
            personaje3.x = -personaje3.width;
        }

        if (personaje4.y > juego.height) {
            personaje4.y = -personaje4.height;
        }
    }
};
// Segundo estado del juego

    var segundoEdo = {

    preload: function () {
        juego.load.image('fondo', 'img/fondonuevo2.png');
        juego.load.audio('musica', 'audio/temazo.mp3');
        juego.load.spritesheet('btn1', 'img/botones.png', 193, 71);
    },
    create: function () {
        
        fondo = juego.add.tileSprite(0, 0, 1280, 720, 'fondo');

        juego.add.button(543, 324.5, 'btn1', Myfunction,this,0,1,2);
        function Myfunction() {
            console.log("Ouch!");
            juego.state.add('PrimerEdo', PrimerEdo);
            juego.state.start('PrimerEdo');
        }
 
        music = juego.add.audio('musica');
        music.addMarker('intro', 0, 3.7, 1, true);
        music.play('intro');

     
    
    }
};
juego.state.add('PrimerEdo', PrimerEdo);
juego.state.add('edodos', segundoEdo);
juego.state.start('PrimerEdo');