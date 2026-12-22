// Toil and trouble
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Toil and trouble" (Halloween): #ff2703 #ff711c #ff9732 #6e05ff #9852ff
var composition = {"name":"Toil and trouble","shape":"cone","seconds":30,"base":"#07000f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2703","b":"#ff711c","c":"#ff9732"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#6e05ff","b":"#9852ff"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#ff711c","b":"#9852ff"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
