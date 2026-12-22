// Light Cycles
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Light Cycles" (Misc Additions): #ff7e0a #77e1ff #ff7e0a #77e1ff #ff7e0a
var composition = {"name":"Light Cycles","shape":"cone","seconds":20,"base":"#0d0600","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff7e0a","b":"#77e1ff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff7e0a","b":"#77e1ff","c":"#ff7e0a","d":"#ff7e0a"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
