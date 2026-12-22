// Enchant
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Enchant": a magical swirl of violet and pink with glittering light.
var composition = {"name":"Enchant","shape":"cone","seconds":32,"base":"#08001a","layers":[{"type":"swirl","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#b04aff","b":"#ff6ad4","c":"#6a8aff"},"p":{"arms":2,"twist":5,"speed":2,"soft":8}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#fff0c2","b":"#ffd0ff"},"p":{"amount":3,"speed":4,"sharp":7}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
