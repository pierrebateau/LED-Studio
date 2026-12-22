// Stadium
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "Stadium" (Sports live): #a9ffdc #d7ff41 #739aff #ecffa6 #ddff58
var composition = {"name":"Stadium","shape":"cone","seconds":20,"base":"#080d0b","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#a9ffdc","b":"#d7ff41"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#739aff","b":"#ecffa6","c":"#ddff58","d":"#a9ffdc"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.27,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
