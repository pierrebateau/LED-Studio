// Warm embrace
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Warm embrace" (Cozy): #ff735e #ff9a4b #ff794f #ff8c47 #ffab50
var composition = {"name":"Warm embrace","shape":"cone","seconds":40,"base":"#140908","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff735e","b":"#ff9a4b","c":"#ff794f"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff8c47","b":"#ffab50"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
