/* Diagramas, laboratorio visual y resúmenes por sección */
/* ---------- Dibujo de láminas: T = tetraedros, O = octaedros, B = brucita ---------- */
const ARCILLAS = {
  "1:1": { capas: "TO", nombre: "Mineral 1:1", ej: "Caolinita, serpentinita y haloisita", expande: 0.08, estructura: "Una lámina de tetraedros unida a una de octaedros. Comparten los oxígenos de los tetraedros.",
    r: { cic: ["Baja", 1], exp: ["Baja", 1], varr: ["Alta", 3], per: ["Baja", 1], inf: ["Baja", 1] } },
  "2:1": { capas: "TOT", nombre: "Mineral 2:1", ej: "Montmorillonita, vermiculita e illita", expande: 1, estructura: "Dos láminas de tetraedros con una de octaedros intercalada entre ellas. Tienden a fijar elementos.",
    r: { cic: ["Alta", 3], exp: ["Alta", 3], varr: ["Baja", 1], per: ["Alta", 3], inf: ["Alta", 3] } },
  "2:1:1": { capas: "TOT", brucita: true, nombre: "Mineral 2:1:1", ej: "Cloritas", expande: 0, estructura: "Dos láminas de tetraedros y dos de octaedros. La octaédrica externa es de brucita, Mg₃(OH)₆, con carga positiva.",
    r: { cic: ["Baja", 1], exp: ["Baja", 1], varr: ["Sí posee", 2], per: ["Sí posee", 2], inf: ["Baja", 1] } }
};
const PROPS = { cic: "CIC", exp: "Expansión", varr: "Cargas variables", per: "Cargas permanentes", inf: "Infiltración" };
function lamina(t, y) {
  const n = 9, w = 30, x0 = 16; let s = "";
  if (t === "T" || t === "t") for (let i = 0; i < n; i++) { const x = x0 + i * w; s += t === "T" ? `<path d="M${x} ${y + 26}h${w}l-${w / 2}-26z"/>` : `<path d="M${x} ${y}h${w}l-${w / 2} 26z"/>`; }
  else for (let i = 0; i < n; i++) { const x = x0 + i * w; s += `<path d="M${x + 7} ${y}h16l7 13-7 13h-16l-7-13z"/>`; }
  const f = { T: "var(--tet)", t: "var(--tet)", O: "var(--oct)", B: "var(--bru)" }[t];
  return `<g fill="${f}" stroke="var(--surface)" stroke-width="1.5" stroke-linejoin="round">${s}</g>`;
}
/* agua: 0 a 1 */
function dibujaArcilla(k, agua) {
  const A = ARCILLAS[k], H = 26, orden = A.capas === "TO" ? ["T", "O"] : ["T", "O", "t"];
  const esp = A.brucita ? 36 : 16 + 58 * agua * A.expande;
  let y = 14, s = "", rot = "";
  const alto = orden.length * H;
  const etiqueta = (yy, t, c) => `<text x="300" y="${yy + 18}" font-size="14" font-weight="600" fill="${c || "var(--text)"}">${t}</text>`;
  for (let u = 0; u < 2; u++) {
    orden.forEach((t, i) => { s += lamina(t, y + i * H); if (!u) rot += etiqueta(y + i * H, t === "O" ? "Octaedros" : "Tetraedros"); });
    y += alto;
    if (!u) {
      if (A.brucita) { s += lamina("B", y + 5); rot += etiqueta(y + 5, "Brucita (+)", "var(--bru-t)"); }
      else {
        const m = y + esp / 2;
        if (A.expande === 1) {
          ["Ca²⁺", "Mg²⁺", "K⁺", "Na⁺"].forEach((c, i) => { const cx = 46 + i * 68; s += esp > 40 ? `<circle cx="${cx}" cy="${m}" r="15" fill="var(--cat)"/><text x="${cx}" y="${m + 4}" font-size="11" font-weight="700" fill="var(--on)" text-anchor="middle">${c}</text>` : `<circle cx="${cx}" cy="${m}" r="5" fill="var(--cat)"/>`; });
          if (esp > 52) for (let i = 0; i < 3; i++) s += `<circle cx="${80 + i * 68}" cy="${m + (i % 2 ? 8 : -8)}" r="6" fill="none" stroke="var(--cat)" stroke-width="2"/>`;
          rot += etiqueta(m - 13, esp > 40 ? "Agua y cationes" : "Cationes", "var(--cat)");
        } else { for (let i = 0; i < 9; i++) s += `<path d="M${31 + i * 30} ${y + 2}V${y + esp - 2}" stroke="var(--muted)" stroke-width="2" stroke-dasharray="3 3"/>`; rot += etiqueta(m - 13, "Puentes de H", "var(--muted)"); }
      }
      y += esp;
    }
  }
  return `<svg viewBox="0 0 420 252" role="img" aria-label="${A.nombre}: ${A.estructura}">${s}${rot}</svg>`;
}

