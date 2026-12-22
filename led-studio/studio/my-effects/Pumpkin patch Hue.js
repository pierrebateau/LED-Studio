// Pumpkin patch Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Pumpkin patch" (Rustic): #9cf0ff #ff9a5a #ffb384 #c6fff4 #ffcc78
var composition = {"name":"Pumpkin patch Hue","shape":"cone","seconds":40,"base":"#0c1314","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#9cf0ff","b":"#ff9a5a","c":"#ffb384"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#c6fff4","b":"#ffcc78"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.56,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
