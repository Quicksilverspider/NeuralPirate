let pirates = [], idx = 0, startX = 0, navBtns = [];
const P = "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:12px 14px;";
const H = "display:flex;justify-content:space-between;border-bottom:1px solid #103b52;padding-bottom:4px;margin-bottom:8px;font-family:'Orbitron',sans-serif;font-size:12px;letter-spacing:1.8px;color:#49d6ff;font-weight:700;";
const el = (t, s, txt) => { const n = document.createElement(t); if (s) n.style.cssText = s; if (txt !== undefined) n.textContent = txt; return n; };
const getV = (node, k) => node.getAttribute("data-" + k) || "";

document.body.style.cssText += "display:grid;grid-template-rows:auto auto auto 48px 34px;gap:10px;border:1px solid #103b52;";

// 1. HEADER
const hdr = el("div", P + "display:flex;align-items:center;justify-content:space-between;padding:10px 18px;");
const hL = el("div", "display:flex;align-items:center;gap:16px;");
hL.appendChild(el("div", "width:50px;height:50px;border:2px solid #49d6ff;border-radius:50%;display:grid;place-items:center;font-family:'Orbitron',sans-serif;font-weight:800;color:#49d6ff;", "IID"));
const tW = el("div", "border-left:2px solid #49d6ff;padding-left:14px;");
tW.appendChild(el("div", "font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;letter-spacing:2px;color:#fff;", "IMPERIAL INTELLIGENCE DIRECTORATE"));
tW.appendChild(el("div", "font-size:12px;color:#6fa3bd;letter-spacing:1.5px;", "DATABASE / CLASSIFIED PIRATE ARCHIVE // ACCESS: OMEGA"));
hL.appendChild(tW);
const hR = el("div", "text-align:right;");
const docTop = el("div", "font-size:11px;color:#6fa3bd;margin-bottom:4px;");
hR.appendChild(docTop);
hR.appendChild(el("span", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:12px;", "TOP SECRET"));
hdr.append(hL, hR);
document.body.appendChild(hdr);

// 2. TOP ROW
const r1 = el("div", "display:grid;grid-template-columns:240px 1fr 330px;gap:10px;");
const pC = el("div", "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:8px;");
const pImg = el("img", "width:100%;height:252px;object-fit:cover;border:1px solid #1f7a9c;filter:contrast(1.08) sepia(0.18);");
pC.appendChild(pImg);

const idC = el("div", P);
idC.appendChild(el("div", H, "SUBJECT IDENTIFICATION ///"));
const nameEl = el("div", "font-family:'Orbitron',sans-serif;font-size:21px;font-weight:800;color:#fff;margin-bottom:4px;");
const aliasEl = el("div", "font-size:12px;color:#ff3b4e;font-weight:700;margin-bottom:8px;");
idC.append(nameEl, aliasEl);
const kvKeys = ["designation", "species", "gender", "age", "height", "occupation", "location"];
const kvNodes = {};
kvKeys.forEach(k => {
  const row = el("div", "display:grid;grid-template-columns:150px 1fr;font-size:13px;border-bottom:1px solid rgba(16,59,82,0.45);padding:2px 0;");
  row.appendChild(el("span", "color:#6fa3bd;", k.toUpperCase()));
  kvNodes[k] = el("span");
  row.appendChild(kvNodes[k]);
  idC.appendChild(row);
});

const afC = el("div", P);
afC.appendChild(el("div", H, "AFFILIATION & THREAT ///"));
const flagBox = el("div", "display:flex;align-items:center;gap:12px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid #103b52;");
const flagImg = el("img", "width:110px;height:66px;object-fit:contain;background:#02060c;border:1px solid #1f7a9c;padding:3px;");
const orgWrap = el("div");
const orgV = el("div", "font-family:'Orbitron',sans-serif;font-size:13px;font-weight:700;color:#49d6ff;");
orgWrap.append(el("div", "font-size:10px;color:#6fa3bd;", "ORGANIZATION & ENSIGN"), orgV);
flagBox.append(flagImg, orgWrap);

const opsV = el("div", "font-size:12px;margin-bottom:6px;");
const terV = el("div", "font-size:12.5px;margin-bottom:8px;");
const thrV = el("div", "display:inline-block;border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;");
const barsB = el("div", "display:inline-flex;gap:3px;margin-left:10px;");
afC.append(flagBox, el("div", "font-size:10px;color:#6fa3bd;", "OPERATIONS"), opsV, el("div", "font-size:10px;color:#6fa3bd;", "TERRITORY"), terV, el("div", "font-size:10px;color:#6fa3bd;margin-bottom:4px;", "THREAT LEVEL"), thrV, barsB);
r1.append(pC, idC, afC);
document.body.appendChild(r1);

// 3. MIDDLE ROW
const r2 = el("div", "display:grid;grid-template-columns:330px 1fr 330px;gap:10px;");
const biC = el("div", P);
biC.appendChild(el("div", H, "BIOMETRIC DATA //"));
const bKeys = ["bioId", "dna", "face", "retina", "clearance"];
const bNodes = {};
bKeys.forEach(k => {
  const row = el("div", "display:flex;justify-content:space-between;font-size:13px;border-bottom:1px solid rgba(16,59,82,0.45);padding:6px 0;");
  row.appendChild(el("span", "color:#6fa3bd;", k.toUpperCase()));
  bNodes[k] = el("span", k === "clearance" ? "color:#ff3b4e;font-weight:700;" : "font-weight:700;");
  row.appendChild(bNodes[k]);
  biC.appendChild(row);
});

const ovC = el("div", P);
ovC.appendChild(el("div", H, "DOSSIER OVERVIEW & ASSOCIATES //"));
const ovP = el("p", "font-size:12.5px;line-height:1.4;margin-bottom:8px;color:#b7dceb;", "Loading pirates.xml...");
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
document.body.appendChild(r2);

// 4 & 5. NAV BAR & FOOTER
const navBar = el("div", "display:flex;gap:10px;");
const ftr = el("div", "display:flex;justify-content:space-between;align-items:center;padding:0 14px;border:1px solid #103b52;background:rgba(5,13,24,0.9);font-size:11px;color:#6fa3bd;");
ftr.appendChild(el("div", "", "IMPERIAL INTELLIGENCE DIRECTORATE // SWIPE OR TAP TO NAVIGATE"));
const fR = el("div", "display:flex;align-items:center;gap:10px;");
const prevB = el("button", "background:rgba(73,214,255,0.12);border:1px solid #49d6ff;color:#49d6ff;padding:2px 10px;cursor:pointer;", "< PREV");
const pageI = el("span", "color:#d8f3ff;font-weight:700;", "PAGE 01 / 05");
const nextB = el("button", "background:rgba(73,214,255,0.12);border:1px solid #49d6ff;color:#49d6ff;padding:2px 10px;cursor:pointer;", "NEXT >");
prevB.onclick = () => goPirate(idx - 1);
nextB.onclick = () => goPirate(idx + 1);
fR.append(prevB, pageI, nextB);
ftr.appendChild(fR);
document.body.append(navBar, ftr);

function goPirate(n) {
  if (!pirates.length) return;
  idx = (n + pirates.length) % pirates.length;
  const p = pirates[idx];
  const base = "https://" + "commons.wikimedia.org/wiki/Special:FilePath/";

  pImg.onerror = () => {
    pImg.src = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='240' height='252'><rect width='100%' height='100%' fill='%23071220'/><text x='50%' y='50%' fill='%2349d6ff' font-family='monospace' font-size='14' text-anchor='middle'>NO PORTRAIT ON FILE</text></svg>";
  };
  pImg.src = base + getV(p, "imgFile");
  flagImg.src = base + (getV(p, "flagFile") || "Pirate_Flag.svg");

  docTop.textContent = getV(p, "docId");
  nameEl.textContent = getV(p, "name");
  aliasEl.textContent = "ALIAS: " + getV(p, "alias");
  kvKeys.forEach(k => kvNodes[k].textContent = getV(p, k));
  orgV.textContent = getV(p, "org");
  opsV.textContent = getV(p, "ops");
  terV.textContent = getV(p, "territory");
  thrV.textContent = getV(p, "threat");
  bKeys.forEach(k => bNodes[k].textContent = getV(p, k));
  ovP.textContent = getV(p, "overview");
  opP.textContent = "OPERATIONS: " + getV(p, "operations");
  asP.textContent = "ASSOCIATES: " + getV(p, "associates");
  assV.textContent = getV(p, "assessment");
  dirV.textContent = getV(p, "directive");
  seenV.textContent = "LAST SIGHTING: " + getV(p, "lastDate") + " // " + getV(p, "lastCity");
  pageI.textContent = "PAGE 0" + (idx + 1) + " / 0" + pirates.length;
  const c = parseInt(getV(p, "threatBars") || "5", 10);
  barsB.innerHTML = "";
  for (let i = 0; i < 10; i++) barsB.appendChild(el("span", "width:8px;height:14px;background:" + (i < c ? "#ff3b4e;" : "rgba(255,59,78,0.2);")));
  navBtns.forEach((b, i) => { b.style.borderColor = i === idx ? "#49d6ff" : "#103b52"; b.style.color = i === idx ? "#fff" : "#6fa3bd"; });
}

document.addEventListener("touchstart", e => { startX = e.changedTouches[0].screenX; }, { passive: true });
document.addEventListener("touchend", e => { const d = e.changedTouches[0].screenX - startX; if (Math.abs(d) > 50) goPirate(d < 0 ? idx + 1 : idx - 1); }, { passive: true });

fetch("pirates.xml?v=" + Date.now()).then(r => r.text()).then(s => {
  const doc = new DOMParser().parseFromString(s, "text/xml");
  pirates = Array.from(doc.querySelectorAll(".pirate"));
  navBar.innerHTML = "";
  navBtns = pirates.map((p, i) => {
    const b = el("button", "flex:1;background:rgba(7,18,32,0.92);border:1px solid #103b52;color:#6fa3bd;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;cursor:pointer;", "0" + (i + 1) + " // " + getV(p, "name").split(" ").slice(-1)[0]);
    b.onclick = () => goPirate(i);
    navBar.appendChild(b);
    return b;
  });
  goPirate(0);
}).catch(e => { ovP.textContent = "Error: " + e.message; });
