// November haze
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "November haze" (Dreamy): #9b87ff #ffb44c #ffa365 #ff8f64 #ffcc7c
var composition = {"name":"November haze","shape":"cone","seconds":40,"base":"#0c0b14","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#9b87ff","b":"#ffb44c","c":"#ffa365"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff8f64","b":"#ffcc7c"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.45,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
