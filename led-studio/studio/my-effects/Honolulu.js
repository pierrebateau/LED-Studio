// Honolulu
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Honolulu" (Cozy): #ff3d4b #ff735d #ff9935 #ffce5f #ff864a
var composition = {"name":"Honolulu","shape":"cone","seconds":40,"base":"#140506","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff3d4b","b":"#ff735d","c":"#ff9935"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffce5f","b":"#ff864a"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.61,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
