// Frosty dawn
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Frosty dawn" (Peaceful): #ffbb83 #ffca94 #ffd79b #fdff9c #fff19b
var composition = {"name":"Frosty dawn","shape":"cone","seconds":40,"base":"#140f0a","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffbb83","b":"#ffca94","c":"#ffd79b"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#fdff9c","b":"#fff19b"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
