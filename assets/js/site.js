// Fachada de YouTube: el reproductor (y sus cookies) solo se cargan si alguien da clic.
document.querySelectorAll("button.short[data-yt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.yt)}?autoplay=1&playsinline=1&rel=0`;
    f.title = btn.getAttribute("aria-label") || "Video";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    const box = document.createElement("div");
    box.className = "short";
    box.appendChild(f);
    btn.replaceWith(box);
  });
});

// Filtro de la biblioteca de fuentes (sin acentos ni mayúsculas).
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
document.querySelectorAll("input[data-filtro]").forEach((input) => {
  const lista = document.querySelector(input.dataset.filtro);
  if (!lista) return;
  const items = [...lista.children].map((li) => [li, norm(li.textContent)]);
  const vacio = lista.nextElementSibling;
  input.addEventListener("input", () => {
    const q = norm(input.value.trim());
    let n = 0;
    for (const [li, t] of items) {
      const ok = !q || t.includes(q);
      li.hidden = !ok;
      n += ok;
    }
    if (vacio) vacio.hidden = n > 0;
  });
});

// Flechas de las filas deslizables: solo aparecen si hay algo que deslizar.
document.querySelectorAll(".flechas[data-carril]").forEach((flechas) => {
  const carril = document.querySelector(flechas.dataset.carril);
  if (!carril) return;
  const [izq, der] = flechas.querySelectorAll("button");
  const estado = () => {
    const max = carril.scrollWidth - carril.clientWidth;
    flechas.hidden = max <= 4;
    izq.disabled = carril.scrollLeft <= 4;
    der.disabled = carril.scrollLeft >= max - 4;
  };
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  flechas.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) carril.scrollBy({ left: b.dataset.dir * carril.clientWidth * 0.8, behavior: suave ? "smooth" : "auto" });
  });
  carril.addEventListener("scroll", estado, { passive: true });
  addEventListener("resize", estado);
  estado();
});
