// srinivasand.com: language, theme, menu, filters, CV menu, contact form.
(function () {
  const d = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const fr = () => d.dataset.lang === 'fr';

  // ---- language ----
  function setLang(lang) {
    d.dataset.lang = lang; d.lang = lang; store('lang', lang);
    $$('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    ['placeholder', 'aria-label'].forEach(a => $$(`[data-${a}-${lang}]`).forEach(el => el.setAttribute(a, el.getAttribute(`data-${a}-${lang}`))));
    if (window.SITE_TITLE) document.title = window.SITE_TITLE[lang];
    syncTheme();
  }
  $$('[data-set-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang)));

  // ---- theme ----
  const themeBtn = $('#themeBtn');
  function syncTheme() {
    const dark = d.dataset.theme === 'dark';
    const label = dark ? (fr() ? 'Passer au thème clair' : 'Switch to light theme') : (fr() ? 'Passer au thème sombre' : 'Switch to dark theme');
    themeBtn.setAttribute('aria-label', label); themeBtn.setAttribute('aria-pressed', String(dark));
  }
  themeBtn.addEventListener('click', () => { d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark'; store('theme', d.dataset.theme); syncTheme(); });
  setLang(d.dataset.lang === 'fr' ? 'fr' : 'en');

  // ---- mobile menu ----
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(open)); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }));

  // ---- active nav link ----
  const links = new Map($$('#nav a').map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); const a = links.get(e.target.id); if (a) a.classList.add('on'); }
    }), { rootMargin: '-40% 0px -55% 0px' });
    links.forEach((a, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // ---- CV dropdown: close on outside click / Escape ----
  $$('.cv-menu').forEach(m => {
    document.addEventListener('click', e => { if (m.open && !m.contains(e.target)) m.open = false; });
    m.addEventListener('keydown', e => { if (e.key === 'Escape') { m.open = false; m.querySelector('summary').focus(); } });
  });

  // ---- filters ----
  function wireFilter(barSel, apply) {
    const bar = $(barSel); if (!bar) return;
    bar.addEventListener('click', e => {
      const b = e.target.closest('button[data-filter]'); if (!b) return;
      $$('button', bar).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      apply(b.dataset.filter);
    });
  }
  // Projects: one filter for featured, more work and professional projects.
  wireFilter('#projFilter', f => {
    $$('[data-filter-scope] [data-cat]').forEach(el => { el.hidden = f !== 'all' && el.dataset.cat !== f; });
    $$('#more table').forEach(tb => { tb.hidden = !$$('tbody tr', tb).some(r => !r.hidden); });
    ['#more', '#professional'].forEach(id => { const s = $(id); s.hidden = !$$('[data-cat]', s).some(el => !el.hidden); });
    $('#projects .filter-empty').hidden = $$('#projects [data-cat]').some(el => !el.hidden);
  });
  wireFilter('#expFilter', f => {
    $$('[data-exp-scope] [data-type]').forEach(el => { el.hidden = f !== 'all' && !el.dataset.type.split(' ').includes(f); });
  });

  // ---- contact form ----
  const form = $('#cform'), status = $('#cf-status');
  const say = (en, frTxt, err) => { status.textContent = fr() ? frTxt : en; status.classList.toggle('err', !!err); };
  function read(requireAll) {
    const name = $('#cf-name').value.trim(), email = $('#cf-email').value.trim(), msg = $('#cf-message').value.trim();
    const r = $('input[name=subject]:checked', form);
    const subject = r ? (fr() ? r.dataset.fr : r.value) : '';
    if (requireAll && (!name || !msg)) { say('Please add your name and a message.', 'Merci d’indiquer votre nom et un message.', true); (!name ? $('#cf-name') : $('#cf-message')).focus(); return null; }
    if (requireAll && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Please check your email address.', 'Merci de vérifier votre adresse e-mail.', true); $('#cf-email').focus(); return null; }
    const body = `${msg}\n\n— ${name}${email ? ' (' + email + ')' : ''}`;
    return { subject: `${subject}${name ? ' — ' + name : ''}`, body };
  }
  const to = window.SITE_EMAIL;
  form.addEventListener('submit', e => {
    e.preventDefault(); const m = read(true); if (!m) return;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
    const w = window.open(url, '_blank');   // 'noopener' would make this always null, hiding pop-up blocking
    if (w) w.opener = null;
    if (!w) say('Pop-up blocked. Use "Copy message" or "Open mail app".', 'Pop-up bloquée. Utilisez « Copier le message » ou « Ouvrir l’app mail ».', true);
    else say('Gmail opened in a new tab with your message.', 'Gmail s’est ouvert dans un nouvel onglet avec votre message.');
  });
  $('#cf-mailto').addEventListener('click', () => {
    const m = read(true); if (!m) return;
    location.href = `mailto:${to}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
  });
  async function copy(text, okEn, okFr) {
    try { await navigator.clipboard.writeText(text); say(okEn, okFr); }
    catch (e) { say('Copy failed. Please select the text manually.', 'La copie a échoué. Sélectionnez le texte manuellement.', true); }
  }
  $('#cf-copy').addEventListener('click', () => { const m = read(true); if (m) copy(`To: ${to}\nSubject: ${m.subject}\n\n${m.body}`, 'Message copied. Paste it into any email app.', 'Message copié. Collez-le dans votre messagerie.'); });
  $('#cf-copy-email').addEventListener('click', () => copy(to, `Copied ${to}`, `${to} copié`));
})();
