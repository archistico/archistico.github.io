// ─────────────────────────────────────────────────────────────────────────
// archistico.github.io — script.js
// - archivio progetti filtrabile per area + ricerca testuale
// - menu mobile, voce di navigazione attiva, comparsa progressiva
// Dati verificati sui repository di github.com/archistico (dicembre 2026).
// Per aggiungere un progetto basta aggiungere un oggetto a PROJECTS.
// ─────────────────────────────────────────────────────────────────────────
'use strict';

const GH = 'https://github.com/archistico/';

const AREAS = {
  cad:  'CAD & ingegneria',
  sim:  'Simulazioni & giochi',
  art:  'Grafica generativa',
  desk: 'Desktop & librerie',
  web:  'Web & gestionali'
};

// repo: nome del repository su GitHub · name: nome mostrato (se diverso)
const PROJECTS = [
  // CAD & ingegneria
  { repo: 'OpenCad2D', area: 'cad', stack: 'C# · .NET 8 · Avalonia',
    desc: 'CAD 2D sperimentale costruito da zero, con geometria, strumenti, snap, quote ed export in livelli separati e testabili.' },
  { repo: 'StructuralSolver2D', area: 'cad', stack: 'C# · .NET 8',
    desc: 'Motore FEM 2D per travi, reticolari e telai piani in acciaio e legno, pensato per didattica e valutazioni preliminari.' },

  // Simulazioni & giochi
  { repo: 'NuclearReactorSimulator', name: 'Nuclear Reactor Simulator', area: 'sim', stack: 'C# · .NET 10 · Avalonia',
    desc: 'Simulatore didattico di una centrale ispirata agli RBMK: cinetica neutronica, barre di controllo, xeno, vapore, turbina e sala controllo.' },
  { repo: 'SimRisorse', area: 'sim', stack: 'C# · .NET 10 · Avalonia · SQLite',
    desc: 'Gestionale di risorse, popolazione e filiere produttive con interfaccia pixel art.' },
  { repo: 'GridPowerTycoon', name: 'GridPower Tycoon', area: 'sim', stack: 'C# · MonoGame',
    desc: 'Gestionale strategico 2D a griglia, con logica di dominio testabile e dati di bilanciamento in JSON.' },
  { repo: 'SimStradaC', name: 'RoadSignalSim', area: 'sim', stack: 'C# · .NET 8',
    desc: 'Simula il traffico su una strada a senso unico alternato regolata da due semafori.' },
  { repo: 'BlackjackSimulator', name: 'Blackjack Simulator', area: 'sim', stack: 'C# · .NET 8',
    desc: 'Ambiente didattico: Monte Carlo, probabilità esatte e valore atteso, strategia, conteggio Hi-Lo, analisi del rischio.' },
  { repo: 'formicaio', name: 'Formicaio', area: 'sim', stack: 'JavaScript · p5.js',
    desc: 'Colonia di formiche che evolve con un algoritmo genetico: genoma di mosse, soglia di bisogno, raggio di percezione.' },
  { repo: 'TwentyChoices', area: 'sim', stack: 'PHP · Symfony',
    desc: 'Prototipo di un gioco a venti scelte binarie con importi esclusivamente virtuali.' },

  // Grafica generativa
  { repo: 'GArchistico', name: 'GenerativeArt Studio', area: 'art', stack: 'C# · .NET 10 · Avalonia · SkiaSharp',
    desc: 'Arte generativa con 30 generatori, ricette JSON riproducibili ed export 4K; studio desktop e riga di comando.' },
  { repo: 'FlowPainter', area: 'art', stack: 'C# · .NET 10 · Avalonia',
    desc: 'Trasforma una foto in un nuovo dipinto generativo con pennellate guidate da campi di flusso.' },

  // Desktop & librerie
  { repo: 'IndustrialControls', name: 'IndustrialControls.Avalonia', area: 'desk', stack: 'C# · .NET 10 · Avalonia',
    desc: 'Controlli ispirati ai pannelli industriali anni Novanta: strumenti, allarmi, interruttori, trend.' },
  { repo: 'Ristretto', area: 'desk', stack: 'C# · .NET 10 · Avalonia · SQLite',
    desc: 'Raccolta di testi frequenti (firme, risposte, modelli) da richiamare con una scorciatoia o dal selettore. In sviluppo.' },
  { repo: 'WeeklyPlanner', area: 'desk', stack: 'C# · .NET 10 · Avalonia · SQLite',
    desc: 'Kanban settimanale a corsie, locale e senza server.' },
  { repo: 'CorpusLens', area: 'desk', stack: 'C# · .NET · Avalonia · SQLite',
    desc: 'Costruisce ed esplora corpora linguistici da EPUB e testi: concordanze KWIC, n-grammi, collocazioni.' },
  { repo: 'EReader', area: 'desk', stack: 'C# · .NET',
    desc: 'Lettore EPUB 2 e 3 a schermo intero nel terminale, che ricorda dove eri arrivata.' },
  { repo: 'Foto_CreaDB', name: 'FotoCreaDB', area: 'desk', stack: 'C# · WPF · SQLite',
    desc: 'Analizza grandi collezioni di foto, segnala i duplicati e aiuta a eliminarli.' },
  { repo: 'CIE', name: 'CIE Reader', area: 'desk', stack: 'C# · .NET 9 · WinForms',
    desc: 'Legge la Carta d\'Identità Elettronica con lettore smart card: dati anagrafici, MRZ con check digit, foto.' },
  { repo: 'ShadeOfColor2', name: 'ShadeOfColor', area: 'desk', stack: 'C# · .NET 8',
    desc: 'Trasforma qualsiasi file in un\'immagine PNG e lo ricostruisce identico.' },
  { repo: 'CountLinesOfCode', name: 'clsoc', area: 'desk', stack: 'C# · .NET 8',
    desc: 'Conta le righe di codice di una cartella da riga di comando.' },
  { repo: 'C-Sharp-e-.NET-in-pratica', name: 'C# e .NET in pratica', area: 'desk', stack: 'C# · .NET · ASP.NET Core · EF Core',
    desc: 'Testo e codice del libro: dal linguaggio alle architetture modulari, con test, web, async, sicurezza e DevOps.' },
  { repo: 'WPF-in-pratica', name: 'WPF in pratica', area: 'desk', stack: 'C# · WPF · MVVM',
    desc: 'Codice del libro: dalle fondamenta di XAML e binding a un\'applicazione desktop completa.' },

  // Web & gestionali
  { repo: 'StudioCommesse', name: 'Studio Commesse', area: 'web', stack: 'PHP · Symfony · SQLite',
    desc: 'Gestionale per studi tecnici: clienti, commesse, attività, ore, spese, incassi e report mensili.' },
  { repo: 'SymfonyAuthLab', name: 'Symfony Auth Lab', area: 'web', stack: 'PHP · Symfony · SQLite',
    desc: 'Laboratorio per confrontare password con TOTP e passkey WebAuthn, con sessioni revocabili, recupero e audit.' },
  { repo: 'webinout', name: 'InOut', area: 'web', stack: 'PHP · Symfony',
    desc: 'Gestionale dei movimenti personali di entrata e uscita.' },
  { repo: 'FitnessTracker', area: 'web', stack: 'PHP · Symfony · SQLite',
    desc: 'Web app per la palestra: profilo, archivio delle attrezzature e loro disponibilità. In sviluppo.' },
  { repo: 'Calendario', name: 'Calendario Studio', area: 'web', stack: 'HTML · CSS · JavaScript', demo: 'https://archistico.github.io/Calendario/',
    desc: 'Calendari A4 personalizzati e pronti da stampare, interamente nel browser.' },
  { repo: 'Cocktail', name: 'Cocktail Mood', area: 'web', stack: 'HTML · CSS · JavaScript', demo: 'https://archistico.github.io/Cocktail/',
    desc: 'Catalogo di ricette da esplorare per ingredienti, gusto e provenienza.' },
  { repo: 'pizza', name: 'Pizza Mood', area: 'web', stack: 'Vue 3 · Tailwind CSS', demo: 'https://archistico.github.io/pizza/',
    desc: 'Scegli gli ingredienti e trova le pizze che li contengono tutti: 112 ricette.' },
  { repo: 'DistanzeSpaziali', name: 'Distanze Spaziali', area: 'web', stack: 'HTML · CSS · JavaScript', demo: 'https://archistico.github.io/DistanzeSpaziali/',
    desc: 'Le distanze del sistema solare ricalcolate su una Terra grande come un atomo, un capello, un millimetro.' },
  { repo: 'BookCoverPdf', name: 'BookCover PDF', area: 'web', stack: 'HTML · JavaScript', demo: 'https://archistico.github.io/BookCoverPdf/',
    desc: 'Genera la base tecnica di una copertina: dorso, alette, abbondanze, segni di piega, ISBN/EAN-13.' },
  { repo: 'Sillabazione', area: 'web', stack: 'JavaScript',
    desc: 'Motore di sillabazione per l\'italiano, separato dal DOM e coperto da test.' }
];

