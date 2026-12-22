// Suzuka
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Suzuka" (Race Day): #8633ff #ffaaa5 #ff7bb2 #ed78ff #fff27e
var composition = {"name":"Suzuka","shape":"cone","seconds":20,"base":"#07030d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#8633ff","b":"#ffaaa5"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff7bb2","b":"#ed78ff","c":"#fff27e","d":"#8633ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
