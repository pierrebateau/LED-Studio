// Zandvoort
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Zandvoort" (Race Day): #439aff #ff915b #feff9b #93c8ff #ffbd49
var composition = {"name":"Zandvoort","shape":"cone","seconds":20,"base":"#03080d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#439aff","b":"#ff915b"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#feff9b","b":"#93c8ff","c":"#ffbd49","d":"#439aff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.15,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
