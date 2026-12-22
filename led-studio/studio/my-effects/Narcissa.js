// Narcissa
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Narcissa" (Refreshing): #ff8b1c #ffd43f #ffaa28 #ffe863 #ffd54f
var composition = {"name":"Narcissa","shape":"cone","seconds":40,"base":"#140b02","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff8b1c","b":"#ffd43f","c":"#ffaa28"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffe863","b":"#ffd54f"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.1,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
