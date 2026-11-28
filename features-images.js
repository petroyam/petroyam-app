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
    background: rgba(0, 0, 0, 0.25);
    z-index: 0; pointer-events:none;
  }
  .container, header, main, section { position:relative; z-index:1; background: transparent !important; }

  /* نخلي كل الصناديق شفافة حتى الخلفية تبين */
  .card, .box, .feature, .section, main > div, div {
    background: transparent !important;
    border: 1px solid rgba(255,255,255,0.25) !important;
    box-shadow: none !important;
  }
  h1, h2, .title { color: #D4AF37 !important; text-shadow: 0 2px 10px #000; }
  p, label, span, div { color: white !important; text-shadow: 0 1px 6px #000; }
  input, select { background: rgba(255,255,255,0.9) !important; color: #000 !important; }
  header {
    background: rgba(15, 23, 42, 0.75) !important;
  }
  `;
  document.head.appendChild(style);
});
