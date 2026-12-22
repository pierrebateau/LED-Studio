// Winter mountain
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Winter mountain" (Pure): #e1f8ff #b2ebff #b6edff #ccf2ff #a7e7ff
var composition = {"name":"Winter mountain","shape":"cone","seconds":40,"base":"#121414","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#e1f8ff","b":"#b2ebff","c":"#b6edff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ccf2ff","b":"#a7e7ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.12,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
