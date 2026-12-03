// Progressive enhancement: menu, scroll reveal, gallery drag, enquiry form checks.
(() => {
  const burger = document.getElementById('burger');
  const links = document.getElementById('links');
  if (burger && links) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      links.classList.toggle('open', open);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); }
    });
  }

  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  document.querySelectorAll('[data-gallery] .track').forEach((t) => {
    let down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; });
    window.addEventListener('pointerup', () => { down = false; });
    t.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; t.scrollLeft = sl - dx; });
    t.addEventListener('click', (e) => { if (moved) e.preventDefault(); }, true);
  });

  const form = document.querySelector('[data-form]');
  if (form) {
    const status = form.querySelector('[data-status]');
    const setErr = (id, msg) => {
      const p = form.querySelector(`[data-err="${id}"]`); if (!p) return;
      p.textContent = msg || ''; p.hidden = !msg;
      const input = form.elements[id]; if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      for (const id of ['name', 'email', 'message']) {
        const v = form.elements[id].value.trim();
        let msg = '';
        if (!v) msg = form.dataset.msgRequired;
        else if (id === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = form.dataset.msgEmail;
        setErr(id, msg); if (msg) ok = false;
      }
      if (!ok) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
      status.textContent = '';
      try {
        const r = await fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
        if (!r.ok) throw new Error(r.status);
        status.textContent = form.dataset.ok; form.reset();
      } catch { status.textContent = form.dataset.fail; }
    });
  }
})();
