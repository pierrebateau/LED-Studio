// Misty ridge
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Misty ridge" (Pure): #ffe4f1 #ffc2b8 #ffd0d2 #ffd9dd #ffc8c5
var composition = {"name":"Misty ridge","shape":"cone","seconds":40,"base":"#141213","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffe4f1","b":"#ffc2b8","c":"#ffd0d2"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffd9dd","b":"#ffc8c5"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
