// Glowing grins
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Glowing grins" (Halloween): #ff2e3e #ffaa43 #ff8820 #ff6031 #a5ff41
var composition = {"name":"Glowing grins","shape":"cone","seconds":30,"base":"#0f0603","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2e3e","b":"#ffaa43","c":"#ff8820"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#ff6031","b":"#a5ff41"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#ffaa43","b":"#a5ff41"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.53,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
