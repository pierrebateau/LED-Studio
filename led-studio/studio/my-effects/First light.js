// First light
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "First light" (Sunrise): #4897ff #ffa844 #deb1ff #8394ff #ffacc4
var composition = {"name":"First light","shape":"cone","seconds":40,"base":"#070f1a","layers":[{"type":"gradient","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#4897ff","b":"#ffa844"},"p":{"way":0,"repeat":1,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#deb1ff","b":"#8394ff"},"p":{"count":5,"size":7,"speed":1}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#ffacc4"},"p":{"depth":3,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
