// ═══════════════════════════════════════════════════════════════
//  MISIÓN SECRETA — lógica de la app
//  Las misiones están en misiones.js y los colores en temas.js.
//  Normalmente no hace falta tocar este archivo.
// ═══════════════════════════════════════════════════════════════


// ── Misiones por número ──────────────────────────────────────────
const POR_NUMERO = {};
for (const mision of MISIONES) {
  if (POR_NUMERO[mision.numero]) console.warn("Número repetido en misiones.js:", mision.numero);
  if (!TIPOS[mision.tipo]) console.warn("Tipo desconocido en misiones.js:", mision.tipo, mision.numero);
  POR_NUMERO[mision.numero] = mision;
}


// ── Datos guardados en el teléfono ───────────────────────────────
// Todo se guarda en el navegador del teléfono, nunca en internet.
const CLAVE = "mision-secreta-v1";

const POR_DEFECTO = {
  version: 2,
  saltos: 0,           // cuántas veces se pidió "otra" (cambia la misión)
  revelada: null,      // clave del momento en que se reveló la misión actual
  cumplidas: [],       // [{ numero, dia }], la más nueva primero
  tema: TEMA_INICIAL,
  ocultarAlAbrir: true,
  mostrarEstadisticas: true,
  tiposApagados: [],
  elegida: null,       // { clave, numero }: la misión que tocó ahora
  vistas: [],          // últimas misiones mostradas, para no repetirlas
  semilla: 0,          // hace que el orden sea distinto en cada teléfono
};

let datos = cargar();

function cargar() {
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CLAVE) || "{}"); } catch (e) {}
  return migrar(guardado);
}

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (e) {}
}

// Convierte los datos de la versión anterior (sin perder progreso).
function migrar(g) {
  if (!g.v && !g.version) return { ...POR_DEFECTO, semilla: nuevaSemilla() };
  if (g.version === 2) return { ...POR_DEFECTO, ...g };
  const letras = { e: "espia", o: "observacion", p: "palabras", a: "actuacion", k: "amabilidad", d: "desafio", c: "creativo", s: "sentidos", m: "musica", l: "larga", x: "exploracion", f: "fotografo", h: "coleccionista", t: "detective", z: "cocina", q: "tiempo", g: "gratitud", v: "movimiento", i: "idiomas", u: "aprender", y: "memoria", b: "dibujo", r: "artes", n: "ciencia", j: "historia" };
  const llave = g.shown ? g.shown : null;
  return {
    ...POR_DEFECTO,
    saltos: g.skip || 0,
    revelada: llave,
    cumplidas: (g.done || []).map(c => ({ numero: c.id + 1, dia: c.day })),
    tema: TEMAS[g.theme] ? g.theme : TEMA_INICIAL,
    ocultarAlAbrir: g.hideOnOpen !== false,
    mostrarEstadisticas: g.showStats !== false,
    tiposApagados: (g.off || []).map(l => letras[l]).filter(Boolean),
    elegida: g.pick ? { clave: g.pick.k, numero: g.pick.id + 1 } : null,
    vistas: (g.seen || []).map(id => id + 1),
    semilla: g.salt || nuevaSemilla(),
  };
}

function nuevaSemilla() { return Math.floor(Math.random() * 1e9); }


// ── Elegir la misión ─────────────────────────────────────────────
// Número de día (cambia a medianoche, hora del teléfono).
function hoy() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}

// La misión actual depende del día y de cuántas veces pediste "otra".
function claveActual() { return hoy() + ":" + datos.saltos; }

function numeroAlAzar() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0];
}

function elegirNueva() {
  const activas = MISIONES.filter(m => !datos.tiposApagados.includes(m.tipo));
  const grupo = activas.length ? activas : MISIONES;
  // Evita repetir las cumplidas hace poco y las vistas recién.
  const cuantasEvitar = Math.min(60, Math.floor(grupo.length * 0.6));
  const recientes = new Set([...datos.cumplidas.slice(0, cuantasEvitar).map(c => c.numero), ...datos.vistas]);
  let opciones = grupo.filter(m => !recientes.has(m.numero));
  if (!opciones.length) opciones = grupo;
  return opciones[(numeroAlAzar() ^ datos.semilla) % opciones.length].numero;
}

function misionActual() {
  const e = datos.elegida;
  const sigueValida = e && e.clave === claveActual() && POR_NUMERO[e.numero] && !datos.tiposApagados.includes(POR_NUMERO[e.numero].tipo);
  if (sigueValida) return POR_NUMERO[e.numero];
  const numero = elegirNueva();
  datos.elegida = { clave: claveActual(), numero };
  datos.vistas = [numero, ...datos.vistas.filter(n => n !== numero)].slice(0, 15);
  guardar();
  return POR_NUMERO[numero];
}

