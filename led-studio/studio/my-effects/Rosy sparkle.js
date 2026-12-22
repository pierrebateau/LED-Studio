// Rosy sparkle
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Rosy sparkle" (Winter holidays): #ffa57c #ffb8a6 #ff8e92 #ff80bf #f97fff
var composition = {"name":"Rosy sparkle","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffa57c","b":"#ffb8a6","c":"#ff8e92","d":"#ff80bf"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#f97fff","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.62,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
