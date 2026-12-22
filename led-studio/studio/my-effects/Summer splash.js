// Summer splash
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Summer splash" (Vibrant): #ff63c2 #ffe0bf #ff969b #ffc5b4 #ffe0a7
var composition = {"name":"Summer splash","shape":"cone","seconds":40,"base":"#140810","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff63c2","b":"#ffe0bf","c":"#ff969b"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffc5b4","b":"#ffe0a7"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.25,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
