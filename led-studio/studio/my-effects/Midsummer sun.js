// Midsummer sun
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Midsummer sun" (Pure): #fff188 #ffe677 #ffb43e #ffdb6b #ffcc53
var composition = {"name":"Midsummer sun","shape":"cone","seconds":40,"base":"#14130b","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fff188","b":"#ffe677","c":"#ffb43e"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffdb6b","b":"#ffcc53"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
