// Meriete
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Meriete" (Lush): #ffcd71 #4f00ff #c582ff #3964ff #7a54ff
var composition = {"name":"Meriete","shape":"cone","seconds":36,"base":"#141009","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffcd71","b":"#4f00ff","c":"#c582ff"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#3964ff","b":"#7a54ff"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