// ───────────────────────────────────────────────────────────── archivio
const $archive = document.getElementById('archive');
const $filters = document.getElementById('filters');
const $count = document.getElementById('count');
const $search = document.getElementById('project-search');

let activeArea = 'all';
let query = '';

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// evidenzia la ricerca nel testo (insensibile ad accenti e maiuscole)
function highlight(text) {
  const safe = esc(text);
  if (!query) return safe;
  const n = norm(text);
  const q = norm(query);
  const i = n.indexOf(q);
  if (i < 0) return safe;
  // la normalizzazione NFD+rimozione diacritici conserva la lunghezza per i caratteri italiani precomposti
  return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}

function matches(p) {
  if (activeArea !== 'all' && p.area !== activeArea) return false;
  if (!query) return true;
  return norm([p.name || p.repo, p.repo, p.stack, p.desc, AREAS[p.area]].join(' ')).includes(norm(query));
}

function renderFilters() {
  const counts = PROJECTS.reduce((acc, p) => (acc[p.area] = (acc[p.area] || 0) + 1, acc), {});
  const entries = [['all', 'Tutti', PROJECTS.length], ...Object.keys(AREAS).map(k => [k, AREAS[k], counts[k] || 0])];
  $filters.innerHTML = entries.map(([key, label, n]) =>
    `<button type="button" data-area="${key}" aria-pressed="${key === activeArea}">${esc(label)}<span class="n">${n}</span></button>`
  ).join('');
}

