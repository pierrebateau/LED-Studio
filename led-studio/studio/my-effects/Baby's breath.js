// Baby's breath
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Baby's breath" (Refreshing): #f1ffc6 #dbffd8 #dbfdff #ffe6ee #dfe2ff
var composition = {"name":"Baby's breath","shape":"cone","seconds":40,"base":"#131410","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#f1ffc6","b":"#dbffd8","c":"#dbfdff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffe6ee","b":"#dfe2ff"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
