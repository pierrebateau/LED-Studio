// Unwind
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Unwind" (Daily): #ff8d32 #ffba49 #ff9f2d #ffae35 #ffc65f
var composition = {"name":"Unwind","shape":"cone","seconds":40,"base":"#140b04","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff8d32","b":"#ffba49","c":"#ff9f2d"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffae35","b":"#ffc65f"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
