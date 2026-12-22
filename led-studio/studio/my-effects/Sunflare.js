// Sunflare
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Sunflare" (Sunrise): #7bb8ff #ffc565 #ffca8d #b0c2ff #ffbe59
var composition = {"name":"Sunflare","shape":"cone","seconds":40,"base":"#0c121a","layers":[{"type":"gradient","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#7bb8ff","b":"#ffc565"},"p":{"way":0,"repeat":1,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffca8d","b":"#b0c2ff"},"p":{"count":5,"size":7,"speed":1}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#ffbe59"},"p":{"depth":3,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
