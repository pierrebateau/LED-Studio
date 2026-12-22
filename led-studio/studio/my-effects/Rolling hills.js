// Rolling hills
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Rolling hills" (Cozy): #ff8e33 #ffae4d #ff9f3c #ffbe71 #ffb75f
var composition = {"name":"Rolling hills","shape":"cone","seconds":40,"base":"#140b04","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff8e33","b":"#ffae4d","c":"#ff9f3c"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffbe71","b":"#ffb75f"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
