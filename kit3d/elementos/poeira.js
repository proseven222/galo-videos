// poeira(P, n, cor) -> upd(t, x, y, z, força): partículas a subir (pó de um desmoronamento, faíscas de magia)
function poeira(P, n, cor) { const r = R(91), l = []; for (let i = 0; i < n; i++) l.push({ s: glow(P.s, cor, .2 + r() * .2, 0, P.noEdge), a: r() * 6.3, p: r(), d: r() });
  return (t, cx, cy, cz, k) => l.forEach(q => { const u = (t * .7 + q.p) % 1; q.s.position.set(cx + Math.cos(q.a) * (.3 + u * 1.6 * q.d), cy + u * 1.4, cz + Math.sin(q.a) * u); q.s.material.opacity = k * (1 - u); }); }
