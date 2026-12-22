// Prism vertical
// Made with the Effect Wizard in LED Studio. Open it there to change it.
var composition = {"name":"Prism vertical","shape":"cone","seconds":36,"base":"#000000","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1,"blend":"normal","colors":{"a":"#ff2aa0","b":"#2a5cff","c":"#2affc8"},"p":{"palette":0,"spread":1,"flow":5,"speed":4,"pastel":1},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"rainbow","start":0,"end":1,"fade":0.04,"opacity":1,"blend":"normal","colors":{},"p":{"spread":1,"tilt":1,"speed":4,"rich":10},"plane":{"yaw":0,"pitch":-45,"height":2.6},"hidden":true}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
