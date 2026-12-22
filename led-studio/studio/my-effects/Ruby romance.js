// Ruby romance
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Ruby romance" (Romantic): #ff2749 #ff9061 #ff4b63 #ff7751 #ff9082
var composition = {"name":"Ruby romance","shape":"cone","seconds":40,"base":"#140306","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2749","b":"#ff9061","c":"#ff4b63"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff7751","b":"#ff9082"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
