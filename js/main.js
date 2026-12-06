/* Lógica del museo: normalmente no necesitas tocar este archivo. */
const PAL = [
  ["#e8368f", "#16130f", "#f5c518", "#fff"],
  ["#2641d9", "#f5c518", "#e8368f", "#16130f"],
  ["#f5c518", "#2641d9", "#16130f", "#e8368f"],
  ["#12a37f", "#16130f", "#f1efe9", "#e8368f"]
];
const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* Obra abstracta de respaldo cuando aún no hay imagen */
function arte(seed, p) {
  const r = rnd(seed * 97 + 13);
  let o = `<svg viewBox="0 0 200 250" role="img" aria-label="Composición abstracta"><rect width="200" height="250" fill="${p[2]}"/>`;
  for (let i = 0; i < 6; i++) {
    const c = p[Math.floor(r() * 4)], x = r() * 200, y = r() * 250, s = 30 + r() * 80, k = Math.floor(r() * 3);
    o += k === 0 ? `<circle cx="${x}" cy="${y}" r="${s / 2}" fill="${c}"/>`
       : k === 1 ? `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s * (.4 + r())}" fill="${c}"/>`
       : `<path d="M${x - s / 2} ${y} A${s / 2} ${s / 2} 0 0 1 ${x + s / 2} ${y}Z" fill="${c}"/>`;
  }
  return o + "</svg>";
}

/* Devuelve un elemento: la foto si existe, o el arte abstracto si no */
function imagenObra(obra, seed, pal) {
  const wrap = document.createElement("div");
  wrap.innerHTML = arte(seed, pal);
  if (!obra.imagen) return wrap.firstElementChild;
  const img = new Image();
  img.alt = obra.titulo;
  img.loading = "lazy";
  img.onerror = () => img.replaceWith(wrap.firstElementChild);
  img.src = obra.imagen;
  return img;
}

document.title = MUSEO.nombre;
document.getElementById("mname").textContent = MUSEO.nombre;
document.getElementById("lema").textContent = MUSEO.lema;

const links = document.getElementById("mapLinks");
const main = document.getElementById("salas");
const dlg = document.getElementById("dlg");
const plaque = document.getElementById("plaque");
let contador = 0;

MUSEO.salas.forEach((sala, i) => {
  const a = document.createElement("a");
  a.href = "#sala" + (i + 1);
  a.textContent = ROMANOS[i];
  a.setAttribute("aria-label", "Sala " + ROMANOS[i] + ": " + sala.titulo);
  links.appendChild(a);

  const sec = document.createElement("section");
  sec.className = "sala";
  sec.id = "sala" + (i + 1);
  sec.innerHTML = `<h2>Sala ${ROMANOS[i]}.<br>${sala.titulo}</h2><p>${sala.texto}</p><div class="wall"></div>`;
  const wall = sec.querySelector(".wall");
  const pal = PAL[i % PAL.length];

  sala.obras.forEach(obra => {
    const seed = ++contador;
    const piece = document.createElement("div");
    piece.className = "piece";
    const btn = document.createElement("button");
    btn.className = "frame";
    btn.setAttribute("aria-label", "Ver cartela: " + obra.titulo);
    btn.appendChild(imagenObra(obra, seed, pal));
    btn.addEventListener("click", () => abrir(obra, seed, pal));
    const tag = document.createElement("div");
    tag.className = "tag";
    const b = document.createElement("b");
    b.textContent = obra.titulo;
    tag.append(b, obra.epoca);
    piece.append(btn, tag);
    wall.appendChild(piece);
  });
  main.appendChild(sec);
});

function abrir(obra, seed, pal) {
  plaque.replaceChildren(imagenObra(obra, seed, pal));
  const info = document.createElement("div");
  const h = document.createElement("h3"); h.textContent = obra.titulo;
  const sm = document.createElement("small"); sm.textContent = obra.epoca + ". " + obra.tecnica;
  const p = document.createElement("p"); p.textContent = obra.descripcion;
  const cerrar = document.createElement("button");
  cerrar.className = "btn"; cerrar.textContent = "Cerrar cartela";
  cerrar.onclick = () => dlg.close();
  info.append(h, sm, p, cerrar);
  plaque.appendChild(info);
  dlg.showModal();
}
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
