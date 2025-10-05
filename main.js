// constants + helpers
const G = 6.674e-11; // N·m^2/kg^2
const $ = (sel) => document.querySelector(sel);
const toNum = (el) => parseFloat(el.value);
const formatSci = (x) => x.toExponential(3);

// elements
const m1El = $('#m1');
const m2El = $('#m2');
const rEl  = $('#r');
const out  = $('#force');

// pure physics function
function gravForce(m1, m2, r){ return (G*m1*m2)/(r*r); }

function update(){
  const m1 = toNum(m1El), m2 = toNum(m2El), r = toNum(rEl);
  const F = gravForce(m1, m2, r);
  out.textContent = (isFinite(F) && r > 0) ? formatSci(F) : '—';
}
for (const evt of ['input','change']){
  m1El.addEventListener(evt, update);
  m2El.addEventListener(evt, update);
  rEl .addEventListener(evt, update);
}
update();

// dark mode toggle
const root = document.documentElement;
$('#themeToggle').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? '' : 'dark';
});