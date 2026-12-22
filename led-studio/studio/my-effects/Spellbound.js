// Spellbound
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Spellbound" (Halloween): #ffac26 #6dff87 #7008ff #7a5fff #a5ff5a
var composition = {"name":"Spellbound","shape":"cone","seconds":30,"base":"#07060f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffac26","b":"#6dff87","c":"#7008ff"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#7a5fff","b":"#a5ff5a"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#6dff87","b":"#a5ff5a"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
