// Rio
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Rio" (Party vibes): #ffdb50 #ff6b83 #ff4f83 #a34fff #ff9752
var composition = {"name":"Rio","shape":"cone","seconds":20,"base":"#0d0b04","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffdb50","b":"#ff6b83"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff4f83","b":"#a34fff","c":"#ff9752","d":"#ffdb50"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
