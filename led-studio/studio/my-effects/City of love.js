// City of love
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "City of love" (Romantic): #3900ff #38a0ff #3956ff #ff8730 #ffb431
var composition = {"name":"City of love","shape":"cone","seconds":40,"base":"#050014","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3900ff","b":"#38a0ff","c":"#3956ff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff8730","b":"#ffb431"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
