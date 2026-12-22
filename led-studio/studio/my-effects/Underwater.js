// Underwater
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Underwater": light playing on water, as in a pool or aquarium.
var composition = {"name":"Underwater","shape":"cone","seconds":30,"base":"#02101c","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#0a6a9a","b":"#04203a"},"p":{"size":7,"amount":7,"speed":2}},{"type":"caustics","start":0,"end":1,"fade":0.04,"opacity":0.9,"blend":"add","colors":{"a":"#bff6ff","b":"#06507a"},"p":{"scale":3,"speed":4,"sharp":6}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
