// Disturbia
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Disturbia" (Futuristic): #ff5df6 #ff5491 #ff273f #8decff #31ffea
var composition = {"name":"Disturbia","shape":"cone","seconds":24,"base":"#0d0407","layers":[{"type":"ribbons","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff5df6","b":"#ff5491"},"p":{"count":3,"waves":2,"width":5,"speed":4,"way":0}},{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff273f","b":"#8decff","c":"#31ffea"},"p":{"arms":2,"twist":5,"speed":3,"soft":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.37,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
