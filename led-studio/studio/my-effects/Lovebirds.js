// Lovebirds
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Lovebirds" (Romantic): #ff9848 #ff951f #ffb54d #ffbd55 #ffbe2c
var composition = {"name":"Lovebirds","shape":"cone","seconds":40,"base":"#140c06","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff9848","b":"#ff951f","c":"#ffb54d"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffbd55","b":"#ffbe2c"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
