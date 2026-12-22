// Hocus pocus
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Hocus pocus" (Halloween): #6d05ff #ff2773 #ffa624 #17ff8d #ff2700
var composition = {"name":"Hocus pocus","shape":"cone","seconds":30,"base":"#010f08","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#6d05ff","b":"#ff2773","c":"#ffa624"},"p":{"arms":3,"twist":6,"speed":3,"soft":7}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#17ff8d","b":"#ff2700"},"p":{"count":6,"size":5,"speed":3}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.5,"blend":"add","colors":{"a":"#ff2773","b":"#ff2700"},"p":{"amount":2,"speed":4,"sharp":7}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
