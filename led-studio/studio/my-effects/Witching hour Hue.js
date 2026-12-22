// Witching hour Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Witching hour" (Halloween): #ff936e #ff7c42 #ff4e13 #3900ff #4f72ff
var composition = {"name":"Witching hour Hue","shape":"cone","seconds":30,"base":"#03000f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff936e","b":"#ff7c42","c":"#ff4e13"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#3900ff","b":"#4f72ff"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#ff7c42","b":"#4f72ff"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
