// Sparkle
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Sparkle": a warm glow with short, bright twinkles.
var composition = {"name":"Sparkle","shape":"cone","seconds":30,"base":"#0c0703","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"normal","colors":{"a":"#ffa757"},"p":{}},{"type":"sparkle","start":0,"end":1,"fade":0.04,"opacity":1,"blend":"add","colors":{"a":"#ffffff","b":"#ffcea6"},"p":{"amount":4,"speed":5,"sharp":7}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