/* ---------- CIC (diapositiva 17) ---------- */
const CIC_T = [["Arenas", 1, 5, "#c99a2e"], ["Limos", 5, 15, "#7b8794"], ["Arcillas", 10, 100, "#c2570c"], ["Humus", 100, 300, "#5b3a29"]];
const CIC_FIG = `<div class="cicbars">${CIC_T.map(([n, a, b, c]) => `<div><b>${n}</b><div class="cicb"><span style="left:${a / 3}%;width:${(b - a) / 3}%;background:${c}"></span></div><i>${a}–${b}</i></div>`).join("")}<p class="mut">meq/100 g, en escala de 0 a 300</p></div>`;

const RESUMENES = {
s1: `<h2>Los coloides son la parte más pequeña y más activa del suelo</h2>
<p>Un <b>coloide</b> es una partícula del suelo <b>menor de 1 micrómetro (0.001 mm)</b>. Por sus propiedades químicas y físicas es la fracción más activa del suelo (Besoain, 1985).</p>
<div class="compare"><div class="k"><b>Inorgánicos</b><p>Arcillas, óxidos de hierro, óxidos de aluminio, etc.</p></div><div class="l"><b>Orgánicos</b><p>Humus.</p></div></div>
<div class="key"><b>Para no olvidarlo:</b> 1 micrómetro = 0.001 mm = 0.0001 cm. La tabla de superficie específica usa centímetros.</div>`,
s2: `<h2>Al ser tan pequeños, exponen muchísima superficie</h2>
<table><tr><th>Propiedad</th><th>En los coloides</th></tr><tr><td><b>Tamaño</b></td><td>Menor de 1 micrómetro</td></tr><tr><td><b>Forma</b></td><td>Laminar, esférica o irregular (amorfa)</td></tr><tr><td><b>Superficie específica</b></td><td>Alta</td></tr><tr><td><b>Carga</b></td><td>Mayor tendencia a cargas negativas</td></tr><tr><td><b>Comportamiento</b></td><td>Plasticidad, dispersión y floculación</td></tr></table>
<h3>Superficie específica según el tamaño (Baver, 1956)</h3>
<table class="num"><tr><th>Partícula</th><th>Diámetro (cm)</th><th>Superficie (cm²/g)</th></tr><tr><td>Arena gruesa</td><td>0.1</td><td>31.42</td></tr><tr><td>Arena fina</td><td>0.01</td><td>314.16</td></tr><tr><td>Limo</td><td>0.002</td><td>1,570.80</td></tr><tr><td>Arcilla</td><td>0.0001</td><td>31,416.00</td></tr><tr><td><b>Arcilla coloidal</b></td><td>0.00001</td><td><b>314,160.00</b></td></tr></table>
<div class="key"><b>Regla:</b> si el diámetro baja 10 veces, la superficie específica sube 10 veces.</div>
<div class="compare"><div class="k"><b>Floculación</b><p>Las partículas se agrupan. Favorece la estructura.</p></div><div class="l"><b>Dispersión</b><p>Las partículas se separan y tapan los poros.</p></div></div>
<p>El <b>humus</b> tiene grupos <b>COO⁻</b> y <b>O⁻</b> que adsorben Ca²⁺, Mg²⁺, K⁺, NH₄⁺, H⁺ y Na⁺.</p>`,
s3: `<h2>Las cargas nacen del mineral o del pH</h2>
<table class="stack"><thead><tr><th></th><th>Permanentes</th><th>Variables</th></tr></thead><tbody><tr><td><b>Origen</b></td><td>Sustitución isomórfica</td><td>Disociación del H de grupos funcionales</td></tr><tr><td><b>¿Depende del pH?</b></td><td>No</td><td>Sí</td></tr><tr><td><b>Dónde</b></td><td>Tetraedros y octaedros de los filosilicatos</td><td>Materia orgánica, óxidos e hidróxidos de Fe y Al</td></tr><tr><td><b>Mineral típico</b></td><td>2:1</td><td>1:1</td></tr></tbody></table>
<h3>Sustitución isomórfica, paso a paso</h3>
<ol><li>El catión central de un tetraedro u octaedro se reemplaza por otro de <b>tamaño similar</b>.</li><li>Si el que entra tiene <b>menor carga</b>, queda carga negativa sin compensar.</li><li>Ejemplos: Al³⁺ por Si⁴⁺ en el tetraedro, o Mg²⁺ por Al³⁺ en el octaedro. En ambos queda −1.</li></ol>
<div class="key"><b>Carga y pH:</b> al subir el pH se disocian más H⁺ y aumenta la carga negativa variable. Al bajar el pH, disminuye. El pH en que la carga neta es cero se llama punto de carga cero.</div>`,
s4: `<h2>El número dice cuántas láminas tiene el mineral</h2>
<p>Según su naturaleza silicatada y cristalina, los coloides son de <b>tres tipos</b> (Jaramillo, 2002):</p>
<ol><li><b>Silicato laminar cristalinas:</b> 1:1, 2:1 y 2:1:1.</li><li><b>Silicato laminar no cristalinas:</b> alófano.</li><li><b>No silicatadas:</b> óxidos de hierro y aluminio.</li></ol>
<div class="tres">${Object.keys(ARCILLAS).map(k => `<figure>${dibujaArcilla(k, .7)}<figcaption><b>${k}</b> ${ARCILLAS[k].ej}</figcaption></figure>`).join("")}</div>
<h3>Cuadro comparativo</h3>
<table><thead><tr><th>Característica</th><th>1:1</th><th>2:1</th><th>2:1:1</th></tr></thead><tbody>${Object.entries(PROPS).map(([p, l]) => `<tr><td><b>${l}</b></td>${Object.values(ARCILLAS).map(a => `<td>${a.r[p][0]}</td>`).join("")}</tr>`).join("")}<tr><td><b>Fija elementos</b></td><td>—</td><td>Sí</td><td>—</td></tr></tbody></table>
<div class="key"><b>Truco:</b> en el 1:1 todo es bajo, menos las cargas variables. En el 2:1 todo es alto, menos las cargas variables. En el 2:1:1 todo es bajo, y tiene los dos tipos de carga.</div>
<h3>Brucita: la lámina que cierra al 2:1:1</h3>
<p>Es Mg₃(OH)₆, trioctaédrica y con carga <b>positiva</b>. Quita la expansión y reduce la actividad, aunque el mineral tenga alta sustitución isomórfica.</p>
<div class="ojo"><b>Tres puntos que otros textos explican distinto</b><p>En el examen responde como la presentación. Si quieres, consúltalo con tu catedrático.</p><ul><li><b>Infiltración:</b> la presentación la pone alta en 2:1 y baja en 1:1. Otros textos indican que las arcillas expansibles, ya húmedas, se hinchan y la reducen; secas, el agua entra rápido por las grietas.</li><li><b>Illita:</b> es 2:1, pero casi no se expande, porque el K⁺ mantiene unidas sus capas.</li><li><b>Brucita:</b> la presentación dice que el Al³⁺ fue reemplazado por Mg²⁺. La carga positiva se explica al revés: entra Al³⁺ en el lugar de Mg²⁺.</li></ul></div>`,
s5: `<h2>La CIC mide cuántos cationes puede retener el suelo</h2>
<p>Es la <b>medida de la cantidad de cargas negativas del suelo</b>. Se expresa en <b>meq/100 g</b> (Cepeda, 1991).</p>
<p>Cationes que predominan: <b>Ca²⁺, Mg²⁺, K⁺, Na⁺, H⁺, Al³⁺ y NH₄⁺</b>.</p>
<h3>El humus tiene la CIC más alta</h3>${CIC_FIG}<p class="mut">Estos rangos salen de la versión anterior de la presentación, no de la que subiste ahora.</p>
<h3>¿Qué determina la CIC?</h3>
<ul><li><b>Composición mineralógica de las arcillas:</b> un 2:1 aporta más que un 1:1.</li><li><b>Materia orgánica:</b> más humus, más CIC.</li><li><b>pH:</b> cambia la carga de los grupos funcionales de la materia orgánica.</li></ul>
<div class="key"><b>No lo confundas:</b> la CIC retiene <b>cationes</b>. El nitrato (NO₃⁻) es un anión y se lava con facilidad.</div>`
};
