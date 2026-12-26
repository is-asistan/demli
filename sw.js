// Demli iPhone sürümü: internetsiz kullanım. __…__ yerleri scripts/web-deneme.mjs doldurur.
const VERSION = '844319c904', SHELL = ["./","manifest.webmanifest","simge-180.png","simge-192.png","assets/LICENSE_raw-BeBqWj_G.js","assets/LICENSE_raw-DLQfBNLr.js","assets/a1-01-CKC3Jal5.js","assets/a1-02-BGieydjT.js","assets/a1-03-gqflp174.js","assets/a1-04-DW8B5flG.js","assets/a1-05-DdhFaZtA.js","assets/a1-06-C9aNr0qu.js","assets/a1-07-B8zaBvXW.js","assets/a1-08-CT3LR1Th.js","assets/a1-09--ln3qBpo.js","assets/a1-10-D6YImAIh.js","assets/a1-11-B-gbNs_j.js","assets/a1-12-NySB8tec.js","assets/a1-13-DkFk0xzX.js","assets/a1-14-CLJTmfQ_.js","assets/a1-15-Bp-zy-5L.js","assets/a1-16-DxlteU-H.js","assets/a1-17-uY7Ax284.js","assets/a1-18--HA7-M2-.js","assets/a1-19-CmJq0Abi.js","assets/a1-20-Ds9Mn9Ot.js","assets/a1-21-CJHXcZRF.js","assets/a1-22-D7fD2Q9m.js","assets/a1-23-Bq6fZhPc.js","assets/a1-24-fXkGRkTi.js","assets/a1-25-C8TtZ4Sm.js","assets/a2-01-BJ7tACr4.js","assets/a2-02-DRKqF-s8.js","assets/a2-03-Ctf3lkyp.js","assets/a2-04-Cdti39Fd.js","assets/a2-05-BHmmc9vm.js","assets/a2-06-BjUK0I_a.js","assets/a2-07-tod7svWD.js","assets/a2-08-DLMeVacq.js","assets/a2-09-DvjuzOx4.js","assets/a2-10-ZKII0dZv.js","assets/a2-11-C9yhbymn.js","assets/a2-12-DXlIOkl4.js","assets/a2-13-Cy3usQ4n.js","assets/a2-14-DPaNTDW0.js","assets/a2-15-013F35ur.js","assets/a2-16-Dzx1gDIS.js","assets/a2-17-B-tK_Ozh.js","assets/a2-18-jlX5Mx-z.js","assets/a2-19-A725zMRt.js","assets/a2-20-CBpzbkQF.js","assets/a2-21-C6m6c6RW.js","assets/a2-22-DFdVDssU.js","assets/a2-23-BLjVb8Ri.js","assets/a2-24-Cotan9Ig.js","assets/a2-25-2UCMtv9i.js","assets/b1-01-BSopAm-k.js","assets/b1-02-CRpnk6C0.js","assets/b1-03-CeQlaAR4.js","assets/b1-04-BTVdfqv5.js","assets/b1-05-DQxSBSin.js","assets/b1-06-C5M8fvtN.js","assets/b1-07-D3_x_K_G.js","assets/b1-08-DrnU5arz.js","assets/b1-09-CytQ-ard.js","assets/b1-10-DLoa3vif.js","assets/b1-11-CDXzwSM9.js","assets/b1-12-ZCM4wHig.js","assets/b1-13-CY6AZ0FM.js","assets/b1-14-CsBmbU_8.js","assets/b1-15-WDmVfijS.js","assets/b1-16-CS3Mw6gl.js","assets/b1-17-8ThR_3kd.js","assets/b1-18-BfhXO3Zi.js","assets/b1-19-BajCFv8O.js","assets/b1-20-Bo9c-0Wm.js","assets/b1-21-uQP7GjWw.js","assets/b1-22-C0Pew6T2.js","assets/b1-23-DgEt8vQb.js","assets/b1-24-CYsREjlv.js","assets/b1-25-CduYJnnY.js","assets/b2-01-BT3bbXkj.js","assets/b2-02-Bw_uGFkb.js","assets/b2-03-Cj7KvipR.js","assets/b2-04-DFtNrgyS.js","assets/b2-05-D7oTt1QW.js","assets/b2-06-Cf_zOYwD.js","assets/b2-07-Q7pnHHMy.js","assets/b2-08-D6YTEont.js","assets/b2-09-Cub-vHZ9.js","assets/b2-10-DJyPlWGg.js","assets/b2-11-CPHGIzl7.js","assets/b2-12-eSHHFkr9.js","assets/b2-13-CoTqw9k9.js","assets/b2-14-CPtXS27W.js","assets/b2-15-Ceq_ecAc.js","assets/b2-16-BwH6R__d.js","assets/b2-17-Bq3jndcE.js","assets/b2-18-4Xrj1VNU.js","assets/b2-19-y08pJ7Ue.js","assets/b2-20-kM19Sc9k.js","assets/b2-21-e0evoKen.js","assets/b2-22-Dz2NoOhE.js","assets/b2-23-C8F3Hz2_.js","assets/b2-24-D2VxxfII.js","assets/b2-25-qZYz0HA8.js","assets/definitions-CEWMPoWI.js","assets/definitions-SkoswUOv.js","assets/dist-B1JK2BgV.js","assets/esm-BXTYJq0Z.js","assets/esm-Czb2-2Wr.js","assets/index-Ch7tnRFH.js","assets/index-CxLGIl6S.css","assets/konular-CuCFXYIZ.js","assets/preload-helper-R788qrqa.js","assets/resim-eglence-0-CLQ_s1-M.js","assets/resim-fluent-0-DbineTOI.js","assets/resim-fluent-1-WWgr1lQk.js","assets/resim-fluent-2-DkEue1lB.js","assets/resim-fluent-3-BdCTWdxj.js","assets/resim-fluent-4-Dt9UZWWS.js","assets/resim-scenes-0-Cp3Jid9m.js","assets/resim-words-0-23lvk4mO.js","assets/resim-words-1-LFVOnw48.js","assets/resim-words-2-llFPkUf8.js","assets/resim-words-3-vQAY0aKq.js","assets/resim-words-4-r8ndn9-b.js","assets/web-B2s8n0MZ.js","assets/web-Bci6hTi8.js","assets/web-Bgz2D8z5.js","assets/web-BwQBlUtM.js","assets/web-BxJEzdkN.js","assets/web-COYD_rE7.js","assets/web-DaV3_UQ9.js","assets/web-b3hKdYLr.js","assets/web-u6nmiJpT.js"], PACKS = {"ses/a1-01.json":"d21f0e4c07","ses/a1-02.json":"687c44215f","ses/a1-03.json":"432b0fd76b","ses/a1-04.json":"3cfec11b5b","ses/a1-05.json":"441e45a126","ses/a1-06.json":"dc47b03fad","ses/a1-07.json":"feb520e8c6","ses/a1-08.json":"d47256c9ab","ses/a1-09.json":"1373569836","ses/a1-10.json":"8e5e8364b1","ses/a1-11.json":"10e433b3b7","ses/a1-12.json":"0ab669cf35","ses/a1-13.json":"06afe4b8e8","ses/a1-14.json":"ac69b84852","ses/a1-15.json":"fe441825b8","ses/a1-16.json":"974528b744","ses/a1-17.json":"abeb5fb672","ses/a1-18.json":"f374a869a0","ses/a1-19.json":"fcb7571761","ses/a1-20.json":"0b8b8e6529","ses/a1-21.json":"0111fb1321","ses/a1-22.json":"5f1af3527a","ses/a1-23.json":"f78e06b5d2","ses/a1-24.json":"11bbefcf44","ses/a1-25.json":"384b44f667","ses/a2-01.json":"690b077b73","ses/a2-02.json":"bd864bed13","ses/a2-03.json":"a734d57f71","ses/a2-04.json":"59249e53b8","ses/a2-05.json":"75363eb47d","ses/a2-06.json":"85eeffedb1","ses/a2-07.json":"b051699f1c","ses/a2-08.json":"ce9313d1d1","ses/a2-09.json":"47e9f7f240","ses/a2-10.json":"ff6ed1ecc2","ses/a2-11.json":"e7bb1f6bbe","ses/a2-12.json":"6cf90c4089","ses/a2-13.json":"7771214fba","ses/a2-14.json":"95aae1b381","ses/a2-15.json":"7ad667c734","ses/a2-16.json":"4b594d3f24","ses/a2-17.json":"26d71db6d1","ses/a2-18.json":"77f8a1e2b8","ses/a2-19.json":"d672bc8ef2","ses/a2-20.json":"a4e871cf04","ses/a2-21.json":"00dd312f63","ses/a2-22.json":"9095f03037","ses/a2-23.json":"1c8f8a25eb","ses/a2-24.json":"de44393777","ses/a2-25.json":"32defad441","ses/b1-01.json":"1be2262eb9","ses/b1-02.json":"22e961384a","ses/b1-03.json":"b74d0a7c9d","ses/b1-04.json":"6eb2b23891","ses/b1-05.json":"ca224b69e5","ses/b1-06.json":"65760cdbc5","ses/b1-07.json":"fe34461726","ses/b1-08.json":"803d991035","ses/b1-09.json":"a26ba2ad3f","ses/b1-10.json":"2f9e799125","ses/b1-11.json":"7636f96890","ses/b1-12.json":"8f58281042","ses/b1-13.json":"b9cf5f3614","ses/b1-14.json":"e29efd1724","ses/b1-15.json":"9fde52b7c6","ses/b1-16.json":"27816e5e26","ses/b1-17.json":"2dc2edcf64","ses/b1-18.json":"110e5e981d","ses/b1-19.json":"8e839ea7ed","ses/b1-20.json":"5e13b75361","ses/b1-21.json":"80fcb56bdb","ses/b1-22.json":"49009a26eb","ses/b1-23.json":"8294724be9","ses/b1-24.json":"4dd8c3b85c","ses/b1-25.json":"621186d01a","ses/b2-01.json":"99f37ee528","ses/b2-02.json":"9dfa27f8b1","ses/b2-03.json":"d6b64a1f4e","ses/b2-04.json":"ecc863a024","ses/b2-05.json":"dd51fcc20e","ses/b2-06.json":"1380b6e78d","ses/b2-07.json":"c6ab7afb21","ses/b2-08.json":"aaadf4d6b8","ses/b2-09.json":"469603fce5","ses/b2-10.json":"e5bd52e64d","ses/b2-11.json":"3282530fa4","ses/b2-12.json":"161797659f","ses/b2-13.json":"c2329cbbcd","ses/b2-14.json":"d72e129c22","ses/b2-15.json":"2d8d8d23ba","ses/b2-16.json":"95c1ffacf2","ses/b2-17.json":"8534c63fe9","ses/b2-18.json":"299ca64d94","ses/b2-19.json":"cb55b123be","ses/b2-20.json":"571a9bed0d","ses/b2-21.json":"b0192c458c","ses/b2-22.json":"cf7e3512c6","ses/b2-23.json":"8ddc6df5dc","ses/b2-24.json":"841969731f","ses/b2-25.json":"ee075fe14b","ses/hikaye.json":"d4d56a7a8c","ses/kucuk.json":"5b027c87af","ses/sarki-hello-hello.json":"34b799668c","ses/sarki-in-my-bag.json":"f2982325f8"};
const APP = `demli-${VERSION}`, SOUND = 'demli-ses';
const base = new URL('./', self.location).href;
const packKey = (path) => `${base}${path}?v=${PACKS[path]}`;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(APP).then((c) => c.addAll(SHELL.map((p) => new Request(new URL(p, base), { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Bir önceki sürüm kalır: o an açık olan sayfa kendi dosyalarını bulmaya devam etsin.
    const old = (await caches.keys()).filter((k) => k.startsWith('demli-') && k !== APP && k !== SOUND);
    await Promise.all(old.slice(0, -1).map((k) => caches.delete(k)));
    const c = await caches.open(SOUND), live = new Set(Object.keys(PACKS).map(packKey));
    for (const r of await c.keys()) if (!live.has(r.url)) await c.delete(r);
    await self.clients.claim();
  })());
});

