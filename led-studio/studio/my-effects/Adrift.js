// Adrift
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Adrift" (Dreamy): #3962ff #7986ff #ff9398 #5675ff #bc96ff
var composition = {"name":"Adrift","shape":"cone","seconds":40,"base":"#050814","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3962ff","b":"#7986ff","c":"#ff9398"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#5675ff","b":"#bc96ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
