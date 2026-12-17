// Christmas decorations for the whole page.
// To switch them off, delete the line that loads this file in index.html.
// They also switch themselves off after the day below.
const LAST_DAY = "2027-01-06";

(() => {
  if (new Date() > new Date(`${LAST_DAY}T23:59:59`)) return;

  const folder = new URL(".", document.currentScript.src);

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("christmas.css", folder);
  document.head.append(css);

  const add = (tag, className, parent, before = null) => {
    const el = document.createElement(tag);
    el.className = className;
    el.setAttribute("aria-hidden", "true");
    parent.insertBefore(el, before);
    return el;
  };

  css.onload = () => {
    document.documentElement.classList.add("xmas");

    const photo = document.querySelector(".entry");
    if (photo) {
      const frame = document.createElement("div");
      frame.className = "xmas-photo";
      photo.replaceWith(frame);
      frame.append(photo);
      add("div", "xmas-garland", frame);
    }

    const header = document.querySelector(".site-header");
    if (header) ["wire", "a", "b"].forEach((n) => add("div", `xmas-lights xmas-lights-${n}`, header));

    const footer = document.querySelector(".site-footer");
    if (footer) {
      const scene = document.createElement("div");
      scene.className = "xmas-scene";
      scene.innerHTML = "<p>Merry Christmas and a happy New Year from the CEN Lab</p>";
      footer.before(scene);
    }

    snow();
  };

  function snow() {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = add("canvas", "xmas-snow", document.body);
    const ctx = canvas.getContext("2d");
    let flakes = [];
    let last = 0;

    const resize = () => {
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = innerWidth * scale;
      canvas.height = innerHeight * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(90, Math.round(innerWidth / 14));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: 1.5 + Math.random() * 3.5,
        speed: 14 + Math.random() * 26,
        phase: Math.random() * 6.28,
      }));
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "rgb(126 154 219 / 0.5)";
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(f.phase) * 12, f.y, f.r, 0, 6.29);
        ctx.fill();
      }
    };

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += 0.6 * dt;
        if (f.y > innerHeight + 6) {
          f.y = -6;
          f.x = Math.random() * innerWidth;
        }
      }
      draw();
      requestAnimationFrame(step);
    };

    addEventListener("resize", resize);
    resize();
    if (!still) requestAnimationFrame(step);
  }
})();
