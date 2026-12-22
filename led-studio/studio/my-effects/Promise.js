// Promise
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Promise" (Romantic): #6eb6ff #ff8884 #bc88ff #cfffb5 #ffab86
var composition = {"name":"Promise","shape":"cone","seconds":40,"base":"#090f14","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#6eb6ff","b":"#ff8884","c":"#bc88ff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#cfffb5","b":"#ffab86"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
