// Glisten
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Glisten": like Sparkle, faster and more intense.
var composition = {"name":"Glisten","shape":"cone","seconds":20,"base":"#0c0703","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"normal","colors":{"a":"#ffb16e"},"p":{}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":1,"blend":"add","colors":{"a":"#ffffff","b":"#ffe4ce"},"p":{"amount":7,"speed":9,"sharp":9}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.3,"blend":"add","colors":{"a":"#ffc18d"},"p":{"depth":4,"speed":8}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
