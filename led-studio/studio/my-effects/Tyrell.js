// Tyrell
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Tyrell" (Futuristic): #870bff #ff9af5 #ff4ef0 #38caff #a783ff
var composition = {"name":"Tyrell","shape":"cone","seconds":24,"base":"#0d080c","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#870bff","b":"#ff9af5"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff4ef0","b":"#38caff","c":"#a783ff"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
