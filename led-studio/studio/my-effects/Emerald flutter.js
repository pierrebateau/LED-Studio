// Emerald flutter
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Emerald flutter" (Luxurious): #8afffb #4eecff #dbffc6 #3ac5ff #38a0ff
var composition = {"name":"Emerald flutter","shape":"cone","seconds":45,"base":"#08181a","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#8afffb","b":"#4eecff"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#dbffc6","b":"#3ac5ff"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#38a0ff","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
