// fogueira(cena, noEdge, escala) -> {grp, upd(t)}: fogueira de São João com lenha (precisa de chamas.js); em z = .6
function fogueira(s, noEdge, esc = 1.25) {
  const f = fire(s, noEdge, esc); f.grp.position.set(0, .15, .6);
  f.grp.children.forEach(o => { if (o.isMesh) { const h = o.material.color.getHex(); o.material.depthWrite = false; o.material.opacity = h === 0xd9280f ? .42 : h === 0xff6a00 ? .6 : .92; o.renderOrder = h === 0xd9280f ? 1 : h === 0xff6a00 ? 2 : h === 0xffb300 ? 3 : 4; } }); for (let i = 0; i < 6; i++) { const lg = mesh(CYL(.11, .11, 1.5, 8), toon(0x5a3a28), s, 0, .14, .6); lg.rotation.set(0, i * 1.05, Math.PI / 2); }
  return { grp: f.grp, upd(t) { f.upd(t, 1, .1); } };
}
