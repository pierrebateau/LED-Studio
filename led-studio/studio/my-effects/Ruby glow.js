// Ruby glow
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Ruby glow" (Cozy): #ffc8d3 #ff618b #ff95ab #ffadbe #ff7c9d
var composition = {"name":"Ruby glow","shape":"cone","seconds":40,"base":"#141011","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffc8d3","b":"#ff618b","c":"#ff95ab"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffadbe","b":"#ff7c9d"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
