const { useState, useEffect, useMemo, useRef } = React;

// <bedside-dark>
// --- Dark theme layer ---
// The UI is written in light-mode Tailwind classes. Rather than add a dark:
// variant to every class, this remaps each colour utility the app uses when
// <html> has class "dark". Anything inside .light-lock (the PNG export cards)
// is excluded so exported images stay light.
(() => {
  const tints = { // Tailwind 300 / 400 / 500 as "r,g,b"
    amber: ['252,211,77', '251,191,36', '245,158,11'], blue: ['147,197,253', '96,165,250', '59,130,246'],
    cyan: ['103,232,249', '34,211,238', '6,182,212'], emerald: ['110,231,183', '52,211,153', '16,185,129'],
    fuchsia: ['240,171,252', '232,121,249', '217,70,239'], green: ['134,239,172', '74,222,128', '34,197,94'],
    indigo: ['165,180,252', '129,140,248', '99,102,241'], lime: ['190,242,100', '163,230,53', '132,204,22'],
    orange: ['253,186,116', '251,146,60', '249,115,22'], pink: ['249,168,212', '244,114,182', '236,72,153'],
    purple: ['216,180,254', '192,132,252', '168,85,247'], red: ['252,165,165', '248,113,113', '239,68,68'],
    rose: ['253,164,175', '251,113,133', '244,63,94'], sky: ['125,211,252', '56,189,248', '14,165,233'],
    stone: ['214,211,209', '168,162,158', '120,113,108'], teal: ['94,234,212', '45,212,191', '20,184,166'],
    violet: ['196,181,253', '167,139,250', '139,92,246'],
    yellow: ['253,224,71', '250,204,21', '234,179,8'],
  };
  const neutrals = {
    'bg-white': 'background-color:#151f32', 'bg-slate-50': 'background-color:#101a2b',
    'bg-slate-50/50': 'background-color:rgba(16,26,43,.5)', 'bg-slate-100': 'background-color:#0b1220',
    'bg-slate-100/95': 'background-color:rgba(11,18,32,.95)', 'bg-slate-200': 'background-color:#24324a',
    'text-slate-900': 'color:#f1f5f9', 'text-slate-800': 'color:#e2e8f0', 'text-slate-700': 'color:#cbd5e1',
    'text-slate-600': 'color:#a8b4c6', 'text-slate-500': 'color:#94a3b8', 'text-slate-400': 'color:#7d8ba1',
    'text-slate-300': 'color:#4a5a73', 'text-slate-200': 'color:#33425a',
    'border-slate-100': 'border-color:#1d2940', 'border-slate-200': 'border-color:#263449',
    'border-slate-200/50': 'border-color:rgba(38,52,73,.5)', 'border-slate-300': 'border-color:#33435c',
  };
  const hoverNeutrals = {
    'hover:bg-white': 'background-color:#1b2740', 'hover:bg-slate-50': 'background-color:#1b2740',
    'hover:bg-slate-100': 'background-color:#1f2c45', 'hover:bg-slate-300': 'background-color:#2f3e58',
    'hover:text-slate-600': 'color:#cbd5e1', 'hover:text-slate-700': 'color:#e2e8f0',
  };
  const esc = (c) => c.replace(/[:/]/g, (m) => '\\' + m);
  const rules = [];
  const add = (cls, decl, hover) => rules.push(`html.dark .${esc(cls)}${hover ? ':hover' : ''}:not(.light-lock *){${decl}}`);
  Object.entries(neutrals).forEach(([c, d]) => add(c, d));
  Object.entries(hoverNeutrals).forEach(([c, d]) => add(c, d, true));
  Object.entries(tints).forEach(([f, [c300, c400, c500]]) => {
    [['50', 0.12], ['100', 0.2]].forEach(([shade, a]) => {
      add(`bg-${f}-${shade}`, `background-color:rgba(${c500},${a})`);
      [10, 50, 80].forEach((o) => add(`bg-${f}-${shade}/${o}`, `background-color:rgba(${c500},${(a * o / 100).toFixed(3)})`));
      add(`hover:bg-${f}-${shade}`, `background-color:rgba(${c500},${a + 0.06})`, true);
    });
    ['500', '600'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c400})`));
    ['700', '800', '900'].forEach((s) => add(`text-${f}-${s}`, `color:rgb(${c300})`));
    ['500', '600'].forEach((s) => add(`hover:text-${f}-${s}`, `color:rgb(${c300})`, true));
    [['100', 0.28], ['200', 0.35], ['300', 0.45]].forEach(([s, a]) => {
      add(`border-${f}-${s}`, `border-color:rgba(${c500},${a})`);
      add(`hover:border-${f}-${s}`, `border-color:rgba(${c500},.6)`, true);
    });
  });
  const style = document.createElement('style');
  style.id = 'dark-theme-layer';
  style.textContent = rules.join('\n');
  document.head.appendChild(style);
})();
// </bedside-dark>

const DATA = window.TRAVEL_DATA;

// --- Native SVG Icons (matching Bronchodilator Bedside UI) ---
const ShieldPlus = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M8 11h8" /><path d="M12 7v8" /></svg>);
const RotateCcw = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>);
const ActivityIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>);
const MountainIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m8 3 4 8 5-5 5 15H2L8 3z" /></svg>);
const GlobeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>);
const MapIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" /></svg>);
const TableIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="4" x2="9" y2="20" /></svg>);
const LayoutGrid = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>);
const HistoryIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></svg>);
const Sparkles = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4M3 5h4M19 3v4M17 5h4" /></svg>);
const SunIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>);
const MoonIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>);
const AlertTriangle = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>);
const InfoIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>);
const SearchIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>);
const PawIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" /></svg>);
const TentIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3.5 21 14 3" /><path d="M20.5 21 10 3" /><path d="M15.5 21 12 15l-3.5 6" /><path d="M2 21h20" /></svg>);
const CompassIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>);
const UsersIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>);
const ACT_ICONS = { animals: PawIcon, outdoor: TentIcon, remote: CompassIcon, pilgrim: UsersIcon, fast: MountainIcon };
const MosquitoIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 5V2" /><circle cx="12" cy="7" r="2" /><ellipse cx="12" cy="14" rx="2" ry="5" /><path d="M10 10C6 7 3 8 3 10.5c0 2 3.5 2.5 7 1.5" /><path d="M14 10c4-3 7-2 7 .5 0 2-3.5 2.5-7 1.5" /><path d="M10 14 5 18M14 14l5 4M10.5 17 7 22M13.5 17 17 22" /></svg>);
const BrainIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" /><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" /><path d="M12 5v13" /></svg>);
const DropletIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>);
const UtensilsIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>);
const ThermometerIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" /></svg>);
const SyringeIcon = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3" /></svg>);
const DISEASE_ICONS = { routine: ShieldPlus, hepa: UtensilsIcon, hepb: SyringeIcon, yf: ThermometerIcon, typhoid: DropletIcon, je: BrainIcon, rabies: PawIcon, meningo: UsersIcon, malaria: MosquitoIcon, climate: GlobeIcon };
const X = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>);

// --- Meaning Colours (Bedside UI: one colour = one clinical meaning) ---
const LEVEL_STYLE = {
  required: {
    card: 'border-rose-200 bg-white border-l-4 border-l-rose-500',
    chip: 'border-rose-200 bg-rose-50 text-rose-700'
  },
  recommended: {
    card: 'border-emerald-200 bg-white border-l-4 border-l-emerald-500',
    chip: 'border-emerald-200 bg-emerald-50 text-emerald-700'
  },
  consider: {
    card: 'border-amber-200 bg-white border-l-4 border-l-amber-500',
    chip: 'border-amber-200 bg-amber-50 text-amber-700'
  },
  'not needed': {
    card: 'border-slate-200 bg-white border-l-4 border-l-slate-400',
    chip: 'border-slate-200 bg-slate-100 text-slate-600'
  },
  avoid: {
    card: 'border-slate-200 bg-slate-50 border-l-4 border-l-rose-400 opacity-75',
    chip: 'border-rose-200 bg-rose-50 text-rose-700'
  },
  underage: {
    card: 'border-slate-200 bg-slate-50 border-l-4 border-l-rose-400',
    chip: 'border-rose-200 bg-rose-50 text-rose-700'
  }
};

// altitude risk tier -> meaning colour
const ALT_STYLE = { low: LEVEL_STYLE.recommended, moderate: LEVEL_STYLE.consider, high: LEVEL_STYLE.required };

const REGION_CHIP = {
  sea: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  ea: 'border-teal-200 bg-teal-50 text-teal-700',
  sa: 'border-amber-200 bg-amber-50 text-amber-700',
  mena: 'border-violet-200 bg-violet-50 text-violet-700',
  af: 'border-rose-200 bg-rose-50 text-rose-700',
  eu: 'border-blue-200 bg-blue-50 text-blue-700',
  am: 'border-sky-200 bg-sky-50 text-sky-700',
  oc: 'border-cyan-200 bg-cyan-50 text-cyan-700'
};

// Map highlight palette per clinical region, matched to REGION_CHIP hues
const REGION_MAP = {
  sea:  { fillLight: '#6ee7b7', fillDark: '#065f46', strokeLight: '#059669', strokeDark: '#34d399' },
  ea:   { fillLight: '#5eead4', fillDark: '#115e59', strokeLight: '#0d9488', strokeDark: '#2dd4bf' },
  sa:   { fillLight: '#fcd34d', fillDark: '#92400e', strokeLight: '#d97706', strokeDark: '#fbbf24' },
  mena: { fillLight: '#c4b5fd', fillDark: '#5b21b6', strokeLight: '#7c3aed', strokeDark: '#a78bfa' },
  af:   { fillLight: '#fda4af', fillDark: '#9f1239', strokeLight: '#e11d48', strokeDark: '#fb7185' },
  eu:   { fillLight: '#93c5fd', fillDark: '#1e40af', strokeLight: '#2563eb', strokeDark: '#60a5fa' },
  am:   { fillLight: '#7dd3fc', fillDark: '#075985', strokeLight: '#0284c7', strokeDark: '#38bdf8' },
  oc:   { fillLight: '#67e8f9', fillDark: '#155e75', strokeLight: '#0891b2', strokeDark: '#22d3ee' }
};

const PREV_STYLE = {
  high: { fillLight: '#fb7185', fillDark: '#e11d48', chip: 'border-rose-200 bg-rose-50 text-rose-700' },
  mod:  { fillLight: '#fbbf24', fillDark: '#d97706', chip: 'border-amber-200 bg-amber-50 text-amber-700' },
  low:  { fillLight: '#38bdf8', fillDark: '#0284c7', chip: 'border-sky-200 bg-sky-50 text-sky-700' },
  none: { fillLight: '#f1f5f9', fillDark: '#1e293b', chip: 'border-slate-200 bg-slate-100 text-slate-600' }
};

const MAP_LAYER_KEYS = ['climate', 'yf', 'malaria', 'je', 'typhoid', 'rabies', 'meningo', 'hepa'];

const WORLD_PATHS = window.WORLD_PATHS || {};

const ChangelogModal = ({ t, lang, onClose }) => (
  <div role="dialog" aria-modal="true" aria-label={t.changelogTitle} className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] md-modal">
      <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 bg-slate-50 rounded-t-2xl shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-200 text-slate-700 rounded-xl"><HistoryIcon className="w-5 h-5" /></div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">{t.changelogTitle}</h2>
            <p className="text-xs text-slate-500">{t.changelogSub}</p>
          </div>
        </div>
        <button onClick={onClose} aria-label={t.detailClose} title={t.detailClose} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4 sm:p-6 flex-grow overflow-y-auto flex flex-col gap-4 bg-slate-50/50">
        {DATA.CHANGELOG.map((log, idx) => {
          const lt = lang === 'th' ? DATA.CHANGELOG_TH[log.version] : null;
          const feats = lt ? lt.features : log.features;
          const fixes = lt ? lt.bugs : log.bugs;
          return (
            <div key={log.version} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm relative">
              {idx === 0 && <div className="absolute top-0 right-0 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg rounded-tr-xl uppercase tracking-widest">{t.latest}</div>}
              <div className="flex items-baseline justify-between mb-3 border-b border-slate-100 pb-3">
                <h3 className="text-lg font-extrabold text-slate-800">{log.version}</h3>
                <span className="text-xs font-bold text-slate-500">{lt ? lt.date : log.date}</span>
              </div>
              {feats.length > 0 && (
                <div>
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> {t.newFeatures}</span>
                  <ul className="text-xs text-slate-700 space-y-1.5 pl-5 list-disc">
                    {feats.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                </div>
              )}
              {fixes.length > 0 && (
                <div className="mt-3">
                  <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><X className="w-3 h-3" /> {t.bugFixes}</span>
                  <ul className="text-xs text-slate-700 space-y-1.5 pl-5 list-disc">
                    {fixes.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

const LegendModal = ({ t, onClose }) => {
  const chip = (cls, text) => <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 leading-none whitespace-nowrap ${cls}`}>{text}</span>;
  const row = (sample, desc, k) => (
    <div key={k} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1.5 border-b border-slate-200 last:border-b-0 text-xs min-w-0">
      <span className="shrink-0 inline-flex items-center gap-1 min-w-[96px]">{sample}</span>
      <span className="text-slate-600 font-medium leading-snug break-words min-w-0 flex-1 basis-40">{desc}</span>
    </div>
  );
  return (
    <div role="dialog" aria-modal="true" aria-label={t.legendTitle} className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 print:hidden" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl flex flex-col max-h-[92vh] md-modal">
        <div className="flex items-start justify-between gap-3 p-4 sm:p-5 border-b border-slate-100 bg-slate-50 rounded-t-2xl shrink-0">
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">{t.legendTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.legendSub}</p>
          </div>
          <button onClick={onClose} aria-label={t.detailClose} title={t.detailClose} className="p-2 -m-1 text-slate-500 hover:text-slate-700 hover:bg-white rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-3 sm:p-5 flex-grow overflow-y-auto flex flex-col gap-3 bg-white">
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">{t.legendStatus}</h3>
            {row(chip(LEVEL_STYLE.required.chip, t.levels.required), t.legendRows.req, 'req')}
            {row(chip(LEVEL_STYLE.recommended.chip, t.levels.recommended), t.legendRows.rec, 'rec')}
            {row(chip(LEVEL_STYLE.consider.chip, t.levels.consider), t.legendRows.con, 'con')}
            {row(chip(LEVEL_STYLE['not needed'].chip, t.levels['not needed']), t.legendRows.off, 'off')}
            {row(chip(LEVEL_STYLE.avoid.chip, t.malBadges.avoid), t.legendRows.avoid, 'avoid')}
          </section>
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">{t.legendRegions}</h3>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(REGION_CHIP).map((rk) => (
                <span key={rk} className={`text-[10px] font-bold rounded border px-1.5 py-0.5 ${REGION_CHIP[rk]}`}>{t.regions[rk]}</span>
              ))}
            </div>
          </section>
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-3 sm:p-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">{t.legendClimate}</h3>
            {Object.keys(DATA.CLIMATE_ZONES).map((zk) => {
              const z = DATA.CLIMATE_ZONES[zk];
              return row(chip(z.chip, z.label[t.isTh ? 'th' : 'en']), z.desc[t.isTh ? 'th' : 'en'], zk);
            })}
          </section>
        </div>
        <div className="flex items-center justify-end gap-2 p-3 sm:p-4 border-t border-slate-100 shrink-0">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 transition-colors">{t.detailClose}</button>
        </div>
      </div>
    </div>
  );
};

