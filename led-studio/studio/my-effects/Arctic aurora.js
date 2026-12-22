// Arctic aurora
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Arctic aurora" (Serenity): #6cfaff #3d85ff #394eff #6effb9 #9affdc
var composition = {"name":"Arctic aurora","shape":"cone","seconds":45,"base":"#060d1a","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#6cfaff","b":"#3d85ff"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#394eff","b":"#6effb9"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#9affdc","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
