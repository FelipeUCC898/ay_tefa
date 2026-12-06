"use strict";

const byId = id => document.getElementById(id);
const audio = byId("song");
const player = document.querySelector(".player");
const position = byId("position");
const sheet = byId("sheet");
const lines = byId("lines");
const play = byId("play");
const repeat = byId("repeat");
const sound = byId("sound");
const expand = byId("expand");
const current = byId("current");
let previous = -1;
let frame = 0;
let duration = duracionOriginal;

byId("bars").setAttribute("d", amplitudes.map((height, i) => {
  const x = (i + .5) * 600 / amplitudes.length;
  return "M" + x.toFixed(2) + " " + (37 - height) + "v" + (height * 2);
}).join(" "));

function clock(value) {
  return Math.floor(value / 60) + ":" + String(Math.floor(value % 60)).padStart(2, "0");
}

function toggleIcon(button, active, label) {
  button.classList.toggle("active", active);
  button.setAttribute("aria-label", label);
  button.title = label;
}

function centerLine(index) {
  const item = lines.children[index];
  if (item) lines.scrollTop = item.offsetTop - lines.offsetTop - (lines.clientHeight - item.offsetHeight) / 2;
}

// El reloj del propio WAV decide la frase, incluso al pausar o saltar hacia atrás.
function render() {
  const t = audio.currentTime;
  const progress = Math.min(t / duration, 1);
  const ms = Math.floor(t * 1000 + .0001);
  const index = frases.findIndex(([start, end]) => start <= ms && ms < end);
  if (index !== previous) {
    lines.children[previous]?.removeAttribute("aria-current");
    current.replaceChildren();
    if (index >= 0) {
      const span = document.createElement("span");
      span.textContent = frases[index][2];
      current.append(span);
      lines.children[index].setAttribute("aria-current", "true");
      if (sheet.open) centerLine(index);
    }
    previous = index;
  }
  player.classList.toggle("singing", index >= 0);
  player.classList.toggle("gap", index < 0 && ms >= frases[0][0] && ms < frases.at(-1)[1]);
  byId("played").setAttribute("width", String(600 * progress));
  byId("needle").style.left = (100 * progress) + "%";
  position.value = t;
  const time = clock(t);
  if (byId("time").textContent !== time || !position.hasAttribute("aria-valuetext")) {
    byId("time").textContent = time;
    position.setAttribute("aria-valuetext", time + " de " + clock(duration));
  }
}

function tick() {
  render();
  if (!audio.paused && !audio.ended) frame = requestAnimationFrame(tick);
}

function refreshPlayback() {
  cancelAnimationFrame(frame);
  const running = !audio.paused && !audio.ended;
  player.classList.toggle("playing", running);
  toggleIcon(play, running, running ? "Pausar" : audio.ended ? "Volver a escuchar" : "Reproducir");
  tick();
}

function seek(value) {
  audio.currentTime = Math.max(0, Math.min(duration, value));
  render();
}

function showError() {
  byId("error").textContent = "No se pudo reproducir el audio. Comprueba tu conexión y vuelve a intentarlo.";
}

async function start() {
  byId("error").textContent = "";
  if (audio.error) audio.load();
  if (audio.ended || audio.currentTime >= duration) seek(0);
  try { await audio.play(); }
  catch (error) { if (error.name !== "AbortError") showError(); }
}
function togglePlay() {
  if (audio.paused) start();
  else audio.pause();
}

for (const [startTime, , text] of frases) {
  const button = document.createElement("button");
  button.textContent = text;
  button.title = "Escuchar desde " + clock(startTime / 1000);
  button.addEventListener("click", () => {
    sheet.close();
    seek(startTime / 1000);
    if (audio.paused) start();
  });
  lines.append(button);
}
byId("lyrics").onclick = () => {
  sheet.showModal();
  centerLine(previous >= 0 ? previous : Math.max(0, frases.findLastIndex(([start]) => start <= audio.currentTime * 1000)));
};
byId("close").onclick = () => sheet.close();
sheet.onclick = event => {
  if (event.target === sheet) {
    const box = sheet.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) sheet.close();
  }
};

play.onclick = togglePlay;
position.oninput = () => seek(Number(position.value));
byId("back").onclick = () => seek(audio.currentTime - 10);
byId("next").onclick = () => seek(audio.currentTime + 10);
repeat.onclick = () => {
  audio.loop = !audio.loop;
  repeat.setAttribute("aria-pressed", String(audio.loop));
  repeat.title = audio.loop ? "Desactivar repetición" : "Repetir canción";
};
sound.onclick = () => { audio.muted = !audio.muted; };
audio.onvolumechange = () => toggleIcon(sound, audio.muted, audio.muted ? "Activar sonido" : "Silenciar");
document.addEventListener("keydown", event => {
  if (sheet.open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest("button,input")) return;
  if (event.code === "Space") {
    event.preventDefault();
    if (!event.repeat) togglePlay();
  }
  if (event.key === "ArrowLeft") seek(audio.currentTime - 5);
  if (event.key === "ArrowRight") seek(audio.currentTime + 5);
});

if (document.fullscreenEnabled) {
  expand.hidden = false;
  expand.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { expand.hidden = true; }
  };
  document.onfullscreenchange = () => {
    const full = Boolean(document.fullscreenElement);
    toggleIcon(expand, full, full ? "Salir de pantalla completa" : "Pantalla completa");
  };
}
for (const button of document.querySelectorAll("button[aria-label]")) button.title = button.getAttribute("aria-label");
for (const event of ["play", "pause", "ended", "playing"]) audio.addEventListener(event, refreshPlayback);
for (const event of ["seeking", "seeked", "timeupdate"]) audio.addEventListener(event, render);
audio.addEventListener("error", showError);
document.addEventListener("visibilitychange", refreshPlayback);
function metadata() {
  if (Number.isFinite(audio.duration) && audio.duration > 0) duration = audio.duration;
  position.max = duration;
  byId("duration").textContent = clock(duration);
  render();
}
audio.addEventListener("loadedmetadata", metadata);
metadata();
if (audio.error) showError();
refreshPlayback();
