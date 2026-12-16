/* Draws the stats from stats.js and runs the carousel. */
const $ = id => document.getElementById(id);
const track = $("track"), calm = matchMedia("(prefers-reduced-motion: reduce)");
let edition, at = 0, playing = !calm.matches, hold = false, timer;

function render() {
  edition = makeEdition();
  const colors = shuffle([...COLORS]);
  track.innerHTML = edition.slides.map((d, i) => `<article class="slide" style="--bg:${colors[i][0]};--fg:${colors[i][1]}" aria-roledescription="slide" aria-label="${i + 1} of ${edition.slides.length}">
    <div class="copy"><h3>${esc(d.title)}</h3><p class="note">${esc(d.note)}</p><p class="source">${esc(d.source)}</p></div>
    <svg viewBox="0 0 480 400" role="img" aria-label="${esc(d.alt)}">${CHARTS[d.kind](d)}</svg></article>`).join("");
  $("dots").innerHTML = edition.slides.map((_, i) => `<button type="button" aria-label="Show stat ${i + 1}"><i></i></button>`).join("");
  $("facts").innerHTML = edition.facts.map(f => `<li><b>${esc(f.n)}</b><span>${esc(f.text)}</span></li>`).join("");
  $("counters").innerHTML = edition.live.map(c => `<div><b></b><p>${esc(c.text)}</p></div>`).join("");
  $("edition").textContent = `Edition no. ${fmt(edition.number)}, ${new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`;
  $("confession").textContent = `${edition.fake}% of statistics on this site are made up, including this one.`;
  track.scrollTo({ left: 0, behavior: "instant" });
  at = -1;
  mark(0);
  tick();
}

function mark(i) {
  if (i === at) return;
  at = i;
  [...track.children].forEach((s, n) => s.classList.toggle("on", n === i));
  [...$("dots").children].forEach((b, n) => n === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  schedule();
}
const leftOf = i => track.children[i].offsetLeft - track.children[0].offsetLeft;
function go(i) {
  const n = track.children.length;
  track.scrollTo({ left: leftOf((i + n) % n), behavior: calm.matches ? "instant" : "smooth" });
}
function schedule() {
  clearTimeout(timer);
  $("play").textContent = playing ? "Pause" : "Play";
  if (playing) timer = setTimeout(() => { hold || document.hidden ? schedule() : go(at + 1); }, 8000);
}
function tick() {
  const now = new Date(), secs = (now - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 1000;
  edition.live.forEach((c, i) => { $("counters").children[i].firstChild.textContent = fmt(Math.floor(secs * c.rate)); });
}

track.addEventListener("scroll", () => mark(Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / leftOf(1))))), { passive: true });
track.addEventListener("keydown", e => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  e.preventDefault();
  go(at + (e.key === "ArrowRight" ? 1 : -1));
});
track.addEventListener("pointerenter", e => { hold = e.pointerType === "mouse"; });
track.addEventListener("pointerleave", () => { hold = false; });
$("prev").onclick = () => go(at - 1);
$("next").onclick = () => go(at + 1);
$("dots").onclick = e => { const b = e.target.closest("button"); if (b) go([...$("dots").children].indexOf(b)); };
$("play").onclick = () => { playing = !playing; schedule(); };
$("fresh").onclick = () => { render(); scrollTo({ top: 0 }); };
addEventListener("pageshow", e => { if (e.persisted) render(); }); // returning with the Back button counts as a visit
addEventListener("resize", () => track.scrollTo({ left: leftOf(at), behavior: "instant" }));

$("year").textContent = THIS_YEAR;
render();
setInterval(tick, 1000);
