// Arise
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Arise" (Daily): #ffdd8f #ffe1a7 #ffe7ba #ffeecc #fff5e2
var composition = {"name":"Arise","shape":"cone","seconds":40,"base":"#14120b","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffdd8f","b":"#ffe1a7","c":"#ffe7ba"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffeecc","b":"#fff5e2"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
