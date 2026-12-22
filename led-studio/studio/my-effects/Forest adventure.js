// Forest adventure
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Forest adventure" (Lush): #396aff #3bb1ff #f3ff40 #51ff6f #a2ff44
var composition = {"name":"Forest adventure","shape":"cone","seconds":36,"base":"#050814","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#396aff","b":"#3bb1ff","c":"#f3ff40"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#51ff6f","b":"#a2ff44"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
