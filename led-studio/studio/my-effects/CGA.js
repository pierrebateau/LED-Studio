// CGA
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "CGA" (Misc Additions): #35fff8 #fd00ff #35fff8 #fd00ff #35fff8
var composition = {"name":"CGA","shape":"cone","seconds":20,"base":"#030d0c","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#35fff8","b":"#fd00ff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#35fff8","b":"#fd00ff","c":"#35fff8","d":"#35fff8"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
