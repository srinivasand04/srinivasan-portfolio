// Builds portfolio-static/index.html from content.mjs.   Run:  node site-src/build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as C from './content.mjs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Bilingual text -> two spans; CSS shows the active language.
const L = v => (v && typeof v === 'object' && 'en' in v)
  ? (v.en === v.fr ? esc(v.en) : `<span class="l-en">${esc(v.en)}</span><span class="l-fr" lang="fr">${esc(v.fr)}</span>`)
  : esc(v ?? '');
const A = (v, name) => (v && typeof v === 'object')   // bilingual attribute (placeholder, aria-label)
  ? `${name}="${esc(v.en)}" data-${name}-en="${esc(v.en)}" data-${name}-fr="${esc(v.fr)}"` : `${name}="${esc(v)}"`;
const t = C.t;

// ---------- icons (24px stroke icons, drawn by hand) ----------
const P = {
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.6 4.6 4.6 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C6.7 1.6 5.6 1.9 5.6 1.9a4.6 4.6 0 0 0-.1 3.6A5 5 0 0 0 4 9.1c0 5.1 3 6.3 6 6.6a3 3 0 0 0-.9 2.3V22"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  up: '<path d="M12 19V5m0 0-6 6m6-6 6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M2 13v2M22 13v2"/>',
  db: '<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.8 4.8 0 0 1-.5 9.5H7z"/>',
  branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10a6 6 0 0 1-6 6H8"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7z"/>',
  at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  play: '<path d="M7 5v14l12-7z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
};
const TX = v => typeof v === 'string' ? esc(v) : L(v);
const I = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

// ---------- product-window illustrations (decorative; facts are repeated in text) ----------
const win = (title, meta, body, cls = '') =>
  `<div class="win ${cls}" aria-hidden="true"><div class="win-bar"><span class="dots"><i></i><i></i><i></i></span><b>${title}</b><span class="win-meta">${meta}</span></div><div class="win-body">${body}</div></div>`;

const pitch = (big = false) => `<svg class="pitch${big ? ' big' : ''}" viewBox="0 0 300 190">
  <rect x="2" y="2" width="296" height="186" rx="2"/><line x1="150" y1="2" x2="150" y2="188"/><circle cx="150" cy="95" r="24"/>
  <rect x="2" y="55" width="34" height="80"/><rect x="264" y="55" width="34" height="80"/>
  <line class="pass" x1="104" y1="112" x2="196" y2="60"/><line class="alt" x1="104" y1="112" x2="180" y2="138"/><line class="alt" x1="104" y1="112" x2="156" y2="148"/>
  <circle class="p" cx="70" cy="88" r="5"/><circle class="p" cx="104" cy="112" r="6"/><circle class="p" cx="196" cy="60" r="6"/><circle class="p" cx="180" cy="138" r="5"/><circle class="p" cx="156" cy="148" r="5"/>
  <circle class="o" cx="230" cy="70" r="5"/><circle class="o" cx="210" cy="110" r="5"/><circle class="o" cx="166" cy="122" r="5"/><circle class="o" cx="248" cy="132" r="5"/></svg>`;

const bar = (label, a, b, note) => `<div class="cmp"><div class="cmp-h"><span>${label}</span><span>${note}</span></div>
  <div class="cmp-r"><span>GNN + GRU</span><i><b style="width:${a}%"></b></i></div><div class="cmp-r base"><span>Baseline</span><i><b style="width:${b}%"></b></i></div></div>`;

