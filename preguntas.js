/* =========================================================
   BANCO — Unidad II: Coloides y sus propiedades (Edafología II)
   mc = del documento (documento.js)
   un = nivel universitario: causas y razonamiento
   ag = como agrónomo: casos de campo
   co = apacha el concepto: definición → término
   vf = verdadero / falso
   Los id no deben cambiar: el progreso guardado depende de ellos.
   Para agregar preguntas, ponlas al FINAL de cada lista.
   ========================================================= */
const TEMAS = {
  s1: { nombre: "Concepto y tipos", color: "#0284c7" },
  s2: { nombre: "Propiedades", color: "#7c3aed" },
  s3: { nombre: "Origen de las cargas", color: "#dc2626" },
  s4: { nombre: "Minerales de arcilla", color: "#c2570c" },
  s5: { nombre: "CIC", color: "#2563eb" }
};
const TIPOS = { mc: "Del documento", un: "Nivel universitario", ag: "Como agrónomo", co: "Apacha el concepto", vf: "Verdadero / Falso" };
const FTE = d => d === 17 ? "Versión anterior de la presentación, diapositiva 17" : "Presentación, diapositiva " + d;
const BANCO = DOC.map(d => ({ id: d.n, n: d.n, tema: "s" + d.s, tipo: "mc", pregunta: d.q, opciones: d.o, correcta: d.c, explicacion: d.e, fuente: FTE(d.d) }));

