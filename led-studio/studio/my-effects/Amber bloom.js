// Amber bloom
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Amber bloom" (Lush): #ffab78 #ff9a20 #ffa849 #ff6a35 #ff891b
var composition = {"name":"Amber bloom","shape":"cone","seconds":36,"base":"#140e0a","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffab78","b":"#ff9a20","c":"#ffa849"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff6a35","b":"#ff891b"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
