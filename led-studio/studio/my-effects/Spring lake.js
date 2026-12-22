// Spring lake
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Spring lake" (Pure): #f8ffe1 #ddffb1 #e8ffbf #ecffd3 #f1ffcc
var composition = {"name":"Spring lake","shape":"cone","seconds":40,"base":"#141412","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#f8ffe1","b":"#ddffb1","c":"#e8ffbf"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ecffd3","b":"#f1ffcc"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.05,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
