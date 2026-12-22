// Cool bright
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Cool bright" (Defaults): 4000 K
var composition = {"name":"Cool bright","shape":"cone","seconds":60,"base":"#000000","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffcea6"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
