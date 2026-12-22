// Silverstone
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Silverstone" (Race Day): #ff3b6d #9c82ff #ff9471 #8fc0ff #ffa75a
var composition = {"name":"Silverstone","shape":"cone","seconds":20,"base":"#0d0305","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff3b6d","b":"#9c82ff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff9471","b":"#8fc0ff","c":"#ffa75a","d":"#ff3b6d"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.4,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
