// Jolly
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Jolly" (Winter holidays): #ffc651 #ff6a54 #4fffa3 #3987ff #ff62b8
var composition = {"name":"Jolly","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffc651","b":"#ff6a54","c":"#4fffa3","d":"#3987ff"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#ff62b8","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
