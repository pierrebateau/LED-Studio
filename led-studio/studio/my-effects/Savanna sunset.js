// Savanna sunset
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Savanna sunset" (Cozy): #ffef87 #ff8041 #ff5b21 #ffa659 #ffcd59
var composition = {"name":"Savanna sunset","shape":"cone","seconds":40,"base":"#14130b","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffef87","b":"#ff8041","c":"#ff5b21"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffa659","b":"#ffcd59"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
