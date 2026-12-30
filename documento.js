/* =========================================================
   PREGUNTAS DEL DOCUMENTO — Unidad II: Coloides y sus propiedades
   Siguen el orden de la presentación.
   Formato: [sección, pregunta, correcta, [distractores], explicación, diapositiva]
   La posición A-D de la correcta la asigna colocar(), siempre igual para cada número.
   ========================================================= */
const SECCIONES = [
  "Concepto y tipos de coloides",
  "Propiedades de los coloides",
  "Origen de las cargas",
  "Clasificación y minerales de arcilla",
  "Capacidad de intercambio catiónico (CIC)"
];
const PATRON = [1, 3, 0, 2, 3, 1, 2, 0, 2, 0, 3, 1, 0, 2, 1, 3];
const colocar = (n, ok, mal) => { const c = PATRON[n % PATRON.length], o = mal.slice(); o.splice(c, 0, ok); return { o, c }; };

const DOC_RAW = [
/* ---------- 1. Concepto y tipos ---------- */
[1, "¿Cómo se definen los coloides del suelo?", "Partículas con un tamaño inferior a 1 micrómetro", ["Partículas con un tamaño entre 2 y 50 micrómetros", "Fragmentos de roca con un tamaño mayor de 2 mm", "Granos de arena con un tamaño inferior a 1 mm"], "Son las partículas menores de 1 micrómetro, es decir, menores de 0.001 mm (Besoain, 1985).", 2],
[1, "¿A cuántos milímetros equivale el límite de tamaño de un coloide?", "0.001 mm", ["0.01 mm", "0.1 mm", "0.0001 mm"], "1 micrómetro equivale a 0.001 mm.", 2],
[1, "Por sus propiedades químicas y físicas, los coloides representan…", "la fracción más activa del suelo", ["la fracción más gruesa del suelo", "la fracción más inerte del suelo", "la fracción más pesada del suelo"], "Sus propiedades químicas y físicas los convierten en la fracción más activa del suelo.", 2],
[1, "¿A qué autor se atribuye la definición de coloides de la presentación?", "Besoain, E. (1985)", ["Jaramillo, J. (2002)", "Cepeda, J. (1991)", "Brady y Weil (2008)"], "La definición cita a Besoain (1985). Jaramillo se cita en cargas y minerales, y Cepeda en la CIC.", 2],
[1, "¿Cuáles son los dos grandes tipos de coloides del suelo?", "Inorgánicos y orgánicos", ["Solubles e insolubles", "Ácidos y alcalinos", "Primarios y secundarios"], "Los inorgánicos son arcillas y óxidos; el orgánico es el humus.", 3],
[1, "¿Cuál de estos es un coloide orgánico?", "Humus", ["Caolinita", "Óxido de hierro", "Óxido de aluminio"], "El humus es el coloide orgánico. Los otros tres son inorgánicos.", 3],
[1, "¿Qué grupo contiene únicamente coloides inorgánicos?", "Arcillas, óxidos de hierro y óxidos de aluminio", ["Humus, arcillas y óxidos de aluminio", "Arcillas, humus y óxidos de hierro", "Humus, raíces y microorganismos del suelo"], "En cuanto aparece el humus, el grupo ya incluye un coloide orgánico.", 3],
/* ---------- 2. Propiedades ---------- */
[2, "¿Qué formas pueden tener los coloides?", "Laminares, esféricas e irregulares", ["Cúbicas, piramidales y prismáticas", "Solamente laminares", "Granulares, columnares y masivas"], "Las irregulares también se llaman amorfas.", 4],
[2, "¿Cómo es la superficie específica de los coloides?", "Alta", ["Baja", "Nula", "Igual a la de la arena"], "Al ser tan pequeños exponen mucha superficie por gramo.", 4],
[2, "¿Qué tipo de carga tienden a generar más los coloides?", "Negativa", ["Positiva", "Neutra", "Ninguna, son inertes"], "La mayor tendencia es a generar cargas negativas, y por eso retienen cationes.", 4],
[2, "Además de la plasticidad, ¿qué par de propiedades poseen los coloides?", "Dispersión y floculación", ["Evaporación y condensación", "Combustión y sublimación", "Fusión y solidificación"], "La presentación menciona plasticidad, dispersión y floculación.", 4],
[2, "Según la tabla de Baver (1956), ¿qué superficie específica tiene la arcilla coloidal?", "314,160 cm²/g", ["31,416 cm²/g", "1,570.80 cm²/g", "31.42 cm²/g"], "Diámetro de 0.00001 cm: 314,160 cm²/g, la mayor de la tabla.", 5],
[2, "Según la tabla de Baver (1956), ¿qué superficie específica tiene el limo?", "1,570.80 cm²/g", ["314.16 cm²/g", "31,416 cm²/g", "314,160 cm²/g"], "El limo tiene un diámetro de 0.002 cm y 1,570.80 cm²/g.", 5],
[2, "Cuando disminuye el diámetro de la partícula, la superficie específica…", "aumenta", ["disminuye", "no cambia", "se vuelve cero"], "En la tabla, cada vez que el diámetro baja 10 veces, la superficie sube 10 veces.", 5],
[2, "En el diagrama de la partícula de humus, ¿qué grupos aportan las cargas negativas?", "COO⁻ y O⁻", ["Ca²⁺ y Mg²⁺", "Si⁴⁺ y Al³⁺", "NO₃⁻ y SO₄²⁻"], "Los grupos COO⁻ y O⁻ retienen cationes como Ca²⁺, Mg²⁺, K⁺, NH₄⁺, H⁺ y Na⁺.", 5],
/* ---------- 3. Cargas ---------- */
[3, "¿Cuáles son los dos tipos de carga de los coloides según su origen?", "Permanentes y variables", ["Solubles y fijadas", "Internas y externas", "Fuertes y débiles"], "Las permanentes vienen de la sustitución isomórfica; las variables dependen del pH.", 6],
[3, "¿Qué proceso origina las cargas permanentes?", "La sustitución isomórfica", ["La disociación del H⁺", "La floculación", "La lixiviación de bases"], "Consiste en reemplazar el catión central del tetraedro u octaedro por otro de tamaño similar.", 6],
[3, "En la sustitución isomórfica, ¿qué se reemplaza?", "El catión central de tetraedros y octaedros", ["Los oxígenos de las láminas de tetraedros", "Los cationes de la solución del suelo", "Los grupos funcionales de la materia orgánica"], "Se cambia el catión central de las unidades básicas de los filosilicatos.", 6],
[3, "¿Qué característica debe compartir el catión que sustituye con el reemplazado?", "Un tamaño similar", ["Un color similar", "Una solubilidad similar", "Un origen orgánico"], "«Isomórfica» significa misma forma: cabe en el mismo lugar porque su tamaño es parecido.", 6],
[3, "¿Cuándo se genera carga en una sustitución isomórfica?", "Cuando el ion que entra tiene menor carga", ["Cuando el ion que entra tiene igual carga", "Cuando el ion que entra es mucho más grande", "Cuando el pH del suelo llega a 7"], "Si entra un ion de menor carga queda carga negativa sin compensar.", 6],
[3, "¿De qué dependen las cargas variables?", "Del pH del medio", ["De la profundidad del suelo", "Del color del mineral", "De la sustitución isomórfica"], "Se desarrollan cuando cambian las condiciones del medio, principalmente el pH.", 7],
[3, "¿A qué se deben principalmente las cargas variables?", "A la disociación del H de los grupos funcionales", ["Al reemplazo del Si⁴⁺ dentro de los tetraedros", "A la fijación de potasio entre las láminas", "A la evaporación de la solución del suelo"], "Ocurre en los grupos funcionales de la materia orgánica y en óxidos e hidróxidos de Fe y Al.", 7],
[3, "¿Qué materiales desarrollan cargas variables, según la presentación?", "Materia orgánica y óxidos de Fe y Al", ["Arena gruesa y fragmentos de cuarzo", "Solo las montmorillonitas y vermiculitas", "Carbonatos de calcio y sales de sodio"], "Se citan la materia orgánica y los óxidos e hidróxidos de Fe y Al (Jaramillo, 2002).", 7],
/* ---------- 4. Clasificación y minerales ---------- */
[4, "¿En cuántos tipos se clasifican los coloides según su naturaleza silicatada y cristalina?", "Tres", ["Dos", "Cuatro", "Cinco"], "Silicato laminar cristalinas, silicato laminar no cristalinas y arcillas no silicatadas.", 8],
[4, "¿Qué coloide es ejemplo de arcilla de silicato laminar no cristalina?", "Alófano", ["Caolinita", "Montmorillonita", "Óxido de hierro"], "El alófano (la presentación escribe «alófono») no es cristalino.", 8],
[4, "¿Cuáles son las arcillas no silicatadas?", "Los óxidos de hierro y aluminio", ["La caolinita y la haloisita", "La illita y la vermiculita", "El alófano y la clorita"], "No tienen sílice en su estructura: son óxidos de hierro y aluminio.", 8],
[4, "¿Cómo está formado un mineral 1:1?", "Una lámina de tetraedros y una de octaedros", ["Dos láminas de tetraedros y una de octaedros", "Dos láminas de tetraedros y dos de octaedros", "Una lámina de brucita y una de humus"], "Las dos láminas comparten los oxígenos de los tetraedros.", 9],
[4, "¿Qué comparten las láminas de un mineral 1:1?", "Los oxígenos de los tetraedros", ["Los cationes intercambiables", "Las moléculas de agua", "Una lámina de brucita"], "Ese oxígeno compartido une la lámina de tetraedros con la de octaedros.", 9],
[4, "¿Cuál es una característica de los minerales 1:1?", "Baja CIC y baja expansión", ["Alta CIC y alta expansión", "Alta CIC y baja expansión", "Baja CIC y alta expansión"], "En los 1:1 casi todo es bajo, excepto la capacidad de generar cargas variables.", 10],
[4, "¿Qué tipo de carga tienen alta capacidad de generar los minerales 1:1?", "Variables", ["Permanentes", "Permanentes y variables por igual", "Ninguna"], "Los 1:1 tienen alta capacidad de cargas variables y baja de permanentes.", 10],
[4, "¿Qué grupo reúne ejemplos de minerales 1:1?", "Caolinita, serpentinita y haloisita", ["Montmorillonita, vermiculita e illita", "Cloritas, illita y caolinita", "Haloisita, vermiculita y alófano"], "Son los tres ejemplos que da la presentación.", 10],
[4, "¿Cómo está formado un mineral 2:1?", "Dos láminas de tetraedros con una de octaedros en medio", ["Dos láminas de octaedros con una de tetraedros en medio", "Una lámina de tetraedros unida a una de octaedros", "Dos láminas de tetraedros separadas por humus"], "La lámina de octaedros queda intercalada entre las dos de tetraedros.", 11],
[4, "¿Cuál es una característica de los minerales 2:1 según la presentación?", "Alta capacidad de generar cargas permanentes", ["Alta capacidad de generar cargas variables", "Baja capacidad de intercambio catiónico", "Baja capacidad de expansión"], "Los 2:1 tienen alta CIC, alta expansión y cargas permanentes.", 12],
[4, "¿Qué minerales tienden a fijar elementos?", "Los 2:1", ["Los 1:1", "Las cloritas", "Los óxidos de hierro"], "Es una característica que la presentación solo menciona para los 2:1.", 12],
[4, "¿Qué grupo reúne ejemplos de minerales 2:1?", "Montmorillonita, vermiculita e illita", ["Caolinita, serpentinita y haloisita", "Clorita, caolinita y alófano", "Haloisita, illita y clorita"], "Son los tres ejemplos que da la presentación.", 12],
[4, "¿Qué lámina distingue a los minerales 2:1:1?", "Una lámina de brucita", ["Una lámina de humus", "Una lámina de cuarzo", "Una lámina de calcita"], "La lámina externa de octaedros generalmente es de brucita.", 13],
[4, "¿Cuál es la fórmula de la brucita en la presentación?", "Mg₃(OH)₆", ["Al₂(OH)₆", "Fe₂O₃", "CaCO₃"], "La brucita es hidróxido de magnesio: [Mg₃(OH)₆].", 13],
[4, "¿Qué carga tiene la lámina de brucita?", "Positiva", ["Negativa", "Neutra", "Variable, solo a pH mayor de 9"], "La presentación indica que la lámina de brucita está cargada positivamente.", 13],
[4, "¿Qué efecto tiene la brucita en los minerales 2:1:1?", "Les quita expansibilidad y reduce su actividad", ["Les da expansibilidad y aumenta su actividad", "Aumenta su CIC por encima de los 2:1", "Los convierte en coloides orgánicos"], "Aunque tienen alta sustitución isomórfica, esa capa reduce su actividad.", 13],
[4, "¿Qué cargas poseen los minerales 2:1:1?", "Permanentes y variables", ["Solo permanentes", "Solo variables", "Ninguna"], "La presentación indica que poseen ambos tipos.", 14],
[4, "¿Cuál es el ejemplo de mineral 2:1:1?", "Cloritas", ["Illita", "Haloisita", "Caolinita"], "Las cloritas son el único ejemplo de 2:1:1 de la presentación.", 14],
/* ---------- 5. CIC ---------- */
[5, "¿Cómo se define la CIC?", "Medida de la cantidad de cargas negativas del suelo", ["Medida de la cantidad de cargas positivas del suelo", "Medida de la cantidad de agua que retiene el suelo", "Medida de la concentración de H⁺ en la solución"], "Definición de Cepeda (1991).", 15],
[5, "¿En qué unidades se expresa la CIC?", "Miliequivalentes por 100 g", ["Miligramos por litro", "Gramos por centímetro cúbico", "Kilogramos por hectárea"], "Se expresa en meq/100 g de suelo.", 15],
[5, "¿Qué iones tienden a ser retenidos en la CIC?", "Ca²⁺, Mg²⁺, K⁺ y Na⁺", ["NO₃⁻, SO₄²⁻ y Cl⁻", "PO₄³⁻, NO₃⁻ y OH⁻", "Solamente OH⁻ y HCO₃⁻"], "También H⁺, Al³⁺ y NH₄⁺. Todos son cationes, atraídos por cargas negativas.", 15],
[5, "¿Qué propiedades determinan la CIC de un suelo?", "Tipo de arcilla, materia orgánica y pH", ["Color, pendiente y profundidad", "Temperatura, lluvia y altitud", "Densidad, pedregosidad y drenaje"], "La presentación cita composición mineralógica de las arcillas, materia orgánica y pH.", 16],
[5, "¿Qué rango de CIC tienen las arenas?", "1 a 5 meq/100 g", ["5 a 15 meq/100 g", "10 a 100 meq/100 g", "100 a 300 meq/100 g"], "Es el valor más bajo de la tabla.", 17],
[5, "¿Qué rango de CIC tienen los limos?", "5 a 15 meq/100 g", ["1 a 5 meq/100 g", "10 a 100 meq/100 g", "100 a 300 meq/100 g"], "Queda entre las arenas y las arcillas.", 17],
[5, "¿Qué rango de CIC tienen las arcillas?", "10 a 100 meq/100 g", ["1 a 5 meq/100 g", "5 a 15 meq/100 g", "100 a 300 meq/100 g"], "El rango es amplio porque depende del tipo de arcilla.", 17],
[5, "¿Qué material tiene la CIC más alta de la tabla?", "Humus, con 100 a 300 meq/100 g", ["Arcillas, con 100 a 300 meq/100 g", "Limos, con 100 a 300 meq/100 g", "Humus, con 10 a 100 meq/100 g"], "El humus supera incluso a las arcillas.", 17]
];
const DOC = DOC_RAW.map(([s, q, ok, mal, e, d], i) => { const n = i + 1, { o, c } = colocar(n, ok, mal); return { n, s, q, o, c, e, d }; });
