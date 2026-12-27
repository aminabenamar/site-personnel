const form = document.getElementById('quiz-form');
const result = document.getElementById('result');
form.addEventListener('submit', e => {
  e.preventDefault();
  const fieldsets = form.querySelectorAll('.question');
  let score = 0, missing = [];
  const details = [];
  QUESTIONS.forEach((q, i) => {
    const chosen = form.querySelector(`input[name="q${i}"]:checked`);
    if (!chosen) { missing.push(i + 1); return; }
    const ok = Number(chosen.value) === q.answer;
    if (ok) score++;
    fieldsets[i].classList.toggle('correct', ok);
    fieldsets[i].classList.toggle('wrong', !ok);
    details.push({ i, ok, given: q.options[chosen.value], q });
  });
  if (missing.length) {
    result.hidden = false;
    result.innerHTML = `<p class="ko">Il reste des questions sans réponse : ${missing.join(', ')}.</p>`;
    return;
  }
  const total = QUESTIONS.length;
  const note20 = (score / total * 20).toFixed(1);
  let items = details.map(d => `<li><strong>${d.i + 1}. ${d.q.q}</strong><br>` +
    (d.ok ? `<span class="ok">Correct : ${d.q.options[d.q.answer]}</span>`
      : `<span class="ko">Votre réponse : ${d.given}</span> — bonne réponse : <span class="ok">${d.q.options[d.q.answer]}</span>`) + `</li>`).join('');
  const msg = score >= total * 0.75 ? 'Excellent travail !' : score >= total / 2 ? 'Bon résultat, vous pouvez encore progresser.' : 'À retravailler : relisez la correction ci-dessous.';
  result.hidden = false;
  const esc = s => s;
  result.innerHTML = `<p class="score">${score} / ${total} (${note20} / 20)</p><p>${msg}</p><h2>Correction</h2><ol>${items}</ol>`;
  result.scrollIntoView({ behavior: 'smooth' });
});
form.addEventListener('reset', () => {
  result.hidden = true; result.innerHTML = '';
  form.querySelectorAll('.question').forEach(f => f.classList.remove('correct', 'wrong'));
});
