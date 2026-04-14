var juego = new Phaser.Game(1280, 720, Phaser.AUTO, '');
var sndMoneda, sndVida, sndDaño, sndPerdiste;

var fondo, music;
var personajeActivo;
var columna1, columna2, columna3, columna4;
var pasto3;
var cursors, spaceKey, teclaDisparo;

var vidas = 3;
var textoVidas;
var textoNombre;
var textoPausa;
var monstruo, monstruo2, monstruo3;

var velocidad = 250;
var puntos = 0;
var textoPuntos;
var monedas = 0;
var textoMonedas;

var turnoPersonaje = 1; // 1 o 2

var btnSalir, btnRestart, btnPausa;
var arma;
var manzana, manzana2;
var moneda1, moneda2, moneda3;


// =============================
// ESTADO 1 - MENU
// =============================
var Menu = {

    preload: function () {
        juego.load.image('fondoMenu', 'img/fondo.png');
        juego.load.spritesheet('btn1', 'img/botones.png', 193, 71);
        juego.load.audio('musicaMenu', 'audio/temazo.mp3');
        juego.load.spritesheet('burbuja', 'img/burbuja.png');
        juego.load.spritesheet('burbuja2', 'img/burbuja2.png');
    },

    create: function () {
        // Fondo del menú escalado y con scroll
        fondo = juego.add.tileSprite(0, 0, juego.width, juego.height, 'fondoMenu');
        fondo.tileScale.setTo(juego.width / 2666, juego.height / 1600);

        textoVidas = juego.add.text(juego.world.centerX, 40, "Vidas: 3",
            { font: "40px Arial", fill: "#ffffff" });
        textoVidas.anchor.set(0.5);

        textoNombre = juego.add.text(juego.world.centerX, juego.height - 70,
            "Eduardo Garcia Harrison",
            { font: "30px Arial", fill: "#ffffff" });
        textoNombre.anchor.set(0.5);

        var textoNombre2 = juego.add.text(juego.world.centerX, juego.height - 30,
            "Luis Arturo Joaquin Landa",
            { font: "30px Arial", fill: "#ffffff" });
        textoNombre2.anchor.set(0.5);

        juego.add.button(
            juego.world.centerX - 96, juego.world.centerY,
            'btn1',
            function () {
                music.stop();
                turnoPersonaje = 1;
                juego.state.start('Juego');
            },
            this, 1, 0, 2
        );

        music = juego.add.audio('musicaMenu');
        music.play();

        var emitter = juego.add.emitter(540, juego.height + 50, 50);
        emitter.makeParticles('burbuja');
        emitter.area.width = 1080;
        emitter.minParticleSpeed.setTo(-30, -150);
        emitter.maxParticleSpeed.setTo(30, -300);
        emitter.minRotation = 0;
        emitter.maxRotation = 0;
        emitter.minParticleScale = 0.02;
        emitter.maxParticleScale = 0.05;
        emitter.gravity = 0;
        emitter.flow(2500, 800, 10, -1);

        var emitter2 = juego.add.emitter(540, juego.height + 50, 50);
        emitter2.makeParticles('burbuja2');
        emitter2.area.width = 1080;
        emitter2.minParticleSpeed.setTo(-30, -150);
        emitter2.maxParticleSpeed.setTo(30, -300);
        emitter2.minRotation = 0;
        emitter2.maxRotation = 0;
        emitter2.minParticleScale = 0.02;
        emitter2.maxParticleScale = 0.05;
        emitter2.gravity = 0;
        emitter2.flow(2500, 800, 10, -1);
    },

    update: function () {
        fondo.tilePosition.x -= 1;
    }
};


