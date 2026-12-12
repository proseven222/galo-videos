// arvore(cena, x, z, altura, cor) -> pinheiro com tronco proporcional à altura (7–11 para árvores reais)
function arvore(s, x, z, h, c = 0x1f8a5b) { mesh(CYL(h * .025, h * .04, h * .5, 8), toon(0x5a3a28), s, x, h * .25, z); for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry(h * (.3 - i * .06), h * .36, 9), toon(c), s, x, h * (.52 + i * .19), z); }
