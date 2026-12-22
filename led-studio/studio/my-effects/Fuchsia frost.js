// Fuchsia frost
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Fuchsia frost" (Winter whisper): #ff92b3 #8467ff #ff6982 #ff86f8 #ff9370
var composition = {"name":"Fuchsia frost","shape":"cone","seconds":40,"base":"#140c0e","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff92b3","b":"#8467ff","c":"#ff6982"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff86f8","b":"#ff9370"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
