/* 3D molar for the DICOM / STL viewer section (DentaCare page).
   three.js (vendor/three.min.js, r128) is loaded only when the section comes into view.
   window.tooth3d(box, range, failText): box is the canvas holder, range an <input type=range> from -180 to 180. */
window.tooth3d = (box, range, failText) => {
  const fail = () => { box.innerHTML = `<p class="v3fail">${failText}</p>`; };
  const load = () => new Promise((ok, no) => {
    if (window.THREE) return ok();
    const s = document.createElement("script");
    s.src = window.M.ROOT + "vendor/three.min.js"; s.onload = ok; s.onerror = no;
    document.head.append(s);
  });
  const start = () => load().then(() => draw()).catch(fail);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "200px" });
    io.observe(box);
  } else start();

  function draw() {
    const THREE = window.THREE, RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let r;
    try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { fail(); return; }
    const W = box.clientWidth, H = box.clientHeight;
    r.setPixelRatio(Math.min(2, devicePixelRatio)); r.setSize(W, H); box.append(r.domElement);
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, W / H, .1, 50);
    cam.position.set(0, .3, 7.4);
    sc.add(new THREE.HemisphereLight(0xffffff, 0x1a3a40, .85));
    const kl = new THREE.DirectionalLight(0xffffff, 1.15); kl.position.set(3, 5, 5); sc.add(kl);
    const rl = new THREE.DirectionalLight(0x2997ff, .9); rl.position.set(-4, 1, -3); sc.add(rl);
    /* crown: a sphere pushed into a molar with four cusps and grooves */
    const g = new THREE.SphereGeometry(1, 80, 60), P = g.attributes.position, cus = [[.55, .45], [-.55, .45], [.55, -.45], [-.55, -.45]];
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const sx = Math.sign(x) * Math.pow(Math.abs(x), .82) * 1.25, sz = Math.sign(z) * Math.pow(Math.abs(z), .82) * 1.05;
      let sy;
      if (y > 0) {
        let h = 0; cus.forEach(c => h += .32 * Math.exp(-((sx - c[0] * 1.25) ** 2 + (sz - c[1]) ** 2) / .15));
        const gr = .1 * Math.exp(-sx * sx / .04) + .08 * Math.exp(-sz * sz / .04);
        sy = y * .55 + y * (h - gr);
      } else sy = y * .7;
      P.setXYZ(i, sx, sy, sz);
    }
    g.computeVertexNormals();
    const enamel = new THREE.MeshPhysicalMaterial({ color: 0xf8f3e9, roughness: .26, clearcoat: .85, clearcoatRoughness: .18 });
    const dentin = new THREE.MeshStandardMaterial({ color: 0xe2d1ab, roughness: .6 });
    const grp = new THREE.Group(); grp.add(new THREE.Mesh(g, enamel));
    /* two roots */
    [-1, 1].forEach(s => {
      const rg = new THREE.CylinderGeometry(.36, .06, 2, 28, 16), Q = rg.attributes.position;
      for (let i = 0; i < Q.count; i++) { const y = Q.getY(i), tt = (1 - y) / 2; Q.setX(i, Q.getX(i) + s * .3 * tt * tt); Q.setZ(i, Q.getZ(i) * .8); }
      rg.computeVertexNormals();
      const m = new THREE.Mesh(rg, dentin); m.position.set(s * .52, -1.45, 0); grp.add(m);
    });
    grp.position.y = .75; sc.add(grp);

    let ry = .52, rx = .12, drag = false, px = 0, py = 0, idle = !RM;
    const deg = () => Math.round(((ry * 180 / Math.PI + 180) % 360 + 360) % 360 - 180);
    box.onpointerdown = e => { drag = true; idle = false; px = e.clientX; py = e.clientY; box.setPointerCapture(e.pointerId); };
    box.onpointermove = e => { if (!drag) return; ry += (e.clientX - px) * .012; rx = Math.max(-.7, Math.min(.7, rx + (e.clientY - py) * .008)); px = e.clientX; py = e.clientY; range.value = deg(); };
    box.onpointerup = box.onpointercancel = () => { drag = false; };
    range.oninput = () => { idle = false; ry = range.value * Math.PI / 180; };
    addEventListener("resize", () => { const w = box.clientWidth, h = box.clientHeight; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); });
    (function loop() {
      if (!box.isConnected) { r.dispose(); return; }
      if (idle) { ry += .012; range.value = deg(); }
      grp.rotation.set(rx, ry, 0); r.render(sc, cam); requestAnimationFrame(loop);
    })();
  }
};
