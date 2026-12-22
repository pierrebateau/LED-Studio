// Woodland toadstool
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Woodland toadstool" (Rustic): #ff4e3f #ffcd7c #fcff8c #ffe094 #ff9d43
var composition = {"name":"Woodland toadstool","shape":"cone","seconds":40,"base":"#140605","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ff4e3f","b":"#ffcd7c","c":"#fcff8c"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ffe094","b":"#ff9d43"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.2,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