const estaRevelada = () => datos.revelada === claveActual();
const estaCumplida = mision => datos.cumplidas.some(c => c.dia === hoy() && c.numero === mision.numero);

// Días seguidos con al menos una misión cumplida.
function racha() {
  const dias = new Set(datos.cumplidas.map(c => c.dia));
  let dia = hoy();
  if (!dias.has(dia)) dia--;
  let n = 0;
  while (dias.has(dia)) { n++; dia--; }
  return n;
}


// ── Dibujar la pantalla ──────────────────────────────────────────
const $ = id => document.getElementById(id);

function crear(etiqueta, texto, clase) {
  const el = document.createElement(etiqueta);
  if (texto != null) el.textContent = texto;
  if (clase) el.className = clase;
  return el;
}

function aplicarTema() {
  const tema = TEMAS[datos.tema] || TEMAS[TEMA_INICIAL];
  for (const nombre in tema) document.documentElement.style.setProperty("--" + nombre, tema[nombre]);
  document.querySelector("meta[name=theme-color]").content = tema.fondo;
}

// animacion: nada, "entra" (el contenido aparece) o "salto" (al cumplir)
function dibujar(animacion) {
  aplicarTema();
  const mision = misionActual();
  const revelada = estaRevelada();
  const cumplida = estaCumplida(mision);

  $("etiqueta").textContent = cumplida ? "Cumplida ✓" : "Nº " + mision.numero;

  const caja = $("caja");
  caja.textContent = "";
  if (revelada) {
    caja.append(crear("div", TIPOS[mision.tipo] || "", "tipo"), crear("p", mision.texto, "mision"));
  } else {
    caja.append(crear("p", "Clasificada", "clasificada"));
    for (const ancho of [100, 80, 93, 55, 88, 62]) {
      const barra = crear("div", null, "barra");
      barra.style.width = ancho + "%";
      caja.append(barra);
    }
  }

  caja.classList.remove("borrando", "entra");
  if (animacion) { void caja.offsetWidth; caja.classList.add("entra"); }
  if (animacion === "salto") { const et = $("etiqueta"); et.classList.remove("salto"); void et.offsetWidth; et.classList.add("salto"); }

  $("botonPrincipal").textContent = !revelada ? "Revelar" : cumplida ? "Nueva misión" : "Cumplida";
  $("botonOcultar").style.visibility = revelada ? "visible" : "hidden";

  const r = racha();
  $("estadisticas").textContent = datos.mostrarEstadisticas
    ? "Cumplidas: " + datos.cumplidas.length + " · racha: " + r + (r === 1 ? " día" : " días")
    : "";
}


// ── Botones principales ──────────────────────────────────────────
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ocupado = false;

$("botonPrincipal").onclick = () => {
  if (ocupado) return;
  const mision = misionActual();
  if (!estaRevelada()) {
    // Revelar: primero se borran las barras, después aparece la misión.
    datos.revelada = claveActual();
    guardar();
    if (sinMovimiento) return dibujar("entra");
    ocupado = true;
    $("caja").classList.add("borrando");
    setTimeout(() => { ocupado = false; dibujar("entra"); }, 380);
  } else if (!estaCumplida(mision)) {
    datos.cumplidas.unshift({ numero: mision.numero, dia: hoy() });
    guardar();
    dibujar("salto");
  } else {
    pedirOtra();
  }
};

function pedirOtra() {
  datos.saltos++;
  datos.revelada = null;
  guardar();
  dibujar("entra");
}

$("botonOtra").onclick = pedirOtra;
$("botonOcultar").onclick = () => { datos.revelada = null; guardar(); dibujar("entra"); };


// ── Paneles (ajustes, cumplidas, exportar, importar) ─────────────
function abrirPanel(construir) {
  const hoja = $("hoja");
  hoja.textContent = "";
  construir(hoja);
  const cerrar = crear("button", "Cerrar", "secundario");
  cerrar.onclick = cerrarPanel;
  hoja.append(cerrar);
  $("panel").classList.add("abierto");
}

function cerrarPanel() {
  $("panel").classList.remove("abierto");
  dibujar();
}

$("panel").onclick = e => { if (e.target.id === "panel") cerrarPanel(); };