async function sound(path) {
  const c = await caches.open(SOUND), key = packKey(path), hit = await c.match(key);
  if (hit) return hit;
  const res = await fetch(key);
  if (res.ok) await c.put(key, res.clone()).catch(() => undefined); // yer kalmadıysa ses yine çalar
  return res;
}
/** Sıradaki iki konunun sesi de iner ki yolda internet kesilse ders sürsün. */
async function ahead(path) {
  const list = Object.keys(PACKS).filter((p) => /^ses\/[ab]\d-\d\d\.json$/.test(p)).sort(), i = list.indexOf(path);
  if (i >= 0) for (const p of [...list.slice(i + 1, i + 3), 'ses/kucuk.json']) await sound(p).catch(() => undefined);
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(base)) return;
  const path = request.url.slice(base.length).split(/[?#]/)[0];
  if (PACKS[path]) { const res = sound(path); e.respondWith(res); e.waitUntil(res.then(() => ahead(path), () => undefined)); return; }
  if (request.mode === 'navigate') {
    // Önce internetteki yeni sürüm, 3 saniyede gelmezse saklanan.
    e.respondWith((async () => {
      const saved = await caches.match(new URL('./', base).href);
      const net = fetch(request).then((r) => (r.ok ? r : Promise.reject(new Error(String(r.status)))));
      if (!saved) return net;
      return Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error('yavaş')), 3000))]).catch(() => saved);
    })());
    return;
  }
  e.respondWith(caches.match(request).then((hit) => hit ?? fetch(request)));
});
