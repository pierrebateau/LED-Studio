// Horizon
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Horizon" (Sunrise): #55a3ff #ffb548 #bda4ff #60a2ff #ffa758
var composition = {"name":"Horizon","shape":"cone","seconds":40,"base":"#08101a","layers":[{"type":"gradient","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#55a3ff","b":"#ffb548"},"p":{"way":0,"repeat":1,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#bda4ff","b":"#60a2ff"},"p":{"count":5,"size":7,"speed":1}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#ffa758"},"p":{"depth":3,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
