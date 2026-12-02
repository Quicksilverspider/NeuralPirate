let pirates = [], idx = 0, startX = 0, navBtns = [], activeTarget = null;
const P = "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:12px 14px;";
const H = "display:flex;justify-content:space-between;border-bottom:1px solid #103b52;padding-bottom:4px;margin-bottom:8px;font-family:'Orbitron',sans-serif;font-size:12px;letter-spacing:1.8px;color:#49d6ff;font-weight:700;";
const el = (t, s, txt) => { const n = document.createElement(t); if (s) n.style.cssText = s; if (txt !== undefined) n.textContent = txt; return n; };
const getV = (n, k) => n.getAttribute("data-" + k) || "";

document.body.style.cssText += "display:grid;grid-template-rows:auto 36px 44px auto auto;gap:10px;border:1px solid #103b52;";

const fileInput = el("input", "position:fixed;left:-9999px;opacity:0;");
fileInput.type = "file"; fileInput.accept = "image/*";
document.body.appendChild(fileInput);

fileInput.onchange = e => {
  const f = e.target.files[0];
  if (!f || !activeTarget || !pirates.length) return;
  const r = new FileReader();
  r.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const m = 500, sc = Math.min(1, m / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * sc; c.height = img.height * sc;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const url = c.toDataURL("image/jpeg", 0.8);
      try { localStorage.setItem(getV(pirates[idx], "docId") + "_" + activeTarget, url); } catch (_) {}
      setBox(activeTarget === "portrait" ? pImg : flagImg, activeTarget === "portrait" ? pFb : fFb, url);
    };
    img.src = ev.target.result;
  };
  r.readAsDataURL(f); fileInput.value = "";
};

const openPicker = t => { activeTarget = t; fileInput.click(); };
const setBox = (im, fb, src) => {
  if (!src) { im.style.display = "none"; fb.style.display = "grid"; return; }
  fb.style.display = "none"; im.style.display = "block"; im.src = src;
};

