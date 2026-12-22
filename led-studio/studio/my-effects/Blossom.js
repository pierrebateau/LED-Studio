// Blossom
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Blossom" (Refreshing): #ffbc44 #ffeda5 #ffd97f #c3e6ff #a5d3ff
var composition = {"name":"Blossom","shape":"cone","seconds":40,"base":"#140f05","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffbc44","b":"#ffeda5","c":"#ffd97f"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#c3e6ff","b":"#a5d3ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
