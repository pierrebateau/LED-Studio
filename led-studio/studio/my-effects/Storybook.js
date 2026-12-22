// Storybook
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Storybook" (Daily): #ffac36 #ffba4a #ffc660 #ffd073 #ffd986
var composition = {"name":"Storybook","shape":"cone","seconds":40,"base":"#140e04","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffac36","b":"#ffba4a","c":"#ffc660"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0},"plane":{"yaw":0,"pitch":-45,"height":2.6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffd073","b":"#ffd986"},"p":{"count":6,"size":7,"speed":2}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
