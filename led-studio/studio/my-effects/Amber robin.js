// Amber robin
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Amber robin" (Rustic): #ff881a #ffce6f #ffb33d #ffc539 #ffd891
var composition = {"name":"Amber robin","shape":"cone","seconds":40,"base":"#140b02","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff881a","b":"#ffce6f","c":"#ffb33d"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffc539","b":"#ffd891"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.25,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
