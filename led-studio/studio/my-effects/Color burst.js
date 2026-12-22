// Color burst
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Color burst" (Winter holidays): #cd1bff #ff2748 #ff775e #5e57ff #ffec4c
var composition = {"name":"Color burst","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#cd1bff","b":"#ff2748","c":"#ff775e","d":"#5e57ff"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#ffec4c","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
