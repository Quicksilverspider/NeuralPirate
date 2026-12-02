let pirates = [];
let idx = 0;
let startX = 0;
let navBtns = [];

function getVal(node, key) {
  if (node.hasAttribute(key)) return node.getAttribute(key).trim();
  const child = node.getElementsByTagName(key)[0];
  return child ? child.textContent.trim() : "";
}

function el(tag, css, text) {
  const n = document.createElement(tag);
  if (css) n.style.cssText = css;
  if (text !== undefined) n.textContent = text;
  return n;
}

const panelCss = "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:12px 14px;";
const hdrCss = "display:flex;justify-content:space-between;border-bottom:1px solid #103b52;padding-bottom:4px;margin-bottom:8px;font-family:'Orbitron',sans-serif;font-size:12px;letter-spacing:1.8px;color:#49d6ff;font-weight:700;";

document.body.style.cssText += "display:grid;grid-template-rows:auto auto auto 48px 34px;gap:10px;border:1px solid #103b52;";

// 1. HEADER
const header = el("div", "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;");
const hLeft = el("div", "display:flex;align-items:center;gap:16px;");
hLeft.appendChild(el("div", "width:52px;height:52px;border:2px solid #49d6ff;border-radius:50%;display:grid;place-items:center;font-family:'Orbitron',sans-serif;font-weight:800;color:#49d6ff;font-size:16px;", "IID"));
const tWrap = el("div", "border-left:2px solid #49d6ff;padding-left:14px;");
tWrap.appendChild(el("div", "font-family:'Orbitron',sans-serif;font-size:18px;font-weight:700;letter-spacing:2px;color:#fff;", "IMPERIAL INTELLIGENCE DIRECTORATE"));
tWrap.appendChild(el("div", "font-size:12px;color:#6fa3bd;letter-spacing:1.5px;margin-top:2px;", "DATABASE / CLASSIFIED PIRATE ARCHIVE"));
const acc = el("div", "font-size:12px;letter-spacing:1.5px;margin-top:4px;", "ACCESS LEVEL ");
acc.appendChild(el("span", "background:rgba(73,214,255,0.18);border:1px solid #49d6ff;color:#49d6ff;padding:1px 8px;font-weight:700;", "OMEGA"));
tWrap.appendChild(acc);
hLeft.appendChild(tWrap);

