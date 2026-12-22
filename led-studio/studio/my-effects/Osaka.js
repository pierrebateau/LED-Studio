// Osaka
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Osaka" (Party vibes): #ff7500 #ff3e88 #ffbb44 #ff5d5d #ff84b7
var composition = {"name":"Osaka","shape":"cone","seconds":20,"base":"#0d0600","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff7500","b":"#ff3e88"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ffbb44","b":"#ff5d5d","c":"#ff84b7","d":"#ff7500"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.64,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
