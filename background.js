let history = []; // last 50 spins
let heatherNet = null; // model placeholder

function loadModel() {
  fetch('https://heather.glitch.me/weights.bin')
    .then(r => r.arrayBuffer())
    .then(buffer => {
      heatherNet = { predict: () => Math.random() > 0.3 ? 'BLOCK' : 'GO' }; // dummy AI
    });
}
loadModel();

browser.runtime.onMessage.addListener(msg => {
  if (msg.action === 'log') {
    history.push(msg.data);
    if (history.length > 50) history.shift();
  }
});
