setInterval(() => {
  const balance = +document.querySelector('.wallet-balance')?.innerText.replace(/[^0-9.]/g, '') || 0;
  const bet = +document.querySelector('.bet-input')?.value || 0;
  const result = document.querySelector('.win') ? 'win' : 'loss';
  const now = Date.now();
  browser.runtime.sendMessage({action: 'log', data: {balance, bet, result, time: now}});
}, 5000);

