// Sleepy
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Sleepy" (Daily): #ff5032 #ff7c36 #ff5e41 #ff983c #ffb045
var composition = {"name":"Sleepy","shape":"cone","seconds":40,"base":"#140604","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff5032","b":"#ff7c36","c":"#ff5e41"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff983c","b":"#ffb045"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
