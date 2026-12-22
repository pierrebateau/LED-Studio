// Nightlight
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Nightlight" (Defaults): 2000 K
var composition = {"name":"Nightlight","shape":"cone","seconds":60,"base":"#000000","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.08,"blend":"normal","colors":{"a":"#ff890e"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
