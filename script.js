// Deploy time dikhao
const badge = document.querySelector('.badge');
const now = new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' });
badge.textContent = `Auto Deployed ✅ — ${now}`;