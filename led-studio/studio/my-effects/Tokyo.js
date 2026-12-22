// Tokyo
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Tokyo" (Party vibes): #ffa200 #5702ff #1890ff #ff0377 #a713ff
var composition = {"name":"Tokyo","shape":"cone","seconds":20,"base":"#0d0800","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffa200","b":"#5702ff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#1890ff","b":"#ff0377","c":"#a713ff","d":"#ffa200"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.53,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
