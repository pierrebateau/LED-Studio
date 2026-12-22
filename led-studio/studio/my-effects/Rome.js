// Rome
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Rome" (Wanderlust): #d3ffd5 #ffd0a5 #ffdb89 #ffd750 #ffe7c2
var composition = {"name":"Rome","shape":"cone","seconds":40,"base":"#111411","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#d3ffd5","b":"#ffd0a5","c":"#ffdb89"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffd750","b":"#ffe7c2"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.11,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
