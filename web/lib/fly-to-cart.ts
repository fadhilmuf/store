/** Menerbangkan salinan foto produk ke tulisan Keranjang di header. */
export function flyToCart() {
  const photo = document.querySelector<HTMLElement>("[data-main-photo]");
  const cart = document.querySelector("[data-cart]");
  if (!photo || !cart || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const from = photo.getBoundingClientRect();
  const to = cart.getBoundingClientRect();
  const width = Math.min(from.width, 220);
  const height = width * 1.25;
  // Kalau fotonya sudah tergulir ke luar layar, mulai dari tepi layar.
  const left = Math.max(0, Math.min(innerWidth - width, from.left + (from.width - width) / 2));
  const top = Math.max(80, Math.min(innerHeight - height, from.top + 40));

  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed",
    zIndex: "50",
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    background: "#f3f2f0",
    overflow: "hidden",
    pointerEvents: "none",
  });
  const img = photo.querySelector("img");
  if (img) {
    const copy = document.createElement("img");
    copy.src = img.currentSrc || img.src;
    copy.alt = "";
    Object.assign(copy.style, { width: "100%", height: "100%", objectFit: "cover" });
    ghost.append(copy);
  }
  document.body.append(ghost);

  const dx = to.left + to.width / 2 - (left + width / 2);
  const dy = to.top + to.height / 2 - (top + height / 2);
  const flight = ghost.animate(
    [
      { transform: "none", opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 30}px) scale(0.5)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.06)`, opacity: 0.3 },
    ],
    { duration: 750, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
  );
  flight.finished.catch(() => {}).finally(() => ghost.remove());
}
