// Beginnings
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Beginnings" (Sunrise): #3f7bff #ffb6fc #6b81ff #4980ff #b799ff
var composition = {"name":"Beginnings","shape":"cone","seconds":40,"base":"#060c1a","layers":[{"type":"gradient","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3f7bff","b":"#ffb6fc"},"p":{"way":0,"repeat":1,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#6b81ff","b":"#4980ff"},"p":{"count":5,"size":7,"speed":1}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#b799ff"},"p":{"depth":3,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
