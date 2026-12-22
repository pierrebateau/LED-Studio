// Prism
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Prism": every color, flowing slowly round the lights.
var composition = {"name":"Prism","shape":"cone","seconds":36,"base":"#000000","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2aa0","b":"#2a5cff","c":"#2affc8"},"p":{"palette":0,"spread":1,"flow":6,"speed":3,"pastel":1},"plane":{"yaw":0,"pitch":-45,"height":2.6}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
