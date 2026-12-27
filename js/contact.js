const DEST = 'aminabenamar300@gmail.com'; // remplacez par votre adresse
const f = document.getElementById('contact-form');
const err = document.getElementById('form-error');
f.addEventListener('submit', e => {
  e.preventDefault();
  const nom = f.nom.value.trim(), email = f.email.value.trim(), sujet = f.sujet.value.trim(), msg = f.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!nom || !sujet || !msg || !emailOk) {
    err.hidden = false;
    err.textContent = !emailOk ? 'Saisissez une adresse e-mail valide.' : 'Remplissez tous les champs.';
    return;
  }
  err.hidden = true;
  const body = `Nom : ${nom}\nE-mail : ${email}\n\n${msg}`;
  window.location.href = `mailto:${DEST}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(body)}`;
});
