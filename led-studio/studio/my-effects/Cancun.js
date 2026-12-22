// Cancun
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Cancun" (Party vibes): #ffc136 #ff365f #ff4707 #ff6288 #ff7916
var composition = {"name":"Cancun","shape":"cone","seconds":20,"base":"#0d0a03","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffc136","b":"#ff365f"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff4707","b":"#ff6288","c":"#ff7916","d":"#ffc136"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
