// SECAM
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "SECAM" (Misc Additions): #4800ff #ff0010 #fd00ff #55ff00 #6bfff9
var composition = {"name":"SECAM","shape":"cone","seconds":20,"base":"#04000d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#4800ff","b":"#ff0010"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#fd00ff","b":"#55ff00","c":"#6bfff9","d":"#4800ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
