// Nutcracker Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Nutcracker" (Winter holidays): #3bbcff #ffe568 #ffaf2b #3b54ff #64ffb7
var composition = {"name":"Nutcracker Hue","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3bbcff","b":"#ffe568","c":"#ffaf2b","d":"#3b54ff"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#64ffb7","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
