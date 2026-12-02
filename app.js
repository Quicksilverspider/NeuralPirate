document.title = "NeuralPirate";
let pirates = [], idx = 0, startX = 0, navBtns = [], activeTarget = null;
const P = "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:12px 14px;";
const H = "display:flex;justify-content:space-between;border-bottom:1px solid #103b52;padding-bottom:4px;margin-bottom:8px;font-family:'Orbitron',sans-serif;font-size:12px;letter-spacing:1.8px;color:#49d6ff;font-weight:700;";
const el = (t, s, txt) => { const n = document.createElement(t); if (s) n.style.cssText = s; if (txt !== undefined) n.textContent = txt; return n; };
const getV = (n, k) => n.getAttribute("data-" + k) || n.getAttribute("data-" + k.toLowerCase()) || "";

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
      applyChosenUrl(c.toDataURL("image/jpeg", 0.8));
    };
    img.src = ev.target.result;
  };
  r.readAsDataURL(f); fileInput.value = "";
};
let openPicker = t => { activeTarget = t; fileInput.click(); };
const setBox = (im, fb, src) => {
  if (!src) { im.removeAttribute("src"); im.style.display = "none"; fb.style.display = "grid"; return; }
  fb.style.display = "none"; im.style.display = "block"; im.src = src;
};

