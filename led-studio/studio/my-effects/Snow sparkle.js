// Snow sparkle
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Snow sparkle" (Winter holidays): #2dffdb #6167ff #3900ff #ff9c48 #ff6519
var composition = {"name":"Snow sparkle","shape":"cone","seconds":30,"base":"#000000","layers":[{"type":"bulbs","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#2dffdb","b":"#6167ff","c":"#3900ff","d":"#ff9c48"},"p":{"every":1,"twinkle":4,"speed":3,"march":false}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"add","colors":{"a":"#ff6519","b":"#ffffff"},"p":{"amount":3,"speed":4,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
