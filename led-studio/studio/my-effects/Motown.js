// Motown
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Motown" (Party vibes): #23a9ff #3a3dff #3900ff #31e7ff #398bff
var composition = {"name":"Motown","shape":"cone","seconds":20,"base":"#02080d","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#23a9ff","b":"#3a3dff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#3900ff","b":"#31e7ff","c":"#398bff","d":"#23a9ff"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.47,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
