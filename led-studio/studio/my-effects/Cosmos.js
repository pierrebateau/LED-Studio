// Cosmos
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Cosmos": a deep night sky with drifting nebulae and stars.
var composition = {"name":"Cosmos","shape":"cone","seconds":45,"base":"#04001a","layers":[{"type":"mist","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#2a0a5c","b":"#0a0430"},"p":{"size":8,"amount":7,"speed":1}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"normal","colors":{"a":"#8a3cff","b":"#ff4ad4"},"p":{"count":5,"size":7,"speed":1}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.9,"blend":"add","colors":{"a":"#ffffff","b":"#b3c8ff"},"p":{"amount":3,"speed":2,"sharp":7}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
