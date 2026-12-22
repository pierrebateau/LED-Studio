// Trick or treat
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Trick or treat" (Halloween): #ff6e41 #3a3fff #5948ff #8525ff #ff7df6
var composition = {"name":"Trick or treat","shape":"cone","seconds":30,"base":"#08020f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff6e41","b":"#3a3fff","c":"#5948ff"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#8525ff","b":"#ff7df6"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#3a3fff","b":"#ff7df6"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.45,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
