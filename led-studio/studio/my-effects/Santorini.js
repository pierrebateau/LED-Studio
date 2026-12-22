// Santorini
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Santorini" (Wanderlust): #ff8fa6 #a9d4ff #ffe4b0 #fff5cd #fffee9
var composition = {"name":"Santorini","shape":"cone","seconds":40,"base":"#140b0d","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff8fa6","b":"#a9d4ff","c":"#ffe4b0"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#fff5cd","b":"#fffee9"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.21,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
