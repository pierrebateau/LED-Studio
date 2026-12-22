// Valetudo
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Valetudo" (Misc Additions): #3368ff #00fff8 #85ff3a #ff4d20 #ffd93f
var composition = {"name":"Valetudo","shape":"cone","seconds":20,"base":"#03050d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3368ff","b":"#00fff8"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#85ff3a","b":"#ff4d20","c":"#ffd93f","d":"#3368ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
