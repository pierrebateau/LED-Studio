// Painted sky
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Painted sky" (Lush): #ff9ae1 #855aff #ffad8d #ff7514 #d17dff
var composition = {"name":"Painted sky","shape":"cone","seconds":36,"base":"#140c12","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff9ae1","b":"#855aff","c":"#ffad8d"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff7514","b":"#d17dff"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
