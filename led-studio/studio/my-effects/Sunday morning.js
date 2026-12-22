// Sunday morning
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Sunday morning" (Peaceful): #ffe7c7 #ffe08d #ffe77b #e7ff94 #ffe0aa
var composition = {"name":"Sunday morning","shape":"cone","seconds":40,"base":"#141210","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffe7c7","b":"#ffe08d","c":"#ffe77b"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#e7ff94","b":"#ffe0aa"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.32,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
