// features-images.js - ملف إضافي فقط، لا تلمس الكود الأساسي
window.addEventListener('load', () => {
  // 1. اللوغو
  let logoEl = document.querySelector('.logo');
  if(logoEl){
    logoEl.innerHTML = '<img src="logo.png" style="max-height:70px;max-width:220px;object-fit:contain"><div style="color:#D4AF37">PETROYAM</div>';
  }
  // 2. الخلفية الكاملة
  let style = document.createElement('style');
  style.innerHTML = `
  body {
    background: url('background.png') no-repeat center center fixed !important;
    background-size: cover !important;
  }
  body::before {
    content:''; position:fixed; inset:0;
    background: rgba(15, 23, 42, 0.35);
    z-index: 0; pointer-events:none;
  }
  .container, header { position:relative; z-index:1; }
  h1, h2, .title { color: #D4AF37 !important; }

  /* الصناديق بيضاء شفافة حتى الخلفية تبين من جواها والكتابة تبين */
  .card, .box, .feature, .section, main > div {
    background: rgba(255,255,255,0.92) !important;
  }
  .card p, .card span, .card label,
  .box p, .box span, .box label {
    color: #111 !important;
  }
  header {
    background: rgba(15, 23, 42, 0.85) !important;
  }
  `;
  document.head.appendChild(style);
});
