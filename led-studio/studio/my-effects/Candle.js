// Candle
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Candle": a soft, flickering warm glow.
var composition = {"name":"Candle","shape":"cone","seconds":24,"base":"#120500","layers":[{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.55,"blend":"normal","colors":{"a":"#ff9227"},"p":{}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"add","colors":{"a":"#ff890e"},"p":{"depth":7,"speed":6}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.45,"blend":"add","colors":{"a":"#ff8a1a","b":"#ff890e"},"p":{"count":6,"size":5,"speed":4}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
