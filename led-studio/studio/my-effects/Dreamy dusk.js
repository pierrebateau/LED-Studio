// Dreamy dusk
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Dreamy dusk" (Cozy): #ffab59 #ff9553 #ff93b8 #ff7e94 #ff7c65
var composition = {"name":"Dreamy dusk","shape":"cone","seconds":40,"base":"#140e07","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffab59","b":"#ff9553","c":"#ff93b8"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff7e94","b":"#ff7c65"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
