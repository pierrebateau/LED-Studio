// Silent night Hue
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Silent night" (Winter holidays): #ffba78 #ffba9f #ffa66e #ff9862 #ffb789
var composition = {"name":"Silent night Hue","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffba78","b":"#ffba9f","c":"#ffa66e","d":"#ff9862"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#ffb789","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.62,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
