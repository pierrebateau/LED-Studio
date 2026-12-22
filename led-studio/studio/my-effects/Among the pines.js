// Among the pines
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Among the pines" (Winter whisper): #ff88e6 #ff9243 #ffc482 #5147ff #6b57ff
var composition = {"name":"Among the pines","shape":"cone","seconds":40,"base":"#140b12","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff88e6","b":"#ff9243","c":"#ffc482"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#5147ff","b":"#6b57ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.49,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
