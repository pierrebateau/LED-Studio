// Orange fields
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Orange fields" (Lush): #ffe136 #ff9b20 #c2ff40 #ff8458 #ffcb30
var composition = {"name":"Orange fields","shape":"cone","seconds":36,"base":"#141204","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffe136","b":"#ff9b20","c":"#c2ff40"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff8458","b":"#ffcb30"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