/* [sección, pregunta, correcta, [distractores], explicación] */
const UNIV = [
[1, "¿Por qué la arena, aunque abunde en un suelo, no se considera su fracción más activa?", "Expone poca superficie y casi no tiene carga", ["Se disuelve por completo en la solución del suelo", "Tiene demasiada carga negativa y repele las raíces", "Está formada solamente por materia orgánica"], "La actividad depende de la superficie y la carga: la arena tiene 1 a 5 meq/100 g de CIC."],
[2, "Si el diámetro de una partícula se reduce 100 veces, ¿qué pasa con su superficie específica según la tabla de Baver?", "Aumenta unas 100 veces", ["Aumenta unas 10 veces", "Disminuye unas 100 veces", "Aumenta unas 10,000 veces"], "Es inversamente proporcional al diámetro: de 0.01 cm a 0.0001 cm pasa de 314.16 a 31,416 cm²/g."],
[2, "¿Cuántas veces más superficie por gramo tiene la arcilla coloidal que la arena gruesa?", "10,000 veces", ["100 veces", "1,000 veces", "10 veces"], "314,160 ÷ 31.42 ≈ 10,000."],
[2, "Los coloides están floculados cuando las partículas…", "se agrupan entre sí", ["se separan y quedan suspendidas", "se disuelven en el agua", "pierden toda su carga"], "Flocular es agruparse y dispersar es separarse. El Ca²⁺ favorece la floculación y el Na⁺, la dispersión."],
[3, "En un tetraedro, un Al³⁺ ocupa el lugar de un Si⁴⁺. ¿Qué carga queda?", "Una negativa", ["Una positiva", "Dos negativas", "Ninguna"], "Entra un ion con una carga positiva menos (+3 en vez de +4), así que queda −1 sin compensar."],
[3, "En un octaedro, un Mg²⁺ ocupa el lugar de un Al³⁺. ¿Qué tipo de carga se genera?", "Negativa permanente", ["Negativa variable", "Positiva permanente", "Positiva variable"], "Es sustitución isomórfica: queda −1 y forma parte de la estructura, sin depender del pH."],
[3, "Si se encala un suelo rico en humus y óxidos, ¿qué se espera de su carga negativa variable?", "Que aumente al subir el pH", ["Que disminuya al subir el pH", "Que no cambie, porque es estructural", "Que pase a ser carga permanente"], "Al subir el pH se disocian más H⁺ de los grupos funcionales y quedan más sitios negativos."],
[3, "¿Por qué la carga permanente no cambia al encalar?", "Porque nace dentro de la estructura del mineral", ["Porque nace de los grupos COOH del humus", "Porque la cal solo actúa sobre la arena", "Porque depende de la humedad del suelo"], "La sustitución isomórfica ocurre en el interior del cristal, no en grupos que ganen o pierdan H⁺."],
[3, "En la gráfica de carga contra pH, ¿qué ocurre en el punto donde la curva cruza el cero?", "Las cargas positivas y negativas se igualan", ["El suelo pierde todos sus coloides", "El suelo alcanza siempre un pH de 7", "Solo quedan cargas permanentes activas"], "Es el punto de carga neta cero. Por encima de ese pH domina la carga negativa; por debajo, la positiva."],
[4, "¿Por qué los minerales 1:1 casi no se expanden?", "Sus capas quedan unidas con fuerza por puentes de hidrógeno", ["Tienen brucita entre todas sus capas", "Contienen demasiada materia orgánica", "Sus láminas de octaedros se repelen entre sí"], "Los OH de una capa se unen a los oxígenos de la siguiente y el agua no entra con facilidad."],
[4, "¿Qué relación hay entre la expansión y la alta CIC de la montmorillonita?", "Al expandirse, también se usa la superficie interna", ["Al expandirse, el mineral pierde sus cargas negativas", "Al expandirse, se transforma en caolinita", "No se relacionan, porque su CIC viene del humus"], "Al abrirse, los cationes también llegan a la superficie entre capas."],
[4, "Las cloritas tienen alta sustitución isomórfica, pero baja CIC. ¿Por qué?", "La brucita positiva compensa y ocupa el espacio entre capas", ["La brucita negativa repele a todos los cationes", "Sus cargas son solo variables y dependen del humus", "Son amorfas y no tienen láminas definidas"], "La lámina positiva neutraliza buena parte de la carga negativa y evita la expansión."],
[4, "Un suelo dominado por caolinita y óxidos de Fe tiene una CIC que…", "cambia bastante con el pH", ["es alta y constante", "no depende del pH", "supera a la del humus"], "En ambos domina la carga variable."],
[4, "¿Cuántas láminas en total tiene la unidad de un mineral 2:1:1?", "Cuatro", ["Tres", "Dos", "Cinco"], "Dos de tetraedros y dos de octaedros; una de estas es la brucita."],
[5, "¿Por qué el rango de CIC de las arcillas es tan amplio (10 a 100)?", "Porque depende del tipo de mineral", ["Porque depende del color del suelo", "Porque todas las arcillas son iguales", "Porque se mide solo en suelos secos"], "Una caolinita (1:1) está en la parte baja y una montmorillonita (2:1), en la parte alta."],
[5, "Dos suelos tienen 40 % de arcilla y la misma materia orgánica, pero uno triplica la CIC del otro. ¿Cuál es la causa más probable?", "El tipo de arcilla es distinto", ["El color de los suelos es distinto", "Uno contiene más aire que el otro", "Uno está a mayor altitud"], "Con la misma cantidad de arcilla y humus, la diferencia más probable es la mineralogía: 1:1 o 2:1."],
[5, "¿Por qué el nitrato (NO₃⁻) se lava con más facilidad que el amonio (NH₄⁺)?", "Las cargas negativas del coloide no lo retienen", ["Es demasiado pesado para quedarse en los poros", "Se fija dentro de las láminas de arcilla 2:1", "Las cargas positivas del humus lo expulsan"], "El NH₄⁺ es catión y queda retenido en la CIC; el NO₃⁻ es anión."],
];
const AGRO = [
[4, "En la época seca, un terreno se agrieta con fisuras anchas y al mojarse se hincha. ¿Qué arcilla sospecha?", "Montmorillonita (2:1)", ["Caolinita (1:1)", "Clorita (2:1:1)", "Óxidos de hierro"], "Hincharse y contraerse es típico de arcillas 2:1 expansibles."],
[4, "Un suelo rojo, muy meteorizado, tiene 55 % de arcilla y CIC de apenas 8 meq/100 g. ¿Qué arcilla domina probablemente?", "Caolinita con óxidos de Fe y Al", ["Montmorillonita con humus", "Vermiculita con illita", "Montmorillonita con vermiculita"], "Mucha arcilla con poca CIC apunta a 1:1 y óxidos."],
[4, "Un suelo derivado de ceniza volcánica reciente tiene un coloide no cristalino. ¿Cuál es?", "Alófano", ["Illita", "Clorita", "Serpentinita"], "El alófano es silicatado no cristalino, común en suelos de ceniza volcánica (Andisoles)."],
[5, "Un suelo arenoso tiene CIC de 3 meq/100 g. ¿Cómo conviene aplicar el K?", "Fraccionado en varias dosis", ["Todo en una sola dosis a la siembra", "Solo una vez cada cinco años", "Nunca, porque la arena ya lo aporta"], "Con tan poca carga negativa el K⁺ se retiene poco y se lava."],
[5, "¿Qué práctica aumenta la CIC de un suelo arenoso de forma viable a mediano plazo?", "Incorporar materia orgánica", ["Agregar más arena", "Quemar los rastrojos", "Regar con más frecuencia"], "El humus tiene de 100 a 300 meq/100 g, la CIC más alta de la tabla."],
[5, "Un agricultor quema los rastrojos cada año. ¿Qué efecto espera a largo plazo sobre los coloides?", "Menos humus y menor CIC", ["Más humus y mayor CIC", "Más arcilla 2:1 y mayor CIC", "Ningún efecto sobre la CIC"], "Pierde la fuente de humus, el coloide con mayor CIC."],
[5, "Suelo A: CIC 4. Suelo B: CIC 35 meq/100 g. ¿Cuál retiene mejor el NH₄⁺ de un fertilizante?", "El B, por tener más cargas negativas", ["El A, por tener menos cargas negativas", "Los dos igual, porque depende del riego", "Ninguno, porque el NH₄⁺ es un anión"], "El NH₄⁺ es catión y la CIC mide las cargas negativas que lo retienen."],
[3, "Un suelo con óxidos y humus tiene pH 4.9 y CIC baja. Además de corregir la acidez, ¿qué gana al encalar?", "Más carga negativa variable", ["Más carga permanente", "Más arcilla 2:1", "Más superficie de arena"], "Al subir el pH se disocian los H⁺ de los grupos funcionales y sube la CIC."],
[2, "Tras regar con agua rica en sodio, el suelo forma costra y se encharca. ¿Qué pasó con los coloides?", "Se dispersaron", ["Se flocularon", "Se disolvieron", "Se volvieron orgánicos"], "El Na⁺ dispersa las arcillas, que tapan los poros."],
[2, "Quiere formar buena estructura en un suelo arcilloso. ¿Qué estado de los coloides le conviene?", "Floculado", ["Disperso", "Disuelto", "Compactado"], "Las partículas agrupadas son el primer paso para formar agregados."],
[1, "Un suelo tiene 90 % de arena y 0.5 % de materia orgánica. ¿Qué diagnóstico general hace?", "Pocos coloides y baja retención de nutrientes", ["Muchos coloides y alta retención de nutrientes", "Muchos coloides orgánicos y alta expansión", "Pocos coloides y alta retención de nutrientes"], "Faltan arcilla y humus, que son la fracción más activa."]
];
/* [sección, definición, correcta, [distractores], explicación, diapositiva] */
const CONCEPTO = [
[1, "Partículas del suelo menores de 1 micrómetro que forman su fracción más activa.", "Coloides", ["Arenas", "Agregados", "Gravas"], "Definición de Besoain (1985).", 2],
[1, "Coloide orgánico del suelo.", "Humus", ["Caolinita", "Alófano", "Brucita"], "Es el único coloide orgánico de la presentación.", 3],
[1, "Coloides formados por arcillas y óxidos de hierro y aluminio.", "Inorgánicos", ["Orgánicos", "Solubles", "Húmicos"], "Los orgánicos corresponden al humus.", 3],
[2, "Área que exponen las partículas por cada gramo de material; aumenta cuando son más pequeñas.", "Superficie específica", ["Densidad aparente", "Porosidad", "Plasticidad"], "La arcilla coloidal llega a 314,160 cm²/g.", 5],
[2, "Propiedad que permite moldear el material húmedo sin que se rompa.", "Plasticidad", ["Floculación", "Dispersión", "Solubilidad"], "Es una propiedad de los coloides.", 4],
[2, "Proceso en que las partículas coloidales se separan y quedan en suspensión.", "Dispersión", ["Floculación", "Fijación", "Meteorización"], "Es lo contrario de la floculación.", 4],
[2, "Proceso en que las partículas coloidales se agrupan.", "Floculación", ["Dispersión", "Sustitución isomórfica", "Disociación"], "Es lo contrario de la dispersión.", 4],
[2, "Forma irregular de un coloide, sin estructura definida.", "Amorfa", ["Laminar", "Esférica", "Cristalina"], "La presentación usa «amorfas» para las formas irregulares.", 4],
[3, "Reemplazo del catión central de tetraedros u octaedros por otro de tamaño similar.", "Sustitución isomórfica", ["Intercambio catiónico", "Mineralización", "Floculación"], "Origina las cargas permanentes.", 6],
[3, "Cargas que se desarrollan por sustitución isomórfica.", "Cargas permanentes", ["Cargas variables", "Cargas solubles", "Cargas orgánicas"], "No dependen del pH.", 6],
[3, "Cargas que dependen del pH y se deben a la disociación del H.", "Cargas variables", ["Cargas permanentes", "Cargas fijadas", "Cargas estructurales"], "Se dan en la materia orgánica y en óxidos e hidróxidos de Fe y Al.", 7],
[4, "Arcilla de silicato laminar no cristalina.", "Alófano", ["Illita", "Haloisita", "Clorita"], "La presentación la escribe «alófono».", 8],
[4, "Coloides sin sílice formados por hierro y aluminio.", "Arcillas no silicatadas", ["Minerales 1:1", "Minerales 2:1", "Coloides orgánicos"], "Son los óxidos de hierro y aluminio.", 8],
[4, "Mineral con una lámina de tetraedros unida a una de octaedros.", "Mineral 1:1", ["Mineral 2:1", "Mineral 2:1:1", "Alófano"], "Ejemplo: caolinita.", 9],
[4, "Mineral con una lámina de octaedros intercalada entre dos de tetraedros.", "Mineral 2:1", ["Mineral 1:1", "Mineral 2:1:1", "Óxido de hierro"], "Ejemplo: montmorillonita.", 11],
[4, "Mineral con dos láminas de tetraedros y dos de octaedros, una de ellas de brucita.", "Mineral 2:1:1", ["Mineral 2:1", "Mineral 1:1", "Alófano"], "Ejemplo: cloritas.", 13],
[4, "Lámina de hidróxido de magnesio cargada positivamente.", "Brucita", ["Caolinita", "Humus", "Illita"], "Su fórmula es Mg₃(OH)₆.", 13],
[4, "Mineral 1:1 que comparte grupo con la haloisita y la serpentinita.", "Caolinita", ["Montmorillonita", "Vermiculita", "Clorita"], "Tiene baja CIC y baja expansión.", 10],
[4, "Mineral 2:1 muy expansible que comparte grupo con la vermiculita y la illita.", "Montmorillonita", ["Caolinita", "Haloisita", "Clorita"], "Tiene alta CIC y alta expansión.", 12],
[4, "Ejemplo de mineral 2:1:1, con cargas permanentes y variables.", "Cloritas", ["Illita", "Caolinita", "Vermiculita"], "La brucita les quita expansibilidad.", 14],
[4, "Unidad estructural de los filosilicatos con silicio en el centro y oxígenos en sus cuatro vértices.", "Tetraedro", ["Octaedro", "Brucita", "Micela"], "En los diagramas aparece con Si⁴⁺ al centro y O²⁻ alrededor.", 8],
[4, "Unidad estructural de los filosilicatos que suele tener aluminio en el centro.", "Octaedro", ["Tetraedro", "Humus", "Alófano"], "En el diagrama aparece con Al³⁺ al centro.", 3],
[5, "Medida de la cantidad de cargas negativas del suelo.", "CIC", ["pH", "Superficie específica", "Conductividad eléctrica"], "Definición de Cepeda (1991).", 15],
[5, "Unidad en que se expresa la CIC.", "meq/100 g", ["mg/L", "g/cm³", "dS/m"], "Miliequivalentes por cada 100 gramos.", 15],
[5, "Iones con carga positiva que retiene el coloide, como Ca²⁺, Mg²⁺ y K⁺.", "Cationes", ["Aniones", "Hidroxilos", "Nitratos"], "Los atraen las cargas negativas.", 15],
[5, "Material con CIC de 100 a 300 meq/100 g.", "Humus", ["Arcilla", "Limo", "Arena"], "Es la CIC más alta de la tabla.", 17],
[5, "Material con CIC de 1 a 5 meq/100 g.", "Arena", ["Limo", "Arcilla", "Humus"], "Es la CIC más baja de la tabla.", 17],
];
/* [sección, afirmación, 1 = verdadero / 0 = falso, explicación, diapositiva] */
const VF = [
[1, "Los coloides miden menos de 1 micrómetro.", 1, "Equivale a menos de 0.001 mm.", 2],
[1, "Los coloides son la fracción menos activa del suelo.", 0, "Son la fracción más activa.", 2],
[1, "El humus es un coloide inorgánico.", 0, "El humus es orgánico.", 3],
[1, "Los óxidos de hierro y aluminio son coloides inorgánicos.", 1, "Van en el mismo grupo que las arcillas.", 3],
[2, "Los coloides tienen una superficie específica baja.", 0, "La tienen alta.", 4],
[2, "Los coloides pueden ser laminares, esféricos o amorfos.", 1, "Amorfo equivale a irregular.", 4],
[2, "Los coloides tienen mayor tendencia a generar cargas positivas.", 0, "Su mayor tendencia es a cargas negativas.", 4],
[2, "La arcilla coloidal tiene más superficie específica que el limo.", 1, "314,160 contra 1,570.80 cm²/g.", 5],
[2, "La partícula de humus tiene grupos COO⁻ que adsorben cationes.", 1, "Así aparece en el diagrama de Leiva (2014).", 5],
[3, "Las cargas permanentes dependen del pH.", 0, "Las que dependen del pH son las variables.", 6],
[3, "La sustitución isomórfica ocurre entre cationes de tamaño similar.", 1, "Por eso caben en el mismo lugar.", 6],
[3, "Para que se genere carga, el catión que entra debe tener menor carga que el que sale.", 1, "Si las cargas fueran iguales no quedaría carga libre.", 6],
[3, "Las cargas variables se deben a la disociación del H de los grupos funcionales.", 1, "Ocurre en materia orgánica y en óxidos e hidróxidos de Fe y Al.", 7],
[3, "La materia orgánica solo tiene cargas permanentes.", 0, "Sus cargas son variables.", 7],
[4, "El alófano es una arcilla cristalina.", 0, "Es silicatada, pero no cristalina.", 8],
[4, "Los óxidos de hierro y aluminio son arcillas no silicatadas.", 1, "Es el tercer grupo de la clasificación.", 8],
[4, "Los minerales 1:1 tienen alta CIC.", 0, "Tienen baja CIC.", 10],
[4, "Los minerales 1:1 tienen alta capacidad de generar cargas variables.", 1, "Y baja de generar cargas permanentes.", 10],
[4, "La caolinita es un mineral 2:1.", 0, "Es 1:1.", 10],
[4, "En los minerales 2:1 la lámina de octaedros queda entre dos de tetraedros.", 1, "Por eso se llama 2:1.", 11],
[4, "Los minerales 2:1 tienden a fijar elementos.", 1, "Solo se menciona para este grupo.", 12],
[4, "La haloisita es ejemplo de mineral 2:1.", 0, "Es 1:1. Los 2:1 son montmorillonita, vermiculita e illita.", 12],
[4, "La brucita aumenta la expansión de los minerales 2:1:1.", 0, "Se la quita.", 13],
[4, "Las cloritas tienen cargas permanentes y variables.", 1, "Es característico de los 2:1:1.", 14],
[4, "Según la presentación, los minerales 1:1 tienen baja capacidad de infiltración.", 1, "Así aparece en la diapositiva; revisa la nota en el resumen de minerales.", 10],
[5, "La CIC mide la cantidad de cargas negativas del suelo.", 1, "Definición de Cepeda (1991).", 15],
[5, "La CIC retiene principalmente aniones como el nitrato.", 0, "Retiene cationes.", 15],
[5, "Las arcillas tienen mayor CIC que el humus.", 0, "Humus: 100 a 300. Arcillas: 10 a 100 meq/100 g.", 17],
[5, "El pH influye en la CIC por los grupos funcionales de la materia orgánica.", 1, "Es una de las tres propiedades que la determinan.", 16],
[5, "Los limos tienen una CIC de 5 a 15 meq/100 g.", 1, "Dato de la tabla.", 17],
];
const agrega = (base, tipo, lista, fte) => lista.forEach(([s, q, ok, mal, e, d], i) => {
  const { o, c } = colocar(i * 5 + base, ok, mal);
  BANCO.push({ id: base + i + 1, n: i + 1, tema: "s" + s, tipo, pregunta: q, opciones: o, correcta: c, explicacion: e, fuente: d ? FTE(d) : fte });
});
agrega(200, "un", UNIV, "Razonamiento a partir de la presentación");
agrega(300, "ag", AGRO, "Caso aplicado con conceptos de la presentación");
agrega(400, "co", CONCEPTO);
VF.forEach(([s, t, v, e, d], i) => BANCO.push({ id: 501 + i, n: i + 1, tema: "s" + s, tipo: "vf", pregunta: t, opciones: ["Verdadero", "Falso"], correcta: v ? 0 : 1, explicacion: e, fuente: FTE(d) }));
