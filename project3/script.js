// year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// simple form validation + demo submit (no backend)
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const fm = e.target;
  const email = fm.email.value.trim();
  if (!email || !email.includes('@')) {
    alert('Введите корректный email');
    return;
  }
  // demo: show message and reset
  alert('Спасибо! Сообщение отправлено (демо).');
  fm.reset();
});

// If you have no qr.png, hide the block
const qr = document.getElementById('qrImage');
if (!qr || qr.src.endsWith('qr.png') && !qr.complete) {
  // if image missing, hide QR block gracefully
  const block = qr ? qr.closest('.qr-block') : null;
  if (block) block.style.display = 'none';
}
