// Commandes tactiles et paramètres, ajoutés par-dessus index.html
(() => {
  for (const k of ['f', 'b', 'l', 'r', 'x', 'p']) document.getElementById(k).style.display = 'none';
  document.head.insertAdjacentHTML('beforeend', `<style>
  #joy{position:fixed;left:24px;bottom:24px;width:130px;height:130px;border-radius:50%;background:#0004;border:3px solid #fff7;touch-action:none}
  #pom{position:absolute;left:38px;top:38px;width:54px;height:54px;border-radius:50%;background:#fffc;pointer-events:none}
  #j{border-radius:50%!important;width:76px!important;height:76px!important;bottom:36px!important;right:30px!important}
  #reglages{position:fixed;inset:0;background:#1a1440f5;z-index:3;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px}
  #reglages input[type=range]{width:240px}
  #reglages button{position:static;width:200px;height:42px}
  </style>`);
  document.body.insertAdjacentHTML('beforeend', `<div id="joy"><div id="pom"></div></div>
  <div id="reglages"><h2>Paramètres</h2>
  <label>Sensibilité de la caméra<br><input id="sens" type="range" min="2" max="14"></label>
  <label>Taille des commandes<br><input id="taille" type="range" min="70" max="130"></label>
  <label><input id="nuit" type="checkbox"> Mode nuit</label>
  <button id="fermer">Retour</button></div>`);
  const $ = i => document.getElementById(i);
  const R = Object.assign({ sens: 6, taille: 100, nuit: false }, JSON.parse(localStorage.getItem('reglages') || '{}'));
  function appliquer() {
    $('joy').style.transform = $('j').style.transform = `scale(${R.taille / 100})`;
    $('c').style.filter = R.nuit ? 'brightness(.45) saturate(.8)' : '';
    document.body.style.background = R.nuit ? '#0b1030' : '';
    localStorage.setItem('reglages', JSON.stringify(R));
  }
  $('sens').value = R.sens; $('taille').value = R.taille; $('nuit').checked = R.nuit;
  $('sens').oninput = e => { R.sens = +e.target.value; appliquer(); };
  $('taille').oninput = e => { R.taille = +e.target.value; appliquer(); };
  $('nuit').onchange = e => { R.nuit = e.target.checked; appliquer(); };
  const ouvre = document.createElement('button');
  ouvre.className = 'petit'; ouvre.textContent = '⚙ Paramètres';
  ouvre.onclick = () => $('reglages').style.display = 'flex';
  $('menu').appendChild(ouvre);
  $('fermer').onclick = () => $('reglages').style.display = 'none';
  appliquer();

  // joystick
  const joy = $('joy');
  let doigt = null;
  function bouge(e) {
    if (e.pointerId !== doigt) return;
    const r = joy.getBoundingClientRect();
    let dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    const n = Math.max(1, Math.hypot(dx, dy)); dx /= n; dy /= n;
    $('pom').style.transform = `translate(${dx * 40}px,${dy * 40}px)`;
    keys.f = dy < -.3; keys.b = dy > .3; keys.l = dx < -.3; keys.r = dx > .3;
  }
  joy.onpointerdown = e => { doigt = e.pointerId; joy.setPointerCapture(doigt); bouge(e); };
  joy.onpointermove = bouge;
  joy.onpointerup = joy.onpointercancel = () => {
    doigt = null; $('pom').style.transform = '';
    keys.f = keys.b = keys.l = keys.r = false;
  };

  // écran : glisser = regarder, toucher = poser, maintenir = casser
  const vue = $('c');
  let t = null;
  const fin = () => { if (t) { clearTimeout(t.timer); clearInterval(t.repete); t = null; } };
  vue.onpointerdown = e => {
    fin();
    t = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, glisse: false, casse: false };
    t.timer = setTimeout(() => { t.casse = true; edit(false); t.repete = setInterval(() => edit(false), 450); }, 400);
  };
  vue.onpointermove = e => {
    if (!t || e.pointerId !== t.id) return;
    if (Math.hypot(e.clientX - t.x0, e.clientY - t.y0) > 12) { t.glisse = true; clearTimeout(t.timer); }
    yaw += (e.clientX - t.x) * R.sens / 1000;
    pitch = Math.max(-1.5, Math.min(1.5, pitch - (e.clientY - t.y) * R.sens / 1000));
    t.x = e.clientX; t.y = e.clientY;
  };
  vue.onpointerup = e => {
    if (!t || e.pointerId !== t.id) return;
    if (!t.glisse && !t.casse) edit(true);
    fin();
  };
  vue.onpointercancel = fin;
})();
