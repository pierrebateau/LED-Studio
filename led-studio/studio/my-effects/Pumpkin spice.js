// Pumpkin spice
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Pumpkin spice" (Rustic): #ffa543 #ffb153 #ffba7e #ffca9c #ffe6b8
var composition = {"name":"Pumpkin spice","shape":"cone","seconds":40,"base":"#140d05","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffa543","b":"#ffb153","c":"#ffba7e"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffca9c","b":"#ffe6b8"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
