// Still waters
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Still waters" (Dreamy): #ffaabb #d9a5ff #9e79ff #f6b3ff #ffc2c6
var composition = {"name":"Still waters","shape":"cone","seconds":40,"base":"#140e0f","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffaabb","b":"#d9a5ff","c":"#9e79ff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#f6b3ff","b":"#ffc2c6"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.32,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
