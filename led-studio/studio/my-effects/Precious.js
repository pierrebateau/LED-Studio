// Precious
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Precious" (Refreshing): #ffdab8 #f28cff #ffff9a #f6aeff #ffd38b
var composition = {"name":"Precious","shape":"cone","seconds":40,"base":"#14110f","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffdab8","b":"#f28cff","c":"#ffff9a"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#f6aeff","b":"#ffd38b"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
