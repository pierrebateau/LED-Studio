// Fairfax
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Fairfax" (Party vibes): #ff2726 #70baff #ff594e #38c3ff #ff9893
var composition = {"name":"Fairfax","shape":"cone","seconds":20,"base":"#0d0202","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff2726","b":"#70baff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff594e","b":"#38c3ff","c":"#ff9893","d":"#ff2726"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.38,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
