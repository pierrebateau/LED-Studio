// Moonlight
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Moonlight" (Serenity): #81a3ff #3900ff #ffe8e0 #5484ff #3964ff
var composition = {"name":"Moonlight","shape":"cone","seconds":45,"base":"#06001a","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#81a3ff","b":"#3900ff"},"p":{"size":7,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"normal","colors":{"a":"#ffe8e0","b":"#5484ff"},"p":{"count":6,"size":6,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#3964ff","b":"#ffffff"},"p":{"amount":2,"speed":2,"sharp":6}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.7,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
