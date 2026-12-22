// Ocean escape
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Ocean escape" (Wanderlust): #bcffc2 #faffe8 #ffd7a3 #d3ebff #fff7d1
var composition = {"name":"Ocean escape","shape":"cone","seconds":40,"base":"#0f1410","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#bcffc2","b":"#faffe8","c":"#ffd7a3"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#d3ebff","b":"#fff7d1"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