const hRight = el("div", "text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px;");
const docTop = el("div", "font-size:11px;color:#6fa3bd;letter-spacing:1px;");
const strip = el("div", "display:flex;align-items:center;gap:14px;");
strip.appendChild(el("div", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:3px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;letter-spacing:1.5px;", "TOP SECRET"));
const sys = el("div", "font-size:13px;letter-spacing:1.5px;color:#6fa3bd;", "SYSTEM STATUS: ");
sys.appendChild(el("span", "color:#49d6ff;font-weight:700;", "ONLINE"));
strip.appendChild(sys);
hRight.appendChild(docTop);
hRight.appendChild(strip);
header.appendChild(hLeft);
header.appendChild(hRight);
document.body.appendChild(header);

// 2. TOP ROW
const topRow = el("div", "display:grid;grid-template-columns:240px 1fr 330px;gap:10px;align-items:stretch;");
const pCard = el("div", "background:rgba(7,18,32,0.92);border:1px solid #1f7a9c;padding:8px;display:flex;");
const pFrame = el("div", "width:100%;height:252px;border:1px solid #1f7a9c;overflow:hidden;background:#091726;");
const portraitImg = el("img", "width:100%;height:100%;object-fit:cover;filter:contrast(1.08) sepia(0.18);");
pFrame.appendChild(portraitImg);
pCard.appendChild(pFrame);

const idCard = el("div", panelCss);
const idHdr = el("div", hdrCss);
idHdr.appendChild(el("span", "", "SUBJECT IDENTIFICATION"));
idHdr.appendChild(el("span", "color:#1f7a9c;", "///"));
idCard.appendChild(idHdr);
const nameEl = el("div", "font-family:'Orbitron',sans-serif;font-size:21px;font-weight:800;letter-spacing:1.5px;color:#fff;line-height:1.15;");
const aliasRow = el("div", "font-size:12px;letter-spacing:1.5px;margin:5px 0 10px 0;color:#6fa3bd;", "ALIAS / IDENTITY: ");
const aliasVal = el("span", "background:rgba(255,59,78,0.22);border:1px solid #ff3b4e;color:#ff3b4e;padding:1px 6px;font-weight:700;");
aliasRow.appendChild(aliasVal);
idCard.appendChild(nameEl);
idCard.appendChild(aliasRow);

const kvBox = el("div", "display:flex;flex-direction:column;gap:5px;font-size:13px;letter-spacing:1px;");
const kvTags = ["designation", "species", "gender", "age", "height", "occupation", "location"];
const kvLabels = ["DESIGNATION", "SPECIES", "GENDER", "AGE ESTIMATE", "HEIGHT", "OCCUPATION", "LAST KNOWN LOCATION"];
const kvNodes = {};
kvLabels.forEach((lbl, i) => {
  const row = el("div", "display:grid;grid-template-columns:165px 1fr;border-bottom:1px solid rgba(16,59,82,0.45);padding-bottom:2px;");
  row.appendChild(el("span", "color:#6fa3bd;", lbl));
  const val = el("span");
  row.appendChild(val);
  kvBox.appendChild(row);
  kvNodes[kvTags[i]] = val;
});
idCard.appendChild(kvBox);

const affCard = el("div", panelCss);
const affHdr = el("div", hdrCss);
affHdr.appendChild(el("span", "", "AFFILIATION & THREAT"));
affHdr.appendChild(el("span", "color:#1f7a9c;", "///"));
affCard.appendChild(affHdr);
const orgRow = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;");
const orgLeft = el("div", "display:flex;align-items:center;gap:10px;");
orgLeft.appendChild(el("div", "width:42px;height:42px;border:1px solid #ff3b4e;background:rgba(255,59,78,0.12);display:grid;place-items:center;color:#ff3b4e;font-family:'Orbitron',sans-serif;font-weight:800;font-size:18px;", "X"));
const orgTxt = el("div");
orgTxt.appendChild(el("div", "font-size:10px;color:#6fa3bd;", "ORGANIZATION"));
const orgVal = el("div", "font-family:'Orbitron',sans-serif;font-size:12px;font-weight:700;");
orgTxt.appendChild(orgVal);
orgLeft.appendChild(orgTxt);
orgRow.appendChild(orgLeft);
orgRow.appendChild(el("div", "width:84px;height:54px;border:1px solid #1f7a9c;background:radial-gradient(circle at 60% 40%,rgba(255,59,78,0.5) 0 4px,transparent 5px),#07192b;"));
affCard.appendChild(orgRow);

const opsBlk = el("div", "margin-bottom:7px;");
opsBlk.appendChild(el("div", "font-size:11px;color:#6fa3bd;letter-spacing:1.2px;", "KNOWN OPERATIONS"));
const opsVal = el("div", "font-size:12.5px;line-height:1.25;");
opsBlk.appendChild(opsVal);
affCard.appendChild(opsBlk);

const terrBlk = el("div", "margin-bottom:7px;");
terrBlk.appendChild(el("div", "font-size:11px;color:#6fa3bd;letter-spacing:1.2px;", "TERRITORY"));
const terrVal = el("div", "font-size:13px;");
terrBlk.appendChild(terrVal);
affCard.appendChild(terrBlk);

const thrBlk = el("div");
thrBlk.appendChild(el("div", "font-size:11px;color:#6fa3bd;letter-spacing:1.2px;", "THREAT LEVEL"));
const thrRow = el("div", "display:flex;align-items:center;gap:10px;margin-top:4px;");
const thrBadge = el("div", "border:1px solid #ff3b4e;background:rgba(255,59,78,0.22);color:#ff3b4e;padding:2px 10px;font-family:'Orbitron',sans-serif;font-weight:700;font-size:13px;letter-spacing:1.5px;");
const barsBox = el("div", "display:flex;gap:3px;");
thrRow.appendChild(thrBadge);
thrRow.appendChild(barsBox);
thrBlk.appendChild(thrRow);
affCard.appendChild(thrBlk);

topRow.appendChild(pCard);
topRow.appendChild(idCard);
topRow.appendChild(affCard);
document.body.appendChild(topRow);

// 3. MIDDLE ROW
const midRow = el("div", "display:grid;grid-template-columns:330px 1fr 330px;gap:10px;align-items:stretch;");
const bioCard = el("div", panelCss);
const bioHdr = el("div", hdrCss);
bioHdr.appendChild(el("span", "", "BIOMETRIC DATA"));
bioHdr.appendChild(el("span", "color:#1f7a9c;", "//"));
bioCard.appendChild(bioHdr);
const bioSplit = el("div", "display:grid;grid-template-columns:116px 1fr;gap:12px;height:200px;");
const fpBox = el("div", "border:1px solid #1f7a9c;background:rgba(5,16,28,0.9);display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:10px 6px;");
fpBox.appendChild(el("div", "width:72px;height:96px;border:2px dashed #49d6ff;border-radius:36px;display:grid;place-items:center;color:#49d6ff;font-size:11px;", "PRINT"));
const bioIdWrap = el("div", "width:100%;border-top:1px solid #103b52;padding-top:6px;text-align:center;");
bioIdWrap.appendChild(el("div", "font-size:10px;color:#6fa3bd;", "BIOMETRIC ID"));
const bioIdVal = el("div", "font-size:13px;font-weight:700;color:#49d6ff;");
bioIdWrap.appendChild(bioIdVal);
fpBox.appendChild(bioIdWrap);

const bioList = el("div", "display:flex;flex-direction:column;justify-content:space-between;padding:2px 0;");
const bMetrics = [["DNA", "DNA MATCH", "dna"], ["ID", "FACIAL RECOGNITION", "face"], ["EYE", "RETINA SCAN", "retina"], ["SEC", "STATUS", "clearance"]];
const bNodes = {};
bMetrics.forEach((m, i) => {
  const item = el("div", "display:flex;align-items:center;gap:10px;" + (i < 3 ? "border-bottom:1px solid rgba(16,59,82,0.45);padding-bottom:4px;" : ""));
  item.appendChild(el("div", "width:28px;height:24px;border:1px solid #1f7a9c;display:grid;place-items:center;color:#49d6ff;font-size:11px;", m[0]));
  const txt = el("div");
  txt.appendChild(el("div", "font-size:10px;color:#6fa3bd;", m[1]));
  const val = el("div", "font-size:13px;font-weight:700;" + (i === 3 ? "color:#ff3b4e;" : ""));
  txt.appendChild(val);
  item.appendChild(txt);
  bioList.appendChild(item);
  bNodes[m[2]] = val;
});
bioSplit.appendChild(fpBox);
bioSplit.appendChild(bioList);
bioCard.appendChild(bioSplit);

const descCard = el("div", panelCss);
const descHdr = el("div", hdrCss);
descHdr.appendChild(el("span", "", "DOSSIER OVERVIEW & ASSOCIATES"));
descHdr.appendChild(el("span", "color:#1f7a9c;", "//"));
descCard.appendChild(descHdr);
const descBody = el("div", "font-size:12.5px;line-height:1.42;color:#b7dceb;");
const ovP = el("p", "margin:0 0 8px 0;", "Loading pirates.xml...");
const opP = el("p", "margin:0 0 8px 0;");
const asP = el("p", "margin:0;");
descBody.appendChild(ovP);
descBody.appendChild(opP);
descBody.appendChild(asP);
descCard.appendChild(descBody);

const assCard = el("div", panelCss);
const assHdr = el("div", hdrCss);
assHdr.appendChild(el("span", "", "INTELLIGENCE ASSESSMENT"));
