// Fireplace
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue light effect "Fireplace": flames with flashes of red and orange.
var composition = {"name":"Fireplace","shape":"cone","seconds":20,"base":"#1c0300","layers":[{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#ff4a00","b":"#ff2400"},"p":{"count":8,"size":6,"speed":3}},{"type":"fire","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#ffd27a","b":"#ff3a00"},"p":{"height":6,"speed":6}},{"type":"shimmer","start":0,"end":1,"fade":0.04,"opacity":0.35,"blend":"add","colors":{"a":"#ff7a1a"},"p":{"depth":6,"speed":7}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
