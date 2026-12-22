// Juicy watermelon
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Juicy watermelon" (Vibrant): #c8ffa8 #ffe2b0 #ffa591 #fff1c3 #fff9d9
var composition = {"name":"Juicy watermelon","shape":"cone","seconds":40,"base":"#10140d","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#c8ffa8","b":"#ffe2b0","c":"#ffa591"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#fff1c3","b":"#fff9d9"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
