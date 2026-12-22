// Soho
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Soho" (Futuristic): #ff6f9a #ff0579 #67ffdb #ffa06f #8314ff
var composition = {"name":"Soho","shape":"cone","seconds":24,"base":"#0d0006","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff6f9a","b":"#ff0579"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#67ffdb","b":"#ffa06f","c":"#8314ff"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.38,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