const windows = {
  hero: () => win('Dynamic Tactical AI', 'Coach Lab · DVRC research internship', `<div class="w3">
    <div class="w-side"><div class="w-h">Matches <span>91</span></div>
      <div class="w-item on"><b>PFF World Cup 2022</b><small>Tracking + event data</small></div>
      <div class="w-item"><b>DFL Bundesliga</b><small>Positional data</small></div>
      <div class="w-item"><b>SkillCorner</b><small>Broadcast tracking</small></div>
      <div class="w-item"><b>3-D coach viewer</b><small>Three.js replay</small></div></div>
    <div class="w-main"><div class="w-title"><div><b>What-if run · move a player</b><small>GNN + GRU predicts arrival and receiver</small></div><span class="chip-a">Coach Lab</span></div>${pitch(true)}</div>
    <div class="w-side right"><div class="w-h">Results</div>
      <div class="kv"><small>Pass-arrival AUC</small><b>0.84 vs 0.62</b></div>
      <div class="kv"><small>Real receiver ranked first</small><b>45% vs 27%</b></div>
      <div class="kv"><small>Tactics tournament</small><b>6,048 runs</b></div>
      <div class="kv"><small>Supervisor</small><b>Prof. Ahmed Azough</b></div>
      <span class="fake-btn">Run simulation</span><span class="fake-btn ghost">Open 3-D viewer</span></div></div>`, 'win-hero'),
  vision: () => win('Video → board · RF-DETR SoccerNet', 'Broadcast clip · frame 412', `<div class="w2">
    <div class="w-pad"><div class="frame">
      ${[[12,38,'7','.94'],[30,52,'10','.91'],[47,30,'4','.89'],[63,58,'22','.93'],[78,40,'18','.87'],[40,70,'5','.90']].map(([x, y, id, c], i) => `<span class="bb${i % 2 ? ' b' : ''}" style="left:${x}%;top:${y}%"><em>#${id} ${c}</em></span>`).join('')}
      <span class="bb ball" style="left:55%;top:47%"></span><small class="frame-tag">Detection + tracking</small></div>
      <div class="board"><svg viewBox="0 0 300 120"><rect x="2" y="2" width="296" height="116" rx="2"/><line x1="150" y1="2" x2="150" y2="118"/><circle cx="150" cy="60" r="16"/>
        ${[[40,50],[80,70],[120,35],[175,80],[215,48],[110,95],[60,25]].map(([x, y]) => `<circle class="p" cx="${x}" cy="${y}" r="4.5"/>`).join('')}
        ${[[160,40],[200,90],[240,60],[130,62],[255,30]].map(([x, y]) => `<circle class="o" cx="${x}" cy="${y}" r="4.5"/>`).join('')}
        ${[[270,100],[25,100]].map(([x, y]) => `<circle class="g" cx="${x}" cy="${y}" r="4.5"/>`).join('')}<circle class="ball" cx="165" cy="58" r="2.5"/></svg>
        <small class="w-note">Dashed: off-camera players placed by the learned model</small></div></div>
    <div class="w-side right"><div class="w-h">Held-out clips <span>49</span></div>
      <div class="kv"><small>Player coverage</small><b>0.93–0.95</b></div>
      <div class="kv"><small>Ball tracked</small><b>34–78% of frames</b></div>
      <div class="kv"><small>Players on board</small><b>16–20</b></div>
      <div class="kv"><small>Off-camera error</small><b>3.3 m median</b></div>
      <span class="fake-btn">Send to 3-D board</span></div></div>`),
  tactical: () => win('Dynamic Tactical AI · Evaluation', 'Held-out matches', `<div class="w2">
    <div class="w-pad"><b class="w-big">Model vs baseline</b>${bar('Pass-arrival AUC', 84, 62, '0.84 vs 0.62')}${bar('Real receiver ranked first', 45, 27, '45% vs 27%')}
      <div class="strip"><span>Tactics tournament · Google Research Football</span><b>6,048 runs</b></div></div>
    <div class="w-side right"><div class="w-h">Data sources</div><div class="w-li">DFL ${I('check', 'i ok')}</div><div class="w-li">PFF World Cup 2022 ${I('check', 'i ok')}</div><div class="w-li">SkillCorner ${I('check', 'i ok')}</div>
      <small class="w-note">91 real matches · RF-DETR detection · 3-D coach viewer in Three.js</small></div></div>`),
  bankops: () => win('BankOps AI · Root cause report', 'INC-1007 · P1', `<div class="w2">
    <div class="w-pad"><b class="w-big">Root cause draft</b><small class="w-lab">Cited facts</small>
      <div class="cite"><span>[CHG]</span>Change deployed shortly before the first alert</div>
      <div class="cite"><span>[INC]</span>Similar past incidents retrieved with pgvector</div>
      <small class="w-lab">Hypothesis</small><div class="hyp">Batch job lock on the settlement table. Not confirmed by any tool output.</div></div>
    <div class="w-side right"><div class="w-h">Guardrails</div><div class="w-li">${I('check', 'i ok')} Facts separated</div><div class="w-li">${I('check', 'i ok')} Read-only tools</div><div class="w-li acc">${I('shield', 'i')} Human review gate</div>
      <span class="fake-btn">Approve</span><span class="fake-btn ghost">Reject</span></div></div>`),
  finguard: () => win('FinGuard AI · Case review', 'Four-eyes approval · 1 of 2', `<div class="w-pad">
    <div class="w-title"><b>Case · synthetic customer</b><small>Investigative indicator, not a verdict</small></div><small class="w-lab">SHAP contributions</small>
    <div class="shap"><span>Fan-in from new accounts</span><i><b style="width:78%"></b></i></div><div class="shap"><span>Rapid pass-through</span><i><b style="width:61%"></b></i></div><div class="shap"><span>Cash deposit pattern</span><i><b style="width:40%"></b></i></div>
    <div class="graph"><small class="w-lab">Money-flow graph</small><svg viewBox="0 0 300 60"><path d="M20 32 L90 12 L170 32 L90 52 Z M170 32 L260 32"/><circle cx="20" cy="32" r="5"/><circle cx="90" cy="12" r="5"/><circle cx="90" cy="52" r="5"/><circle class="hub" cx="170" cy="32" r="7"/><circle cx="260" cy="32" r="5"/></svg></div></div>`),
  voiceops: () => win('VoiceOps AI · Call transcript', 'Faster-Whisper · pyannote', `<div class="w2">
    <div class="w-pad"><div class="turn"><small>Customer · 00:04</small>I was charged twice for the same order.</div><div class="turn"><small>Agent · 00:09</small>I can see both payments. I will raise a refund now.</div><div class="turn"><small>Customer · 00:15</small>Thank you, how long will it take?</div></div>
    <div class="w-side right"><div class="kv"><small>Call reason</small><b>Refund</b></div><div class="kv"><small>Customer sentiment</small><b>Negative → neutral</b></div><div class="kv"><small>Action item</small><b>Issue refund</b></div></div></div>`),
  clipsense: () => win('ClipSense · Ask the video', 'Qdrant + Postgres FTS · RRF', `<div class="w2">
    <div class="w-pad"><div class="video"><span class="play">${I('play', 'i')}</span><div class="vbar"><i></i><small>12:41 / 33:10</small></div></div>
      <div class="qa"><b>When is the budget slide shown?</b><small>At 12:41, introduced in the transcript just before.</small></div></div>
    <div class="w-side right"><div class="w-h">Citations</div><div class="cit on"><b>12:41</b><small>Frame + caption</small></div><div class="cit"><b>12:18</b><small>Transcript</small></div><div class="cit"><b>27:05</b><small>Scene</small></div><small class="w-note">Click a card to seek the player</small></div></div>`),
  careerpilot: () => win('CareerPilot · Applications', 'Greenhouse · Lever · Ashby', `<div class="kanban">
    <div><small>Saved</small><span class="card">Backend Engineer<em>Lever</em></span><span class="card">ML Engineer<em>Ashby</em></span></div>
    <div><small>Applied</small><span class="card">.NET Developer<em>Greenhouse</em></span></div>
    <div><small>Screening</small><span class="card">AI Engineer<em>Lever</em></span></div><div><small>Interview</small></div></div>`),
  email: () => win('Email Tracker', '3 accounts · synced every 3 hours', `<div class="w-pad mail">
    <small class="w-lab">Job-related</small><div class="mrow"><b>Recruiting team</b><span>Interview availability for next week</span><em class="tag">Interview</em></div><div class="mrow"><b>Careers portal</b><span>Your application has been received</span><em class="tag">Applied</em></div>
    <small class="w-lab">Other</small><div class="mrow dim"><b>Newsletter</b><span>Weekly digest</span><em>Ollama</em></div><div class="mrow dim"><b>Bank</b><span>Monthly statement available</span><em>Rule</em></div></div>`),
  restaurant: () => win('Growth plan · Paris 18e', 'FR · EN', `<div class="w-pad">
    <div class="w-title"><b>30-day plan</b><small>Week 2</small></div><div class="prog"><b style="width:38%"></b></div>
    <div class="w-li">${I('check', 'i ok')} Reply to recent reviews</div><div class="w-li">${I('check', 'i ok')} Same opening hours on every platform</div><div class="w-li dim"><span class="box"></span> Publish new menu photos</div>
    <div class="strip"><span>Daily website check · GitHub Actions</span><b>Passed today</b></div></div>`),
};

// ---------- sections ----------
const head = `<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(C.site.title.en)}</title>
<meta name="description" content="${esc(C.site.description.en)}">
<link rel="canonical" href="${C.site.url}/">
<meta property="og:type" content="profile"><meta property="og:title" content="${esc(C.site.title.en)}">
<meta property="og:description" content="${esc(C.site.description.en)}"><meta property="og:url" content="${C.site.url}/">
<meta property="og:image" content="${C.site.url}/images/profile.jpeg"><meta name="twitter:card" content="summary">
<meta name="theme-color" content="#F7F8FA" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0F141B" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.ico">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/css/main.css">
<script>(function(){var d=document.documentElement;try{var th=localStorage.getItem('theme');var lg=localStorage.getItem('lang');}catch(e){}
d.dataset.theme=th||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');if(lg==='fr'){d.dataset.lang='fr';d.lang='fr';}})();</script>
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Person', name: C.site.name, url: C.site.url, image: C.site.url + '/images/profile.jpeg',
  jobTitle: 'Senior .NET Engineer building AI systems', email: 'mailto:' + C.site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
  alumniOf: ['ESILV Paris', 'Loyola College', 'Dr. MGR University'], sameAs: [C.site.linkedin, C.site.github],
  knowsAbout: ['C#', 'ASP.NET Core', 'SQL Server', 'Azure DevOps', 'Python', 'FastAPI', 'LLM', 'LangGraph', 'RAG', 'Machine learning', 'Graph neural networks'],
})}</script>
<script>window.SITE_TITLE=${JSON.stringify({ en: C.site.title.en, fr: C.site.title.fr })};window.SITE_EMAIL=${JSON.stringify(C.site.email)};</script>
</head>`;

const cvMenu = (id) => `<details class="cv-menu" id="${id}"><summary class="btn btn-ghost sm">${I('download')}<span>${L(t('Download CV', 'Télécharger le CV'))}</span></summary>
  <div class="cv-pop" role="menu">${C.cvs.map(c => `<div class="cv-row"><span>${L(c.name)}</span><a href="${c.en}" download role="menuitem">EN</a><a href="${c.fr}" download role="menuitem" lang="fr">FR</a></div>`).join('')}</div></details>`;

const header = `<a class="skip" href="#main">${L(t('Skip to main content', 'Aller au contenu'))}</a>
<div class="opento"><div class="wrap"><b>${L(t('Open to', 'Ouvert à'))}</b>${C.openTo.map(o => `<span>${L(o)}</span>`).join('<i>·</i>')}</div></div>
<header class="top" id="top"><div class="wrap top-in">
  <a class="brand" href="#home">Srinivasan<span class="brand-last"> Dhakshanamoorthy</span></a>
  <nav class="nav" id="nav" aria-label="${esc('Main')}"><ul>${C.nav.map(([id, n]) => `<li><a href="#${id}">${L(n)}</a></li>`).join('')}</ul></nav>
  <div class="top-act">
    <div class="seg" role="group" aria-label="Language"><button type="button" data-set-lang="en" aria-pressed="true">EN</button><button type="button" data-set-lang="fr" aria-pressed="false" lang="fr">FR</button></div>
    <button type="button" class="icon-btn" id="themeBtn" ${A(t('Switch to dark theme', 'Passer au thème sombre'), 'aria-label')}>${I('moon', 'i t-moon')}${I('sun', 'i t-sun')}</button>
    ${cvMenu('cvTop')}
    <a class="btn btn-primary sm hide-sm" href="#contact">${L(t('Hire me', 'Me recruter'))}</a>
    <button type="button" class="icon-btn menu-btn" id="menuBtn" aria-controls="nav" aria-expanded="false" ${A(t('Open menu', 'Ouvrir le menu'), 'aria-label')}>${I('menu')}</button>
  </div></div></header>`;

const heroSec = `<section class="hero" id="home"><div class="wrap hero-grid">
  <div class="hero-txt">
    <div class="who"><img src="/images/profile-160.webp" srcset="/images/profile-160.webp 160w, /images/profile-480.webp 480w" sizes="64px" width="64" height="64" alt="${esc(C.site.name)}"><div><b>${esc(C.site.name)}</b><small>${L(C.hero.kicker)}</small></div></div>
    <h1>${esc(C.site.name)} <span class="h1-role">— ${L(C.hero.h1)}</span></h1>
    <p class="lead">${L(C.hero.lead)}</p>
    <dl class="facts">${C.hero.facts.map(([k, v, acc]) => `<div><dt>${L(k)}</dt><dd${acc ? ' class="acc"' : ''}>${acc ? '<i class="dot"></i>' : ''}${L(v)}</dd></div>`).join('')}</dl>
    <div class="cta"><a class="btn btn-primary" href="#vision">${L(t('See vision & AI work', 'Voir vision & IA'))}</a><a class="btn btn-ghost" href="#cv">${I('download')}${L(t('Download CV', 'Télécharger le CV'))}</a><a class="btn btn-text" href="#contact">${L(t('Contact', 'Contact'))}</a></div>
  </div>
  <div class="hero-vis">${windows.hero()}</div></div>
  <div class="foundation"><div class="wrap">
    <ul class="stats">${C.stats.map(([n, l]) => `<li><b>${n}</b><span>${L(l)}</span></li>`).join('')}</ul>
    <div class="skills"><span class="lab">${L(t('Skills', 'Compétences'))}</span><ul>${C.skills.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul></div>
    <div class="orgs"><ul>${C.orgs.map(o => `<li>${esc(o)}</li>`).join('')}</ul><div class="orgs-meta"><span><small>${L(t('Location', 'Lieu'))}</small> Paris / Remote</span><span><small>${L(t('Languages', 'Langues'))}</small> ${L(t('English C1 · French A2 · Tamil native', 'Anglais C1 · français A2 · tamoul natif'))}</span></div></div>
  </div></div></section>`;

const filterBar = (id, items, label) => `<div class="tabs" role="group" id="${id}" aria-label="${esc(label)}">${items.map(([v, n], i) => `<button type="button" data-filter="${v}" aria-pressed="${i === 0}">${L(n)}</button>`).join('')}</div>`;

const project = (p, i) => `<article class="proj${i % 2 ? ' flip' : ''}" data-cat="${p.cat}" id="p-${p.id}">
  <div class="proj-txt">
    <div class="badges"><span class="badge st-${p.status[0]}">${L(p.status[1])}</span>${p.tags.map(g => `<span class="badge">${L(g)}</span>`).join('')}</div>
    <h3>${TX(p.title)}</h3><p class="sub">${L(p.sub)}</p>${p.note && p.links.length ? `<p class="note">${L(p.note)}</p>` : ''}
    <dl class="pdl">
      <div><dt>${L(t('Problem', 'Problème'))}</dt><dd>${L(p.problem)}</dd></div>
      <div><dt>${L(t('Approach', 'Approche'))}</dt><dd>${L(p.approach)}</dd></div>
      <div><dt>${L(t('Stack', 'Stack'))}</dt><dd><ul class="chips">${p.stack.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul></dd></div>
      <div><dt>${L(t('Outcome', 'Résultats'))}</dt><dd><table class="kvt">${p.outcome.map(([k, v]) => `<tr><th scope="row">${L(k)}</th><td>${L(v)}</td></tr>`).join('')}</table></dd></div>
    </dl>
    <div class="links">${p.links.length ? p.links.map(([n, u], j) => `<a class="btn ${j === 0 ? 'btn-ghost' : 'btn-text'} sm" href="${u}" target="_blank" rel="noopener">${u.includes('github.com') ? I('github') : I('ext')}${L(n)}</a>`).join('') : `<span class="soon">${L(p.note)}</span>`}</div>
  </div>
  <div class="proj-vis">${windows[p.id]()}</div></article>`;

const projectsSec = `<section class="sec" id="projects"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">${L(t('AI first', 'L’IA d’abord'))}</p><h2>${L(t('AI projects', 'Projets IA'))}</h2>
    <p class="sec-lead">${L(t('Systems built with the same habits as banking software: traceable steps, tests, and a person who signs off.', 'Des systèmes construits avec les réflexes du logiciel bancaire : étapes traçables, tests, et une personne qui valide.'))}</p></div>
    <span class="count">${C.projects.length} ${L(t('projects', 'projets'))}</span></div>
  ${filterBar('projFilter', [['all', t('All', 'Tous')], ['ai', t('AI & ML', 'IA & ML')], ['web', t('Software & Web', 'Logiciel & Web')], ['enterprise', t('Enterprise', 'Entreprise')]], 'Filter projects')}
  <p class="filter-empty" hidden>${L(t('No featured projects in this category: see the sections below.', 'Aucun projet phare dans cette catégorie : voir les sections ci-dessous.'))}</p>
  <div class="proj-list" data-filter-scope>${C.projects.map(project).join('')}</div>
</div></section>`;

const visionSec = `<section class="sec sec-vision" id="vision"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">${L(t('Now building', 'En cours'))}</p><h2>${L(t('Computer vision', 'Vision par ordinateur'))}</h2>
    <p class="sec-lead">${L(C.vision.lead)}</p></div>
    <span class="count">${1 + C.vision.cards.length} ${L(t('projects', 'projets'))}</span></div>
  <div class="vis-feature">${project(C.vision.feature, 0)}</div>
  <ul class="vcards">${C.vision.cards.map(c => `<li class="vcard">${I('scan', 'i svc-i')}<span class="badge">${L(c.tag)}</span>
    <h3>${TX(c.title)}</h3><p>${L(c.text)}</p><ul class="chips">${c.stack.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
    <div class="vcard-f"><b>${L(c.result)}</b>${c.link[0].startsWith('#') ? `<a href="${c.link[0]}">${L(c.link[1])} →</a>` : `<a href="${c.link[0]}" target="_blank" rel="noopener">${I('github')}${L(c.link[1])}</a>`}</div></li>`).join('')}</ul>
</div></section>`;

const rowTable = (rows, cat, cap) => `<table class="idx"><caption>${L(cap)}</caption><thead><tr><th scope="col">${L(t('Project', 'Projet'))}</th><th scope="col">${L(t('Stack', 'Stack'))}</th><th scope="col">${L(t('Result', 'Résultat'))}</th><th scope="col"><span class="sr">Link</span></th></tr></thead><tbody>
  ${rows.map(([n, s, r, u]) => `<tr data-cat="${cat}"><th scope="row">${L(n)}</th><td class="mono">${L(s)}</td><td>${L(r)}</td><td><a href="${u}" target="_blank" rel="noopener" aria-label="Open">${u.includes('github.com') ? I('github') : I('ext')}</a></td></tr>`).join('')}</tbody></table>`;

const moreSec = `<section class="sec sec-alt" id="more"><div class="wrap">
  <div class="sec-head"><div><h2>${L(t('More work', 'Autres réalisations'))}</h2><p class="sec-lead">${L(t('Machine learning and data projects from the M.Sc., plus freelance websites.', 'Projets de machine learning et de données du Master, et sites web en freelance.'))}</p></div></div>
  <div data-filter-scope>${rowTable(C.moreWork.ml, 'ai', t('ML & data', 'ML & données'))}${rowTable(C.moreWork.web, 'web', t('Freelance web', 'Web freelance'))}</div>
</div></section>`;

const profSec = `<section class="sec" id="professional"><div class="wrap">
  <div class="sec-head"><div><p class="eyebrow">${L(t('Enterprise', 'Entreprise'))}</p><h2>${L(t('Professional projects', 'Projets professionnels'))}</h2>
    <p class="sec-lead">${L(t('Enterprise .NET delivery for banking, financial-operations, logistics and construction clients.', 'Livraisons .NET en entreprise pour des clients de la banque, des opérations financières, de la logistique et de la construction.'))}</p></div></div>
  <div data-filter-scope>${C.professional.map(p => `<article class="pro" data-cat="enterprise">
    <dl class="pro-meta"><div><dt>${L(t('Employer', 'Employeur'))}</dt><dd><b>${esc(p.employer)}</b></dd></div><div><dt>${L(t('Client', 'Client'))}</dt><dd>${L(p.client)}</dd></div>
      <div><dt>${L(t('Period', 'Période'))}</dt><dd>${L(p.period)}</dd></div><div><dt>${L(t('Role', 'Poste'))}</dt><dd>${L(p.role)}</dd></div></dl>
    <div class="pro-body"><h3>${L(p.title)}</h3><small class="lab">${L(t('What I built', 'Réalisation'))}</small><p>${L(p.built)}</p>
      ${p.results.length ? `<small class="lab">${L(t('Results', 'Résultats'))}</small><ul class="ticks">${p.results.map(r => `<li>${I('check', 'i ok')}${L(r)}</li>`).join('')}</ul>` : ''}
      <small class="lab">${L(t('Stack', 'Stack'))}</small><ul class="chips">${p.stack.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul></div></article>`).join('')}</div>
</div></section>`;

const Y0 = 2014, Y1 = 2027, pct = y => ((y - Y0) / (Y1 - Y0) * 100).toFixed(2);
const expSec = `<section class="sec sec-alt" id="experience"><div class="wrap">
  <div class="sec-head"><div><h2>${L(t('Experience', 'Expérience'))}</h2><p class="sec-lead">${L(t('Enterprise engineering across banking, IT services and construction, now specialising in AI and computer vision research.', 'Ingénierie en entreprise dans la banque, les services IT et la construction, désormais spécialisée en IA et en recherche en vision par ordinateur.'))}</p></div></div>
  ${filterBar('expFilter', [['all', t('All', 'Tout')], ['work', t('Work', 'Emploi')], ['edu', t('Education', 'Formation')], ['net', t('.NET / Backend', '.NET / Backend')], ['data', t('Data / AI', 'Data / IA')], ['research', t('Research', 'Recherche')]], 'Filter experience')}
  <div class="tl" aria-hidden="true"><div class="tl-bars">${C.timeline.map(([n, a, b], i) => `<span class="tl-seg${i === C.timeline.length - 1 ? ' now' : ''}" style="left:${pct(a)}%;width:${(pct(b) - pct(a)).toFixed(2)}%"><em>${esc(n)}</em></span>`).join('')}</div>
    <div class="tl-axis">${[2014, 2016, 2018, 2020, 2022, 2024, 2026].map(y => `<span style="left:${pct(y)}%">${y}</span>`).join('')}</div></div>
  <div data-exp-scope>
  ${C.experience.map(e => `<div class="xrow" data-type="${e.type}"><span class="x-when">${L(e.period)}</span><div class="x-who"><b>${L(e.role)}</b><small>${L(e.org)}</small></div><p>${L(e.text)}</p></div>`).join('')}
  <h3 class="edu-h" data-type="edu data research">${L(t('Education', 'Formation'))}</h3>
  <div class="edu">${C.education.map(e => `<div class="edu-c" data-type="${e.type}"><b>${L(e.degree)}</b><small>${esc(e.school)} · ${e.years}</small><p>${L(e.text)}</p></div>`).join('')}</div>
  </div>
</div></section>`;

const servicesSec = `<section class="sec" id="services"><div class="wrap">
  <div class="sec-head"><div><h2>${L(t('Services & expertise', 'Services & expertise'))}</h2><p class="sec-lead">${L(t('What I can take on for your team, as an employee or on contract.', 'Ce que je peux prendre en charge pour votre équipe, en poste ou en mission.'))}</p></div></div>
  <ul class="svc">${C.services.map(([ic, n, d]) => `<li>${I(ic, 'i svc-i')}<h3>${L(n)}</h3><p>${L(d)}</p></li>`).join('')}</ul>
</div></section>`;

const aboutSec = `<section class="sec sec-alt" id="about"><div class="wrap about">
  <div><h2>${L(t('About', 'À propos'))}</h2><p class="about-lead">${L(C.about.p1)}</p><p>${L(C.about.p2)}</p>
    <table class="langs"><caption>${L(t('Languages', 'Langues'))}</caption>${C.about.languages.map(([l, v]) => `<tr><th scope="row">${L(l)}</th><td>${L(v)}</td></tr>`).join('')}</table></div>
  <div><h3 class="trust-h">${L(t('Signals of trust', 'Signaux de confiance'))}</h3><ul class="trust">${C.about.trust.map(x => `<li>${I('shield', 'i acc-i')}<span>${L(x)}</span></li>`).join('')}</ul></div>
</div></section>`;

const contactSec = `<section class="sec" id="contact"><div class="wrap contact">
  <div><h2>${L(t('Contact', 'Contact'))}</h2><p class="sec-lead">${L(t('For a role, an internship or a freelance project, send a message and I will reply within a few days.', 'Pour un poste, un stage ou une mission freelance, envoyez-moi un message : je réponds sous quelques jours.'))}</p>
  <form class="cform" id="cform" novalidate>
    <div class="row2"><label>${L(t('Name', 'Nom'))}<input id="cf-name" name="name" autocomplete="name" required ${A(t('Your name', 'Votre nom'), 'placeholder')}></label>
      <label>${L(t('Email', 'E-mail'))}<input id="cf-email" name="email" type="email" autocomplete="email" required ${A(t('you@company.com', 'vous@entreprise.com'), 'placeholder')}></label></div>
    <fieldset><legend>${L(t('Subject', 'Objet'))}</legend><div class="radios">${C.subjects.map((s, i) => `<label class="radio"><input type="radio" name="subject" value="${esc(s.en)}" data-fr="${esc(s.fr)}"${i === 0 ? ' checked' : ''}><span>${L(s)}</span></label>`).join('')}</div></fieldset>
    <label>${L(t('Message', 'Message'))}<textarea id="cf-message" name="message" rows="5" required ${A(t('Tell me about the role or project', 'Parlez-moi du poste ou du projet'), 'placeholder')}></textarea></label>
    <div class="form-act"><button class="btn btn-primary" type="submit">${I('send')}${L(t('Send via Gmail', 'Envoyer via Gmail'))}</button>
      <button class="btn btn-ghost" type="button" id="cf-mailto">${I('mail')}${L(t('Open mail app', 'Ouvrir l’app mail'))}</button>
      <button class="btn btn-text" type="button" id="cf-copy">${I('copy')}${L(t('Copy message', 'Copier le message'))}</button>
      <button class="btn btn-text" type="button" id="cf-copy-email">${I('at')}${L(t('Copy email address', 'Copier l’adresse e-mail'))}</button></div>
    <p class="form-msg" id="cf-status" role="status" aria-live="polite"></p>
    <p class="hint">${L(t('Gmail opens in a new tab. "Open mail app" uses your device email app, and "Copy message" works even when pop-ups are blocked.', 'Gmail s’ouvre dans un nouvel onglet. « Ouvrir l’app mail » utilise l’application de votre appareil, et « Copier le message » fonctionne même si les pop-ups sont bloquées.'))}</p>
  </form></div>
  <aside class="c-side">
    <div class="card" id="cv"><div class="card-h"><b>${L(t('Download CV', 'Télécharger le CV'))}</b><small>${L(t('Updated 2026', 'Mis à jour en 2026'))}</small></div>
      ${C.cvs.map(c => `<div class="cvl"><div><b>${L(c.name)}</b><small>PDF</small></div><a href="${c.en}" download>${I('download')}EN</a><a href="${c.fr}" download lang="fr">${I('download')}FR</a></div>`).join('')}</div>
    <div class="card soft"><b>${L(t('Available now', 'Disponible maintenant'))}</b><small>${L(t('CDI · part-time · internship (stage) · freelance', 'CDI · temps partiel · stage · freelance'))}</small><small>${L(t('Paris & remote', 'Paris & à distance'))}</small></div>
    <ul class="clist">
      <li>${I('mail')}<a href="mailto:${C.site.email}">${C.site.email}</a><small>${L(t('Primary email', 'E-mail principal'))}</small></li>
      <li>${I('mail')}<a href="mailto:${C.site.emailAlt}">${C.site.emailAlt}</a><small>${L(t('Alternate email', 'E-mail secondaire'))}</small></li>
      <li>${I('phone')}<a href="tel:${C.site.phone.replace(/\s/g, '')}">${C.site.phone}</a><small>${L(t('Phone', 'Téléphone'))}</small></li>
      <li>${I('linkedin')}<a href="${C.site.linkedin}" target="_blank" rel="noopener">linkedin.com/in/srinivasand04</a><small>LinkedIn</small></li>
      <li>${I('github')}<a href="${C.site.github}" target="_blank" rel="noopener">github.com/srinivasand04</a><small>GitHub</small></li>
      <li>${I('globe')}<a href="${C.site.url}">srinivasand.com</a><small>${L(t('Website', 'Site web'))}</small></li>
      <li>${I('pin')}<span>Paris, France</span><small>${L(t('Location', 'Lieu'))}</small></li></ul>
  </aside></div></section>`;

const footer = `<footer class="foot"><div class="wrap foot-in">
  <div><b>${esc(C.site.name)}</b><small>${L(t('Senior .NET Engineer building AI systems, Paris', 'Ingénieur .NET senior qui construit des systèmes d’IA, Paris'))}</small></div>
  <nav aria-label="Footer"><b>${L(t('Navigate', 'Navigation'))}</b>${C.nav.map(([id, n]) => `<a href="#${id}">${L(n)}</a>`).join('')}</nav>
  <div class="foot-c"><b>${L(t('Connect', 'Contact'))}</b><a href="mailto:${C.site.email}">Email</a><a href="${C.site.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${C.site.github}" target="_blank" rel="noopener">GitHub</a></div>
  </div><div class="wrap foot-b"><small>${L(t('Hosted on Vercel', 'Hébergé sur Vercel'))} · © ${new Date().getFullYear()} ${esc(C.site.name)}</small>
  <a class="btn btn-ghost sm" href="#top">${I('up')}${L(t('Back to top', 'Haut de page'))}</a></div></footer>`;

const html = `${head}
<body>
${header}
<main id="main">
${heroSec}
${visionSec}
${projectsSec}
${moreSec}
${profSec}
${expSec}
${servicesSec}
${aboutSec}
${contactSec}
</main>
${footer}
<script src="/js/main.js" defer></script>
</body>
</html>
`;

const out = fileURLToPath(new URL('../portfolio-static/index.html', import.meta.url));
writeFileSync(out, html);
console.log('Wrote', out, (html.length / 1024).toFixed(1) + ' KB');
