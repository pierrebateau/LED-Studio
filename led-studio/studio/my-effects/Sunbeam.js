// Sunbeam
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Sunbeam": a warm amber glow crossed now and then by a beam of warm white.
var composition = {"name":"Sunbeam","shape":"cone","seconds":30,"base":"#1a0800","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff9a40"},"p":{}},{"type":"sweep","start":0,"end":1,"fade":0.04,"opacity":0.9,"blend":"add","colors":{"a":"#ffb16e"},"p":{"way":0,"width":6,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
