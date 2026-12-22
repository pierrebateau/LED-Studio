// Hal
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Hal" (Futuristic): #ff5d5b #38d2ff #88c3ff #ffd04a #ff7b60
var composition = {"name":"Hal","shape":"cone","seconds":24,"base":"#030a0d","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff5d5b","b":"#38d2ff"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#88c3ff","b":"#ffd04a","c":"#ff7b60"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.24,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
