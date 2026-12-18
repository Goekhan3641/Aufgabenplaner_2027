"use strict";
// Additive schema: all records participate in the original planner backup.
let productionRecords = [];
const productionKinds = {
  diagnosis: ["Technischer Diagnoseassistent", "Erfahrungswissen und Fehlerhistorie", "⌕", "cyan"],
  fmea: ["FMEA – Prozessrisiken", "Fehlerfolgen und Maßnahmen", "◇", "pink"],
  spc: ["SPC – Messreihen", "Einzelwerte und Regelgrenzen", "▥", "cyan"],
  eightd: ["8D-Report", "Strukturierte Problemlösung", "8D", "violet"],
  smed: ["SMED – Rüstzeit", "Interne und externe Tätigkeiten", "◷", "green"],
  kvp: ["KVP & PDCA", "Verbesserung und Wirksamkeit", "↗", "green"],
  analysis: ["Ursachenanalyse", "5-Why und 6M", "⌕", "violet"],
  experiment: ["Versuche & Änderungen", "Parameter und Freigabe", "⚗", "cyan"],
  knowledge: ["Anlagenwissen", "Geprüfte Lösungen und Standards", "▤", "cyan"],
  maintenance: ["Wartung", "Intervalle und Befunde", "⚙", "pink"],
  oee: ["OEE & Leistung", "Schichtdaten und Trends", "▥", "green"],
  pareto: ["Störungsanalyse", "Pareto und Wiederholfehler", "⚠", "pink"],
  savings: ["Nutzenrechner", "Zeit und Kostenpotenzial", "€", "violet"],
};
// [key,label,type,optional options]; common fields plus structured module fields.
const productionFields = {
  fmea: [
    ["process", "Prozessschritt / Funktion", "area"], ["problem", "Potenzielle Fehlerart", "area"], ["effect", "Fehlerfolge", "area"], ["cause", "Potenzielle Ursache", "area"], ["controls", "Bestehende Vermeidungs- und Entdeckungsmaßnahmen", "area"],
    ["severity", "Bedeutung B (1–10)", "integer"], ["occurrence", "Auftreten A (1–10)", "integer"], ["detection", "Entdeckung E (1–10; 10 = schwer erkennbar)", "integer"],
    ["action", "Empfohlene Maßnahme", "area"], ["result", "Umsetzung / Wirksamkeitsnachweis", "area"], ["severityAfter", "B nach Maßnahme", "integer"], ["occurrenceAfter", "A nach Maßnahme", "integer"], ["detectionAfter", "E nach Maßnahme", "integer"]
  ],
  spc: [
    ["parameter", "Messmerkmal", "text"], ["unit", "Einheit", "text"], ["samples", "Einzelmesswerte in zeitlicher Reihenfolge (ein Wert je Zeile, Dezimalkomma möglich)", "area"], ["lsl", "Untere Spezifikationsgrenze (optional)", "number"], ["usl", "Obere Spezifikationsgrenze (optional)", "number"], ["result", "Messbedingungen / Bewertung / Maßnahmen", "area"]
  ],
  eightd: [
    ["d1", "D1 – Team / Zuständigkeiten", "area"], ["problem", "D2 – Problembeschreibung (Ist / Soll / Umfang)", "area"], ["d3", "D3 – Sofortmaßnahmen", "area"], ["cause", "D4 – Nachgewiesene Ursachen und Nichtentdeckung", "area"], ["d5", "D5 – Korrekturmaßnahmen auswählen und prüfen", "area"], ["action", "D6 – Maßnahmen umsetzen und Wirksamkeit belegen", "area"], ["d7", "D7 – Wiederholung verhindern / Standardisierung", "area"], ["result", "D8 – Abschluss / Freigabereferenz", "area"]
  ],
  smed: [
    ["problem", "Rüstvorgang / Produktwechsel / Ausgangslage", "area"], ["internalBefore", "Interne Rüstzeit vorher (min, Anlage steht)", "number"], ["externalBefore", "Externe Rüsttätigkeiten vorher (min)", "number"], ["internalAfter", "Interne Rüstzeit nachher (min, Anlage steht)", "number"], ["externalAfter", "Externe Rüsttätigkeiten nachher (min)", "number"], ["action", "Maßnahmen / interne zu externen Tätigkeiten", "area"], ["result", "Messbedingungen / Wiederholungsmessung / Freigabe", "area"]
  ],
  kvp: [
    ["problem", "Ist-Zustand / Problem", "area"],
    ["target", "Messbares Ziel / Soll", "area"],
    ["cause", "Bestätigte Ursache / Nachweis", "area"],
    ["immediate", "Sofortmaßnahme", "area"],
    ["action", "Dauermaßnahme", "area"],
    ["phase", "PDCA-Phase", "select", ["Plan", "Do", "Check", "Act"]],
    ["before", "Kennzahl vorher", "number"],
    ["after", "Kennzahl nachher", "number"],
    ["unit", "Einheit der Kennzahl", "text"],
    ["result", "Wirksamkeit / Prüfnachweis", "area"],
    ["standard", "Standardisierung / Dokumentreferenz", "area"],
  ],
  analysis: [
    ["problem", "Fehlerbild", "area"],
    ...Array.from({ length: 5 }, (_, i) => [
      "why" + (i + 1),
      "Warum " + (i + 1),
      "area",
    ]),
    ...["Mensch", "Maschine", "Material", "Methode", "Messung", "Milieu"].map(
      (x, i) => ["m" + i, x, "area"],
    ),
    ["cause", "Ursachenhypothese", "area"],
    ["evidence", "Prüfung / Nachweis", "area"],
    [
      "causeStatus",
      "Bewertung",
      "select",
      ["Vermutung", "In Prüfung", "Widerlegt", "Bestätigt"],
    ],
    ["action", "Nächste Maßnahme", "area"],
  ],
  experiment: [
    ["problem", "Fragestellung / Hypothese", "area"],
    ["parameter", "Parameter / Einflussgröße", "text"],
    ["old", "Ausgangswert", "text"],
    ["new", "Versuchswert", "text"],
    ["unit", "Einheit", "text"],
    ["sample", "Stichprobengröße", "integer"],
    ["reject", "N.I.O. Anzahl", "integer"],
    ["result", "Messwerte / Auswertung", "area"],
    ["rollback", "Rückfalllösung", "area"],
    [
      "approval",
      "Freigabestatus",
      "select",
      ["Nicht geprüft", "In Prüfung", "Freigegeben", "Abgelehnt"],
    ],
    ["approver", "Freigabe durch / Referenz", "text"],
  ],
  knowledge: [
    ["problem", "Fehlerbild / Anwendungsfall", "area"],
    ["cause", "Bestätigte Ursache", "area"],
    ["action", "Geprüfte Lösung / Vorgehen", "area"],
    ["evidence", "Nachweis / Dokumentreferenz", "area"],
    ["approval", "Wissensstatus", "select", ["Entwurf", "Geprüft", "Veraltet"]],
  ],
  maintenance: [
    ["action", "Wartungstätigkeit", "area"],
    ["interval", "Intervall in Tagen", "integer"],
    ["last", "Letzte Durchführung", "date"],
    ["result", "Befund / Nachweis", "area"],
  ],
  oee: [
    ["planned", "Geplante Produktionszeit (min, ohne Pausen)", "number"],
    ["down", "Stillstand inkl. Rüsten/Umrüsten (min)", "number"],
    ["cycle", "Ideale Zykluszeit (s/Stück)", "number"],
    ["total", "Gesamtstückzahl", "integer"],
    ["reject", "N.I.O.-Stückzahl", "integer"],
    ["result", "Anmerkung / Datenquelle", "area"],
  ],
};
function cleanProduction(raw) {
  if (raw == null) return [];
  if (!Array.isArray(raw)) throw Error("Ungültige Produktionsdaten.");
  const seen = new Set(),
    shiftsSeen = new Set();
  return raw.map((x) => {
    if (
      !x ||
      typeof x.id !== "string" || !x.id.trim() || x.id.length > 180 ||
      seen.has(x.id) ||
      !Object.hasOwn(productionFields, x.kind) ||
      !validDay(x.date) ||
      typeof x.title !== "string" ||
      !x.title.trim()
    )
      throw Error("Ungültiger Produktionseintrag.");
    seen.add(x.id);
    const s = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
    const r = {
      id: s(x.id, 180),
      kind: x.kind,
      title: s(x.title, 180),
      date: x.date,
      line: s(x.line, 100),
      station: s(x.station, 100),
      shift: s(x.shift, 40),
      owner: s(x.owner, 100),
      due: validDay(x.due) ? x.due : "",
      source: s(x.source, 180),
      sourceKind: x.sourceKind === "production" ? "production" : "fault",
      status: ["open", "progress", "done"].includes(x.status)
        ? x.status
        : "open",
      updated: Number.isFinite(x.updated) ? x.updated : 0,
    };
    for (const [k, l, t, opts] of productionFields[x.kind]) {
      const v = x[k];
      if (["fmea","spc","smed"].includes(x.kind) && (t==="number"||t==="integer") && v!=null && (typeof v!=="number"||!Number.isFinite(v)||(t==="integer"&&!Number.isInteger(v)))) throw Error("Ungültiger Zahlenwert: "+l);
      if(x.kind==="spc"&&k==="samples"&&v!=null&&(typeof v!=="string"||v.length>5000))throw Error("SPC-Messreihe: maximal 5000 Zeichen.");
      r[k] =
        t === "number" || t === "integer"
          ? typeof v === "number" &&
            Number.isFinite(v) &&
            (t !== "integer" || Number.isInteger(v))
            ? v
            : null
          : t === "select"
            ? opts.includes(v)
              ? v
              : opts[0]
            : t === "date"
              ? validDay(v)
                ? v
                : ""
              : s(v, t === "area" ? 5000 : 180);
    }
    if (r.kind === "maintenance") {
      if (x.history != null && (!Array.isArray(x.history) || x.history.some(h => !h || !validDay(h.date))))
        throw Error("Ungültige Wartungshistorie.");
      r.history = (x.history || []).map(h => ({ date: h.date, note: s(h.note, 5000), by: s(h.by, 100) }));
    }
    const photos=cleanPhotos(x.photos); if(photos.length)r.photos=photos;
    validateProduction(r);
    if (r.kind === "oee") {
      const key = [
        r.date,
        r.line.trim().toLowerCase(),
        r.shift.trim().toLowerCase(),
      ].join("\u001f");
      if (shiftsSeen.has(key)) throw Error("Doppelte OEE-Schichtdaten.");
      shiftsSeen.add(key);
    }
    return r;
  });
}
function oeeValues(r) {
  const { planned, down, cycle, total, reject } = r;
  if (
    ![planned, down, cycle, total, reject].every(Number.isFinite) ||
    planned <= 0 ||
    down < 0 ||
    down > planned ||
    cycle <= 0 ||
    !Number.isInteger(total) ||
    !Number.isInteger(reject) ||
    total < 0 ||
    reject < 0 ||
    reject > total ||
    cycle * total > (planned - down) * 60 + 1e-7
  )
    throw Error(
      cycle * total > (planned - down) * 60 + 1e-7 && planned > down && cycle > 0
        ? `OEE: Leistung über 100 % – ideale Zykluszeit (${String(cycle).replace(".", ",")} s) oder Stückzahl prüfen. Bei ${total} Stück wären höchstens ${((planned - down) * 60 / Math.max(total, 1)).toLocaleString("de-DE", { maximumFractionDigits: 2 })} s/Stück möglich.`
        : "OEE: Zeiten, Zykluszeit und Stückzahlen prüfen (Stillstand ≤ Planzeit, N.I.O. ≤ Gesamtstückzahl).",
    );
  const run = planned - down;
  return {
    planned,
    run,
    ideal: (cycle * total) / 60,
    goodIdeal: (cycle * (total - reject)) / 60,
    total,
    reject,
    a: run / planned,
    p: run ? (cycle * total) / (run * 60) : null,
    q: total ? (total - reject) / total : null,
    o: (cycle * (total - reject)) / (planned * 60),
  };
}
// Internal engineering aids, not a normative risk classification or automated release.
function engineeringSummary(r) {
  if(r.kind==="fmea") {
    const group=(suffix)=>[r["severity"+suffix],r["occurrence"+suffix],r["detection"+suffix]];
    const valid=a=>a.every(x=>Number.isInteger(x)&&x>=1&&x<=10);
    const base=group(""), after=group("After");
    return {before:valid(base)?base.reduce((a,b)=>a*b,1):null,after:valid(after)?after.reduce((a,b)=>a*b,1):null};
  }
  if(r.kind==="spc") {
    const rows=(r.samples||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
    if(rows.length>500)throw Error("Maximal 500 Einzelmesswerte je Messreihe.");
    const x=rows.map((v,i)=>{if(!/^-?\d+(?:[.,]\d+)?$/.test(v))throw Error("Ungültiger Messwert in Zeile "+(i+1));const n=Number(v.replace(",","."));if(!Number.isFinite(n)||Math.abs(n)>1e12)throw Error("Messwert außerhalb des Zahlenbereichs.");return n;});
    const lo=r.lsl,hi=r.usl;
    if(lo!=null&&hi!=null&&lo>=hi)throw Error("Untere Spezifikationsgrenze muss kleiner als obere sein.");
    if(!x.length)return {x,n:0};
    const mean=x.reduce((a,b)=>a+b,0)/x.length;
    const mr=x.slice(1).map((v,i)=>Math.abs(v-x[i]));const mrBar=mr.length?mr.reduce((a,b)=>a+b,0)/mr.length:null;
    const sigma=mrBar===null?null:mrBar/1.128;
    const lcl=sigma===null?null:mean-3*sigma,ucl=sigma===null?null:mean+3*sigma;
    return {x,n:x.length,mean,mrBar,lcl,ucl,low:lo,high:hi,ni:x.filter(v=>(lo!=null&&v<lo)||(hi!=null&&v>hi)).length,signals:lcl===null?null:x.filter(v=>v<lcl-1e-10||v>ucl+1e-10).length};
  }
  if(r.kind==="smed") {
    const a=r.internalBefore,b=r.internalAfter;
    return {minutes:a!=null&&b!=null?a-b:null,percent:a>0&&b!=null?100*(a-b)/a:null};
  }
  if(r.kind==="eightd")return {complete:["d1","problem","d3","cause","d5","action","d7","result"].filter(k=>r[k]?.trim()).length};
  return null;
}
function validateEngineering(r) {
  if(r.kind==="fmea") {
    for(const keys of [["severity","occurrence","detection"],["severityAfter","occurrenceAfter","detectionAfter"]]){
      const a=keys.map(k=>r[k]);if(a.some(v=>v!==null)&&!a.every(v=>Number.isInteger(v)&&v>=1&&v<=10))throw Error("FMEA: alle drei Bewertungen einer Bewertungsgruppe müssen ganzzahlig 1–10 sein.");
    }
    if(r.status==="done"&&(!r.problem.trim()||!r.effect.trim()||!r.cause.trim()||!r.action.trim()||!r.result.trim()||engineeringSummary(r).before===null||engineeringSummary(r).after===null))throw Error("FMEA-Abschluss: Fehler, Folge, Ursache, Maßnahme, Nachweis und beide Bewertungen erforderlich.");
  }
  if(r.kind==="spc") {const v=engineeringSummary(r);if(!v.n||!r.parameter.trim()||!r.unit.trim())throw Error("SPC: Messmerkmal, Einheit und mindestens ein Messwert erforderlich.");}
  if(r.kind==="eightd"&&r.status==="done"&&engineeringSummary(r).complete!==8)throw Error("8D-Abschluss erfordert alle acht dokumentierten Schritte.");
  if(r.kind==="smed") {if([r.internalBefore,r.externalBefore,r.internalAfter,r.externalAfter].some(v=>v!==null&&(v<0||v>1e7)))throw Error("SMED: Zeiten müssen nichtnegativ und plausibel sein.");if(r.status==="done"&&(r.internalBefore===null||r.internalAfter===null||!r.result.trim()))throw Error("SMED-Abschluss benötigt beide Stillstandszeiten und einen Prüfnachweis.");}
}
function engineeringText(r) {
  const v=engineeringSummary(r);if(!v)return "";
  const fmt=n=>n==null?"–":n.toLocaleString("de-DE",{maximumFractionDigits:4});
  if(r.kind==="fmea")return `RPZ vorher: ${fmt(v.before)} · nachher: ${fmt(v.after)}\nInterne B×A×E-Bewertung; keine AIAG/VDA-Aktionspriorität und keine automatische Freigabe.`;
  if(r.kind==="spc")return `n = ${v.n} · Mittelwert: ${fmt(v.mean)} ${r.unit||""}\nI-Karte: UEG ${fmt(v.lcl)} · OEG ${fmt(v.ucl)}\nAußerhalb Spezifikation: ${r.lsl==null&&r.usl==null?"keine Grenzen hinterlegt":v.ni+" / "+v.n} · außerhalb Regelgrenzen: ${fmt(v.signals)}\n${v.n<20?"Kleine Stichprobe: Regelgrenzen nur explorativ. ":""}Regelgrenzen sind keine Toleranzen; keine automatische Prozessfreigabe.`;
  if(r.kind==="smed")return `Reduzierte Anlagenstillstandszeit: ${fmt(v.minutes)} min · ${fmt(v.percent)} %\nNegative Werte bedeuten längere Rüstzeit. Externe Tätigkeiten separat bewertet.`;
  return `${v.complete} / 8 Schritte dokumentiert · fachliche Freigabe separat`;
}
function engineeringChart(host,r){
  const v=engineeringSummary(r);if(r.kind!=="spc"||!v.n)return;
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 320 144");svg.setAttribute("role","img");svg.setAttribute("aria-label","Einzelwert-Regelkarte mit Messwerten, Mittelwert und vorhandenen Regel- und Spezifikationsgrenzen");
  const all=[...v.x,v.lcl,v.ucl,v.low,v.high].filter(Number.isFinite);let min=Math.min(...all),max=Math.max(...all);if(min===max){min-=1;max+=1;}
  const y=n=>12+(max-n)/(max-min)*120,xx=i=>12+296*i/Math.max(1,v.n-1);
  function line(a,b,c,d,color,dash){const el=document.createElementNS(ns,"line");for(const [k,val] of Object.entries({x1:a,y1:b,x2:c,y2:d,stroke:color,"stroke-width":1.2,"stroke-dasharray":dash||""}))el.setAttribute(k,val);svg.append(el);}
  for(const n of [v.lcl,v.ucl])if(n!=null)line(12,y(n),308,y(n),"#f0b76a","5 3");
  for(const n of [v.low,v.high])if(n!=null)line(12,y(n),308,y(n),"#fa8585","2 3");
  line(12,y(v.mean),308,y(v.mean),"#9fb1c5");
  for(let i=1;i<v.n;i++)line(xx(i-1),y(v.x[i-1]),xx(i),y(v.x[i]),"#76c9fa");
  for(let i=0;i<v.n;i++){const c=document.createElementNS(ns,"circle");c.setAttribute("cx",xx(i));c.setAttribute("cy",y(v.x[i]));c.setAttribute("r",v.n>100?1.5:2.5);c.setAttribute("fill",(v.low!=null&&v.x[i]<v.low)||(v.high!=null&&v.x[i]>v.high)?"#fa8585":"#76c9fa");svg.append(c);}
  host.append(svg,node("small","Blau: Messwerte · Grau: Mittelwert · Orange: Regelgrenzen · Rot: Spezifikation","muted"));
}
function validateProduction(r) {
  validateEngineering(r);
  if (r.kind === "oee") {
    if (!r.line.trim() || !r.shift.trim())
      throw Error("Anlage und Schicht sind für OEE erforderlich.");
    oeeValues(r);
  }
  if (r.kind === "experiment") {
    if (
      (r.sample !== null && r.sample <= 0) ||
      (r.reject !== null &&
        (r.reject < 0 || r.sample === null || r.reject > r.sample))
    )
      throw Error("Stichprobe und N.I.O. prüfen.");
    if (
      r.approval === "Freigegeben" &&
      (!r.approver.trim() || !r.result.trim() || !r.rollback.trim())
    )
      throw Error(
        "Freigabereferenz, Ergebnis und Rückfalllösung erforderlich.",
      );
  }
  if (
    r.kind === "analysis" &&
    r.causeStatus === "Bestätigt" &&
    (!r.cause.trim() || !r.evidence.trim())
  )
    throw Error("Bestätigte Ursache benötigt einen Prüfnachweis.");
  if (
    r.kind === "kvp" &&
    r.status === "done" &&
    (!r.target.trim() ||
      !r.result.trim() ||
      !r.standard.trim() ||
      r.phase !== "Act")
  )
    throw Error(
      "KVP-Abschluss erfordert Phase Act, Ziel, Wirksamkeitsnachweis und Standardisierung.",
    );
  if (
    r.kind === "maintenance" &&
    r.interval !== null &&
    (r.interval < 1 || r.interval > 36500)
  )
    throw Error("Intervall: 1 bis 36500 Tage.");
  if (
    r.kind === "knowledge" &&
    r.approval === "Geprüft" &&
    (!r.action.trim() || !r.evidence.trim())
  )
    throw Error("Geprüftes Wissen erfordert Lösung und Nachweis.");
}
// V5.1: iOS Safari liefert bei <input type="number"> mit deutschem Komma je nach
// Version einen leeren Wert. Deshalb Textfeld mit Dezimaltastatur und eigener
// Auswertung: "12,5" und "12.5" werden beide akzeptiert.
function numInput(value, integer = false) {
  const c = makeInput("text", value === null || value === undefined || value === "" ? "" : String(value).replace(".", ","), 20);
  c.inputMode = integer ? "numeric" : "decimal";
  c.autocomplete = "off";
  c.dataset.num = integer ? "integer" : "number";
  return c;
}
function readNum(c, label = "Zahl") {
  const s = c.value.trim().replace(/\s/g, "");
  if (!s) return null;
  const ok = c.dataset.num === "integer" ? /^\d+$/ : /^-?\d+([.,]\d+)?$/;
  if (!ok.test(s)) throw Error(`„${label}“: ungültige Zahl (${c.value.trim()}).`);
  return Number(s.replace(",", "."));
}
async function commitProduction(next) {
  const checked = cleanProduction(next);
  if (storageBlocked) throw Error("Speicher blockiert. Bitte Daten sichern.");
  assertFreshStorage();
  archivePrevious(persistedBaseline);
  await writeMain(JSON.stringify({ ...snapshot(), productionRecords: checked }));
  productionRecords = checked;
  storageOK = true;
  $("storageWarning").hidden = true;
}
const productionFilter = {
  line: "",
  days: "30",
  status: "all",
  search: "",
  metric: "minutes",
  group: "title",
  repeat: 3,
};
let productionPage = 0,
  workHomeMode = "overview";
function prodSelect(options, value) {
  const s = node("select");
  for (const [k, v] of options) s.append(new Option(v, k));
  s.value = value;
  return s;
}
function prodCard(label, value, sub = "") {
  const c = node("div", undefined, "mini");
  c.append(node("strong", value), node("small", label, "muted"));
  if (sub) c.append(node("small", sub, "muted"));
  return c;
}
function prodMetrics(panel, entries) {
  const g = node("div", undefined, "work-metrics");
  for (const e of entries) g.append(prodCard(...e));
  panel.append(g);
}
function pct(v) {
  return v === null
    ? "–"
    : (v * 100).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " %";
}
function prodLines() {
  return [
    ...new Set(
      [
        "MBGL",
        "FAL",
        "EMO",
        "PL2",
        "AFA",
        ...workRecords.map((x) => x.line),
        ...productionRecords.map((x) => x.line),
      ].filter(Boolean),
    ),
  ].sort();
}
function prodFilterUI(panel, { status = false, metric = false } = {}) {
  const g = node("div", undefined, "prod-filter");
  const line = prodSelect(
      [["", "Alle Anlagen"], ...prodLines().map((x) => [x, x])],
      productionFilter.line,
    ),
    days = prodSelect(
      [
        ["7", "7 Tage"],
        ["30", "30 Tage"],
        ["90", "90 Tage"],
        ["365", "365 Tage"],
        ["all", "Alle Daten"],
      ],
      productionFilter.days,
    );
  for (const [k, l, c] of [
    ["line", "Anlage", line],
    ["days", "Zeitraum", days],
  ]) {
    g.append(hubField(l, c));
    c.onchange = () => {
      productionFilter[k] = c.value;
      productionPage = 0;
      renderExtra();
    };
  }
  if (status) {
    const s = prodSelect(
      [["all", "Alle Status"], ["active", "Offen / in Arbeit"], ...(workTab === "maintenance" ? [["due", "Fällig"]] : []), ...Object.entries(statuses)],
      productionFilter.status,
    );
    g.append(hubField("Status", s));
    s.onchange = () => {
      productionFilter.status = s.value;
      productionPage = 0;
      renderExtra();
    };
  }
  if (metric) {
    const m = prodSelect(
      [
        ["minutes", "Stillstandszeit"],
        ["count", "Häufigkeit"],
      ],
      productionFilter.metric,
    );
    g.append(hubField("Sortieren nach", m));
    // V5.2: Gruppierungsebene für die Pareto-Analyse.
    const grp = prodSelect(
      [
        ["title", "Fehlerbild (Anlage · Station · Titel)"],
        ["category", "Fehlerkategorie"],
        ["line", "Anlage"],
        ["station", "Anlage · Station"],
      ],
      productionFilter.group,
    );
    g.append(hubField("Gruppieren nach", grp));
    grp.onchange = () => {
      productionFilter.group = grp.value;
      renderExtra();
    };
    m.onchange = () => {
      productionFilter.metric = m.value;
      renderExtra();
    };
    const threshold = makeInput("number", String(productionFilter.repeat));
    threshold.min = 2;
    threshold.max = 100;
    g.append(hubField("Wiederholfehler ab Anzahl", threshold));
    threshold.onchange = () => {
      if (
        Number.isInteger(+threshold.value) &&
        +threshold.value >= 2 &&
        +threshold.value <= 100
      ) {
        productionFilter.repeat = +threshold.value;
        renderExtra();
      }
    };
  }
  panel.append(g);
}
function productionMatcher() {
  const {line,days}=productionFilter, today=todayKey();
  const start=days==="all" ? null : plusDays(today,1-Number(days));
  return r=>(!line||r.line===line)&&(!start||(r.date>=start&&r.date<=today));
}
function productionHome(panel) {
  prodMetrics(panel, [
    [
      "Offene KVP",
      String(
        productionRecords.filter((r) => r.kind === "kvp" && r.status !== "done")
          .length,
      ),
    ],
    [
      "Wirksamkeitsprüfung",
      String(
        productionRecords.filter(
          (r) => r.kind === "kvp" && r.phase === "Check" && r.status !== "done",
        ).length,
      ),
    ],
    [
      "Wartung fällig",
      String(
        productionRecords.filter(
          (r) =>
            r.kind === "maintenance" &&
            r.status !== "done" &&
            nextMaintenance(r) &&
            nextMaintenance(r) <= todayKey(),
        ).length,
      ),
    ],
  ]);
  const g = node("div", undefined, "menu-tiles");
  for (const [k, [label, sub, ico, c]] of Object.entries(
    productionKinds,
  ).filter(([k]) =>
    workHomeMode === "reports"
      ? ["oee", "pareto", "savings"].includes(k)
      : !["oee", "pareto", "savings"].includes(k),
  )) {
    const t = button("", () => openWorkTab(k), "menu-tile " + c);
    t.append(
      node("span", ico, "tile-icon"),
      node("strong", label),
      node("small", sub),
    );
    g.append(t);
  }
  panel.append(g);
}
// Local text search only. Historical causes are not automatically treated as proven.
function diagnosisMatches(query,line="") {
  const terms=[...new Set(query.toLocaleLowerCase("de").trim().split(/\s+/).filter(Boolean))];
  if(!terms.length&&!line)return [];
  const records=[...productionRecords.filter(r=>r.kind==="knowledge"&&r.approval==="Geprüft").map(r=>({r,type:"knowledge"})),...workRecords.filter(r=>r.kind==="fault").map(r=>({r,type:"fault"}))];
  return records.filter(({r})=>!line||r.line===line).map(item=>{const r=item.r;const text=[r.title,r.line,r.station,r.problem,r.description,r.cause,r.action,r.category].filter(Boolean).join(" ").toLocaleLowerCase("de");return {...item,score:terms.filter(t=>text.includes(t)).length};}).filter(x=>!terms.length||x.score>0).sort((a,b)=>b.score-a.score||(a.type===b.type?0:a.type==="knowledge"?-1:1)||b.r.date.localeCompare(a.r.date)||b.r.updated-a.r.updated);
}
function renderDiagnosis(panel){
  panel.append(node("p","Suche in geprüften Wissenseinträgen und erfassten Störungen. Treffer sind Anhaltspunkte, keine automatische Ursachendiagnose oder Arbeitsfreigabe.","muted"));
  const query=makeInput("search", "", 180);query.placeholder="Fehlercode, Symptom, Bauteil …";
  const line=prodSelect([["","Alle Anlagen"],...prodLines().map(x=>[x,x])],productionFilter.line||"");
  panel.append(hubField("Fehlerbild / Suchbegriff",query),hubField("Anlage",line));const results=node("div",undefined,"work-list");panel.append(results);
  function draw(){results.replaceChildren();if(!query.value.trim()&&!line.value){results.append(node("p","Suchbegriff oder Anlage auswählen.","empty"));return;}
    const matches=diagnosisMatches(query.value,line.value);results.append(node("p",matches.length+" Treffer · maximal 30 angezeigt", "muted"));
    if(!matches.length)results.append(node("p","Keine passenden dokumentierten Fälle gefunden.","empty"));
    for(const {r,type} of matches.slice(0,30)){const card=node("article",undefined,"work-card");card.append(node("small",type==="knowledge"?"Geprüftes Anlagenwissen":"Störungshistorie · Ursache nicht automatisch bestätigt","muted"),button(r.title,()=>type==="knowledge"?openProductionEditor("knowledge",r):openWorkEditor("fault",r),"task-title-link"),node("p",[r.line,r.station,fmt(r.date)].filter(Boolean).join(" · "),"muted"));if(r.problem||r.description)card.append(node("p",(r.problem||r.description).slice(0,500)));if(type==="knowledge"&&r.action)card.append(node("p","Dokumentierte Lösung: "+r.action.slice(0,500)));if(type==="knowledge"&&r.evidence)card.append(node("small","Nachweis: "+r.evidence.slice(0,300),"muted"));results.append(card);}
  }
  query.oninput=PlannerPerf.debounce(draw);line.onchange=draw;draw();
}
function renderProduction(panel, head) {
  const kind = workTab;
  head.textContent = productionKinds[kind][0];
  panel.prepend(button("‹ Arbeit", () => openWorkTab("home"), "back-link"));
  if (kind === "diagnosis") { renderDiagnosis(panel); return; }
  if (kind === "pareto") {
    renderPareto(panel);
    return;
  }
  if (kind === "savings") {
    renderSavings(panel);
    return;
  }
  panel.append(
    button(
      "+ " + (kind === "oee" ? "Schichtdaten" : "Eintrag"),
      () => openProductionEditor(kind),
      "primary",
    ),
  );
  prodFilterUI(panel, { status: kind !== "oee" });
  const matches = productionMatcher();
  const rows = productionRecords
    .filter(
      (r) =>
        r.kind === kind &&
        matches(r) &&
        (kind === "oee" ||
          productionFilter.status === "all" ||
          (productionFilter.status === "active" && r.status !== "done") ||
          (productionFilter.status === "due" && kind === "maintenance" && r.status !== "done" && nextMaintenance(r) && nextMaintenance(r) <= todayKey()) ||
          r.status === productionFilter.status),
    )
    .sort((a, b) =>
      kind === "maintenance"
        ? (nextMaintenance(a) || "9999").localeCompare(nextMaintenance(b) || "9999") ||
          b.updated - a.updated
        : b.date.localeCompare(a.date) || b.updated - a.updated,
    );
  if (kind === "oee") renderOeeStats(panel, rows);
  const q = makeInput("search", productionFilter.search);
  q.placeholder = "Einträge suchen …";
  q.setAttribute("aria-label", "Produktionseinträge suchen");
  panel.append(q);
  const list = node("div", undefined, "work-list");
  panel.append(list);
  const searchIndex=rows.map(r=>({r,text:Object.values(r).join(" ").toLocaleLowerCase("de")}));
  const sources={production:PlannerPerf.byId(productionRecords),fault:PlannerPerf.byId(workRecords)};
  function draw() {
    list.replaceChildren();
    const query=q.value.toLocaleLowerCase("de");
    const match=searchIndex.filter(x=>x.text.includes(query)).map(x=>x.r);
    const pages = Math.max(1, Math.ceil(match.length / PAGE));
    productionPage = Math.min(productionPage, pages - 1);
    list.append(node("p", match.length + " Einträge", "muted"));
    if (!match.length)
      list.append(node("p", "Keine Einträge in dieser Auswahl.", "empty"));
    for (const r of match.slice(productionPage * PAGE, productionPage * PAGE + PAGE)) {
      const c = node("article", undefined, "work-card");
      c.append(
        node(
          "div",
          fmt(r.date) +
            " · " +
            [r.line, r.station, r.shift].filter(Boolean).join(" · "),
          "muted",
        ),
        button(r.title, () => openProductionEditor(kind, r), "task-title-link"),
        node(
          "p",
          kind === "oee"
            ? "OEE " + pct(oeeValues(r).o)
            : [
                statuses[r.status],
                r.phase,
                r.causeStatus,
                r.approval,
                r.due ? "Fällig " + fmt(r.due) : "",
              ]
                .filter(Boolean)
                .join(" · "),
          "muted",
        ),
      );
      if (["fmea","spc","eightd","smed"].includes(kind)) { const detail=node("div",engineeringText(r),"engineering-preview"); if(kind==="spc")engineeringChart(detail,r);c.append(detail); }
      if (r.source)
        c.append(
          node(
            "small",
            "Verknüpft: " +
              (sources[r.sourceKind]?.get(r.source)?.title || "Quelle gelöscht / nicht verfügbar"),
            "muted",
          ),
        );
      if (kind === "maintenance" && nextMaintenance(r)) {
        const nx = nextMaintenance(r),
          over = r.status !== "done" && nx <= todayKey();
        c.append(
          node(
            "p",
            (over ? "Fällig seit " : "Nächste Wartung: ") + fmt(nx),
            over ? "tag high" : "tag",
          ),
        );
      }
      if(r.photos?.length)c.append(node("span",r.photos.length+" Bild(er)","tag photo-count"));
      c.append(button("Öffnen", () => openProductionEditor(kind, r)));
      list.append(c);
    }
    const pager = node("div", undefined, "pager");
    list.append(pager);
    pagerInto(pager, pages, productionPage, (i) => {
      productionPage = i;
      draw();
    });
  }
  const delayedDraw=PlannerPerf.debounce(()=>{if(list.isConnected&&!dbBusy)draw();});
  q.oninput = () => {productionFilter.search=q.value;productionPage=0;delayedDraw();};
  draw();
}
function nextMaintenance(r) {
  return r.last && r.interval ? plusDays(r.last, r.interval) : r.due || "";
}
function sourceRecord(r) {
  return (r.sourceKind === "production" ? productionRecords : workRecords).find(
    (x) => x.id === r.source,
  );
}
function openProductionEditor(kind, record = null, source = null) {
  if (document.querySelector("dialog[open]")) return;
  const d = node("dialog");
  d.id = "productionEditor";
  const h = node("div", undefined, "bar");
  h.append(
    node("h2", record ? "Bearbeiten" : productionKinds[kind][0]),
    button("✕", () => d.close()),
  );
  d.append(h);
  const f = node("form"),
    fields = {},
    grid = node("div", undefined, "formgrid prod-editor-grid");
  const initial = record || {};
  function field(k, l, t, opts) {
    let c;
    const v =
      initial[k] ??
      (k === "title" && source
        ? source.title
        : k === "date"
          ? todayKey()
          : ["line", "station", "shift"].includes(k)
            ? source?.[k] || ""
            : k === "status"
              ? "open"
              : "");
    if (t === "select")
      c = prodSelect(
        opts.map((x) => (Array.isArray(x) ? x : [x, x])),
        v || (Array.isArray(opts[0]) ? opts[0][0] : opts[0]),
      );
    else if (t === "area") c = makeArea(v, 5000);
    else if (t === "number" || t === "integer") c = numInput(v, t === "integer");
    else c = makeInput(t, v, ({line:100,station:100,shift:40,owner:100})[k] || 180);
    c.dataset.label = l;
    if (
      ["title", "date"].includes(k) ||
      (kind === "oee" &&
        [
          "line",
          "shift",
          "planned",
          "down",
          "cycle",
          "total",
          "reject",
        ].includes(k))
    )
      c.required = true;
    if (k === "line") {
      c.setAttribute("list", "prodLineList");
      const dl = node("datalist");
      dl.id = "prodLineList";
      for (const x of prodLines()) dl.append(new Option(x));
      grid.append(dl);
    }
    fields[k] = c;
    const wrap = hubField(l, c);
    if (t === "area" || k === "title") wrap.classList.add("wide");
    grid.append(wrap);
  }
  for (const a of [
    ["title", "Titel", "text"],
    ["date", "Datum", "date"],
    ["line", "Anlage / Linie", "text"],
    ["station", "Modul / Station", "text"],
    ["shift", "Schicht", "text"],
    ["owner", "Verantwortlich", "text"],
    ["due", "Zieltermin", "date"],
    ["status", "Status", "select", Object.entries(statuses)],
  ])
    field(...a);
  for (const a of productionFields[kind]) field(...a);
  const photos=photoEditor(initial.photos);
  const err = node("p", undefined, "work-error");
  err.setAttribute("role", "alert");
  const footer = node("div", undefined, "footer tools");
  footer.append(button("Abbrechen", () => d.close()));
  const submit = node("button", "Speichern", "primary");
  submit.type = "submit";
  footer.append(submit);
  f.append(grid, photos.element, err, footer);
  compactProductionFields(grid,fields,kind);
  if(["fmea","spc","eightd","smed"].includes(kind)){
    const preview=node("div",undefined,"engineering-preview");
    const update=()=>{try{const r={kind};for(const [k,c] of Object.entries(fields))r[k]=c.dataset.num?readNum(c,c.dataset.label):c.value.trim();preview.textContent=engineeringText(r);if(kind==="spc")engineeringChart(preview,r);}catch(e){preview.textContent=e.message;}};
    grid.after(preview);f.addEventListener("input",PlannerPerf.debounce(update));update();
  }
  let maintenanceDone = false;
  f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      const r = {
        ...initial,
        photos:photos.value(),
        id: record?.id || uniqueId(),
        kind,
        updated: Date.now(),
        source: record?.source || source?.id || "",
        sourceKind:
          record?.sourceKind ||
          (source && Object.hasOwn(productionFields, source.kind)
            ? "production"
            : "fault"),
      };
      for (const [k, c] of Object.entries(fields))
        r[k] = c.dataset.num ? readNum(c, c.dataset.label) : c.value.trim();
      if (!r.title) throw Error("Titel erforderlich.");
      if (kind === "maintenance" && maintenanceDone && (!r.last || !r.interval || !r.result.trim())) throw Error("Durchführung benötigt Datum, Intervall und Befund.");
      if (kind === "maintenance" && maintenanceDone && r.last)
        r.history = [
          { date: r.last, note: r.result || "", by: r.owner || "" },
          ...(initial.history || []),
        ];
      if (
        kind === "oee" &&
        productionRecords.some(
          (x) =>
            x.kind === "oee" &&
            x.id !== r.id &&
            x.date === r.date &&
            x.line.toLowerCase() === r.line.toLowerCase() &&
            x.shift.toLowerCase() === r.shift.toLowerCase(),
        )
      )
        throw Error(
          "Für diese Anlage, Datum und Schicht existiert bereits ein OEE-Eintrag.",
        );
      await commitProduction(
        record
          ? productionRecords.map((x) => (x.id === r.id ? r : x))
          : [r, ...productionRecords],
      );
      d.close();
      openWorkTab(kind);
      if (
        kind === "oee" &&
        (r.date < plusDays(todayKey(), -29) || r.date > todayKey())
      ) {
        productionFilter.days = "all";
        renderExtra();
      }
      toast("Eintrag gespeichert.");
    } catch (e) {
      err.textContent = "Nicht gespeichert: " + e.message;
    }
  };
  d.append(f);
  if (record) {
    const options = node("div", undefined, "tools");
    if (record.source && sourceRecord(record))
      options.append(
        button("Quelle anzeigen", () => {
          const r = sourceRecord(record);
          d.close();
          setTimeout(
            () =>
              record.sourceKind === "production"
                ? openProductionEditor(r.kind, r)
                : openWorkEditor(r.kind, r),
            0,
          );
        }),
      );
    for (const k of ["analysis", "kvp", "experiment", "knowledge", "eightd", "fmea"].filter(
      (k) => k !== kind,
    ))
      options.append(
        button("→ " + productionKinds[k][0], () => {
          d.close();
          setTimeout(() => openProductionEditor(k, null, record), 0);
        }),
      );
    if (kind === "maintenance")
      options.append(
        button("Wartung heute durchgeführt", () => {
          // V5.2: Durchführung wird beim Speichern in die Wartungshistorie übernommen.
          maintenanceDone = true;
          fields.last.value = todayKey();
          if (fields.interval.value && +fields.interval.value > 0)
            fields.due.value = plusDays(todayKey(), +fields.interval.value);
          fields.status.value = "open";
          fields.result.focus();
          toast("Befund eintragen und speichern – wird in die Historie übernommen.");
        }),
      );
    options.append(
      button("Als Aufgabe übernehmen", () => {
        d.close();
        openEditor(null, record.due || record.date, record.title);
        $("taskNotes").value = [
          record.line,
          record.station,
          record.action,
          record.target,
        ]
          .filter(Boolean)
          .join("\n");
      }),
      button(
        "Löschen",
        async () => {
          if (
            !confirm(
              "Produktionseintrag löschen? Verknüpfungen bleiben als Hinweis erhalten.",
            )
          )
            return;
          try {
            await commitProduction(
              productionRecords.filter((x) => x.id !== record.id),
            );
            d.close();
            renderExtra();
            toast("Gelöscht.");
          } catch (e) {
            err.textContent = e.message;
          }
        },
        "danger",
      ),
    );
    d.append(editorActions(options,"Weitere Aktionen"));
  }
  if (kind === "maintenance" && record?.history?.length) {
    const h = node("details", undefined, "create-disclosure");
    h.append(node("summary", `Wartungshistorie · ${record.history.length} Durchführungen`));
    for (const x of record.history)
      h.append(
        node(
          "p",
          fmt(x.date) + (x.by ? " · " + x.by : "") + (x.note ? " – " + x.note : ""),
          "muted",
        ),
      );
    d.append(h);
  }
  d.addEventListener("close", () => d.remove(), { once: true });
  document.body.append(d);
  d.showModal();
}
// V5.2: CSV für Excel (Semikolon, Dezimalkomma, UTF-8 mit BOM).
function csvCell(v) {
  if (v === null || v === undefined) return "";
  let s =
    typeof v === "number"
      ? v.toLocaleString("de-DE", { useGrouping: false, maximumFractionDigits: 4 })
      : String(v);
  if (/^(?:[\s\uFEFF]*[=+\-@]|[\t\r\n])/.test(s) && typeof v !== "number") s = "'" + s; // Formel-Injektion verhindern
  return /[";\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function exportCsv(name, head, rows) {
  const text =
    "\ufeff" +
    [head, ...rows].map((r) => r.map(csvCell).join(";")).join("\r\n") +
    "\r\n";
  return download(name, text, "text/csv;charset=utf-8");
}
function renderOeeStats(panel, rows) {
  if (!rows.length) {
    panel.append(
      node(
        "p",
        "Noch keine OEE-Daten. Keine Schätzung aus Störungszeiten.",
        "muted",
      ),
    );
    return;
  }
  panel.append(
    button("OEE-Daten als CSV (Excel)", () =>
      exportCsv(
        "OEE_" + todayKey() + ".csv",
        ["Datum", "Anlage", "Schicht", "Planzeit (min)", "Stillstand (min)", "Ideale Zykluszeit (s)", "Gesamt (Stk)", "N.I.O. (Stk)", "Verfügbarkeit %", "Leistung %", "Qualität %", "OEE %"],
        rows
          .slice()
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((r) => {
            const v = oeeValues(r),
              p = (x) => (x === null ? null : Math.round(x * 1000) / 10);
            return [fmt(r.date), r.line, r.shift, r.planned, r.down, r.cycle, r.total, r.reject, p(v.a), p(v.p), p(v.q), p(v.o)];
          }),
      ),
    ),
  );
  const values = rows.map(oeeValues),
    sum = (k) => values.reduce((n, x) => n + x[k], 0),
    p = sum("planned"),
    run = sum("run"),
    ideal = sum("ideal");
  prodMetrics(panel, [
    ["OEE", pct(sum("goodIdeal") / p)],
    ["Verfügbarkeit", pct(run / p)],
    ["Leistung", pct(run ? ideal / run : null)],
    [
      "Qualität (idealzeitgewichtet)",
      pct(ideal ? sum("goodIdeal") / ideal : null),
    ],
  ]);
  panel.append(
    node(
      "p",
      "Gewichtet nach Produktions- und idealer Stückzeit. " +
        rows.length +
        " Schichtdatensätze.",
      "muted",
    ),
  );
  const groups = new Map();
  for (const r of rows) {
    const key =
        productionFilter.days === "365" || productionFilter.days === "all"
          ? r.date.slice(0, 7)
          : r.date,
      a = groups.get(key) || { p: 0, g: 0 };
    const v = oeeValues(r);
    a.p += v.planned;
    a.g += v.goodIdeal;
    groups.set(key, a);
  }
  const days = [...groups].sort(([a], [b]) => a.localeCompare(b));
  const chart = node("div", undefined, "prod-chart");
  chart.append(
    node(
      "h3",
      "OEE " +
        (productionFilter.days === "365" || productionFilter.days === "all"
          ? "Monatstrend"
          : "Tagestrend"),
    ),
  );
  for (const [k, v] of days.slice(-90)) {
    chart.append(
      prodBar(
        k.length === 7 ? k.slice(5) + "/" + k.slice(0, 4) : fmt(k),
        v.g / v.p,
        pct(v.g / v.p),
      ),
    );
  }
  if (days.length > 90)
    chart.append(
      node(
        "p",
        "Letzte 90 Zeitpunkte; Kennzahlen berücksichtigen den gesamten Filter.",
        "muted",
      ),
    );
  panel.append(chart);
}
function prodBar(label, ratio, detail) {
  const r = node("div", undefined, "prod-bar"),
    head = node("div", undefined, "bar");
  head.append(node("span", label), node("strong", detail));
  const track = node("div", undefined, "prod-track"),
    fill = node("div");
  fill.style.width = Math.max(0, Math.min(100, ratio * 100)) + "%";
  track.append(fill);
  r.append(head, track);
  return r;
}
function faultGroupParts(r, mode) {
  return mode === "category"
    ? [r.category || "Ohne Kategorie"]
    : mode === "line"
      ? [r.line || "Ohne Anlage"]
      : mode === "station"
        ? [r.line || "Ohne Anlage", r.station]
        : [r.line, r.station, r.title];
}
function faultGroups(rows, mode = "title") {
  const groups = new Map(),
    norm = (s) => (s || "").trim().toLocaleLowerCase("de").replace(/\s+/g, " ");
  for (const r of rows) {
    const parts = faultGroupParts(r, mode),
      key = parts.map(norm).join("\u001f");
    const g = groups.get(key) || {
      title: parts.filter(Boolean).join(" · "),
      count: 0,
      minutes: 0,
      known: 0,
      latest: r,
    };
    g.count++;
    if (r.minutes !== null) {
      g.minutes += r.minutes;
      g.known++;
    }
    if ((r.date + (r.time || "")) > (g.latest.date + (g.latest.time || ""))) g.latest = r;
    groups.set(key, g);
  }
  return [...groups.values()];
}
function renderPareto(panel) {
  prodFilterUI(panel, { metric: true });
  const matches = productionMatcher();
  const rows = workRecords.filter((r) => r.kind === "fault" && matches(r)),
    groups = faultGroups(rows, productionFilter.group),
    key = productionFilter.metric;
  groups.sort((a, b) => b[key] - a[key]);
  const total = groups.reduce((n, g) => n + g[key], 0),
    known = rows.filter((r) => r.minutes !== null).length;
  prodMetrics(panel, [
    ["Störungen", String(rows.length)],
    [
      "Stillstandsminuten (erfasst)",
      String(rows.reduce((n, r) => n + (r.minutes ?? 0), 0)),
    ],
    [
      "Ø erfasste Dauer",
      known
        ? (
            rows.reduce((n, r) => n + (r.minutes ?? 0), 0) / known
          ).toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " min"
        : "–",
      known + "/" + rows.length + " mit Dauer",
    ],
    [
      "Wiederholgruppen",
      productionFilter.group === "title"
        ? String(groups.filter((g) => g.count >= productionFilter.repeat).length)
        : "–",
    ],
  ]);
  panel.append(
    node(
      "p",
      ({ title: "Gruppierung nach Anlage, Station und gleichlautendem Titel.", category: "Gruppierung nach Fehlerkategorie (Fehlerkatalog im Störungseintrag).", line: "Gruppierung nach Anlage.", station: "Gruppierung nach Anlage und Station." })[productionFilter.group] + " Fehlende Zeiten zählen nicht als gemessener Nullstillstand; überlappende Meldungen können doppelt zählen.",
      "muted",
    ),
  );
  let cum = 0;
  for (const g of groups.slice(0, 20)) {
    // V5.1: A-Klasse = Gruppen, die zusammen die ersten 80 % ausmachen.
    const aClass = total > 0 && cum < 0.8 * total;
    cum += g[key];
    const c = node("article", undefined, "work-card");
    c.append(
      prodBar(
        g.title,
        total ? g[key] / total : 0,
        `${g[key]} ${key === "minutes" ? "min" : "×"}`,
      ),
      node(
        "small",
        `Kumuliert ${total ? pct(cum / total) : "–"} · ${g.count} Meldungen · ${g.known} mit Zeit`,
        "muted",
      ),
    );
    if (aClass) c.append(node("span", "A-Schwerpunkt (bis 80 %)", "tag"));
    if (productionFilter.group === "title" && g.count >= productionFilter.repeat)
      c.append(node("span", "Wiederholfehler-Kandidat", "tag high"));
    c.append(
      button("KVP aus Meldung anlegen", () =>
        openProductionEditor("kvp", null, g.latest),
      ),
    );
    panel.append(c);
  }
  if (!groups.length)
    panel.append(node("p", "Keine Störungen im Zeitraum.", "empty"));
  if (rows.length)
    panel.append(
      button("Störungen als CSV (Excel)", () =>
        exportCsv(
          "Stoerungen_" + todayKey() + ".csv",
          ["Datum", "Uhrzeit", "Schicht", "Anlage", "Station", "Kategorie", "Titel", "Stillstand (min)", "Ursache", "Maßnahme", "Status"],
          rows
            .slice()
            .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
            .map((r) => [fmt(r.date), r.time, r.shift, r.line, r.station, r.category, r.title, r.minutes, r.cause, r.action, statuses[r.status]]),
        ),
      ),
    );
  if (groups.length > 20)
    panel.append(
      node(
        "p",
        "Top 20 angezeigt; Gesamtwerte enthalten alle Gruppen.",
        "muted",
      ),
    );
}
function renderSavings(panel) {
  const g = node("div", undefined, "formgrid"),
    fields = {};
  for (const [k, l, v] of [
    ["before", "Stillstand vorher (min/Tag)", ""],
    ["after", "Stillstand nachher (min/Tag)", ""],
    ["days", "Produktionstage/Jahr", "250"],
    ["cost", "Maschinenkostensatz (€/h)", ""],
  ]) {
    const c = numInput(v);
    fields[k] = c;
    g.append(hubField(l, c));
  }
  const result = node("div");
  function calc() {
    result.replaceChildren();
    let v;
    try {
      v = Object.fromEntries(
        Object.entries(fields).map(([k, x]) => [k, readNum(x)]),
      );
    } catch (e) {
      v = null;
    }
    if (!v || Object.values(v).some((x) => x === null || x < 0)) {
      result.append(
        node("p", "Alle vier nichtnegativen Werte eingeben.", "muted"),
      );
      return;
    }
    const h = ((v.before - v.after) * v.days) / 60;
    prodMetrics(result, [
      [
        "Zeitgewinn / Jahr",
        h.toLocaleString("de-DE", { maximumFractionDigits: 1 }) + " h",
      ],
      [
        "Rechnerisches Potenzial / Jahr",
        (h * v.cost).toLocaleString("de-DE", {
          style: "currency",
          currency: "EUR",
        }),
      ],
    ]);
  }
  Object.values(fields).forEach((c) => (c.oninput = calc));
  panel.append(
    g,
    result,
    node(
      "p",
      "Kalkulatorischer Nutzen, keine garantierte Kosteneinsparung. Negative Werte bedeuten Mehrverlust.",
      "muted",
    ),
  );
  calc();
}

/* V5.9: bounded, local JPEG attachments. Stored in the parent row, so backups,
   revision checks and deletes are atomic without a schema migration. */
const PHOTO_MAX=3, PHOTO_BYTES=250*1024, PHOTO_SOURCE_MAX=20*1024*1024;
function cleanPhotos(raw){
  if(raw==null)return [];
  if(!Array.isArray(raw)||raw.length>PHOTO_MAX)throw Error('Maximal drei Bilder je Eintrag.');
  const ids=new Set();
  return raw.map(x=>{
    const prefix='data:image/jpeg;base64,';
    if(!x||typeof x.id!=='string'||!x.id.trim()||x.id.length>180||ids.has(x.id)||typeof x.caption!=='string'||x.caption.length>180||typeof x.data!=='string'||!x.data.startsWith(prefix)||x.data.length>prefix.length+4*Math.ceil(PHOTO_BYTES/3))throw Error('Ungültiger Bildanhang.');
    const encoded=x.data.slice(prefix.length);
    if(!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)||encoded.length%4!==0)throw Error('Ungültige Bildkodierung.');
    let bytes;try{bytes=atob(encoded);}catch(e){throw Error('Ungültige Bildkodierung.');}
    if(bytes.length>PHOTO_BYTES||bytes.length<4||bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216||bytes.charCodeAt(bytes.length-2)!==255||bytes.charCodeAt(bytes.length-1)!==217||btoa(bytes)!==encoded)throw Error('Ungültiges oder zu großes JPEG.');
    ids.add(x.id);return {id:x.id,caption:x.caption,data:x.data};
  });
}
function photoProperty(raw){const photos=cleanPhotos(raw);return photos.length?{photos}:{};}
async function compressPhoto(file){
  if(!file||file.size<1||file.size>PHOTO_SOURCE_MAX)throw Error('Bilddatei darf höchstens 20 MB groß sein.');
  if(file.type&&!file.type.startsWith('image/'))throw Error('Bitte eine Bilddatei auswählen.');
  // SVG and other active formats are not accepted; never insert source bytes into DOM.
  const header=new Uint8Array(await file.slice(0,16).arrayBuffer());
  const jpeg=header[0]===255&&header[1]===216;
  const png=header[0]===137&&header[1]===80&&header[2]===78&&header[3]===71;
  const webp=String.fromCharCode(...header.slice(0,4))==='RIFF'&&String.fromCharCode(...header.slice(8,12))==='WEBP';
  const heif=String.fromCharCode(...header.slice(4,8))==='ftyp'&&/^(heic|heix|hevc|hevx|mif1|msf1|avif|avis)$/.test(String.fromCharCode(...header.slice(8,12)));
  if(!jpeg&&!png&&!webp&&!heif)throw Error('Unterstützt: JPEG, PNG, WebP sowie HEIF/AVIF, falls der Browser sie lesen kann.');
  const url=URL.createObjectURL(file), img=new Image();
  try{
    await new Promise((ok,fail)=>{img.onload=ok;img.onerror=()=>fail(Error('Bild nicht lesbar. Bitte als JPEG oder PNG auswählen.'));img.src=url;});
    if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>50000000)throw Error('Bildauflösung zu groß (maximal 50 Megapixel).');
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    if(!ctx)throw Error('Bildverarbeitung nicht verfügbar.');
    try{
      for(const edge of [1600,1280,1024,800]){
        const scale=Math.min(1,edge/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
        ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        for(const q of [.85,.72,.60]){
          const data=canvas.toDataURL('image/jpeg',q);
          if(data.startsWith('data:image/jpeg;base64,')&&atob(data.split(',')[1]).length<=PHOTO_BYTES)return cleanPhotos([{id:uniqueId(),caption:'',data}])[0];
        }
      }
      throw Error('Bild zu detailreich. Bitte einen kleineren Bildausschnitt verwenden.');
    }finally{canvas.width=canvas.height=1;}
  }finally{URL.revokeObjectURL(url);}
}
function photoEditor(initial){
  let photos=cleanPhotos(initial),pending=false;
  const element=node('details',undefined,'photo-editor create-disclosure'), summary=node('summary'), body=node('div',undefined,'photo-body');
  const info=node('p','Bis zu 3 Bilder · komprimierte JPEG-Kopie (max. 250 KB je Bild). Original separat aufbewahren. Änderungen werden erst mit Speichern übernommen.','muted');
  const input=node('input');input.type='file';input.accept='image/*';input.multiple=true;input.hidden=true;input.setAttribute('aria-label','Bilddateien auswählen');
  const add=button('+ Bild hinzufügen',()=>input.click(),'photo-add');
  const status=node('p',undefined,'photo-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const list=node('div',undefined,'photo-list');
  function draw(){
    summary.textContent='Bilddokumentation · '+photos.length+'/'+PHOTO_MAX;
    add.disabled=pending||photos.length>=PHOTO_MAX;list.replaceChildren();
    for(const photo of photos){
      const card=node('div',undefined,'photo-card');
      const img=node('img');img.src=photo.data;img.alt=photo.caption||'Bildanhang';img.loading='lazy';img.className='photo-preview';
      const toggle=button('Vergrößern',()=>{const enlarged=img.classList.toggle('expanded');toggle.textContent=enlarged?'Verkleinern':'Vergrößern';},'photo-zoom');
      const caption=makeInput('text',photo.caption,180);caption.placeholder='Bildbeschreibung, z. B. Vorher / Nachher';caption.addEventListener('input',()=>{photo.caption=caption.value;img.alt=photo.caption||'Bildanhang';});
      const remove=button('Entfernen',()=>{if(pending)return;photos=photos.filter(x=>x.id!==photo.id);draw();},'photo-remove');
      card.append(img,hubField('Bildbeschreibung',caption));
      const actions=node('div',undefined,'photo-actions');actions.append(toggle,remove);card.append(actions);list.append(card);
    }
  }
  input.onchange=async()=>{
    if(pending)return;
    const files=[...input.files];input.value='';if(!files.length)return;
    if(files.length+photos.length>PHOTO_MAX){status.textContent='Maximal drei Bilder. Bitte weniger Bilder auswählen.';return;}
    pending=true;add.disabled=true;status.textContent='Bilder werden lokal verarbeitet …';
    try{const result=[];for(const file of files)result.push(await compressPhoto(file));photos.push(...result);status.textContent='Bilder hinzugefügt. Eintrag speichern.';}
    catch(e){status.textContent='Nicht hinzugefügt: '+e.message;}
    finally{pending=false;draw();}
  };
  body.append(info,input,add,status,list);element.append(summary,body);draw();
  return {element,value(){if(pending)throw Error('Bildverarbeitung läuft noch. Bitte danach speichern.');return cleanPhotos(photos);}};
}
function editorActions(content,title){const d=node('details',undefined,'editor-actions create-disclosure');d.append(node('summary',title),content);return d;}
function compactProductionFields(grid,fields,kind){
  // Keep the main capture fields visible and group later process phases.
  const groups={
    kvp:[['Ursache & Maßnahmen',['cause','immediate','action']],['Wirksamkeit & Standardisierung',['before','after','unit','result','standard']]],
    analysis:[['5-Why – Ursachenfragen',['why1','why2','why3','why4','why5']],['6M – Einflussfaktoren',['m0','m1','m2','m3','m4','m5']]],
    fmea:[['Maßnahmen & Neubewertung',['action','result','severityAfter','occurrenceAfter','detectionAfter']]],
    eightd:[['D4–D6 · Ursachen & Korrekturmaßnahmen',['cause','d5','action']],['D7–D8 · Standardisierung & Abschluss',['d7','result']]],
    smed:[['Maßnahmen & Wirksamkeit',['action','result']]],
    experiment:[['Versuchsauswertung & Freigabe',['sample','reject','result','rollback','approval','approver']]],
  };
  function section(title,keys){
    const details=node('details',undefined,'editor-meta create-disclosure wide'), inner=node('div',undefined,'formgrid prod-editor-grid');
    details.append(node('summary',title),inner);
    const wraps=keys.map(k=>fields[k]?.closest('.field')).filter(Boolean);
    if(!wraps.length)return;
    grid.insertBefore(details,wraps[0]);
    for(const wrap of wraps)inner.append(wrap);
  }
  section('Weitere Angaben (Schicht, Verantwortlich, Termin)',kind==='oee'?['owner','due']:['shift','owner','due']);
  for(const [title,keys] of groups[kind]||[])section(title,keys);
  grid.closest('form')?.addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true;},true);
}