// =============================
// ESTADO 2 - JUEGO
// =============================
var Juego = {

    preload: function () {
        juego.load.audio('sonidoMoneda', 'audio/sonidomoneda.mp3');
        juego.load.audio('sonidoVidaExtra', 'audio/vidaextra.mp3');
        juego.load.audio('sonidoDaño', 'audio/quejido.mp3');
        juego.load.audio('sonidoPerdiste', 'audio/perdiste.mp3');

        juego.load.image('fondoJuego2', 'img/fondo2.png');
        juego.load.spritesheet('personaje', 'img/personaje3.png', 108, 140);
        juego.load.spritesheet('personaje2', 'img/personaje2.png', 108, 140);
        juego.load.image('pasto3', 'img/pasto2.png');
        juego.load.image('columna', 'img/pasto2.png');
        juego.load.spritesheet('monstruo',  'img/monstruo2.png', 720, 720);
        juego.load.spritesheet('monstruo2', 'img/monstruo2.png', 720, 720);
        juego.load.spritesheet('monstruo3', 'img/monstruo2.png', 720, 720);

        juego.load.spritesheet('btnSalirImg', 'img/salir.png', 80, 80);
        juego.load.spritesheet('btnRestartImg', 'img/restart.png', 80, 80);
        juego.load.spritesheet('btnPausaImg', 'img/pausa.png', 80, 80);
        juego.load.image('gotas', 'img/gota.png');
        juego.load.image('hojas', 'img/hoja.png');
        juego.load.image('arbol', 'img/arbol.png');
        juego.load.image('manzana', 'img/manzana.png');
        juego.load.image('manzana2', 'img/manzana2.png');
        juego.load.image('moneda', 'img/moneda.png');
        juego.load.image('bala', 'img/elote.png');
    },

    create: function () {
        vidas = 3;
        monedas = 0;
        puntos = 0;

        juego.physics.startSystem(Phaser.Physics.ARCADE);
        juego.world.setBounds(0, 0, 2000, 800);

        // FIX 1: Corregido 'fondoJuego' → 'fondoJuego2'
        fondo = juego.add.tileSprite(0, 0, 2500, 720, 'fondoJuego2');

        // ── TEXTOS HUD ──
        textoVidas = juego.add.text(0, 0,
            "Vidas: " + vidas, { font: "32px Arial", fill: "#ffffff", stroke: "#000000", strokeThickness: 4 });
        textoVidas.fixedToCamera = true;
        textoVidas.cameraOffset.setTo(juego.width - 20, 15);
        textoVidas.anchor.set(1, 0);

        textoMonedas = juego.add.text(0, 0,
            "Monedas: " + monedas, { font: "32px Arial", fill: "#ffffff", stroke: "#000000", strokeThickness: 4 });
        textoMonedas.fixedToCamera = true;
        textoMonedas.cameraOffset.setTo(juego.width - 20, 55);
        textoMonedas.anchor.set(1, 0);

        textoPuntos = juego.add.text(0, 0,
            "Puntos: " + puntos, { font: "32px Arial", fill: "#ffffff", stroke: "#000000", strokeThickness: 4 });
        textoPuntos.fixedToCamera = true;
        textoPuntos.cameraOffset.setTo(juego.width - 20, 95);
        textoPuntos.anchor.set(1, 0);

        textoTurno = juego.add.text(0, 0,
            "P" + turnoPersonaje, { font: "24px Arial", fill: "#ffff00", stroke: "#000000", strokeThickness: 3 });
        textoTurno.fixedToCamera = true;
        textoTurno.cameraOffset.setTo(20, 90);

        // TEXTO PAUSA
        textoPausa = juego.add.text(0, 0,
            "PAUSA", { font: "150px Arial", fill: "#ff0000", fontWeight: "bold", stroke: "#000000", strokeThickness: 8 });
        textoPausa.anchor.set(0.5);
        textoPausa.fixedToCamera = true;
        textoPausa.cameraOffset.setTo(juego.width / 2, juego.height / 2);
        textoPausa.visible = false;

        // ── PISO ──
        pasto3 = juego.add.sprite(0, 690, 'pasto3');
        pasto3.width = 2000;
        pasto3.height = 200;
        juego.physics.enable(pasto3);
        pasto3.body.immovable = true;
        pasto3.body.allowGravity = false;

        // ── COLUMNAS ──
        columna1 = juego.add.sprite(0, 450, 'columna');
        columna2 = juego.add.sprite(460, 200, 'columna');
        columna3 = juego.add.sprite(1080, 250, 'columna');
        columna4 = juego.add.sprite(1600, 300, 'columna');

        columna1.width = 320; columna1.height = 200;
        columna2.width = 400; columna2.height = 200;
        columna3.width = 320; columna3.height = 200;
        columna4.width = 380; columna4.height = 200;

        juego.physics.enable([columna1, columna2, columna3, columna4]);
        [columna1, columna2, columna3, columna4].forEach(function (col) {
            col.body.immovable = true;
            col.body.allowGravity = false;
        });

        // ── PERSONAJES ──
        var spriteName = (turnoPersonaje === 1) ? 'personaje' : 'personaje2';
        personajeActivo = juego.add.sprite(0, 0, spriteName);
        juego.physics.enable(personajeActivo);
        personajeActivo.body.gravity.y = 1200;
        personajeActivo.body.collideWorldBounds = false;
        personajeActivo.body.setSize(40, 20, 34, 30);
        personajeActivo.animations.add('caminar', [0, 1, 2], 10, true);
        personajeActivo.x = columna2.x + (columna2.width / 2) - (personajeActivo.width / 2);
        personajeActivo.y = columna2.y - 250;

        // ── CONTROLES ──
        cursors = juego.input.keyboard.createCursorKeys();
        spaceKey = juego.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);
        teclaDisparo = juego.input.keyboard.addKey(Phaser.Keyboard.F);

        // ── ARMA ──
        arma = juego.add.weapon(30, 'bala');
        arma.bulletKillType = Phaser.Weapon.KILL_WORLD_BOUNDS;
        arma.bulletSpeed = 900;
        arma.fireRate = 150;
        arma.trackSprite(personajeActivo, 54, 70, false);
        arma.bullets.setAll('scale.x', 0.03);
        arma.bullets.setAll('scale.y', 0.03);

        // ── MONEDAS ──
        moneda1 = juego.add.sprite(300, 300, 'moneda');
        moneda2 = juego.add.sprite(600, 150, 'moneda');
        moneda3 = juego.add.sprite(800, 100, 'moneda');
        moneda1.scale.setTo(0.1);
        moneda2.scale.setTo(0.1);
        moneda3.scale.setTo(0.1);
        juego.physics.enable([moneda1, moneda2, moneda3]);
        moneda1.body.allowGravity = false;
        moneda2.body.allowGravity = false;
        moneda3.body.allowGravity = false;

        // ── MONSTRUOS ──
        monstruo = juego.add.sprite(200, 350, 'monstruo');
        monstruo.scale.setTo(0.15, 0.15);
        monstruo2 = juego.add.sprite(900, 350, 'monstruo2');
        monstruo2.scale.setTo(0.15, 0.15);
        monstruo3 = juego.add.sprite(800, 150, 'monstruo3');
        monstruo3.scale.setTo(0.15, 0.15);

        juego.physics.enable([monstruo, monstruo2, monstruo3]);
        monstruo.body.allowGravity = false;
        monstruo2.body.allowGravity = false;
        monstruo3.body.allowGravity = false;

        monstruo.body.velocity.x = 120;
        monstruo2.body.velocity.x = -120;
        // FIX 3: monstruo3 ahora tiene velocidad inicial para que se mueva y colisione bien
        monstruo3.body.velocity.x = 80;

        monstruo.animations.add('volarDerecha', [0, 1, 2, 3], 10, true);
        monstruo.animations.add('volarIzquierda', [4, 5, 6, 7], 10, true);
        monstruo2.animations.add('volarDerecha', [0, 1, 2, 3], 10, true);
        monstruo2.animations.add('volarIzquierda', [4, 5, 6, 7], 10, true);
        monstruo3.animations.add('volarDerecha', [0, 1, 2, 3], 10, true);
        monstruo3.animations.add('volarIzquierda', [4, 5, 6, 7], 10, true);
        monstruo.animations.play('volarDerecha');
        monstruo2.animations.play('volarIzquierda');
        monstruo3.animations.play('volarDerecha');

        // ── ÁRBOL Y MANZANAS ──
        var arbol = juego.add.sprite(juego.width - 290, juego.height - 750, 'arbol');
        arbol.scale.setTo(0.6);

        manzana = juego.add.sprite(arbol.x + 120, arbol.y + 150, 'manzana');
        manzana2 = juego.add.sprite(arbol.x + 200, arbol.y + 100, 'manzana2');
        manzana.scale.setTo(0.1);
        manzana2.scale.setTo(0.1);
        juego.physics.enable([manzana, manzana2]);
        manzana.body.allowGravity = false;
        manzana2.body.allowGravity = false;

        // ── EFECTOS VISUALES ──
        var emGotas = juego.add.emitter(540, -100, 200);
        emGotas.makeParticles('gotas');
        emGotas.area.width = 1080;
        emGotas.minParticleSpeed.setTo(-50, 200);
        emGotas.maxParticleSpeed.setTo(50, 400);
        emGotas.minRotation = 0; emGotas.maxRotation = 0;
        emGotas.minParticleScale = 0.02; emGotas.maxParticleScale = 0.04;
        emGotas.gravity = 0;
        emGotas.flow(2500, 50, 5, -1);

        var emHojas = juego.add.emitter(juego.width + 50, 360, 200);
        emHojas.makeParticles('hojas');
        emHojas.area.height = 720;
        emHojas.minParticleSpeed.setTo(-300, -20);
        emHojas.maxParticleSpeed.setTo(-100, 20);
        emHojas.minRotation = -30; emHojas.maxRotation = 30;
        emHojas.minParticleScale = 0.01; emHojas.maxParticleScale = 0.01;
        emHojas.gravity = 0;
        emHojas.flow(2500, 50, 5, -1);

        // ── BOTONES ──
        btnSalir = juego.add.button(0, 0, 'btnSalirImg', salirJuego, this, 1, 0, 2);
        btnSalir.width = 70;
        btnSalir.height = 70;
        btnSalir.fixedToCamera = true;
        btnSalir.cameraOffset.setTo(10, 10);

        btnRestart = juego.add.button(0, 0, 'btnRestartImg', reiniciarJuego, this, 0, 0, 2);
        btnRestart.width = 70;
        btnRestart.height = 70;
        btnRestart.fixedToCamera = true;
        btnRestart.cameraOffset.setTo(90, 10);

        btnPausa = juego.add.button(0, 0, 'btnPausaImg', pausarJuego, this, 1, 0, 2);
        btnPausa.width = 70;
        btnPausa.height = 70;
        btnPausa.fixedToCamera = true;
        btnPausa.cameraOffset.setTo(170, 10);

        // ── SONIDOS ──
        sndMoneda = juego.add.audio('sonidoMoneda');
        sndVida = juego.add.audio('sonidoVidaExtra');
        sndDaño = juego.add.audio('sonidoDaño');
        sndPerdiste = juego.add.audio('sonidoPerdiste');

        // ── CÁMARA ──
        juego.camera.follow(personajeActivo);

        this.invulnerable = false;
    },

    update: function () {
        if (juego.paused) return;

        fondo.tilePosition.x -= 1;

        // Colisiones con plataformas
        var toc1 = juego.physics.arcade.collide(personajeActivo, columna1);
        var toc2 = juego.physics.arcade.collide(personajeActivo, columna2);
        var toc3 = juego.physics.arcade.collide(personajeActivo, columna3);
        juego.physics.arcade.collide(personajeActivo, pasto3);
        juego.physics.arcade.collide(personajeActivo, columna4);

        var tocandoColumna = toc1 || toc2 || toc3;

        // ── MOVIMIENTO ──
        personajeActivo.body.velocity.x = 0;

        if (cursors.left.isDown) {
            personajeActivo.body.velocity.x = -velocidad;
            personajeActivo.scale.x = -1;
            personajeActivo.animations.play('caminar');
        } else if (cursors.right.isDown) {
            personajeActivo.body.velocity.x = velocidad;
            personajeActivo.scale.x = 1;
            personajeActivo.animations.play('caminar');
        } else {
            personajeActivo.animations.stop();
            personajeActivo.frame = 0;
        }

        if (spaceKey.isDown && personajeActivo.body.touching.down) {
            personajeActivo.body.velocity.y = -850;
        }

        // ── DISPARO ──
        if (teclaDisparo.isDown) {
            if (personajeActivo.scale.x >= 0) {
                arma.trackSprite(personajeActivo, 54, 70, false);
                arma.fireAngle = 0;
            } else {
                arma.trackSprite(personajeActivo, -10, 70, false);
                arma.fireAngle = 180;
            }
            arma.fire();

            if (monstruo3 && monstruo3.alive) {
                juego.physics.arcade.overlap(arma.bullets, monstruo3, this.matarMonstruo, null, this);
            }
        }

        // Colisión balas con monstruo y monstruo2
        if (monstruo && monstruo.alive) {
            juego.physics.arcade.overlap(arma.bullets, monstruo, this.matarMonstruo, null, this);
        }
        if (monstruo2 && monstruo2.alive) {
            juego.physics.arcade.overlap(arma.bullets, monstruo2, this.matarMonstruo, null, this);
        }

        // ── CAÍDA AL VACÍO ──
        if (!tocandoColumna && personajeActivo.body.velocity.y > 0 && personajeActivo.y > 500) {
            this.quitarVida();
        }

        // ── TELETRANSPORTE LATERAL ──
        if (personajeActivo.x > juego.world.width) personajeActivo.x = 0;
        if (personajeActivo.x < 0) personajeActivo.x = juego.world.width;

        // ── MOVIMIENTO Y VOLTEO MONSTRUOS ──
        // FIX 2: Usar scale.setTo(x, y) para no deformar el sprite al voltear
        if (monstruo && monstruo.alive) {
            if (monstruo.x > juego.world.width - 200) {
                monstruo.body.velocity.x = -120;
                monstruo.scale.setTo(-0.15, 0.15);
                monstruo.animations.play('volarIzquierda');
            }
            if (monstruo.x < 0) {
                monstruo.body.velocity.x = 120;
                monstruo.scale.setTo(0.15, 0.15);
                monstruo.animations.play('volarDerecha');
            }
        }

        if (monstruo2 && monstruo2.alive) {
            if (monstruo2.x > juego.world.width - 200) {
                monstruo2.body.velocity.x = -120;
                monstruo2.scale.setTo(-0.15, 0.15);
                monstruo2.animations.play('volarIzquierda');
            }
            if (monstruo2.x < 0) {
                monstruo2.body.velocity.x = 120;
                monstruo2.scale.setTo(0.15, 0.15);
                monstruo2.animations.play('volarDerecha');
            }
        }

        // FIX 4: monstruo3 ahora rebota en los bordes igual que los demás
        if (monstruo3 && monstruo3.alive) {
            if (monstruo3.x > juego.world.width - 200) {
                monstruo3.body.velocity.x = -80;
                monstruo3.scale.setTo(-0.15, 0.15);
                monstruo3.animations.play('volarIzquierda');
            }
            if (monstruo3.x < 0) {
                monstruo3.body.velocity.x = 80;
                monstruo3.scale.setTo(0.15, 0.15);
                monstruo3.animations.play('volarDerecha');
            }
        }

        // ── COLISIÓN CON MONSTRUOS (daño) ──
        if (!this.invulnerable) {
            if (monstruo && monstruo.alive)
                juego.physics.arcade.overlap(personajeActivo, monstruo, this.quitarVidaCallback, null, this);
            if (monstruo2 && monstruo2.alive)
                juego.physics.arcade.overlap(personajeActivo, monstruo2, this.quitarVidaCallback, null, this);
            if (monstruo3 && monstruo3.alive)
                juego.physics.arcade.overlap(personajeActivo, monstruo3, this.quitarVidaCallback, null, this);
        }

        // ── MANZANAS ──
        if (manzana && manzana.alive)
            juego.physics.arcade.overlap(personajeActivo, manzana, this.recogerManzana, null, this);
        if (manzana2 && manzana2.alive)
            juego.physics.arcade.overlap(personajeActivo, manzana2, this.recogerManzana2, null, this);

        // ── MONEDAS ──
        if (moneda1 && moneda1.alive)
            juego.physics.arcade.overlap(personajeActivo, moneda1, this.recolectarMoneda, null, this);
        if (moneda2 && moneda2.alive)
            juego.physics.arcade.overlap(personajeActivo, moneda2, this.recolectarMoneda, null, this);
        if (moneda3 && moneda3.alive)
            juego.physics.arcade.overlap(personajeActivo, moneda3, this.recolectarMoneda, null, this);
    },

    // ── FUNCIÓN: matar monstruo con bala ──
    matarMonstruo: function (bala, mon) {
        bala.kill();
        mon.kill();
        puntos += 100;
        textoPuntos.text = "Puntos: " + puntos;
    },

    // ── FUNCIÓN: callback de colisión con monstruo ──
    quitarVidaCallback: function () {
        this.quitarVida();
    },

    // ── FUNCIÓN CENTRAL: quitar vida ──
    quitarVida: function () {
        if (this.invulnerable) return;
        this.invulnerable = true;

        vidas--;
        textoVidas.text = "Vidas: " + vidas;
        sndDaño.play();
        juego.camera.flash(0xff0000, 250);
        juego.camera.shake(0.05, 500);

        // Parpadeo del personaje
        juego.time.events.repeat(300, 6, function () {
            if (personajeActivo.tint === 0xffffff) {
                personajeActivo.tint = 0xff0000;
            } else {
                personajeActivo.tint = 0xffffff;
            }
        }, this);

        if (vidas > 0) {
            personajeActivo.x = columna2.x + (columna2.width / 2) - (personajeActivo.width / 2);
            personajeActivo.y = columna2.y - 250;
            personajeActivo.body.velocity.set(0);
            personajeActivo.tint = 0xffffff;

            juego.time.events.add(1500, function () {
                this.invulnerable = false;
            }, this);

        } else {
            if (turnoPersonaje === 1) {
                this.activarPersonaje2();
            } else {
                sndPerdiste.play();
                juego.time.events.add(800, function () {
                    juego.state.start('GameOver');
                }, this);
            }
        }
    },

    // ── FUNCIÓN: cambiar al personaje 2 ──
    activarPersonaje2: function () {
        turnoPersonaje = 2;
        vidas = 3;
        textoVidas.text = "Vidas: " + vidas;
        textoTurno.text = "Personaje: 2";

        personajeActivo.destroy();

        personajeActivo = juego.add.sprite(0, 0, 'personaje2');
        juego.physics.enable(personajeActivo);
        personajeActivo.body.gravity.y = 1200;
        personajeActivo.body.collideWorldBounds = false;
        personajeActivo.body.setSize(40, 20, 34, 30);
        personajeActivo.animations.add('caminar', [0, 1, 2], 10, true);

        personajeActivo.x = columna2.x + (columna2.width / 2) - (personajeActivo.width / 2);
        personajeActivo.y = columna2.y - 250;

        arma.trackSprite(personajeActivo, 54, 70, false);
        juego.camera.follow(personajeActivo);

        var aviso = juego.add.text(juego.world.centerX, juego.world.centerY,
            "¡PERSONAJE 2!", { font: "80px Arial", fill: "#00ff00", fontWeight: "bold" });
        aviso.anchor.set(0.5);
        aviso.fixedToCamera = true;
        juego.time.events.add(2000, function () { aviso.destroy(); }, this);

        this.invulnerable = false;
    },

    // ── FUNCIÓN: recoger manzana 1 ──
    recogerManzana: function (personaje, man) {
        vidas++;
        textoVidas.text = "Vidas: " + vidas;
        sndVida.play();
        man.kill();
    },

    // ── FUNCIÓN: recoger manzana 2 ──
    recogerManzana2: function (personaje, man) {
        vidas++;
        textoVidas.text = "Vidas: " + vidas;
        sndVida.play();
        man.kill();
    },

    // ── FUNCIÓN: recolectar moneda ──
    recolectarMoneda: function (personaje, moneda) {
        monedas++;
        textoMonedas.text = "Monedas: " + monedas;
        velocidad += 50;
        sndMoneda.play();
        moneda.kill();
    }
};


