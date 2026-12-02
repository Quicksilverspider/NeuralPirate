let pirates = [], idx = 0, startX = 0, navBtns = [], activePickerTarget = null;
const P = "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:12px 14px;";
const H = "display:flex;justify-content:space-between;border-bottom:1px solid #103b52;padding-bottom:4px;margin-bottom:8px;font-family:'Orbitron',sans-serif;font-size:12px;letter-spacing:1.8px;color:#49d6ff;font-weight:700;";
const el = (t, s, txt) => { const n = document.createElement(t); if (s) n.style.cssText = s; if (txt !== undefined) n.textContent = txt; return n; };
const getV = (node, k) => node.getAttribute("data-" + k) || "";

document.body.style.cssText += "display:grid;grid-template-rows:auto auto auto 48px 34px;gap:10px;border:1px solid #103b52;";

// Hidden file input for tap-to-browse image replacement
const fileInput = el("input", "display:none;");
fileInput.type = "file";
fileInput.accept = "image/*";
document.body.appendChild(fileInput);

fileInput.onchange = e => {
  const file = e.target.files[0];
  if (!file || !activePickerTarget || !pirates.length) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const dataUrl = ev.target.result;
    const docId = getV(pirates[idx], "docId");
    try { localStorage.setItem(docId + "_" + activePickerTarget, dataUrl); } catch (_) {}
    if (activePickerTarget === "portrait") {
      pFallback.style.display = "none";
      pImg.style.display = "block";
      pImg.src = dataUrl;
    }
    if (activePickerTarget === "flag") {
      fFallback.style.display = "none";
      flagImg.style.display = "block";
      flagImg.src = dataUrl;
    }
  };
  reader.readAsDataURL(file);
  fileInput.value = "";
};

function openPicker(target) {
  activePickerTarget = target;
  fileInput.click();
}

// 1. HEADER
const hdr = el("div", P + "display:flex;align-items:center;justify-content:space-between;padding:10px 18px;");
const hL = el("div", "display:flex;align-items:center;gap:16px;");
hL.appendChild(el("div", "width:50px;height:50px;border:2px solid #49d6ff;border-radius:50%;display:grid;place-items:center;font-family:'Orbitron',sans-serif;font-weight:800;color:#49d6ff;", "IID"));
const tW = el("div", "border-left:2px solid #49d6ff;padding-left:14px;");
tW.appendChild(el("div", "font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;letter-spacing:2px;color:#fff;", "IMPERIAL INTELLIGENCE DIRECTORATE"));
tW.appendChild(el("div", "font-size:12px;color:#6fa3bd;letter-spacing:1.5px;", "DATABASE / CLASSIFIED PIRATE ARCHIVE // TAP IMAGE TO REPLACE"));
hL.appendChild(tW);
const hR = el("div", "text-align:right;");
const docTop = el("div", "font-size:11px;color:#6fa3bd;margin-bottom:4px;");
hR.appendChild(docTop);
hR.appendChild(el("span", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:12px;", "TOP SECRET"));
hdr.append(hL, hR);
document.body.appendChild(hdr);

// 2. TOP ROW
const r1 = el("div", "display:grid;grid-template-columns:240px 1fr 330px;gap:10px;");
const pC = el("div", "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:8px;cursor:pointer;");
pC.onclick = () => openPicker("portrait");
const pImg = el("img", "width:100%;height:252px;object-fit:cover;border:1px solid #1f7a9c;filter:contrast(1.08) sepia(0.18);");
const pFallback = el("div", "display:none;width:100%;height:252px;border:1px dashed #49d6ff;background:#071220;color:#49d6ff;place-items:center;text-align:center;font-size:12px;padding:10px;box-sizing:border-box;", "NO PORTRAIT ON FILE\n[TAP TO BROWSE]");
pFallback.style.whiteSpace = "pre-line";
pC.append(pImg, pFallback);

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
const flagWrap = el("div", "width:110px;height:66px;cursor:pointer;flex-shrink:0;");
flagWrap.onclick = () => openPicker("flag");
const flagImg = el("img", "width:110px;height:66px;object-fit:contain;background:#02060c;border:1px solid #1f7a9c;padding:3px;box-sizing:border-box;");
const fFallback = el("div", "display:none;width:110px;height:66px;border:1px dashed #49d6ff;background:#071220;color:#49d6ff;place-items:center;text-align:center;font-size:10px;box-sizing:border-box;", "NO FLAG\n[TAP]");
fFallback.style.whiteSpace = "pre-line";
flagWrap.append(flagImg, fFallback);

const orgWrap = el("div");
const orgV = el("div", "font-family:'Orbitron',sans-serif;font-size:13px;font-weight:700;color:#49d6ff;");
orgWrap.append(el("div", "font-size:10px;color:#6fa3bd;", "ORGANIZATION & ENSIGN"), orgV);
flagBox.append(flagWrap, orgWrap);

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
ftr.appendChild(el("div", "", "IMPERIAL INTELLIGENCE DIRECTORATE // SWIPE OR TAP IMAGE TO BROWSE"));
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
  const docId = getV(p, "docId");
  const base = "https://" + "commons.wikimedia.org/wiki/Special:FilePath/";

  const savedPortrait = localStorage.getItem(docId + "_portrait");
  const savedFlag = localStorage.getItem(docId + "_flag");

  pFallback.style.display = "none";
  pImg.style.display = "block";
  pImg.onerror = () => { pImg.style.display = "none"; pFallback.style.display = "grid"; };
  pImg.src = savedPortrait || (base + getV(p, "imgFile"));

  fFallback.style.display = "none";
  flagImg.style.display = "block";
  flagImg.onerror = () => { flagImg.style.display = "none"; fFallback.style.display = "grid"; };
  flagImg.src = savedFlag || (base + getV(p, "flagFile") + "?width=220");

  docTop.textContent = docId;
  nameEl.textContent = getV(p, "name");
  aliasEl.textContent = "ALIAS: " + getV(p, "alias");
  kvKeys.forEach(k => kvNodes[k].textContent = getV(p, k));
  orgV.textContent = getV(p, "org");
  opsV.textContent = getV(p, "ops");
  terV.textContent = getV(p, "territory");
  thrV.textContent = getV(p, "threat");
  bKeys.forEach(k => bNodes[k].textContent = getV(p, k));
