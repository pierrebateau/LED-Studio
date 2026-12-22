// Blue planet
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Blue planet" (Lush): #12ff7d #6effef #2dffd8 #3899ff #baff63
var composition = {"name":"Blue planet","shape":"cone","seconds":36,"base":"#01140a","layers":[{"type":"silk","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#12ff7d","b":"#6effef","c":"#2dffd8"},"p":{"folds":2,"speed":2,"sheen":4}},{"type":"glows","start":0,"end":1,"fade":0.04,"opacity":0.6,"blend":"normal","colors":{"a":"#3899ff","b":"#baff63"},"p":{"count":7,"size":6,"speed":2}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.46,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
