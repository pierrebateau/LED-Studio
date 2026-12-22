// Magneto
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Magneto" (Futuristic): #fcff5a #4079ff #ffc12d #38aeff #51feff
var composition = {"name":"Magneto","shape":"cone","seconds":24,"base":"#03060d","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fcff5a","b":"#4079ff"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ffc12d","b":"#38aeff","c":"#51feff"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.12,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
