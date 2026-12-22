// Phantom
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Phantom" (Halloween): #9df6ff #ff9b6b #3ad0ff #3a92ff #ffbdaa
var composition = {"name":"Phantom","shape":"cone","seconds":30,"base":"#03090f","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#9df6ff","b":"#ff9b6b","c":"#3ad0ff"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#3a92ff","b":"#ffbdaa"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#ff9b6b","b":"#ffbdaa"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
