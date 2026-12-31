let elapsed = 0, startedAt = null, timer = null;
const out = document.getElementById('time');
function show() {
  const total = elapsed + (startedAt ? Date.now() - startedAt : 0);
  out.textContent = (total / 1000).toFixed(1);
}
document.getElementById('start').onclick = () => {
  if (timer) return;
  startedAt = Date.now();
  timer = setInterval(show, 100);
};
document.getElementById('stop').onclick = () => {
  if (!timer) return;
  clearInterval(timer); timer = null;
  elapsed += Date.now() - startedAt; startedAt = null;
  show();
};
document.getElementById('reset').onclick = () => {
  clearInterval(timer); timer = null; elapsed = 0; startedAt = null; show();
};
