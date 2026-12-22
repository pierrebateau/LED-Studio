// Opal Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Opal": soft pastel colors drifting into each other.
var composition = {"name":"Opal Hue","shape":"cone","seconds":40,"base":"#0a0608","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff5fa8","b":"#5f8cff","c":"#3fe0b0"},"p":{"palette":1,"spread":1,"flow":5,"speed":2,"pastel":1},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"normal","colors":{"a":"#ffa070","b":"#b070ff"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
