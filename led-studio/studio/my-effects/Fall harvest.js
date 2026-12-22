// Fall harvest
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Fall harvest" (Rustic): #dbffab #ff9b3a #ffbb4b #ffcd5c #ffd783
var composition = {"name":"Fall harvest","shape":"cone","seconds":40,"base":"#12140e","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#dbffab","b":"#ff9b3a","c":"#ffbb4b"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffcd5c","b":"#ffd783"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.41,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
