(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.carpeta_1 = function() {
	this.initialize(img.carpeta_1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2220,1792);


(lib.carpeta_10 = function() {
	this.initialize(img.carpeta_10);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2178,1792);


(lib.carpeta_2 = function() {
	this.initialize(img.carpeta_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2223,1792);


(lib.carpeta_3 = function() {
	this.initialize(img.carpeta_3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2220,1792);


(lib.carpeta_4 = function() {
	this.initialize(img.carpeta_4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2199,1792);


(lib.carpeta_5 = function() {
	this.initialize(img.carpeta_5);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2226,1792);


(lib.carpeta_6 = function() {
	this.initialize(img.carpeta_6);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2206,1792);


(lib.carpeta_7 = function() {
	this.initialize(img.carpeta_7);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2205,1792);


(lib.carpeta_8 = function() {
	this.initialize(img.carpeta_8);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2202,1792);


(lib.carpeta_9 = function() {
	this.initialize(img.carpeta_9);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2217,1792);


(lib.fondo_madera = function() {
	this.initialize(img.fondo_madera);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2752,1536);


(lib.NODO_CENTRAL = function() {
	this.initialize(img.NODO_CENTRAL);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2505,707);


(lib.sello = function() {
	this.initialize(img.sello);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2115,1792);


(lib.Simbolo_Caso_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_10();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_9();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_8();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_7();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_6();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_5();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.8,248.6);


(lib.Simbolo_Caso_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_4();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_3();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


(lib.Simbolo_Caso_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_2();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.5,248.6);


(lib.Simbolo_Caso_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Sello
	this.instance = new lib.sello();
	this.instance.setTransform(-159,-126,0.1387,0.1387);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).wait(1));

	// Carpeta
	this.instance_1 = new lib.carpeta_1();
	this.instance_1.setTransform(-135,-109,0.1212,0.1212);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-159,-126,293.4,248.6);


// stage content:
(lib.index = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		// BORRÉ LA LÍNEA DE LOCALSTORAGE.CLEAR QUE ESTABA AQUÍ
		var _this = this;
		_this.stop();
		
		// Configuración de tus 10 temas (¡Esta lista se ve MUY BIEN ahora!) ✅
		var totalCasos = 10;
		var archivos = [
		    "curso_solucion.html", "curso_humildad.html", "curso_preparacion.html", "curso_conexion.html", "curso_filtro.html",
		    "curso_disciplina.html", "curso_criterio.html", "curso_crecimiento.html", "curso_accion.html", "curso_renuncia.html"
		];
		
		var completadosCount = 0;
		
		for (var i = 1; i <= totalCasos; i++) {
		    var boton = _this["btn_caso_" + i];
		    
		    if (boton) {
		        boton.cursor = "pointer";
		        
		        // REVISIÓN DE SELLOS: Miramos la memoria del navegador
		        if (localStorage.getItem("caso_" + i) === "completado") {
		            boton.gotoAndStop(1); // Muestra el sello (Fotograma 2)
		            completadosCount++;
		        }
		
		        // LÓGICA DE CLIC
		        boton.id = i; 
		        boton.on("click", function(evt) {
		            var num = evt.currentTarget.id;
		            // Marcamos como completado al hacer clic
		            localStorage.setItem("caso_" + num, "completado");
		            // Abrimos la lección
		            window.open(archivos[num-1], "_self");
		        });
		    }
		}
		
		// MENSAJE FINAL
		if (completadosCount === totalCasos) {
		    alert("Gracias por recorrer este camino. Muchos de estos conceptos parecen simples, pero su verdadero poder está en la ejecución.");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Botones_Casos
	this.btn_caso_10 = new lib.Simbolo_Caso_10();
	this.btn_caso_10.name = "btn_caso_10";
	this.btn_caso_10.setTransform(801.45,230,1.326,1.3352,0,0,0,-3,-0.4);

	this.btn_caso_9 = new lib.Simbolo_Caso_9();
	this.btn_caso_9.name = "btn_caso_9";
	this.btn_caso_9.setTransform(1256.35,215.35,1.3026,1.3352,0,0,0,-0.6,-0.4);

	this.btn_caso_8 = new lib.Simbolo_Caso_8();
	this.btn_caso_8.name = "btn_caso_8";
	this.btn_caso_8.setTransform(1625.7,271,1.3114,1.3352,0,0,0,-1.6,-0.4);

	this.btn_caso_7 = new lib.Simbolo_Caso_7();
	this.btn_caso_7.name = "btn_caso_7";
	this.btn_caso_7.setTransform(1679.15,585.6,1.3096,1.3352,0,0,0,-1.4,-0.4);

	this.btn_caso_6 = new lib.Simbolo_Caso_6();
	this.btn_caso_6.name = "btn_caso_6";
	this.btn_caso_6.setTransform(1495.15,865.2,1.3091,1.3352,0,0,0,-1.4,-0.4);

	this.btn_caso_5 = new lib.Simbolo_Caso_5();
	this.btn_caso_5.name = "btn_caso_5";
	this.btn_caso_5.setTransform(1074.5,875.6,1.2973,1.3352,0,0,0,-0.1,-0.4);

	this.btn_caso_4 = new lib.Simbolo_Caso_4();
	this.btn_caso_4.name = "btn_caso_4";
	this.btn_caso_4.setTransform(657.35,865.2,1.3133,1.3352,0,0,0,-1.7,-0.4);

	this.btn_caso_3 = new lib.Simbolo_Caso_3();
	this.btn_caso_3.name = "btn_caso_3";
	this.btn_caso_3.setTransform(280.95,749.35,1.3009,1.3352,0,0,0,-0.5,-0.4);

	this.btn_caso_2 = new lib.Simbolo_Caso_2();
	this.btn_caso_2.name = "btn_caso_2";
	this.btn_caso_2.setTransform(241.5,505.35,1.2989,1.3352,0,0,0,-0.3,-0.4);

	this.btn_caso_1 = new lib.Simbolo_Caso_1();
	this.btn_caso_1.name = "btn_caso_1";
	this.btn_caso_1.setTransform(394,230,1.3008,1.3351,0,0,0,-0.5,-0.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_caso_1},{t:this.btn_caso_2},{t:this.btn_caso_3},{t:this.btn_caso_4},{t:this.btn_caso_5},{t:this.btn_caso_6},{t:this.btn_caso_7},{t:this.btn_caso_8},{t:this.btn_caso_9},{t:this.btn_caso_10}]}).wait(1));

	// Objeto_Central
	this.instance = new lib.NODO_CENTRAL();
	this.instance.setTransform(512,416,0.3604,0.3604);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Fondo
	this.instance_1 = new lib.fondo_madera();
	this.instance_1.setTransform(29,22,0.6793,0.6793);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(989,562,909.3,503.4000000000001);
// library properties:
lib.properties = {
	id: 'DBE66D5ECC63E641B85882E4756209A7',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/carpeta_1.png?1770746394781", id:"carpeta_1"},
		{src:"images/carpeta_10.png?1770746394781", id:"carpeta_10"},
		{src:"images/carpeta_2.png?1770746394781", id:"carpeta_2"},
		{src:"images/carpeta_3.png?1770746394781", id:"carpeta_3"},
		{src:"images/carpeta_4.png?1770746394781", id:"carpeta_4"},
		{src:"images/carpeta_5.png?1770746394781", id:"carpeta_5"},
		{src:"images/carpeta_6.png?1770746394781", id:"carpeta_6"},
		{src:"images/carpeta_7.png?1770746394781", id:"carpeta_7"},
		{src:"images/carpeta_8.png?1770746394781", id:"carpeta_8"},
		{src:"images/carpeta_9.png?1770746394781", id:"carpeta_9"},
		{src:"images/fondo_madera.png?1770746394781", id:"fondo_madera"},
		{src:"images/NODO_CENTRAL.png?1770746394781", id:"NODO_CENTRAL"},
		{src:"images/sello.png?1770746394781", id:"sello"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['DBE66D5ECC63E641B85882E4756209A7'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;