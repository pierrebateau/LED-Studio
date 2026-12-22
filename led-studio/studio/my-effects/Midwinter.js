// Midwinter
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Midwinter" (Pure): #bbd2ff #8eacff #b7bfff #a0c4ff #7f98ff
var composition = {"name":"Midwinter","shape":"cone","seconds":40,"base":"#0f1114","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#bbd2ff","b":"#8eacff","c":"#b7bfff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#a0c4ff","b":"#7f98ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.11,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
