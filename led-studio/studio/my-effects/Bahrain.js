// Bahrain
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Bahrain" (Race Day): #51d4ff #98dfff #ffab44 #ffc070 #ff8631
var composition = {"name":"Bahrain","shape":"cone","seconds":20,"base":"#040b0d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#51d4ff","b":"#98dfff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ffab44","b":"#ffc070","c":"#ff8631","d":"#51d4ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.41,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