const hdr = el("div", P + "display:flex;align-items:center;justify-content:space-between;padding:10px 18px;");
const hL = el("div", "display:flex;align-items:center;gap:16px;");
hL.appendChild(el("div", "width:50px;height:50px;border:2px solid #49d6ff;border-radius:50%;display:grid;place-items:center;font-family:'Orbitron',sans-serif;font-weight:800;color:#49d6ff;", "IID"));
const tW = el("div", "border-left:2px solid #49d6ff;padding-left:14px;");
tW.append(el("div", "font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;letter-spacing:2px;color:#fff;", "IMPERIAL INTELLIGENCE DIRECTORATE"), el("div", "font-size:12px;color:#6fa3bd;letter-spacing:1.5px;", "NEURALPIRATE // CLASSIFIED ARCHIVE // CLICK IMAGE TO SEARCH"));
hL.appendChild(tW);
const hR = el("div", "text-align:right;");
const docTop = el("div", "font-size:11px;color:#6fa3bd;margin-bottom:4px;");
hR.append(docTop, el("span", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:12px;", "TOP SECRET"));
hdr.append(hL, hR);

const topCtrl = el("div", "display:flex;justify-content:space-between;align-items:center;padding:0 14px;border:1px solid #103b52;background:rgba(5,13,24,0.9);font-size:11px;color:#6fa3bd;");
topCtrl.appendChild(el("div", "", "ARCHIVE NAVIGATION // CLICK PORTRAIT OR FLAG TO SEARCH"));
const fR = el("div", "display:flex;align-items:center;gap:8px;");
const saveXmlB = el("button", "background:#0e2a42;border:1px solid #49d6ff;color:#49d6ff;padding:4px 10px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "SAVE XML");
const pushXmlB = el("button", "background:rgba(73,214,255,0.2);border:1px solid #49d6ff;color:#fff;padding:4px 10px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "AUTO-PUSH XML");
const prevB = el("button", "background:#071220;border:1px solid #1f7a9c;color:#49d6ff;padding:4px 10px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "PREV");
const idxV = el("span", "color:#fff;font-weight:700;");
const nextB = el("button", "background:#071220;border:1px solid #1f7a9c;color:#49d6ff;padding:4px 10px;cursor:pointer;font-family:'Share Tech Mono',monospace;", "NEXT");
fR.append(saveXmlB, pushXmlB, prevB, idxV, nextB);
topCtrl.appendChild(fR);
const navBar = el("div", "display:flex;gap:10px;");
document.body.append(hdr, topCtrl, navBar);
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
const modal = el("div", "display:none;position:fixed;inset:0;background:rgba(2,6,12,0.92);z-index:999;place-items:center;padding:20px;");
const mBox = el("div", P + "width:860px;max-height:85vh;overflow-y:auto;box-shadow:0 0 30px #000;");
const mTop = el("div", H), mTitle = el("span", "", "ONLINE ARCHIVE IMAGE SEARCH //");
const mClose = el("button", "background:#ff3b4e;border:none;color:#fff;padding:2px 10px;cursor:pointer;font-family:'Orbitron',sans-serif;font-weight:700;", "X");
mClose.onclick = () => { modal.style.display = "none"; };
mTop.append(mTitle, mClose);

const mBar = el("div", "display:flex;gap:8px;margin-bottom:8px;");
const mQuery = el("input", "flex:1;background:#040a14;border:1px solid #49d6ff;color:#fff;padding:6px 10px;font-family:'Share Tech Mono',monospace;");
const mSearchBtn = el("button", "background:#0e2a42;border:1px solid #49d6ff;color:#49d6ff;padding:6px 12px;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;", "IN-APP SEARCH");
const mGoogleBtn = el("button", "background:rgba(73,214,255,0.22);border:1px solid #49d6ff;color:#fff;padding:6px 12px;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;", "GOOGLE IMAGES");
const mPcBtn = el("button", "background:#071220;border:1px solid #1f7a9c;color:#d8f3ff;padding:6px 12px;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;", "BROWSE PC");
mBar.append(mQuery, mSearchBtn, mGoogleBtn, mPcBtn);

const srcBar = el("div", "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;");
const uBar = el("div", "display:flex;gap:8px;margin-bottom:12px;");
const uInput = el("input", "flex:1;background:#040a14;border:1px solid #1f7a9c;color:#d8f3ff;padding:5px 10px;font-family:'Share Tech Mono',monospace;");
uInput.placeholder = "PASTE COPIED IMAGE ADDRESS (https://...) FROM ANY SOURCE ABOVE AND CLICK APPLY";
const uApplyBtn = el("button", "background:rgba(73,214,255,0.2);border:1px solid #49d6ff;color:#fff;padding:5px 12px;cursor:pointer;font-family:'Orbitron',sans-serif;font-size:11px;", "APPLY URL");
uApplyBtn.onclick = () => { if (uInput.value.trim()) applyChosenUrl(uInput.value.trim()); };
uBar.append(uInput, uApplyBtn);

const mStatus = el("div", "font-size:11px;color:#49d6ff;margin-bottom:8px;");
const mGrid = el("div", "display:grid;grid-template-columns:repeat(4,1fr);gap:10px;");
mBox.append(mTop, mBar, srcBar, uBar, mStatus, mGrid);
modal.appendChild(mBox);
document.body.appendChild(modal);

function syncFaceStatus(hasImg) {
  if (!bNodes.face || !pirates.length) return;
  const xmlFace = getV(pirates[idx], "face");
  bNodes.face.textContent = hasImg ? (xmlFace && xmlFace !== "UNAVAILABLE" ? xmlFace : "CONFIRMED") : "UNAVAILABLE";
  bNodes.face.style.color = hasImg ? "#49d6ff" : "#6fa3bd";
}

function applyChosenUrl(url) {
  const p = pirates[idx], id = getV(p, "docId"), isP = activeTarget === "portrait";
  p.removeAttribute(isP ? "data-imgfile" : "data-flagfile");
  p.setAttribute(isP ? "data-imgFile" : "data-flagFile", url);
  try { localStorage.setItem(id + "_" + activeTarget, url); } catch (_) {}
  setBox(isP ? pImg : flagImg, isP ? pFb : fFb, url);
  if (isP) syncFaceStatus(true);
  modal.style.display = "none";
}
function addThumb(src, label) {
  const card = el("div", "border:1px solid #1f7a9c;background:#040a14;padding:6px;cursor:pointer;text-align:center;");
  const img = el("img", "width:100%;height:130px;object-fit:contain;display:block;margin-bottom:4px;");
  img.referrerPolicy = "no-referrer"; img.onerror = () => card.remove(); img.src = src;
  card.append(img, el("div", "font-size:10px;color:#6fa3bd;", label));
  card.onclick = () => applyChosenUrl(src);
  mGrid.appendChild(card);
  mStatus.textContent = "RESULTS (CLICK ANY IMAGE TO APPLY):";
}

function renderSourceButtons(q) {
  srcBar.innerHTML = "";
  const list = [
    ["OPEN WIKIMEDIA COMMONS", () => { const u = new URL("https://wikimedia.org"); u.pathname = "/w/index.php"; u.searchParams.set("search", q); u.searchParams.set("ns6", "1"); return u.toString(); }],
    ["OPEN MET MUSEUM", () => { const u = new URL("https://metmuseum.org"); u.pathname = "/art/collection/search"; u.searchParams.set("q", q); return u.toString(); }],
    ["OPEN ART INST. CHICAGO", () => { const u = new URL("https://artic.edu"); u.pathname = "/collection"; u.searchParams.set("q", q); return u.toString(); }],
    ["OPEN INTERNET ARCHIVE", () => { const u = new URL("https://archive.org"); u.pathname = "/search"; u.searchParams.set("query", q); return u.toString(); }]
  ];
  list.forEach(([label, buildFn]) => {
    const b = el("button", "background:#071220;border:1px solid #1f7a9c;color:#49d6ff;padding:4px 8px;cursor:pointer;font-family:'Share Tech Mono',monospace;font-size:11px;", label);
    b.onclick = () => window.open(buildFn(), "_blank");
    srcBar.appendChild(b);
  });
}

function searchAllOnlineSources(q) {
  mGrid.innerHTML = "";
  if (!q) return;
  renderSourceButtons(q);
  mStatus.textContent = "SEARCHING ARCHIVES FOR: " + q + " (OR CLICK ANY SOURCE BUTTON ABOVE) ...";
  fetch("https://wikipedia.org" + encodeURIComponent(q) + "&gsrlimit=8&prop=pageimages&pithumbsize=400&format=json&origin=*")
    .then(r => r.json()).then(d => Object.values((d.query && d.query.pages) || {}).forEach(pg => { if (pg.thumbnail && pg.thumbnail.source) addThumb(pg.thumbnail.source, "WIKIPEDIA"); })).catch(() => {});
  fetch("https://wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" + encodeURIComponent(q) + "&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=400&format=json&origin=*")
    .then(r => r.json()).then(d => Object.values((d.query && d.query.pages) || {}).forEach(pg => { const u = pg.imageinfo && pg.imageinfo[0] && (pg.imageinfo[0].thumburl || pg.imageinfo[0].url); if (u) addThumb(u, "COMMONS"); })).catch(() => {});
  fetch("https://metmuseum.org" + encodeURIComponent(q))
    .then(r => r.json()).then(d => (d.objectIDs || []).slice(0, 4).forEach(oid => fetch("https://metmuseum.org" + oid).then(r => r.json()).then(o => { if (o.primaryImageSmall) addThumb(o.primaryImageSmall, "MET MUSEUM"); }))).catch(() => {});
}

openPicker = target => {
  activeTarget = target;
  const p = pirates[idx], defaultQ = target === "portrait" ? getV(p, "name").replace(/['"]/g, "") : (getV(p, "org") + " flag");
  mTitle.textContent = "SELECT " + target.toUpperCase() + " // " + getV(p, "name");
  mQuery.value = defaultQ; uInput.value = ""; modal.style.display = "grid";
  searchAllOnlineSources(defaultQ);
};
mSearchBtn.onclick = () => searchAllOnlineSources(mQuery.value);
mGoogleBtn.onclick = () => { const u = new URL("https://google.com"); u.pathname = "/search"; u.searchParams.set("tbm", "isch"); u.searchParams.set("q", mQuery.value); window.open(u.toString(), "_blank"); };
mQuery.onkeydown = e => { if (e.key === "Enter") searchAllOnlineSources(mQuery.value); };
mPcBtn.onclick = () => { modal.style.display = "none"; fileInput.click(); };
function loadMediaChain(im, fb, id, key, xmlVal) {
  const isP = key === "portrait";
  const fail = () => { fb.textContent = "NO IMAGE\n[CLICK TO SEARCH]"; setBox(im, fb, ""); if (isP) syncFaceStatus(false); };
  const ok = src => { im.onload = () => { if (isP) syncFaceStatus(true); }; setBox(im, fb, src); };
  const saved = localStorage.getItem(id + "_" + key);
  if (saved) { im.onerror = fail; ok(saved); return; }
  if (xmlVal) { const src = xmlVal.startsWith("http") || xmlVal.startsWith("data:") || xmlVal.startsWith("images/") ? xmlVal : "images/" + xmlVal; im.onerror = fail; ok(src); return; }
  const exts = key === "flag" ? [".png", ".svg", ".jpg"] : [".jpg", ".png", ".webp"];
  let step = 0;
  function tryLocal() { if (step >= exts.length) { fail(); return; } im.onerror = tryLocal; ok("images/" + id + "_" + key + exts[step++]); }
  tryLocal();
}

function buildXmlString() {
  const lt = String.fromCharCode(60);
  const header = lt + '?xml version="1.0" encoding="UTF-8"?>\n' + lt + 'div id="archive">\n';
  const rows = pirates.map((p, i) => {
    const id = getV(p, "docId");
    if (!p.getAttribute("class")) p.setAttribute("class", "pirate");
    const liveP = (i === idx && pImg.style.display !== "none" && pImg.src) ? pImg.src : "";
    const liveF = (i === idx && flagImg.style.display !== "none" && flagImg.src) ? flagImg.src : "";
    const finalP = localStorage.getItem(id + "_portrait") || liveP || getV(p, "imgFile");
    const finalF = localStorage.getItem(id + "_flag") || liveF || getV(p, "flagFile");
    if (finalP) { p.removeAttribute("data-imgfile"); p.setAttribute("data-imgFile", finalP); }
    if (finalF) { p.removeAttribute("data-flagfile"); p.setAttribute("data-flagFile", finalF); }
    return '  ' + lt + 'div\n' + Array.from(p.attributes).map(a => '    ' + a.name + '="' + a.value.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '"').join("\n") + '>' + lt + '/div>';
  }).join("\n\n");
  return header + rows + '\n' + lt + '/div>';
}

saveXmlB.onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buildXmlString()], { type: "application/xml" })); a.download = "pirates.xml"; a.click(); };

pushXmlB.onclick = async () => {
  let tok = localStorage.getItem("gh_pat") || prompt("Enter GitHub Personal Access Token (repo scope) to auto-commit pirates.xml:");
  if (!tok) return;
  localStorage.setItem("gh_pat", tok); pushXmlB.textContent = "PUSHING...";
  const api = "https://github.com", hdrs = { Authorization: "token " + tok, "Content-Type": "application/json" };
  try {
    const cur = await fetch(api, { headers: hdrs }).then(r => r.json());
    const res = await fetch(api, { method: "PUT", headers: hdrs, body: JSON.stringify({ message: "Update pirates.xml images", content: btoa(unescape(encodeURIComponent(buildXmlString()))), sha: cur.sha }) });
    pushXmlB.textContent = res.ok ? "SAVED TO GITHUB!" : "AUTH ERROR";
  } catch (_) { pushXmlB.textContent = "PUSH FAILED"; }
  setTimeout(() => { pushXmlB.textContent = "AUTO-PUSH XML"; }, 2500);
};

function render(i) {
  if (!pirates.length) return;
  idx = (i + pirates.length) % pirates.length;
  const p = pirates[idx], id = getV(p, "docId");
  docTop.textContent = "DOC ID: " + id; nameEl.textContent = getV(p, "name"); aliasEl.textContent = "ALIAS: " + getV(p, "alias");
  kvKeys.forEach(k => kvNodes[k].textContent = getV(p, k));
  orgV.textContent = getV(p, "org"); opsV.textContent = getV(p, "ops"); terV.textContent = getV(p, "territory"); thrV.textContent = getV(p, "threat");
  const bars = parseInt(getV(p, "threatBars") || "5", 10);
  barsB.innerHTML = "";
  for (let b = 0; 10 > b; b++) barsB.appendChild(el("span", "display:inline-block;width:10px;height:16px;background:" + (bars > b ? "#ff3b4e" : "rgba(255,59,78,0.18)") + ";border:1px solid rgba(255,59,78,0.45);"));
  bKeys.forEach(k => bNodes[k].textContent = getV(p, k));
  ovP.textContent = getV(p, "overview"); opP.textContent = "KEY OPS: " + getV(p, "operations"); asP.textContent = "ASSOCIATES: " + getV(p, "associates");
  assV.textContent = getV(p, "assessment"); dirV.textContent = "DIRECTIVE: " + getV(p, "directive"); seenV.textContent = "LAST INTERCEPT: " + getV(p, "lastDate") + " // " + getV(p, "lastCity");
  loadMediaChain(pImg, pFb, id, "portrait", getV(p, "imgFile")); loadMediaChain(flagImg, fFb, id, "flag", getV(p, "flagFile"));
  idxV.textContent = "RECORD " + (idx + 1) + " OF " + pirates.length;
  navBtns.forEach((b, j) => { b.style.borderColor = j === idx ? "#49d6ff" : "#103b52"; b.style.background = j === idx ? "rgba(73,214,255,0.18)" : "rgba(7,18,32,0.9)"; b.style.color = j === idx ? "#fff" : "#6fa3bd"; });
}

prevB.onclick = () => render(idx - 1); nextB.onclick = () => render(idx + 1);
document.onkeydown = e => { if (e.key === "ArrowLeft") render(idx - 1); if (e.key === "ArrowRight") render(idx + 1); };
document.ontouchstart = e => { startX = e.touches[0].clientX; };
document.ontouchend = e => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) render(0 > dx ? idx + 1 : idx - 1); };

fetch("pirates.xml").then(r => r.text()).then(t => {
  const doc = new DOMParser().parseFromString(t, "text/html");
  pirates = Array.from(doc.querySelectorAll(".pirate"));
  navBar.innerHTML = "";
  navBtns = pirates.map((p, i) => {
    const b = el("button", "flex:1;border:1px solid #103b52;background:rgba(7,18,32,0.9);color:#6fa3bd;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;cursor:pointer;padding:6px 8px;", getV(p, "designation") + " // " + getV(p, "name").split(" ")[0]);
    b.onclick = () => render(i); navBar.appendChild(b); return b;
  });
  render(0);
}).catch(() => { ovP.textContent = "ERROR: Unable to load pirates.xml"; });
// END OF APP.JS
