// Animaux carrés qui se promènent, dessinés après le monde
(() => {
  const tampon = gl.createBuffer();
  const places = [gl.getAttribLocation(prog, 'a'), gl.getAttribLocation(prog, 't')];
  const brancher = () => places.forEach((l, i) => gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 24, i * 12));
  // tuile de texture : 9 rose brique (cochon), 6 clair (mouton), 8 brun (vache)
  const betes = Array.from({ length: 9 }, (_, i) => ({
    x: 8 + Math.random() * 24, z: 8 + Math.random() * 24, cap: Math.random() * 6.3, tuile: [9, 6, 8][i % 3]
  }));
  const sol = (x, z) => {
    let y = H - 1;
    while (y > 0 && [0, 4, 5, EAU].includes(get(x | 0, y, z | 0))) y--;
    return y + 1;
  };
  let avant = 0;
  function dessiner(maintenant) {
    const dt = Math.min(.05, (maintenant - avant) / 1000);
    avant = maintenant;
    const v = [];
    for (const b of betes) {
      if (playing) {
        if (Math.random() < .01) b.cap += Math.random() * 3 - 1.5;
        const x = b.x + Math.sin(b.cap) * dt, z = b.z + Math.cos(b.cap) * dt;
        const libre = x > 1 && x < W - 1 && z > 1 && z < W - 1 && Math.abs(sol(x, z) - sol(b.x, b.z)) <= 1 && get(x | 0, sol(x, z) - 1, z | 0) != EAU;
        if (libre) { b.x = x; b.z = z; } else b.cap += 2;
      }
      const y = sol(b.x, b.z), s = Math.sin(b.cap), c = Math.cos(b.cap);
      // boîte tournée selon le cap : centre (cote, haut, devant) et taille
      const boite = (cx, cy, cz, lx, ly, lz) => faces.forEach(([, ombre, q]) => {
        for (const i of [0, 1, 2, 2, 1, 3]) {
          const [a, h, d] = q[i], px = cx + (a - .5) * lx, pz = cz + (d - .5) * lz;
          v.push(b.x + px * c + pz * s, y + cy + (h - .5) * ly, b.z - px * s + pz * c,
            (b.tuile + .05 + (a + d) % 2 * .9) / 14, h ? .05 : .95, ombre);
        }
      });
      boite(0, .6, 0, .6, .5, .9);
      boite(0, .9, .6, .45, .45, .35);
      for (const px of [-.2, .2]) for (const pz of [-.3, .3]) boite(px, .18, pz, .16, .36, .16);
    }
    const monde = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
    gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
    brancher();
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, v.length / 6);
    gl.bindBuffer(gl.ARRAY_BUFFER, monde);
    brancher();
    requestAnimationFrame(dessiner);
  }
  requestAnimationFrame(dessiner);
})();
