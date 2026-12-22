// Lily
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Lily" (Lush): #ff941f #ff7890 #ff4879 #ffad8e #ffa641
var composition = {"name":"Lily","shape":"cone","seconds":36,"base":"#140c02","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff941f","b":"#ff7890","c":"#ff4879"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ffad8e","b":"#ffa641"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
