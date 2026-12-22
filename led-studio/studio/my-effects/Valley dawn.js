// Valley dawn
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Valley dawn" (Sunrise): #67aeff #ffbf5b #ffc8c9 #8baaff #ffb85f
var composition = {"name":"Valley dawn","shape":"cone","seconds":40,"base":"#0a111a","layers":[{"type":"gradient","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#67aeff","b":"#ffbf5b"},"p":{"way":0,"repeat":1,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffc8c9","b":"#8baaff"},"p":{"count":5,"size":7,"speed":1}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#ffb85f"},"p":{"depth":3,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
