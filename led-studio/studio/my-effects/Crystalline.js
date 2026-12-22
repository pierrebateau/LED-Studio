// Crystalline
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Crystalline" (Winter holidays): #ffc1cc #ffc0a3 #69a4ff #4a92ff #f6bdff
var composition = {"name":"Crystalline","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffc1cc","b":"#ffc0a3","c":"#69a4ff","d":"#4a92ff"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#f6bdff","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.67,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
