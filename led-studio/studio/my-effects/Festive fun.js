// Festive fun
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Festive fun" (Winter holidays): #394aff #5a08ff #ff5c44 #6b05ff #ff7346
var composition = {"name":"Festive fun","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#394aff","b":"#5a08ff","c":"#ff5c44","d":"#6b05ff"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#ff7346","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.65,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
