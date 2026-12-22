// Miami
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Miami" (Party vibes): #fa67ff #3949ff #ff776a #388dff #ff6ebd
var composition = {"name":"Miami","shape":"cone","seconds":20,"base":"#0c050d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#fa67ff","b":"#3949ff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#ff776a","b":"#388dff","c":"#ff6ebd","d":"#fa67ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
