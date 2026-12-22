// Sunset allure
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Sunset allure" (Romantic): #977aff #ff7849 #bd89ff #ff914c #ffa746
var composition = {"name":"Sunset allure","shape":"cone","seconds":40,"base":"#0c0a14","layers":[{"type":"prism","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#977aff","b":"#ff7849","c":"#bd89ff"},"p":{"palette":1,"spread":1,"flow":4,"speed":1,"pastel":0}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"normal","colors":{"a":"#ff914c","b":"#ffa746"},"p":{"count":6,"size":7,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.58,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
