// Tropical twilight
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Tropical twilight" (Cozy): #ffbcef #ffb682 #ff8540 #954cff #cb7bff
var composition = {"name":"Tropical twilight","shape":"cone","seconds":40,"base":"#140f13","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffbcef","b":"#ffb682","c":"#ff8540"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#954cff","b":"#cb7bff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.56,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