$("botonAjustes").onclick = () => abrirPanel(hoja => {
  hoja.append(crear("h2", "Ajustes"), crear("div", "Tema"));

  const temas = crear("div", null, "opciones");
  for (const nombre of Object.keys(TEMAS)) {
    const b = crear("button", nombre, "opcion");
    b.setAttribute("aria-pressed", datos.tema === nombre);
    b.onclick = () => {
      datos.tema = nombre;
      guardar();
      aplicarTema();
      temas.querySelectorAll(".opcion").forEach(x => x.setAttribute("aria-pressed", x.textContent === nombre));
    };
    temas.append(b);
  }
  hoja.append(temas);

  const interruptor = (texto, propiedad) => {
    const fila = crear("label", null, "fila");
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.checked = datos[propiedad];
    casilla.onchange = () => { datos[propiedad] = casilla.checked; guardar(); };
    fila.append(crear("span", texto), casilla);
    hoja.append(fila);
  };
  interruptor("Ocultar la misión al abrir", "ocultarAlAbrir");
  interruptor("Mostrar contador y racha", "mostrarEstadisticas");

  hoja.append(crear("div", "Tipos activos"));
  const tipos = crear("div", null, "opciones");
  for (const [clave, nombre] of Object.entries(TIPOS)) {
    const b = crear("button", nombre, "opcion");
    b.setAttribute("aria-pressed", !datos.tiposApagados.includes(clave));
    b.onclick = () => {
      const apagado = datos.tiposApagados.includes(clave);
      if (!apagado && datos.tiposApagados.length >= Object.keys(TIPOS).length - 1) return; // al menos uno activo
      datos.tiposApagados = apagado ? datos.tiposApagados.filter(x => x !== clave) : [...datos.tiposApagados, clave];
      b.setAttribute("aria-pressed", apagado);
      guardar();
    };
    tipos.append(b);
  }
  hoja.append(tipos);
});

$("botonCumplidas").onclick = () => abrirPanel(hoja => {
  hoja.append(crear("h2", "Cumplidas (" + datos.cumplidas.length + ")"));
  if (!datos.cumplidas.length) { hoja.append(crear("p", "Aún ninguna.")); return; }
  const lista = crear("ul");
  for (const c of datos.cumplidas) {
    const fecha = new Date(c.dia * 864e5);
    const texto = POR_NUMERO[c.numero] ? POR_NUMERO[c.numero].texto : "Misión " + c.numero;
    lista.append(crear("li", texto + " · " + fecha.getUTCDate() + "/" + (fecha.getUTCMonth() + 1)));
  }
  hoja.append(lista);
});

$("botonExportar").onclick = () => abrirPanel(hoja => {
  const copia = { app: "mision-secreta", ...datos, cumplidas: datos.cumplidas.map(c => ({ ...c, texto: POR_NUMERO[c.numero]?.texto })) };
  const texto = JSON.stringify(copia);
  hoja.append(crear("h2", "Exportar"), crear("p", "Copia esto y guárdalo en un lugar seguro."));
  const area = crear("textarea");
  area.value = texto;
  area.readOnly = true;
  const copiar = crear("button", "Copiar", "principal");
  copiar.onclick = async () => {
    try { await navigator.clipboard.writeText(texto); } catch (e) { area.select(); document.execCommand("copy"); }
    copiar.textContent = "Copiado";
  };
  hoja.append(area, copiar);
});

$("botonImportar").onclick = () => abrirPanel(hoja => {
  hoja.append(crear("h2", "Importar"), crear("p", "Pega aquí un texto exportado. Reemplaza tus datos actuales."));
  const area = crear("textarea");
  const mensaje = crear("p");
  const importar = crear("button", "Importar", "principal");
  importar.onclick = () => {
    try {
      const o = JSON.parse(area.value);
      if (o.app !== "mision-secreta") throw 0;
      const nuevo = migrar(o);
      nuevo.cumplidas = nuevo.cumplidas
        .filter(c => Number.isInteger(c.numero) && Number.isInteger(c.dia))
        .map(c => ({ numero: c.numero, dia: c.dia }));
      if (!TEMAS[nuevo.tema]) nuevo.tema = TEMA_INICIAL;
      nuevo.tiposApagados = (nuevo.tiposApagados || []).filter(t => TIPOS[t]);
      datos = nuevo;
      guardar();
      mensaje.textContent = "Listo: " + datos.cumplidas.length + " cumplidas.";
    } catch (e) {
      mensaje.textContent = "Ese texto no sirve. Revisa que esté completo.";
    }
  };
  hoja.append(area, importar, mensaje);
});


// ── Inicio ───────────────────────────────────────────────────────
function alAbrir() {
  if (datos.ocultarAlAbrir) { datos.revelada = null; guardar(); }
  dibujar();
}

alAbrir();
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") alAbrir(); });

// Permite usar la app sin internet.
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
