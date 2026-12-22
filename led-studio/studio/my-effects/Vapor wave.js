// Vapor wave
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Vapor wave" (Futuristic): #5b69ff #8a14ff #ffd259 #ff56e9 #ffb027
var composition = {"name":"Vapor wave","shape":"cone","seconds":24,"base":"#07010d","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#5b69ff","b":"#8a14ff"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ffd259","b":"#ff56e9","c":"#ffb027"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.22,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
