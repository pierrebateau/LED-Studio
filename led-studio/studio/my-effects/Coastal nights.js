// Coastal nights
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Coastal nights" (Wanderlust): #ff6dec #8269ff #ffc3bd #ffd791 #ffeaae
var composition = {"name":"Coastal nights","shape":"cone","seconds":40,"base":"#140913","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff6dec","b":"#8269ff","c":"#ffc3bd"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffd791","b":"#ffeaae"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
