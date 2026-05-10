// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks?.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger?.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Order page logic
const form = document.getElementById('orderForm');
if (form) {
  const sumLines = document.getElementById('sumLines');
  const sumTotal = document.getElementById('sumTotal');
  const modal = document.getElementById('modal');

  const modelLabels = {
    urban: 'Norvik Urban',
    trail: 'Norvik Trail',
    coast: 'Norvik Coast',
  };
  const accLabels = {
    snellader: 'Snellader 4A',
    accu: 'Reserve-accu 48V',
    slot: 'Hangslot Pro',
    helm: 'Helm met LED',
    drager: 'Bagagedrager',
    display: 'Display upgrade',
  };

  // Pre-select model from query string
  const params = new URLSearchParams(location.search);
  const preModel = params.get('model');
  if (preModel) {
    const r = form.querySelector(`input[name="model"][value="${preModel}"]`);
    if (r) r.checked = true;
  }
  const preAcc = params.get('accessoire');
  if (preAcc) {
    const a = form.querySelector(`input[name="acc"][value="${preAcc}"]`);
    if (a) a.checked = true;
  }

  function updateSummary() {
    const model = form.querySelector('input[name="model"]:checked');
    const accs = [...form.querySelectorAll('input[name="acc"]:checked')];
    let total = 0;
    let html = '';

    if (model) {
      const price = parseInt(model.dataset.price, 10);
      total += price;
      html += `<div class="sum-line"><span>${modelLabels[model.value]}</span><span>€ ${price.toLocaleString('nl-NL')}</span></div>`;
    } else {
      html += `<div class="sum-empty">Kies een model →</div>`;
    }

    accs.forEach(a => {
      const price = parseInt(a.dataset.price, 10);
      total += price;
      html += `<div class="sum-line"><span>${accLabels[a.value]}</span><span>€ ${price}</span></div>`;
    });

    html += `<div class="sum-line"><span>Bezorging</span><span>Gratis</span></div>`;
    sumLines.innerHTML = html;
    sumTotal.textContent = `€ ${total.toLocaleString('nl-NL')}`;
  }

  form.addEventListener('change', updateSummary);
  updateSummary();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simple required-field check
    const required = form.querySelectorAll('[required]');
    let ok = true;
    required.forEach(f => {
      if (!f.value && f.type !== 'checkbox') { f.style.borderColor = '#e53935'; ok = false; }
      else if (f.type === 'checkbox' && !f.checked) { ok = false; }
      else { f.style.borderColor = ''; }
    });
    if (!ok) {
      const first = [...required].find(f => (f.type !== 'checkbox' && !f.value) || (f.type === 'checkbox' && !f.checked));
      if (first) first.scrollIntoView({behavior:'smooth', block:'center'});
      return;
    }
    modal.classList.add('active');
    form.reset();
    updateSummary();
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}