function renderArchive() {
  const shown = PROJECTS.filter(matches);
  $count.textContent = shown.length === 1 ? '1 progetto' : `${shown.length} progetti`;

  if (!shown.length) {
    $archive.innerHTML = '<li class="empty">Nessun progetto corrisponde. Prova un altro termine o scegli «Tutti».</li>';
    return;
  }

  $archive.innerHTML = shown.map(p => {
    const title = p.name || p.repo;
    const url = GH + p.repo;
    return `<li>
      <div>
        <h4><a href="${url}" target="_blank" rel="noopener">${highlight(title)}</a></h4>
        <span class="area">${esc(AREAS[p.area])}</span>
      </div>
      <p class="desc">${highlight(p.desc)}<span class="stack">${highlight(p.stack)}</span></p>
      <div class="acts">
        <a href="${url}" target="_blank" rel="noopener" aria-label="Codice di ${esc(title)} su GitHub">Codice</a>
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" aria-label="Prova ${esc(title)} online">Demo ↗</a>` : ''}
      </div>
    </li>`;
  }).join('');
}

if ($archive && $filters && $search) {
  $filters.addEventListener('click', e => {
    const btn = e.target.closest('button[data-area]');
    if (!btn) return;
    activeArea = btn.dataset.area;
    $filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderArchive();
  });

  let t;
  $search.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => { query = $search.value.trim(); renderArchive(); }, 120);
  });

  renderFilters();
  renderArchive();
}

// ───────────────────────────────────────────────────────────── menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.visually-hidden').textContent = open ? 'Chiudi il menu' : 'Apri il menu';
  nav.classList.toggle('is-open', open);
}

if (toggle && nav) {
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 821px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
}

// ─────────────────────────────────────────────── voce di navigazione attiva
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.removeAttribute('aria-current'));
      const link = navLinks.find(a => a.getAttribute('href') === '#' + entry.target.id);
      if (link) link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));
}

// ───────────────────────────────────────────────────── comparsa progressiva
const revealTargets = document.querySelectorAll('.section-head, .tracks, .timeline li, .feature, .demo, .panel, .contacts');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// ───────────────────────────────────────────────────────────── anno
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
