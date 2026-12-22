// Sao Paulo
// Made with the Effect Wizard in LED Studio. Open it there to change it.
// After the Hue scene "São Paulo" (Race Day): #5dffbb #67beff #bbffa6 #fffc74 #fff34f
var composition = {"name":"Sao Paulo","shape":"cone","seconds":20,"base":"#050d09","layers":[{"type":"plasma","start":0,"end":1,"fade":0.04,"opacity":1.0,"blend":"normal","colors":{"a":"#5dffbb","b":"#67beff"},"p":{"scale":3,"speed":5,"contrast":5}},{"type":"confetti","start":0,"end":1,"fade":0.04,"opacity":0.8,"blend":"add","colors":{"a":"#bbffa6","b":"#fffc74","c":"#fff34f","d":"#5dffbb"},"p":{"amount":4,"speed":6,"sharp":5}},{"type":"solid","start":0,"end":1,"fade":0.04,"opacity":0.24,"blend":"multiply","colors":{"a":"#000000"},"p":{}}]};
var settings = Compose.settings(composition);
var createAnimation = function (settings) { return Compose.animation(composition, settings); };
