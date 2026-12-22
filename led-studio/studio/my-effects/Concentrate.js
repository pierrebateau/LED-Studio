// Concentrate
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Concentrate" (Defaults): 4300 K
var composition = {"name":"Concentrate","shape":"cone","seconds":60,"base":"#000000","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffd5b3"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
