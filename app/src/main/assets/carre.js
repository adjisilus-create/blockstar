// Style carré et écran de chargement
(() => {
  const tuile = document.createElement('canvas');
  tuile.width = tuile.height = 16;
  tuile.getContext('2d').drawImage(atlas, 32, 0, 16, 16, 0, 0, 16, 16); // terre
  const terre = `linear-gradient(#0008,#0008),url(${tuile.toDataURL()})`;
  document.head.insertAdjacentHTML('beforeend', `<style>
  html body, html body button{font-family:monospace}
  html body button, html body #joy, html body #pom, html body #j{border-radius:0!important}
  html body button{background-color:#777d;border:3px solid;border-color:#ddd #333 #333 #ddd;text-shadow:2px 2px #000}
  html body button:active{border-color:#333 #ddd #ddd #333}
  html body #menu, html body #reglages, html body #charge{background:${terre};background-size:64px,64px;image-rendering:pixelated}
  html body #menu h1{color:#eee;text-shadow:4px 4px #000;letter-spacing:6px}
  html body #menu .perso.choisi{background-color:#3a8f3a;border-color:#ffe082}
  html body #menu .gros{background-color:#777d}
  #charge{position:fixed;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-size:20px}
  #cadre{width:300px;height:18px;border:3px solid #fff;background:#000}
  #barrecharge{width:0;height:100%;background:#4ade4a}
  </style>`);

  function charger(apres) {
    document.body.insertAdjacentHTML('beforeend',
      '<div id="charge"><h2>BLOCKSTAR</h2><div id="etape"></div><div id="cadre"><div id="barrecharge"></div></div></div>');
    const etapes = ['Chargement...', 'Création du terrain...', 'Plantation des arbres...', 'Prêt !'];
    let p = 0;
    const minuteur = setInterval(() => {
      p += 4;
      document.getElementById('barrecharge').style.width = p + '%';
      document.getElementById('etape').textContent = etapes[Math.min(3, p / 30 | 0)];
      if (p >= 100) {
        clearInterval(minuteur);
        document.getElementById('charge').remove();
        if (apres) apres();
      }
    }, 70);
  }

  const jouerAvant = jouer.onclick;
  jouer.onclick = () => charger(jouerAvant);
  charger();
})();
