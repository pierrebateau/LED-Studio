// Crocus
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Crocus" (Refreshing): #ffe88b #e6ff75 #cbbdff #8467ff #ffd49f
var composition = {"name":"Crocus","shape":"cone","seconds":40,"base":"#14130b","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffe88b","b":"#e6ff75","c":"#cbbdff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#8467ff","b":"#ffd49f"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
