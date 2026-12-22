// Singapore
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Singapore" (Race Day): #495cff #ffe662 #ff8cb1 #88ffc3 #52bcff
var composition = {"name":"Singapore","shape":"cone","seconds":20,"base":"#04050d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#495cff","b":"#ffe662"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff8cb1","b":"#88ffc3","c":"#52bcff","d":"#495cff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.24,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
