// Amethyst valley
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Amethyst valley" (Pure): #d2b6ff #a287ff #8c6dff #b998ff #c7a6ff
var composition = {"name":"Amethyst valley","shape":"cone","seconds":40,"base":"#110f14","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#d2b6ff","b":"#a287ff","c":"#8c6dff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#b998ff","b":"#c7a6ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.06,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