// =============================
// FUNCIONES BOTONES
// =============================
function salirJuego() {
    juego.paused = false;
    turnoPersonaje = 1;
    juego.state.start('Menu');
}

function reiniciarJuego() {
    juego.paused = false;
    turnoPersonaje = 1;
    velocidad = 250;
    juego.state.start('Juego');
}

function pausarJuego() {
    if (juego.paused === false) {
        juego.paused = true;
        textoPausa.visible = true;
        btnSalir.visible = false;
        btnRestart.visible = false;
    } else {
        juego.paused = false;
        textoPausa.visible = false;
        btnSalir.visible = true;
        btnRestart.visible = true;
    }
}


// =============================
// GAME OVER
// =============================
var GameOver = {

    preload: function () {
        juego.load.image('gameover', 'img/gameover.png');
        juego.load.spritesheet('btn1', 'img/botones.png', 193, 71);
    },

    create: function () {
        juego.add.sprite(0, 0, 'gameover');

        juego.add.text(juego.world.centerX, juego.world.centerY - 20,
            "Puntos: " + puntos + "  |  Monedas: " + monedas,
            { font: "36px Arial", fill: "#ffffff" }
        ).anchor.set(0.5);

        juego.add.button(
            juego.world.centerX - 96, juego.world.centerY + 100,
            'btn1',
            function () {
                turnoPersonaje = 1;
                velocidad = 250;
                juego.state.start('Menu');
            },
            this, 1, 0, 2
        );
    }
};

juego.state.add('Menu', Menu);
juego.state.add('Juego', Juego);
juego.state.add('GameOver', GameOver);

juego.state.start('Menu');
