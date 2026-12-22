// Pandemonium
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Pandemonium" (Halloween): #4a00ff #b889ff #8218ff #5f26ff #8b67ff
var composition = {"name":"Pandemonium","shape":"cone","seconds":30,"base":"#06020f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#4a00ff","b":"#b889ff","c":"#8218ff"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#5f26ff","b":"#8b67ff"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#b889ff","b":"#8b67ff"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
