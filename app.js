// Back-to-top visibility
const topBtn = document.querySelector('.toTop');
window.addEventListener('scroll',()=>{
  if (window.scrollY > 400) topBtn.classList.add('show'); else topBtn.classList.remove('show');
});

// Activity calculator: 1 min vigorous == 2 min moderate equivalent
function calcActivity(){
  const m = Math.max(0, parseInt(document.getElementById('modMin').value || '0', 10));
  const v = Math.max(0, parseInt(document.getElementById('vigMin').value || '0', 10));
  const eq = m + v*2; // moderate-equivalent minutes
  const res = document.getElementById('actResult');
  if (!m && !v){ res.textContent = 'Enter some minutes first.'; return; }
  let msg = `You logged ${eq} moderate-equivalent minutes.`;
  if (eq >= 300){ msg += ' Great — you hit the upper guideline range (≈300+ min/week).'; }
  else if (eq >= 150){ msg += ' Good — you meet the base guideline (≈150 min/week).'; }
  else { msg += ` Not enough yet — you need ~${150 - eq} more to reach the base guideline.`; }
  res.textContent = msg;
  try{ localStorage.setItem('act_m', m); localStorage.setItem('act_v', v); }catch(e){}
}
// Restore activity inputs
(function(){
  try{
    const m = localStorage.getItem('act_m');
    const v = localStorage.getItem('act_v');
    if (m) document.getElementById('modMin').value = m;
    if (v) document.getElementById('vigMin').value = v;
  }catch(e){}
})();

// Protein calculator
function calcProtein(){
  const bw = parseFloat(document.getElementById('bw').value);
  const mult = parseFloat(document.getElementById('actLevel').value);
  const res = document.getElementById('protResult');
  if (!bw || bw < 20 || bw > 300){ res.textContent = 'Enter a valid body weight (20–300 kg).'; return; }
  const grams = Math.round(bw * mult);
  const perMeal = Math.round(bw * 0.25); // ~0.25 g/kg per meal
  res.textContent = `Target ≈ ${grams} g/day (using ${mult} g/kg). Per meal ≈ ${perMeal} g if eating 4 meals.`;
  try{ localStorage.setItem('prot_bw', bw); localStorage.setItem('prot_mult', mult); }catch(e){}
}
// Restore protein inputs
(function(){
  try{
    const bw = localStorage.getItem('prot_bw');
    const mult = localStorage.getItem('prot_mult');
    if (bw) document.getElementById('bw').value = bw;
    if (mult) document.getElementById('actLevel').value = mult;
  }catch(e){}
})();
