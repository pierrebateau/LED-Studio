// Icy glow
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Icy glow" (Winter whisper): #ffb884 #ffa859 #fff3c7 #ffcb69 #ffdc86
var composition = {"name":"Icy glow","shape":"cone","seconds":40,"base":"#140f0b","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffb884","b":"#ffa859","c":"#fff3c7"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffcb69","b":"#ffdc86"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.4,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
