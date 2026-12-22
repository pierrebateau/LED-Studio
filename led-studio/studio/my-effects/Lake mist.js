// Lake mist
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Lake mist" (Peaceful): #aac4ff #ffcfce #ffc2ac #ffd5ad #91a4ff
var composition = {"name":"Lake mist","shape":"cone","seconds":40,"base":"#0e1014","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#aac4ff","b":"#ffcfce","c":"#ffc2ac"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffd5ad","b":"#91a4ff"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
