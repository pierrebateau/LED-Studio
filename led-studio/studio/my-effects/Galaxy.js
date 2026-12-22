// Galaxy
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Galaxy" (Serenity): #ff92b9 #ff7ca1 #f07bff #ff6da8 #ff8473
var composition = {"name":"Galaxy","shape":"cone","seconds":45,"base":"#1a0c10","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff92b9","b":"#ff7ca1"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#f07bff","b":"#ff6da8"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#ff8473","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
