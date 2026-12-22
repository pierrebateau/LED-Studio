// Majestic morning
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Majestic morning" (Dreamy): #fff19f #ff905c #ffcf5f #ffb28d #6503ff
var composition = {"name":"Majestic morning","shape":"cone","seconds":40,"base":"#14130d","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fff19f","b":"#ff905c","c":"#ffcf5f"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffb28d","b":"#6503ff"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.43,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