// 1. HEADER
const hdr = el("div", P + "display:flex;align-items:center;justify-content:space-between;padding:10px 18px;");
const hL = el("div", "display:flex;align-items:center;gap:16px;");
hL.appendChild(el("div", "width:50px;height:50px;border:2px solid #49d6ff;border-radius:50%;display:grid;place-items:center;font-family:'Orbitron',sans-serif;font-weight:800;color:#49d6ff;", "IID"));
const tW = el("div", "border-left:2px solid #49d6ff;padding-left:14px;");
tW.append(el("div", "font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;letter-spacing:2px;color:#fff;", "IMPERIAL INTELLIGENCE DIRECTORATE"), el("div", "font-size:12px;color:#6fa3bd;letter-spacing:1.5px;", "DATABASE / CLASSIFIED PIRATE ARCHIVE // CLICK IMAGE TO REPLACE"));
hL.appendChild(tW);
const hR = el("div", "text-align:right;");
const docTop = el("div", "font-size:11px;color:#6fa3bd;margin-bottom:4px;");
hR.append(docTop, el("span", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:12px;", "TOP SECRET"));
hdr.append(hL, hR);

// 2. TOP CONTROLS & 3. PIRATE SELECTOR BAR
const topCtrl = el("div", "display:flex;justify-content:space-between;align-items:center;padding:0 14px;border:1px solid #103b52;background:rgba(5,13,24,0.9);font-size:11px;color:#6fa3bd;");
topCtrl.appendChild(el("div", "", "ARCHIVE NAVIGATION // SWIPE OR CLICK IMAGE TO BROWSE"));
const fR = el("div", "display:flex;align-items:center;gap:10px;");
const prevB = el("button", "background:#071220;border:1px solid #1f7a9c;color:#49d6ff;padding:4px 12px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "PREV");
const idxV = el("span", "color:#fff;font-weight:700;");
const nextB = el("button", "background:#071220;border:1px solid #1f7a9c;color:#49d6ff;padding:4px 12px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "NEXT");
fR.append(prevB, idxV, nextB);
topCtrl.appendChild(fR);
const navBar = el("div", "display:flex;gap:10px;");
document.body.append(hdr, topCtrl, navBar);
// 4. DOSSIER TOP ROW
const r1 = el("div", "display:grid;grid-template-columns:240px 1fr 330px;gap:10px;");
const pC = el("div", "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:8px;cursor:pointer;");
pC.onclick = () => openPicker("portrait");
const pImg = el("img", "width:100%;height:252px;object-fit:cover;border:1px solid #1f7a9c;filter:contrast(1.08) sepia(0.18);");
pImg.referrerPolicy = "no-referrer";
const pFb = el("div", "display:none;width:100%;height:252px;border:1px dashed #49d6ff;background:#071220;color:#49d6ff;place-items:center;text-align:center;font-size:12px;padding:10px;box-sizing:border-box;white-space:pre-line;", "NO IMAGE");
pC.append(pImg, pFb);

const idC = el("div", P);
idC.appendChild(el("div", H, "SUBJECT IDENTIFICATION ///"));
const nameEl = el("div", "font-family:'Orbitron',sans-serif;font-size:21px;font-weight:800;color:#fff;margin-bottom:4px;");
const aliasEl = el("div", "font-size:12px;color:#ff3b4e;font-weight:700;margin-bottom:8px;");
idC.append(nameEl, aliasEl);
const kvKeys = ["designation", "species", "gender", "age", "height", "occupation", "location"], kvNodes = {};
kvKeys.forEach(k => {
  const row = el("div", "display:grid;grid-template-columns:150px 1fr;font-size:13px;border-bottom:1px solid rgba(16,59,82,0.45);padding:2px 0;");
  kvNodes[k] = el("span");
  row.append(el("span", "color:#6fa3bd;", k.toUpperCase()), kvNodes[k]);
  idC.appendChild(row);
});

const afC = el("div", P);
afC.appendChild(el("div", H, "AFFILIATION & THREAT ///"));
const flagBox = el("div", "display:flex;align-items:center;gap:12px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #103b52;");
const flagWrap = el("div", "width:110px;height:66px;cursor:pointer;flex-shrink:0;");
flagWrap.onclick = () => openPicker("flag");
const flagImg = el("img", "width:110px;height:66px;object-fit:contain;background:#02060c;border:1px solid #1f7a9c;padding:3px;box-sizing:border-box;");
flagImg.referrerPolicy = "no-referrer";
const fFb = el("div", "display:none;width:110px;height:66px;border:1px dashed #49d6ff;background:#071220;color:#49d6ff;place-items:center;text-align:center;font-size:10px;box-sizing:border-box;white-space:pre-line;", "NO IMAGE");
flagWrap.append(flagImg, fFb);
const orgWrap = el("div"), orgV = el("div", "font-family:'Orbitron',sans-serif;font-size:13px;font-weight:700;color:#49d6ff;");
orgWrap.append(el("div", "font-size:10px;color:#6fa3bd;", "ORGANIZATION & ENSIGN"), orgV);
flagBox.append(flagWrap, orgWrap);

const opsV = el("div", "font-size:12px;margin-bottom:6px;"), terV = el("div", "font-size:12.5px;margin-bottom:8px;");
const thrV = el("div", "display:inline-block;border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;");
const barsB = el("div", "display:inline-flex;gap:3px;margin-left:10px;");
afC.append(flagBox, el("div", "font-size:10px;color:#6fa3bd;", "OPERATIONS"), opsV, el("div", "font-size:10px;color:#6fa3bd;", "TERRITORY"), terV, el("div", "font-size:10px;color:#6fa3bd;margin-bottom:4px;", "THREAT LEVEL"), thrV, barsB);
r1.append(pC, idC, afC);

// 5. DOSSIER BOTTOM ROW
const r2 = el("div", "display:grid;grid-template-columns:330px 1fr 330px;gap:10px;");
const biC = el("div", P);
biC.appendChild(el("div", H, "BIOMETRIC DATA //"));
const bKeys = ["bioId", "dna", "face", "retina", "clearance"], bNodes = {};
bKeys.forEach(k => {
  const row = el("div", "display:flex;justify-content:space-between;font-size:13px;border-bottom:1px solid rgba(16,59,82,0.45);padding:6px 0;");
  bNodes[k] = el("span", k === "clearance" ? "color:#ff3b4e;font-weight:700;" : "font-weight:700;");
  row.append(el("span", "color:#6fa3bd;", k.toUpperCase()), bNodes[k]);
  biC.appendChild(row);
});

const ovC = el("div", P);
ovC.appendChild(el("div", H, "DOSSIER OVERVIEW & ASSOCIATES //"));
const ovP = el("p", "font-size:12.5px;line-height:1.4;margin-bottom:8px;color:#b7dceb;", "Loading...");
const opP = el("p", "font-size:12.5px;line-height:1.4;margin-bottom:8px;color:#49d6ff;");
const asP = el("p", "font-size:12.5px;line-height:1.4;color:#d8f3ff;");
ovC.append(ovP, opP, asP);

const asC = el("div", P + "display:flex;flex-direction:column;justify-content:space-between;");
asC.appendChild(el("div", H, "INTELLIGENCE ASSESSMENT //"));
const assV = el("div", "font-size:12.5px;line-height:1.38;color:#b7dceb;");
const dirV = el("div", "color:#ff3b4e;font-weight:600;font-size:12.5px;margin-top:6px;");
const seenV = el("div", "border-top:1px solid #103b52;padding-top:6px;font-size:12px;color:#49d6ff;");
asC.append(assV, dirV, seenV);
r2.append(biC, ovC, asC);
document.body.append(r1, r2);
const SEARCH_TERMS = {
  "IID-PR1718-01": ["Blackbeard pirate", "pirate flag skull"],
  "IID-PR1719-02": ["Woodes Rogers Nassau", "pirate ship 1718"],
  "IID-PR1718-03": ["Stede Bonnet", "pirate sloop"],
  "IID-PR1720-04": ["Calico Jack Rackham", "Jolly Roger cutlasses"],
  "IID-PR1695-05": ["Henry Every pirate", "Mughal treasure ship"]
};
const apiCache = {};

function fetchMetOrArchive(im, fb, id, term) {
  if (!term) { fb.textContent = "NO IMAGE\n[CLICK TO ADD]"; setBox(im, fb, ""); return; }
  if (apiCache[term]) { setBox(im, fb, apiCache[term]); return; }
  fb.textContent = "SEARCHING...";
  setBox(im, fb, "");

  fetch("https://metmuseum.org" + encodeURIComponent(term))
    .then(r => r.json())
    .then(d => {
      if (!d.objectIDs || !d.objectIDs.length) throw new Error("No Met ID");
      return fetch("https://metmuseum.org" + d.objectIDs[0]);
    })
    .then(r => r.json())
    .then(obj => {
      const url = obj.primaryImageSmall || obj.primaryImage;
      if (!url) throw new Error("No Met URL");
      apiCache[term] = url;
      if (getV(pirates[idx], "docId") === id) {
        im.onerror = () => { fb.textContent = "NO IMAGE\n[CLICK TO ADD]"; setBox(im, fb, ""); };
        setBox(im, fb, url);
      }
    })
    .catch(() => {
      fetch("https://archive.org" + encodeURIComponent(term + " AND mediatype:image") + "&fl[]=identifier&rows=1&output=json")
        .then(r => r.json())
        .then(d => {
          const doc = d.response && d.response.docs && d.response.docs[0];
          if (!doc) throw new Error("No IA doc");
          const url = "https://archive.org" + doc.identifier;
          apiCache[term] = url;
          if (getV(pirates[idx], "docId") === id) {
            im.onerror = () => { fb.textContent = "NO IMAGE\n[CLICK TO ADD]"; setBox(im, fb, ""); };
            setBox(im, fb, url);
          }
        })
        .catch(() => {
          if (getV(pirates[idx], "docId") === id) {
            fb.textContent = "NO IMAGE\n[CLICK TO ADD]";
            setBox(im, fb, "");
          }
        });
    });
}

function loadMediaChain(im, fb, id, key, term) {
  const saved = localStorage.getItem(id + "_" + key);
  if (saved) { setBox(im, fb, saved); return; }
  const exts = key === "flag" ? [".png", ".svg", ".jpg"] : [".jpg", ".png", ".webp"];
  let step = 0;
  function tryLocal() {
    if (step >= exts.length) { fetchMetOrArchive(im, fb, id, term); return; }
    const path = "images/" + id + "_" + key + exts[step++];
    im.onerror = tryLocal;
    setBox(im, fb, path);
  }
  tryLocal();
}

function render(i) {
  if (!pirates.length) return;
  idx = (i + pirates.length) % pirates.length;
  const p = pirates[idx], id = getV(p, "docId");
  docTop.textContent = "DOC ID: " + id;
  nameEl.textContent = getV(p, "name");
  aliasEl.textContent = "ALIAS: " + getV(p, "alias");
  kvKeys.forEach(k => kvNodes[k].textContent = getV(p, k));
  orgV.textContent = getV(p, "org");
  opsV.textContent = getV(p, "ops");
  terV.textContent = getV(p, "territory");
  thrV.textContent = getV(p, "threat");
  const bars = parseInt(getV(p, "threatBars") || "5", 10);
  barsB.innerHTML = "";
  for (let b = 0; 10 > b; b++) barsB.appendChild(el("span", "display:inline-block;width:10px;height:16px;background:" + (bars > b ? "#ff3b4e" : "rgba(255,59,78,0.18)") + ";border:1px solid rgba(255,59,78,0.45);"));
  bKeys.forEach(k => bNodes[k].textContent = getV(p, k));
  ovP.textContent = getV(p, "overview");
  opP.textContent = "KEY OPS: " + getV(p, "operations");
  asP.textContent = "ASSOCIATES: " + getV(p, "associates");
  assV.textContent = getV(p, "assessment");
  dirV.textContent = "DIRECTIVE: " + getV(p, "directive");
  seenV.textContent = "LAST INTERCEPT: " + getV(p, "lastDate") + " // " + getV(p, "lastCity");
  const terms = SEARCH_TERMS[id] || ["", ""];
  loadMediaChain(pImg, pFb, id, "portrait", terms[0]);
  loadMediaChain(flagImg, fFb, id, "flag", terms[1]);
  idxV.textContent = "RECORD " + (idx + 1) + " OF " + pirates.length;
  navBtns.forEach((b, j) => { b.style.borderColor = j === idx ? "#49d6ff" : "#103b52"; b.style.background = j === idx ? "rgba(73,214,255,0.18)" : "rgba(7,18,32,0.9)"; b.style.color = j === idx ? "#fff" : "#6fa3bd"; });
}

prevB.onclick = () => render(idx - 1);
nextB.onclick = () => render(idx + 1);
document.onkeydown = e => { if (e.key === "ArrowLeft") render(idx - 1); if (e.key === "ArrowRight") render(idx + 1); };
document.ontouchstart = e => { startX = e.touches[0].clientX; };
document.ontouchend = e => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) render(0 > dx ? idx + 1 : idx - 1); };

fetch("pirates.xml").then(r => r.text()).then(t => {
  const doc = new DOMParser().parseFromString(t, "text/html");
  pirates = Array.from(doc.querySelectorAll(".pirate"));
  navBar.innerHTML = "";
  navBtns = pirates.map((p, i) => {
    const b = el("button", "flex:1;border:1px solid #103b52;background:rgba(7,18,32,0.9);color:#6fa3bd;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;cursor:pointer;padding:6px 8px;", getV(p, "designation") + " // " + getV(p, "name").split(" ")[0]);
    b.onclick = () => render(i);
    navBar.appendChild(b);
    return b;
  });
  render(0);
}).catch(() => { ovP.textContent = "ERROR: Unable to load pirates.xml"; });
// END OF APP.JS
