// Downtown drizzle
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Downtown drizzle" (Wanderlust): #ff2b35 #ff7d93 #ff9440 #ffb93f #ffe08d
var composition = {"name":"Downtown drizzle","shape":"cone","seconds":40,"base":"#140304","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2b35","b":"#ff7d93","c":"#ff9440"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffb93f","b":"#ffe08d"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
