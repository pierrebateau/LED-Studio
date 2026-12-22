// Ibiza
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Ibiza" (Party vibes): #ff7d35 #ffae46 #ff9138 #ffed67 #ffd54b
var composition = {"name":"Ibiza","shape":"cone","seconds":20,"base":"#0d0603","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff7d35","b":"#ffae46"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff9138","b":"#ffed67","c":"#ffd54b","d":"#ff7d35"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.51,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
