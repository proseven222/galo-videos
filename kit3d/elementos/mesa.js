// mesaPedra(cena) -> mesa redonda de pedra com toalha; o tampo fica em y = 1.405
function mesaPedra(s) {
  mesh(CYL(1.0, 1.07, .2, 24), toon(0x9a93b8), s, 0, 1.3, 0); mesh(CYL(.34, .5, 1.2, 16), toon(0x77729a), s, 0, .6, 0);
  mesh(CYL(1.02, 1.02, .02, 32), toon(0xb9b0a6), s, 0, 1.405, 0); mesh(new THREE.TorusGeometry(.9, .025, 6, 48), toon(0xc4432b), s, 0, 1.418, 0, false).rotation.x = Math.PI / 2;
}
