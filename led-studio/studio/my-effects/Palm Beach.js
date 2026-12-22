// Palm Beach
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Palm Beach" (Dreamy): #ff8352 #ff9e8e #ffbdd3 #bdf3ff #80fffd
var composition = {"name":"Palm Beach","shape":"cone","seconds":40,"base":"#140a07","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff8352","b":"#ff9e8e","c":"#ffbdd3"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#bdf3ff","b":"#80fffd"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
