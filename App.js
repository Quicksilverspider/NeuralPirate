let pirates = [];
let idx = 0;
let startX = 0;

function textOf(node, tag) {
  const el = node.getElementsByTagName(tag)[0];
  return el ? el.textContent.trim() : "";
}

function setField(key, val) {
  const el = document.querySelector(`[data-f="${key}"]`);
  if (el) el.textContent = val;
}

function renderPirate() {
  if (!pirates.length) return;
  const p = pirates[idx];

  const imgFile = textOf(p, "imgFile");
  const imgUrl = "https://" + "commons.wikimedia.org/wiki/Special:FilePath/" + imgFile;
  document.querySelector('[data-f="portrait"]').src = imgUrl;
  document.querySelector('[data-f="cctv"]').src = imgUrl;

  setField("docId", textOf(p, "docId"));
  setField("docCode", textOf(p, "docId"));
  setField("name", textOf(p, "name"));
  setField("alias", textOf(p, "alias"));
  setField("designation", textOf(p, "designation"));
  setField("species", textOf(p, "species"));
  setField("gender", textOf(p, "gender"));
  setField("age", textOf(p, "age"));
  setField("height", textOf(p, "height"));
  setField("occupation", textOf(p, "occupation"));
  setField("location", textOf(p, "location"));
  setField("org", textOf(p, "org"));
  setField("ops", textOf(p, "ops"));
  setField("territory", textOf(p, "territory"));
  setField("threat", textOf(p, "threat"));
  setField("bioId", textOf(p, "bioId"));
  setField("dna", textOf(p, "dna"));
  setField("face", textOf(p, "face"));
  setField("retina", textOf(p, "retina"));
  setField("clearance", textOf(p, "clearance"));
  setField("overview", textOf(p, "overview"));
  setField("operations", textOf(p, "operations"));
  setField("associates", textOf(p, "associates"));
  setField("assessment", textOf(p, "assessment"));
  setField("directive", textOf(p, "directive"));
  setField("lastDate", textOf(p, "lastDate"));
  setField("lastCity", textOf(p, "lastCity"));
  setField("pageNum", `PAGE 0${idx + 1} / 0${pirates.length}`);

  const barCount = parseInt(textOf(p, "threatBars") || "5", 10);
  const barsBox = document.querySelector('[data-f="bars"]');
  if (barsBox) {
    barsBox.innerHTML = "";
    for (let i = 0; i < 10; i++) {
      const bar = document.createElement("span");
      bar.style.width = "8px";
      bar.style.height = "14px";
      bar.style.background = i < barCount ? "#ff3b4e" : "rgba(255,59,78,0.2)";
      barsBox.appendChild(bar);
    }
  }

  document.querySelectorAll("[data-pbtn]").forEach((btn, i) => {
    const active = i === idx;
    btn.style.background = active ? "rgba(73,214,255,0.22)" : "rgba(7,18,32,0.92)";
    btn.style.borderColor = active ? "#49d6ff" : "#103b52";
    btn.style.color = active ? "#ffffff" : "#6fa3bd";
  });
}

function goPirate(newIdx) {
  if (!pirates.length) return;
  idx = (newIdx + pirates.length) % pirates.length;
  renderPirate();
}

document.addEventListener("touchstart", e => {
  startX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].screenX - startX;
  if (Math.abs(diff) > 60) {
    goPirate(diff < 0 ? idx + 1 : idx - 1);
  }
}, { passive: true });

fetch("pirates.xml?v=" + Date.now())
  .then(res => res.text())
  .then(xmlText => {
    const doc = new DOMParser().parseFromString(xmlText, "text/xml");
    pirates = Array.from(doc.getElementsByTagName("pirate"));
    renderPirate();
  })
  .catch(err => {
    setField("overview", "Error loading pirates.xml: " + err.message);
  });
