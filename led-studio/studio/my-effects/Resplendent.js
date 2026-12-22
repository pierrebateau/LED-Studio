// Resplendent
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Resplendent" (Luxurious): #ff74dd #ff9f70 #9457ff #ff8da7 #db81ff
var composition = {"name":"Resplendent","shape":"cone","seconds":45,"base":"#1a100b","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff74dd","b":"#ff9f70"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#9457ff","b":"#ff8da7"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#db81ff","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
