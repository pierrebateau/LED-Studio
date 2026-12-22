// Nebula Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Nebula" (Serenity): #dea8ff #b27dff #680dff #95a0ff #ffb5e6
var composition = {"name":"Nebula Hue","shape":"cone","seconds":45,"base":"#120c1a","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#dea8ff","b":"#b27dff"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#680dff","b":"#95a0ff"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#ffb5e6","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