const DisclaimerSection = ({ t }) => (
  <section className="mt-10 md:mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-4 md:p-5 print:hidden" aria-labelledby="disclaimer-heading">
    <h2 id="disclaimer-heading" className="text-sm font-extrabold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
      <AlertTriangle className="w-4 h-4 shrink-0" /> {t.discTitle}
    </h2>
    <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm text-amber-900 leading-relaxed">
      {t.discPoints.map((p, i) => <li key={i}>{p}</li>)}
    </ul>
  </section>
);

const ReferencesSection = ({ t }) => {
  const [open, setOpen] = useState(false);
  let n = 0;
  return (
    <section className="mt-8 md:mt-10 pt-5 border-t border-slate-200 print:hidden" aria-labelledby="refs-heading">
      <h2 id="refs-heading" className="text-sm font-extrabold text-slate-700 uppercase tracking-wider">
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="refs-list" className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50 transition-colors shadow-sm">
          <span className="uppercase tracking-wider text-xs md:text-sm">{t.refTitle} <span className="text-slate-500 font-bold normal-case tracking-normal">({DATA.REFERENCES.length})</span></span>
          <span className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
        </button>
      </h2>
      <div id="refs-list" className="md-collapse" data-open={open}>
        <div>
          <div className="mt-3 flex flex-col gap-4 bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            {DATA.REF_GROUPS.map((g) => (
              <div key={g.id}>
                <h3 className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-2 pb-1 border-b border-slate-200">{t.isTh ? g.th : g.en}</h3>
                <ol className="flex flex-col gap-2.5">
                  {g.keys.map((k) => {
                    const r = DATA.REFERENCES.find((x) => x.key === k);
                    n += 1;
                    return (
                      <li key={r.key} className="flex gap-2.5 text-xs text-slate-600 leading-relaxed">
                        <span className="shrink-0 font-bold text-slate-500 tabular-nums w-4 text-right">{n}.</span>
                        <span className="min-w-0">
                          {r.cite}{' '}
                          {r.url && <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline break-all">{r.url}</a>}
                          <span className="block text-[11px] text-slate-500 mt-0.5"><span className="font-bold">{t.refUsedFor}:</span> {t.refUsed[r.key]}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

function App() {
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState(() => document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  const [tab, setTab] = useState('trip');
  const [destView, setDestView] = useState('map');
  const [malView, setMalView] = useState('cards');
  const [mapMiss, setMapMiss] = useState(false);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showLegend, setShowLegend] = useState(false);

  // Itinerary & Traveler state
  const [country, setCountry] = useState('Thailand');
  const [search, setSearch] = useState('');
  const [regFilter, setRegFilter] = useState('all');
  const [mapLayer, setMapLayer] = useState('climate');
  const [days, setDays] = useState('14');
  const [depart, setDepart] = useState('21');
  const [rural, setRural] = useState(false);
  const [rainy, setRainy] = useState(false);
  const [elev, setElev] = useState('0');
  const [prior, setPrior] = useState('none');
  const [age, setAge] = useState('30');
  const [acts, setActs] = useState({ animals: false, outdoor: false, remote: false, pilgrim: false, fast: false });
  const [meds, setMeds] = useState({ pregnant: false, immuno: false, psych: false, seizure: false, cardiac: false, renal: false });

  // Self-treatment states
  const [tdState, setTdState] = useState({ sev: 'mild', asia: true, blood: false, fever: false, dehydr: false, persist: false });
  const [amsState, setAmsState] = useState({ ataxia: false, breath: false, headache: true, sev: 'mild', worse: false });

  const t = DATA.TEXT[lang];
  const countryNames = useMemo(() => Object.keys(DATA.COUNTRIES), []);
  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return countryNames.filter((n) => {
      const c = DATA.COUNTRIES[n];
      if (regFilter !== 'all' && c.reg !== regFilter) return false;
      if (!q) return true;
      return n.toLowerCase().includes(q) || c.th.includes(q);
    });
  }, [countryNames, regFilter, search]);
  const filteredSet = useMemo(() => new Set(filteredCountries), [filteredCountries]);
  const prevByCountry = useMemo(() => {
    if (mapLayer === 'climate') return null;
    const m = {};
    countryNames.forEach((n) => { m[n] = DATA.diseasePrevalence(DATA.COUNTRIES[n], mapLayer, lang); });
    return m;
  }, [countryNames, mapLayer, lang]);

  const [cam, setCam] = useState(DATA.REGION_VIEWBOX.all);
  const camRef = useRef(DATA.REGION_VIEWBOX.all);
  const svgRef = useRef(null);
  const rafRef = useRef(null);
  const dragRef = useRef(null);
  const ptrsRef = useRef(new Map());
  const pinchRef = useRef(null);
  const movedRef = useRef(false);

  const clampCam = ([x, y, w, h]) => {
    const ar = 720 / 295;
    const W = Math.min(720, Math.max(48, w, (h || 0) * ar));
    const H = W / ar;
    const cx = x + w / 2, cy = y + (h || H) / 2;
    const X = Math.max(0, Math.min(720 - W, cx - W / 2));
    const Y = Math.max(15, Math.min(310 - H, cy - H / 2));
    return [X, Y, W, H];
  };

  const setCamNow = (next) => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    const c = clampCam(next);
    camRef.current = c;
    setCam(c);
  };

  const glideCam = (target) => {
    const to = clampCam(target);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setCamNow(to); return; }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const from = [...camRef.current];
    const t0 = performance.now(), dur = 340;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3); // Material 3 emphasized decelerate
      const cur = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e, from[2] + (to[2] - from[2]) * e, from[3] + (to[3] - from[3]) * e];
      camRef.current = cur;
      setCam(cur);
      rafRef.current = p < 1 ? requestAnimationFrame(step) : null;
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  const setRegionZoom = (rk) => {
    setRegFilter(rk);
    if (rk !== 'all') { setCountry(''); setMapMiss(false); }
    glideCam(DATA.REGION_VIEWBOX[rk] || DATA.REGION_VIEWBOX.all);
  };

  const zoomBy = (factor) => {
    const [x, y, w, h] = camRef.current;
    const nw = w * factor;
    const nh = nw * (295 / 720);
    glideCam([x + (w - nw) / 2, y + (h - nh) / 2, nw, nh]);
  };

  const zoomAt = (factor, clientX, clientY, smooth) => {
    const el = svgRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const fx = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    const fy = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
    const [x, y, w, h] = camRef.current;
    const nw = Math.min(720, Math.max(48, w * factor));
    const nh = nw * (295 / 720);
    const next = [x + (w - nw) * fx, y + (h - nh) * fy, nw, nh];
    if (smooth) glideCam(next); else setCamNow(next);
  };

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      const step = Math.max(-120, Math.min(120, e.deltaY));
      zoomAt(Math.exp(step * (e.ctrlKey ? 0.008 : 0.0022)), e.clientX, e.clientY, false);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [destView, tab]);

  const onMapPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const ptrs = ptrsRef.current;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) {
      movedRef.current = false;
      pinchRef.current = null;
      dragRef.current = { sx: e.clientX, sy: e.clientY, cam: [...camRef.current] };
    } else if (ptrs.size === 2) {
      movedRef.current = true;
      dragRef.current = null;
      const [p1, p2] = [...ptrs.values()];
      pinchRef.current = {
        dist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
        mx: (p1.x + p2.x) / 2, my: (p1.y + p2.y) / 2,
        cam: [...camRef.current]
      };
    }
  };
  const onMapPointerMove = (e) => {
    const ptrs = ptrsRef.current;
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = e.currentTarget.getBoundingClientRect();
    if (ptrs.size === 2 && pinchRef.current) {
      const [p1, p2] = [...ptrs.values()];
      const curDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
      const pr = pinchRef.current;
      const [x, y, w, h] = pr.cam;
      const nw = Math.min(720, Math.max(48, w * (pr.dist / curDist)));
      const nh = nw * (295 / 720);
      const fx = (pr.mx - r.left) / r.width, fy = (pr.my - r.top) / r.height;
      const dx = ((mx - pr.mx) / r.width) * nw, dy = ((my - pr.my) / r.height) * nh;
      setCamNow([x + (w - nw) * fx - dx, y + (h - nh) * fy - dy, nw, nh]);
      return;
    }
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) movedRef.current = true;
    if (!movedRef.current) return;
    const ox = -(dx / r.width) * d.cam[2];
    const oy = -(dy / r.height) * d.cam[3];
    setCamNow([d.cam[0] + ox, d.cam[1] + oy, d.cam[2], d.cam[3]]);
  };
  const onMapPointerUp = (e) => {
    const ptrs = ptrsRef.current;
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinchRef.current = null;
    if (ptrs.size === 1) {
      const [p] = [...ptrs.values()];
      dragRef.current = { sx: p.x, sy: p.y, cam: [...camRef.current] };
    } else {
      dragRef.current = null;
    }
  };
  const onMapDoubleClick = (e) => {
    zoomAt(0.55, e.clientX, e.clientY, true);
  };

  const vb = cam;
  const mapScale = Math.max(0.16, vb[2] / 720);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (showLegend) setShowLegend(false);
        else if (showChangelog) setShowChangelog(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showLegend, showChangelog]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    try { localStorage.setItem('travel-medicine-theme', next); } catch (e) {}
    setTheme(next);
  };

  const selectCountry = (n) => {
    if (!n || !DATA.COUNTRIES[n]) { setMapMiss(true); return; }
    setMapMiss(false);
    setCountry(n);
    const c = DATA.COUNTRIES[n];
    setTdState((s) => ({ ...s, asia: c.reg === 'sea' || c.reg === 'sa' }));
    const [px, py] = DATA.proj(c.ll);
    const [cx, cy, cw, ch] = camRef.current;
    if (px < cx || px > cx + cw || py < cy || py > cy + ch) {
      glideCam([px - cw / 2, py - ch / 2, cw, ch]);
    }
  };

  const clearCase = () => {
    setCountry('');
    setSearch('');
    setRegFilter('all');
    setMapLayer('climate');
    setMapMiss(false);
    glideCam(DATA.REGION_VIEWBOX.all);
    setDays('');
    setDepart('');
    setRural(false);
    setRainy(false);
    setElev('');
    setPrior('none');
    setAge('');
    setActs({ animals: false, outdoor: false, remote: false, pilgrim: false, fast: false });
    setMeds({ pregnant: false, immuno: false, psych: false, seizure: false, cardiac: false, renal: false });
    setTdState({ sev: 'mild', asia: true, blood: false, fever: false, dehydr: false, persist: false });
    setAmsState({ ataxia: false, breath: false, headache: false, sev: 'mild', worse: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMapLayer = (id) => {
    setDestView('map');
    setMapLayer(id);
    requestAnimationFrame(() => document.getElementById('travel-map-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
  };

  const handleMapClick = (e) => {
    if (movedRef.current) { movedRef.current = false; return; }
    const hit = e.target.closest ? e.target.closest('[data-country]') : null;
    if (hit) { selectCountry(hit.getAttribute('data-country')); return; }
    const r = e.currentTarget.getBoundingClientRect();
    const lon = (vb[0] + ((e.clientX - r.left) / r.width) * vb[2]) / 2 - 180;
    const lat = 90 - (vb[1] + ((e.clientY - r.top) / r.height) * vb[3]) / 2;
    selectCountry(DATA.nearestCountry(lon, lat, filteredCountries.length ? filteredCountries : countryNames));
  };

  const num = (v, fb, min = 0) => (v === '' ? fb : Math.max(min, Number(v) || 0));
  const tripObj = useMemo(() => ({
    days: num(days, 14, 1), rural, rainy, elev: num(elev, 0), prior, ...acts
  }), [days, rural, rainy, elev, prior, acts]);

  const ptObj = useMemo(() => ({
    age: num(age, 30), depart: num(depart, 21), ...meds
  }), [age, depart, meds]);

  const curCountry = country ? DATA.COUNTRIES[country] : null;
  const vxList = useMemo(() => curCountry ? DATA.vaccines(curCountry, tripObj, ptObj, lang) : [], [curCountry, tripObj, ptObj, lang]);
  const malRes = useMemo(() => curCountry ? DATA.malaria(curCountry, tripObj, ptObj, lang) : null, [curCountry, tripObj, ptObj, lang]);
  const altRisk = useMemo(() => DATA.altitudeRisk(tripObj), [tripObj]);
  const tdRes = useMemo(() => DATA.td({ ...tdState, age: ptObj.age, pregnant: meds.pregnant, renal: meds.renal }, lang), [tdState, ptObj, meds, lang]);
  const amsRes = useMemo(() => DATA.ams(amsState, lang, ptObj), [amsState, ptObj, lang]);
  const blanks = Object.entries({ days, depart, age }).filter(([, v]) => v === '').map(([k]) => t.assumedNames[k]);
  const profileNote = (
    <p data-profile-note className="text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5">
      {t.profileLabel} {[age === '' ? t.profileNoAge : `${t.profileAge} ${ptObj.age}`, meds.pregnant && t.meds.pregnant, meds.renal && t.meds.renal].filter(Boolean).join(' • ')}. {t.profileHint}
    </p>
  );

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const dispCountry = (n) => lang === 'th' ? `${n} (${DATA.COUNTRIES[n].th})` : n;
  const selXY = curCountry ? DATA.proj(curCountry.ll) : null;
  const lblLeft = selXY ? selXY[0] > vb[0] + vb[2] * 0.76 : false;
  const isDark = theme === 'dark';

  const navItems = [
    ['trip', t.tabs.trip, t.tabShort.trip, 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700', ShieldPlus],
    ['td', t.tabs.td, t.tabShort.td, 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-700', ActivityIcon],
    ['alt', t.tabs.alt, t.tabShort.alt, 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700', MountainIcon]
  ];

  return (
    <div id="main-app-container" className="min-h-screen px-3 py-3 sm:px-5 md:px-8">
      <div className="max-w-6xl mx-auto relative pt-10 md:pt-0">

        {/* Top Right Controls (Bronchodilator layout) */}
        <div className="absolute top-0 right-0 flex items-center gap-1.5 md:gap-2 z-20 print:hidden" data-top-controls>
          <button onClick={() => setShowChangelog(true)} className="text-[10px] font-bold text-slate-500 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {DATA.APP_VERSION}
          </button>
          <button onClick={() => setShowLegend(true)} aria-label={t.legendTitle} title={t.legendTitle} className="text-[10px] md:text-xs font-bold text-slate-600 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1 hover:bg-slate-50 hover:text-indigo-600 transition-all cursor-pointer">
            <InfoIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.keyBtn}</span>
          </button>
          <button onClick={() => setLang(lang === 'en' ? 'th' : 'en')} className="text-[10px] md:text-xs font-bold text-slate-700 bg-white shadow-sm px-2.5 py-1.5 rounded-full border border-slate-200 flex items-center gap-1.5 hover:bg-slate-50 transition-all cursor-pointer">
            {lang === 'en' ? 'ไทย' : 'EN'}
          </button>
          <button onClick={toggleTheme} aria-label={isDark ? t.themeToLight : t.themeToDark} title={isDark ? t.themeToLight : t.themeToDark} className="w-7 h-7 text-slate-600 bg-white shadow-sm rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:text-slate-700 transition-all cursor-pointer">
            {isDark ? <SunIcon className="w-3.5 h-3.5" /> : <MoonIcon className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Header */}
        <header className="mb-3 md:mb-4">
          <h1 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-800 mb-1 leading-tight sm:pr-52 md:pr-64 flex items-center gap-2 md:gap-2.5">
            <MapIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-indigo-600 shrink-0" />
            <span>{t.title}</span>
          </h1>
          <p className="hidden sm:block text-xs md:text-sm text-slate-600">{t.subtitle}</p>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 sm:block">
            <p className="text-[10px] md:text-xs font-semibold text-indigo-500 sm:mt-1">Made by Warodom Phaenthong, M.D.</p>
            <a href="#disclaimer-heading" onClick={(e) => { e.preventDefault(); document.getElementById('disclaimer-heading')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }} className="block sm:mt-0.5 text-[11px] md:text-xs font-semibold text-amber-700 hover:underline print:hidden">{t.discLink}</a>
          </div>
        </header>

        {/* Pinned Bedside UI Guide Bar */}
        <div className="sticky top-0 z-30 pt-2 pb-2.5 -mt-2 bg-slate-100/95 backdrop-blur-md print:hidden mb-3">
          <div className="flex items-stretch sm:items-center gap-1.5 sm:gap-2 w-full">
            <div role="tablist" className="grid grid-cols-3 flex-1 sm:flex-none sm:flex sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-2">
              {navItems.map(([k, label, shortLbl, offTone, Icon]) => {
                const on = tab === k;
                return (
                  <button key={k} role="tab" aria-selected={on} onClick={() => setTab(k)}
                    className={`flex flex-col sm:flex-row min-w-0 items-center justify-center gap-0.5 sm:gap-2 border px-1 py-1.5 sm:px-3.5 sm:py-2 rounded-lg font-bold shadow-sm transition-all cursor-pointer text-xs md:text-sm ${on ? 'bg-indigo-600 border-indigo-600 text-white' : offTone}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] leading-tight text-center sm:hidden">{shortLbl}</span>
                    <span className="hidden sm:inline whitespace-nowrap">{label}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={clearCase} title={t.clearCaseTip} aria-label={t.clearCaseTip}
              className="shrink-0 sm:ml-auto flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-600 px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg font-bold shadow-sm transition-all cursor-pointer text-xs md:text-sm">
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span className="text-[10px] leading-tight sm:hidden">{t.clearShort}</span>
              <span className="hidden sm:inline whitespace-nowrap">{t.clearCase}</span>
            </button>
          </div>
        </div>

        {/* Destination Map & Itinerary Card */}
        {tab === 'trip' && (
          <section className="bg-white rounded-xl md:rounded-2xl border border-slate-200 shadow-sm p-3.5 md:p-5 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <h2 className="text-base md:text-lg font-extrabold text-slate-800">{t.destHeading}</h2>
                {(() => {
                  const badgeReg = regFilter !== 'all' ? regFilter : (curCountry ? curCountry.reg : null);
                  return badgeReg ? <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${REGION_CHIP[badgeReg]}`}>{t.regions[badgeReg]}</span> : null;
                })()}
              </div>
              <div className="flex bg-slate-100 rounded-lg border border-slate-200 p-0.5 items-center">
                <button type="button" onClick={() => setDestView('map')} aria-pressed={destView === 'map'}
                  className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold flex items-center gap-1 cursor-pointer ${destView === 'map' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                  <GlobeIcon className="w-3.5 h-3.5" /> {t.viewMap}
                </button>
                <button type="button" onClick={() => setDestView('table')} aria-pressed={destView === 'table'}
                  className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold flex items-center gap-1 cursor-pointer ${destView === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                  <TableIcon className="w-3.5 h-3.5" /> {t.viewTable}
                </button>
              </div>
            </div>

            {/* Search + Region Zoom Filter Rail */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2.5">
              <div className="relative sm:w-64 shrink-0">
                <input type="text" value={search} placeholder={t.searchPh}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && filteredCountries.length > 0) selectCountry(filteredCountries[0]); }}
                  className="w-full pl-8 pr-7 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800" />
                <SearchIcon className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                {search && (
                  <button type="button" onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-700">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar py-0.5">
                <button type="button" aria-pressed={regFilter === 'all'} onClick={() => setRegionZoom('all')}
                  className={`px-2 py-1 rounded-md border text-[10px] font-bold whitespace-nowrap cursor-pointer ${regFilter === 'all' ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {t.allRegions} ({countryNames.length})
                </button>
                {Object.keys(REGION_CHIP).map((rk) => {
                  const on = regFilter === rk;
                  return (
                    <button key={rk} type="button" aria-pressed={on} onClick={() => setRegionZoom(on ? 'all' : rk)}
                      className={`px-2 py-1 rounded-md border text-[10px] font-bold whitespace-nowrap cursor-pointer ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : REGION_CHIP[rk]}`}>
                      {t.regions[rk]}
                    </button>
                  );
                })}
              </div>
            </div>

            {destView === 'map' ? (
              <div className="mb-3">
                {/* Disease Prevalence Layer Selector */}
                <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar pb-1.5 mb-1.5">
                  <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap pr-0.5">{t.mapLayerLabel}</span>
                  {MAP_LAYER_KEYS.map((lk) => {
                    const on = mapLayer === lk;
                    const LIcon = DISEASE_ICONS[lk];
                    return (
                      <button key={lk} type="button" aria-pressed={on} onClick={() => setMapLayer(lk)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-bold whitespace-nowrap cursor-pointer transition-colors ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
                        {LIcon && <LIcon className="w-3 h-3 shrink-0" />}
                        <span>{t.mapLayers[lk]}</span>
                      </button>
                    );
                  })}
                </div>

                <div id="travel-map-box" className="relative">
                  <svg ref={svgRef} viewBox={vb.map((n) => n.toFixed(1)).join(' ')} role="group" aria-label="Clickable world map with country borders, climate zones, and disease prevalence"
                    onClick={handleMapClick} onDoubleClick={onMapDoubleClick} onPointerDown={onMapPointerDown} onPointerMove={onMapPointerMove} onPointerUp={onMapPointerUp} onPointerCancel={onMapPointerUp} onPointerLeave={onMapPointerUp}
                    className="w-full h-auto block rounded-xl border border-slate-200 cursor-grab active:cursor-grabbing select-none touch-none"
                    style={{ backgroundColor: isDark ? '#0a2540' : '#cfe8fc' }}>

                    {/* Highlighted Climate Belt (shown in Region & Climate layer when a country is selected) */}
                    {mapLayer === 'climate' && curCountry && (() => {
                      const z = DATA.CLIMATE_ZONES[curCountry.zone];
                      return z.bands.map(([latHi, latLo], idx) => {
                        const y1 = (90 - latHi) * 2, y2 = (90 - latLo) * 2;
                        return (
                          <g key={idx}>
                            <rect x="0" y={y1} width="720" height={y2 - y1} fill={isDark ? z.fillDark : z.fillLight} className="md-map-band" />
                            <line x1="0" x2="720" y1={y1} y2={y1} stroke={z.stroke} strokeOpacity="0.55" strokeWidth={(0.8 * mapScale).toFixed(2)} strokeDasharray={`${(4 * mapScale).toFixed(1)} ${(3 * mapScale).toFixed(1)}`} />
                            <line x1="0" x2="720" y1={y2} y2={y2} stroke={z.stroke} strokeOpacity="0.55" strokeWidth={(0.8 * mapScale).toFixed(2)} strokeDasharray={`${(4 * mapScale).toFixed(1)} ${(3 * mapScale).toFixed(1)}`} />
                          </g>
                        );
                      });
                    })()}

                    {/* Reference Equator line */}
                    <line x1="0" x2="720" y1="180" y2="180" stroke={isDark ? '#334155' : '#94a3b8'} strokeOpacity="0.5" strokeWidth={(0.6 * mapScale).toFixed(2)} strokeDasharray={`${(2.5 * mapScale).toFixed(1)} ${(2.5 * mapScale).toFixed(1)}`} />

                    {/* 174 Clickable Country Border Polygons */}
                    {countryNames.map((n) => {
                      const c = DATA.COUNTRIES[n];
                      const d = c.iso ? WORLD_PATHS[c.iso] : null;
                      if (!d) return null;
                      const isSel = n === country;
                      const activeReg = regFilter !== 'all' ? regFilter : (curCountry ? curCountry.reg : null);
                      const sameReg = activeReg && c.reg === activeReg;
                      const inFilter = filteredSet.has(n);
                      const pv = prevByCountry ? prevByCountry[n] : null;
                      const rm = REGION_MAP[c.reg];
                      const fill = pv
                        ? (isDark ? PREV_STYLE[pv.tier].fillDark : PREV_STYLE[pv.tier].fillLight)
                        : isSel
                          ? '#4f46e5'
                          : sameReg && rm
                            ? (isDark ? rm.fillDark : rm.fillLight)
                            : (isDark ? '#1e293b' : '#f1f5f9');
                      const stroke = isSel
                        ? (pv ? '#4f46e5' : '#ffffff')
                        : sameReg && !pv && rm
                          ? (isDark ? rm.strokeDark : rm.strokeLight)
                          : (isDark ? '#475569' : '#94a3b8');
                      return (
                        <path key={n} d={d} data-country={n} role="button" tabIndex={inFilter ? 0 : -1}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCountry(n); } }} aria-label={dispCountry(n)} aria-pressed={isSel}
                          fill={fill} stroke={stroke} strokeWidth={((isSel ? (pv ? 1.8 : 1.3) : sameReg && !pv ? 0.75 : 0.45) * mapScale).toFixed(2)} strokeLinejoin="round"
                          opacity={inFilter || isSel ? 1 : 0.35}
                          className="cursor-pointer md-map-poly hover:opacity-80">
                          <title>{dispCountry(n)} — {pv ? `${t.mapLayers[mapLayer]}: ${pv.label}` : t.regions[c.reg]}</title>
                        </path>
                      );
                    })}

                    {/* 31 Clickable Island & Microstate Markers */}
                    {countryNames.map((n) => {
                      const c = DATA.COUNTRIES[n];
                      if (!c.pin) return null;
                      const xy = DATA.proj(c.ll);
                      const isSel = n === country;
                      const activeReg = regFilter !== 'all' ? regFilter : (curCountry ? curCountry.reg : null);
                      const sameReg = activeReg && c.reg === activeReg;
                      const inFilter = filteredSet.has(n);
                      const pv = prevByCountry ? prevByCountry[n] : null;
                      const rm = REGION_MAP[c.reg];
                      const dotFill = pv
                        ? (isDark ? PREV_STYLE[pv.tier].fillDark : PREV_STYLE[pv.tier].fillLight)
                        : (isSel ? '#4f46e5' : sameReg && rm ? (isDark ? rm.fillDark : rm.fillLight) : (isDark ? '#1e293b' : '#ffffff'));
                      const dotStroke = isSel ? (pv ? '#4f46e5' : '#ffffff') : (sameReg && !pv && rm ? (isDark ? rm.strokeDark : rm.strokeLight) : '#4f46e5');
                      return (
                        <g key={n} role="button" tabIndex={0} data-country={n} aria-label={dispCountry(n)} aria-pressed={isSel}
                          transform={`translate(${xy[0].toFixed(1)},${xy[1].toFixed(1)})`}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCountry(n); } }}
                          opacity={inFilter || isSel ? 1 : 0.35} className="cursor-pointer">
                          <title>{dispCountry(n)} — {pv ? `${t.mapLayers[mapLayer]}: ${pv.label}` : t.regions[c.reg]}</title>
                          <circle r={(7.5 * mapScale).toFixed(1)} fill="transparent" />
                          {isSel && <circle r={(7.5 * mapScale).toFixed(1)} fill="rgba(79,70,229,0.28)" />}
                          <circle r={((isSel ? 4.6 : 2.7) * mapScale).toFixed(2)}
                            fill={dotFill}
                            stroke={dotStroke} strokeWidth={(1.2 * mapScale).toFixed(2)} />
                        </g>
                      );
                    })}

                    {/* Active Country Marker & Label */}
                    {selXY && (
                      <g pointerEvents="none">
                        <circle cx={selXY[0].toFixed(1)} cy={selXY[1].toFixed(1)} r={(3.2 * mapScale).toFixed(2)} fill="#ffffff" stroke="#4f46e5" strokeWidth={(1.4 * mapScale).toFixed(2)} />
                        <text x={(selXY[0] + (lblLeft ? -7 : 7) * mapScale).toFixed(1)} y={(selXY[1] + 3.4 * mapScale).toFixed(1)} textAnchor={lblLeft ? 'end' : 'start'}
                          style={{ fontSize: `${(10.5 * mapScale).toFixed(2)}px`, fontWeight: 800, fill: isDark ? '#f8fafc' : '#0f172a', paintOrder: 'stroke', stroke: isDark ? '#0a2540' : '#ffffff', strokeWidth: `${(3 * mapScale).toFixed(2)}px` }}>
                          {country}
                        </text>
                      </g>
                    )}
                  </svg>

                  {/* Compact Zoom Controls (+ / - / Reset) */}
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5 shadow-sm">
                    <button type="button" onClick={() => zoomBy(0.68)} aria-label={t.zoomIn} title={t.zoomIn} className="w-6 h-6 rounded text-xs font-extrabold text-slate-700 hover:bg-slate-100 cursor-pointer">+</button>
                    <button type="button" onClick={() => zoomBy(1.45)} aria-label={t.zoomOut} title={t.zoomOut} className="w-6 h-6 rounded text-xs font-extrabold text-slate-700 hover:bg-slate-100 cursor-pointer">−</button>
                    <button type="button" onClick={() => setRegionZoom('all')} aria-label={t.zoomReset} title={t.zoomReset} className="px-1.5 h-6 rounded text-[10px] font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">1:1</button>
                  </div>
                </div>

                {/* Highlighted Region / Climate Belt OR Active Disease Prevalence Bar */}
                {!curCountry ? (
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                    {regFilter !== 'all' && <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${REGION_CHIP[regFilter]}`}>{t.regions[regFilter]}</span>}
                    <span className="text-slate-600 font-medium">{t.pickCountryPrompt}</span>
                  </div>
                ) : mapLayer === 'climate' ? (() => {
                  const z = DATA.CLIMATE_ZONES[curCountry.zone];
                  return (
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                      <span className="font-extrabold text-indigo-600">{dispCountry(country)}</span>
                      <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${REGION_CHIP[curCountry.reg]}`}>{t.regions[curCountry.reg]}</span>
                      <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${z.chip}`}>{z.label[lang]}</span>
                      <span className="text-slate-600">{mapMiss ? t.mapMiss : z.desc[lang]}</span>
                    </div>
                  );
                })() : (() => {
                  const pv = DATA.diseasePrevalence(curCountry, mapLayer, lang);
                  return (
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-extrabold text-indigo-600">{dispCountry(country)}</span>
                        <span className="font-bold text-slate-700">{t.mapLayers[mapLayer]}:</span>
                        <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${PREV_STYLE[pv.tier].chip}`}>{pv.label}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold text-slate-600">
                        {(['high', 'mod', 'low', 'none']).map((tk) => (
                          <span key={tk} className="inline-flex items-center gap-1">
                            <span className="w-2.5 h-2.5 rounded-sm inline-block border border-slate-300" style={{ backgroundColor: isDark ? PREV_STYLE[tk].fillDark : PREV_STYLE[tk].fillLight }}></span>
                            {t.prevTiers[tk]}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              <div className="mb-4 max-h-72 overflow-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs min-w-[560px]">
                  <thead className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500 font-bold sticky top-0 z-10">
                    <tr>
                      <th className="py-2 px-3 sticky left-0 bg-slate-50">{t.destCols.dest} ({filteredCountries.length})</th>
                      <th className="py-2 px-2.5">{t.destCols.region}</th>
                      <th className="py-2 px-2.5">{t.destCols.yf}</th>
                      <th className="py-2 px-2.5">{t.destCols.malaria}</th>
                      <th className="py-2 px-2.5">{t.destCols.menJe}</th>
                      <th className="py-2 px-2.5">{t.destCols.typhoid}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCountries.length === 0 ? (
                      <tr><td colSpan={6} className="py-4 px-3 text-center text-slate-500">{t.noMatch}</td></tr>
                    ) : filteredCountries.map((n) => {
                      const c = DATA.COUNTRIES[n];
                      const on = n === country;
                      const dv = t.destVals;
                      const menJe = [c.meningo ? `MenACWY (${dv[c.meningo]})` : null, c.je ? 'JE' : null].filter(Boolean).join(' • ') || '—';
                      return (
                        <tr key={n} onClick={() => selectCountry(n)} className={`border-b border-slate-100 last:border-b-0 cursor-pointer transition-colors ${on ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}>
                          <td className={`py-2 px-3 font-bold sticky left-0 ${on ? 'bg-indigo-50 text-indigo-700' : 'bg-white text-slate-800'}`}>{dispCountry(n)}</td>
                          <td className="py-2 px-2.5"><span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${REGION_CHIP[c.reg]}`}>{t.regions[c.reg]}</span></td>
                          <td className="py-2 px-2.5 text-[11px] font-semibold text-slate-700">{c.yf === 'required' ? t.levels.required : c.yf === 'recommended' ? t.levels.recommended : c.yfFromRisk ? dv.transit : '—'}</td>
                          <td className="py-2 px-2.5 text-[11px] font-semibold text-slate-700">{c.malaria ? `${c.malaria.res.toUpperCase()} (${c.malaria.urbanFree ? dv.rural : dv.all})` : dv.none}</td>
                          <td className="py-2 px-2.5 text-[11px] text-slate-600">{menJe}</td>
                          <td className="py-2 px-2.5 text-[11px] text-slate-600">{dv[c.typhoid || 'low']}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Itinerary Inputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3">
              <label className="col-span-2 sm:col-span-1 block text-[11px] font-bold text-slate-600">
                {t.fields.country}
                <select value={country} onChange={(e) => { if (e.target.value) selectCountry(e.target.value); else setCountry(''); }} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                  {!country && <option value="">{t.selectDestPh}</option>}
                  {(country && !filteredCountries.includes(country) ? [country, ...filteredCountries] : filteredCountries).map((n) => <option key={n} value={n}>{dispCountry(n)}</option>)}
                </select>
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                {t.fields.days}
                <input type="number" min="1" placeholder="14" value={days} onChange={(e) => setDays(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800 tabular-nums" />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                {t.fields.depart}
                <input type="number" min="0" placeholder="21" value={depart} onChange={(e) => setDepart(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800 tabular-nums" />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                {t.fields.age}
                <input type="number" min="0" placeholder="30" value={age} onChange={(e) => setAge(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800 tabular-nums" />
              </label>
              <div>
                <span className="block text-[11px] font-bold text-slate-600">{t.fields.setting}</span>
                <div role="group" aria-label={t.fields.setting} className="mt-1 grid grid-cols-2 bg-slate-50 rounded-lg border border-slate-200 p-0.5">
                  <button type="button" aria-pressed={!rural} title={t.fields.urbanTip} onClick={() => setRural(false)}
                    className={`py-1 px-1.5 rounded-md text-xs md:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${!rural ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                    {t.fields.urban}
                  </button>
                  <button type="button" aria-pressed={rural} title={t.fields.ruralTip} onClick={() => setRural(true)}
                    className={`py-1 px-1.5 rounded-md text-xs md:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${rural ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                    {t.fields.rural}
                  </button>
                </div>
              </div>
              <div>
                <span className="block text-[11px] font-bold text-slate-600">{t.fields.season}</span>
                <div role="group" aria-label={t.fields.season} className="mt-1 grid grid-cols-2 bg-slate-50 rounded-lg border border-slate-200 p-0.5">
                  <button type="button" aria-pressed={!rainy} title={t.fields.dryTip} onClick={() => setRainy(false)}
                    className={`py-1 px-1.5 rounded-md text-xs md:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${!rainy ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                    {t.fields.dry}
                  </button>
                  <button type="button" aria-pressed={rainy} title={t.fields.rainyTip} onClick={() => setRainy(true)}
                    className={`py-1 px-1.5 rounded-md text-xs md:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${rainy ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                    {t.fields.rainy}
                  </button>
                </div>
              </div>
              <label className="block text-[11px] font-bold text-slate-600">
                {t.fields.elev}
                <input type="number" min="0" step="100" placeholder="0" value={elev} onChange={(e) => setElev(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800 tabular-nums" />
              </label>
              <label className="block text-[11px] font-bold text-slate-600">
                {t.fields.prior}
                <select value={prior} onChange={(e) => setPrior(e.target.value)} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                  <option value="none">{t.fields.priorNone}</option>
                  <option value="ams">{t.fields.priorAms}</option>
                  <option value="hape">{t.fields.priorHape}</option>
                </select>
              </label>
            </div>

            {blanks.length > 0 && (
              <p data-assumed role="status" className="mt-2 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                {t.assumed} {blanks.join(' • ')}
              </p>
            )}

            {/* Soft-tint toggle chip rails for Activities & Medical Factors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-100">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">{t.actTitle}</span>
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(t.acts).map((k) => {
                    const on = acts[k];
                    const Icon = ACT_ICONS[k];
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => setActs((s) => ({ ...s, [k]: !s[k] }))}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer text-left ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'}`}>
                        {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                        <span>{t.acts[k]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">{t.medTitle}</span>
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(t.meds).map((k) => {
                    const on = meds[k];
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => setMeds((s) => ({ ...s, [k]: !s[k] }))}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-all cursor-pointer text-left ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800'}`}>
                        {t.meds[k]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Empty waiting state when a region is selected and country is deselected */}
        {tab === 'trip' && !curCountry && (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 text-center text-xs md:text-sm text-slate-600 font-medium md-enter">
            {t.pickCountryPrompt}
          </div>
        )}

        {/* TAB 1: Vaccine Recommendations + Integrated Malaria Selector + Altitude Prophylaxis */}
        {tab === 'trip' && curCountry && (
          <div key={`trip-${country}`} className="space-y-5 md-enter">
            <div>
              <h2 className="text-sm md:text-base font-extrabold text-slate-800 uppercase tracking-wider mb-2.5">{t.vxHeading}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {vxList.map((v, idx) => {
                  const st = LEVEL_STYLE[v.level] || LEVEL_STYLE.consider;
                  const canMap = v.prev && MAP_LAYER_KEYS.includes(v.id);
                  const DIcon = DISEASE_ICONS[v.id];
                  return (
                    <div key={v.id} style={{ '--i': idx }} className={`rounded-xl border p-3.5 shadow-sm md-stagger ${st.card}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-sm font-extrabold text-slate-800 inline-flex items-center gap-1.5">
                          {DIcon && <DIcon className="w-4 h-4 text-slate-600 shrink-0" />}
                          <span>{v.name}</span>
                        </h3>
                        <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 uppercase tracking-wider whitespace-nowrap ${st.chip}`}>{t.levels[v.level]}</span>
                      </div>
                      {v.prev && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${PREV_STYLE[v.prev.tier].chip}`}>{v.prev.label}</span>
                          {canMap && (
                            <button type="button" onClick={() => openMapLayer(v.id)}
                              className={`text-[10px] font-bold rounded border px-1.5 py-0.5 inline-flex items-center gap-1 cursor-pointer transition-colors ${mapLayer === v.id ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
                              <GlobeIcon className="w-2.5 h-2.5" /> {t.showOnMap}
                            </button>
                          )}
                        </div>
                      )}
                      {(() => {
                        // one bullet per line break or warning sign
                        const pts = v.why.split(/\n|\s+(?=⚠)/).map((s) => s.trim()).filter(Boolean);
                        return pts.length > 1
                          ? <ul data-why className="list-disc pl-4 space-y-1 text-xs text-slate-600 leading-relaxed">{pts.map((p, i) => <li key={i}>{p}</li>)}</ul>
                          : <p className="text-xs text-slate-600 leading-relaxed">{v.why}</p>;
                      })()}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Integrated Malaria Chemoprophylaxis Selector (Ranked Cards + Table View) */}
            {(() => {
              const mpv = DATA.diseasePrevalence(curCountry, 'malaria', lang);
              const firstSafe = malRes.options.find((o) => !o.no.length);
              const malTone = !malRes.need ? LEVEL_STYLE['not needed'] : firstSafe ? LEVEL_STYLE.recommended : LEVEL_STYLE.required;
              return (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h2 className="text-sm md:text-base font-extrabold text-slate-800 uppercase tracking-wider inline-flex items-center gap-1.5">
                        <MosquitoIcon className="w-4 h-4 text-slate-600 shrink-0" />
                        <span>{t.malHeading}</span>
                      </h2>
                      <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 uppercase tracking-wider ${malTone.chip}`}>
                        {malRes.need ? (firstSafe?.name || t.malBadges.avoid) : t.levels['not needed']}
                      </span>
                      {mpv && <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${PREV_STYLE[mpv.tier].chip}`}>{mpv.label}</span>}
                      <button type="button" onClick={() => openMapLayer('malaria')}
                        className={`text-[10px] font-bold rounded border px-1.5 py-0.5 inline-flex items-center gap-1 cursor-pointer transition-colors ${mapLayer === 'malaria' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
                        <GlobeIcon className="w-2.5 h-2.5" /> {t.showOnMap}
                      </button>
                    </div>
                    {malRes.options.length > 0 && (
                      <div className="flex bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm items-center">
                        <button type="button" onClick={() => setMalView('cards')} aria-pressed={malView === 'cards'}
                          className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold flex items-center gap-1 cursor-pointer ${malView === 'cards' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                          <LayoutGrid className="w-3.5 h-3.5" /> {t.viewCards}
                        </button>
                        <button type="button" onClick={() => setMalView('table')} aria-pressed={malView === 'table'}
                          className={`px-2.5 py-1 rounded-md text-[10px] md:text-xs font-bold flex items-center gap-1 cursor-pointer ${malView === 'table' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-700'}`}>
                          <TableIcon className="w-3.5 h-3.5" /> {t.viewTable}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className={`rounded-xl border p-3.5 md:p-4 shadow-sm ${malTone.card}`}>
                    <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed">{malRes.msg}</p>
                    {malRes.need && <p className="text-[11px] text-slate-500 mt-1.5">{t.malBiteNote}</p>}
                  </div>

                  {malRes.options.length > 0 && (
                    malView === 'cards' ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {malRes.options.map((o, i) => {
                          const ok = !o.no.length;
                          const st = ok ? (i === 0 ? LEVEL_STYLE.recommended : LEVEL_STYLE.consider) : LEVEL_STYLE.avoid;
                          const badge = ok ? (i === 0 ? t.malBadges.first : t.malBadges.option) : t.malBadges.avoid;
                          return (
                            <div key={o.key} style={{ '--i': i }} className={`rounded-xl border p-3.5 md:p-4 shadow-sm md-stagger ${st.card}`}>
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                <h3 className="text-sm font-extrabold text-slate-800">{o.name}</h3>
                                <span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 uppercase tracking-wider whitespace-nowrap ${st.chip}`}>{badge}</span>
                              </div>
                              {ok ? (
                                <div className="text-xs text-slate-600 space-y-1 leading-relaxed">
                                  <p><span className="font-bold text-slate-700">{t.malCols.dose}:</span> {o.dose}</p>
                                  <p><span className="font-bold text-slate-700">{t.malCols.timing}:</span> {o.start} → {o.stop}</p>
                                  {o.caution.length > 0 && <p className="text-amber-700 font-semibold">⚠ {o.caution.join('; ')}</p>}
                                </div>
                              ) : (
                                <p className="text-xs font-bold text-rose-700">⊘ {o.no.join('; ')}</p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full text-left border-collapse text-xs min-w-[580px]">
                          <thead className="bg-slate-50 border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                            <tr>
                              <th className="py-2.5 px-3 sticky left-0 bg-slate-50">{t.malCols.drug}</th>
                              <th className="py-2.5 px-2.5">{t.malCols.status}</th>
                              <th className="py-2.5 px-2.5">{t.malCols.dose}</th>
                              <th className="py-2.5 px-2.5">{t.malCols.timing}</th>
                              <th className="py-2.5 px-3">{t.malCols.notes}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {malRes.options.map((o, i) => {
                              const ok = !o.no.length;
                              const st = ok ? (i === 0 ? LEVEL_STYLE.recommended : LEVEL_STYLE.consider) : LEVEL_STYLE.avoid;
                              const badge = ok ? (i === 0 ? t.malBadges.first : t.malBadges.option) : t.malBadges.avoid;
                              return (
                                <tr key={o.key} className="border-b border-slate-100 last:border-b-0">
                                  <td className="py-2.5 px-3 font-bold text-slate-800 sticky left-0 bg-white">{o.name}</td>
                                  <td className="py-2.5 px-2.5"><span className={`text-[10px] font-bold rounded border px-1.5 py-0.5 whitespace-nowrap ${st.chip}`}>{badge}</span></td>
                                  <td className="py-2.5 px-2.5 text-slate-600">{o.dose}</td>
                                  <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap">{o.start} / {o.stop}</td>
                                  <td className="py-2.5 px-3 text-slate-600">{ok ? (o.caution.length ? `⚠ ${o.caution.join('; ')}` : o.suit) : `⊘ ${o.no.join('; ')}`}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )
                  )}
                </div>
              );
            })()}

            {(altRisk || curCountry.altitude) && (
              <div>
                <h2 className="text-sm md:text-base font-extrabold text-slate-800 uppercase tracking-wider mb-2">{t.altHeading}</h2>
                <div className={`rounded-xl border p-3.5 md:p-4 shadow-sm ${(ALT_STYLE[altRisk] || LEVEL_STYLE['not needed']).card}`}>
                  {curCountry.altitude && (
                    <p className="text-[11px] font-bold text-slate-500 mb-1">
                      {lang === 'th' ? 'พื้นที่สูงสำคัญ: ' : 'Notable high-altitude areas: '}{curCountry.altitude[lang]}
                    </p>
                  )}
                  {altRisk ? (
                    <>
                      <span className={`inline-block text-[10px] font-bold rounded border px-1.5 py-0.5 uppercase tracking-wider mb-1.5 ${ALT_STYLE[altRisk].chip}`}>
                        {t.altRiskTag[altRisk]}
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed">{DATA.altitudeAdvice(altRisk, lang, ptObj)}</p>
                    </>
                  ) : (
                    <p className="text-xs text-slate-600">{t.altEnterNote}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Traveler's Diarrhea Self-Treatment Toolkit */}
        {tab === 'td' && (
          <div key="tab-td" className="space-y-4 md-enter">
            <section className="bg-white rounded-xl md:rounded-2xl border border-slate-200 shadow-sm p-3.5 md:p-5">
              <h2 className="text-base md:text-lg font-extrabold text-slate-800">{t.tdHeading}</h2>
              <p className="text-xs text-slate-500 mb-2">{t.tdSub}</p>
              <div className="mb-3">{profileNote}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <label className="block text-[11px] font-bold text-slate-600">
                  {t.tdSev}
                  <select value={tdState.sev} onChange={(e) => setTdState((s) => ({ ...s, sev: e.target.value }))} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                    <option value="mild">{t.tdSevOpts.mild}</option>
                    <option value="moderate">{t.tdSevOpts.moderate}</option>
                    <option value="severe">{t.tdSevOpts.severe}</option>
                  </select>
                </label>
                <label className="block text-[11px] font-bold text-slate-600">
                  {t.tdReg}
                  <select value={tdState.asia ? '1' : ''} onChange={(e) => setTdState((s) => ({ ...s, asia: !!e.target.value }))} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                    <option value="1">{t.tdRegAsia}</option>
                    <option value="">{t.tdRegOther}</option>
                  </select>
                </label>
              </div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">{t.tdFlags}</span>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(t.tdFlagLabels).map((k) => {
                  const fromProfile = k === 'pregnant';
                  const on = fromProfile ? meds.pregnant : tdState[k];
                  return (
                    <button key={k} type="button" aria-pressed={on} onClick={() => (fromProfile ? setMeds : setTdState)((s) => ({ ...s, [k]: !s[k] }))}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition-all cursor-pointer text-left ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-800'}`}>
                      {t.tdFlagLabels[k]}
                    </button>
                  );
                })}
              </div>
            </section>

            {tdRes.alert && (
              <div role="alert" className="rounded-xl border-2 border-rose-500 bg-rose-50 p-3.5 md:p-4 text-xs md:text-sm font-bold text-rose-800 flex items-start gap-2.5 shadow-sm">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <span>{tdRes.alert}</span>
              </div>
            )}

            <section className={`rounded-xl border p-4 shadow-sm ${tdState.sev === 'severe' || tdState.blood || tdState.fever ? LEVEL_STYLE.required.card : LEVEL_STYLE.recommended.card}`}>
              <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-2">{t.actionHeading}</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs md:text-sm text-slate-700 leading-relaxed">
                {tdRes.steps.map((st, i) => <li key={i}>{st}</li>)}
              </ol>
            </section>
          </div>
        )}

        {/* TAB 4: Altitude Sickness Self-Treatment Toolkit */}
        {tab === 'alt' && (
          <div key="tab-alt" className="space-y-4 md-enter">
            <section className="bg-white rounded-xl md:rounded-2xl border border-slate-200 shadow-sm p-3.5 md:p-5 space-y-3">
              <div>
                <h2 className="text-base md:text-lg font-extrabold text-slate-800">{t.amsHeading}</h2>
                <p className="text-xs text-slate-500">{t.amsSub}</p>
              </div>
              {profileNote}

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-600 mb-1.5">{t.amsDanger}</span>
                <div className="flex flex-col sm:flex-row flex-wrap gap-1.5">
                  {[['ataxia', t.amsAtaxia], ['breath', t.amsBreath]].map(([k, lbl]) => {
                    const on = amsState[k];
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => setAmsState((s) => ({ ...s, [k]: !s[k] }))}
                        className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer text-left ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-800'}`}>
                        {lbl}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">{t.amsSymp}</span>
                <div className="flex flex-wrap gap-1.5">
                  {[['headache', t.amsHeadache], ['worse', t.amsWorse]].map(([k, lbl]) => {
                    const on = amsState[k];
                    return (
                      <button key={k} type="button" aria-pressed={on} onClick={() => setAmsState((s) => ({ ...s, [k]: !s[k] }))}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer text-left ${on ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'}`}>
                        {lbl}
                      </button>
                    );
                  })}
                </div>
                <label className="block text-[11px] font-bold text-slate-600 max-w-md">
                  {t.amsSevLabel}
                  <select value={amsState.sev} onChange={(e) => setAmsState((s) => ({ ...s, sev: e.target.value }))} className="mt-1 w-full px-2.5 py-1.5 text-xs md:text-sm font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                    <option value="mild">{t.amsSevMild}</option>
                    <option value="severe">{t.amsSevSevere}</option>
                  </select>
                </label>
              </div>
            </section>

            {amsRes.alert.map((a, i) => (
              <div key={i} role="alert" className="rounded-xl border-2 border-rose-500 bg-rose-50 p-4 text-xs md:text-sm font-extrabold text-rose-800 flex items-start gap-2.5 shadow-sm">
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <span>{a}</span>
              </div>
            ))}

            {amsRes.steps.length > 0 && (
              <section className={`rounded-xl border p-4 shadow-sm ${amsState.worse || amsState.sev === 'severe' ? LEVEL_STYLE.consider.card : LEVEL_STYLE.recommended.card}`}>
                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-2">{t.actionHeading}</h3>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs md:text-sm text-slate-700 leading-relaxed">
                  {amsRes.steps.map((st, i) => <li key={i}>{st}</li>)}
                </ol>
              </section>
            )}
          </div>
        )}

        <DisclaimerSection t={t} />
        <ReferencesSection t={t} />

        {showChangelog && <ChangelogModal t={t} lang={lang} onClose={() => setShowChangelog(false)} />}
        {showLegend && <LegendModal t={t} onClose={() => setShowLegend(false)} />}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
