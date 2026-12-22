// Energize
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Energize" (Defaults): 6400 K
var composition = {"name":"Energize","shape":"cone","seconds":60,"base":"#000000","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fffdf8"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
