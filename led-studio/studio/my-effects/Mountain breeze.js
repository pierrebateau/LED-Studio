// Mountain breeze
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Mountain breeze" (Peaceful): #9aa7ff #adb2ff #ffdd8e #8ea0ff #ffd8c8
var composition = {"name":"Mountain breeze","shape":"cone","seconds":40,"base":"#0c0d14","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#9aa7ff","b":"#adb2ff","c":"#ffdd8e"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#8ea0ff","b":"#ffd8c8"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.4,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
