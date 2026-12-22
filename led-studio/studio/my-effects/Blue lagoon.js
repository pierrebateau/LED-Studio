// Blue lagoon
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Blue lagoon" (Dreamy): #3df4ff #ffb68c #aafff6 #d8ffd9 #fffb96
var composition = {"name":"Blue lagoon","shape":"cone","seconds":40,"base":"#051414","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3df4ff","b":"#ffb68c","c":"#aafff6"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#d8ffd9","b":"#fffb96"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
