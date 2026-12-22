// Miami (Race Day)
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Miami" (Race Day): #3ee8ff #ff8260 #ff9f58 #78adff #ff5c89
var composition = {"name":"Miami (Race Day)","shape":"cone","seconds":20,"base":"#030c0d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#3ee8ff","b":"#ff8260"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff9f58","b":"#78adff","c":"#ff5c89","d":"#3ee8ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.24,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
