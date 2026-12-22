// Winter beauty
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Winter beauty" (Lush): #fff07d #c3ff85 #5eebff #6effa5 #ffab3f
var composition = {"name":"Winter beauty","shape":"cone","seconds":36,"base":"#14130a","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fff07d","b":"#c3ff85","c":"#5eebff"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#6effa5","b":"#ffab3f"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
