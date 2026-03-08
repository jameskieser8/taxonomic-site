/**
 * Workflow Animations - Shared module
 * Extracted from workflow-animations-light.html for reuse across multiple pages.
 * Each animation init is guarded by DOM element existence checks so pages
 * that only include a subset of the 7 animations work without errors.
 */
document.addEventListener('DOMContentLoaded', () => {

// ===== SVG TEMPLATES =====
const SVG_DOC = '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>';
const SVG_CHECK = '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';
const SVG_UPLOAD = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>';
const SVG_ZAP = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
const SVG_DOWNLOAD = '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
const SVG_CURSOR = '<svg viewBox="0 0 24 24" fill="#1E293B" stroke="#fff" stroke-width="1"><path d="M5 3l14 10-6.5 1.5L9 21z"/></svg>';

// ===== DATA =====
const DOC_TYPES = [
  { id: 'irp5', type: 'IRP5', sub: 'Employee Tax Certificate', color: '#3B82F6', cat: 'Income' },
  { id: 'it3b', type: 'IT3(b)', sub: 'Interest & Dividends', color: '#8B5CF6', cat: 'Investment' },
  { id: 'med',  type: 'Med Aid', sub: 'Tax Certificate', color: '#EF4444', cat: 'Medical' },
  { id: 'ra',   type: 'RA Cert', sub: 'Retirement Annuity', color: '#F59E0B', cat: 'Retirement' },
  { id: 's18a', type: 'S18A', sub: 'Donation Receipt', color: '#14B8A6', cat: 'Donations' },
];

const DOC_DETAILS = [
  {
    type: 'IRP5', title: 'IRP5 - Employee Tax Certificate',
    sub: 'Employer: Meridian Holdings (Pty) Ltd',
    filename: 'IRP5_2025_MeridianHoldings.pdf',
    color: '#3B82F6',
    fields: [
      { code: '3601', label: 'Gross remuneration', value: 'R450,000.00' },
      { code: '4001', label: 'Pension fund contributions', value: 'R38,250.00' },
      { code: '4101', label: 'PAYE deducted', value: 'R98,760.00' },
      { code: '4005', label: 'Medical aid (employer)', value: 'R24,000.00' },
    ]
  },
  {
    type: 'IT3(b)', title: 'IT3(b) - Interest Certificate',
    sub: 'Standard Bank | Account ending 4821',
    filename: 'IT3b_2025_StandardBank.pdf',
    color: '#8B5CF6',
    fields: [
      { code: '4201', label: 'Local interest earned', value: 'R15,420.00' },
      { code: '4216', label: 'Local dividends received', value: 'R8,200.00' },
    ]
  },
  {
    type: 'Medical Aid', title: 'Medical Aid Tax Certificate',
    sub: 'Discovery Health | Plan: KeyCare Plus',
    filename: 'MedAid_2025_Discovery.pdf',
    color: '#EF4444',
    fields: [
      { code: '', label: 'Main member monthly', value: 'R2,680.00' },
      { code: '', label: 'Number of dependants', value: '1' },
      { code: '', label: 'Total annual contributions', value: 'R48,720.00' },
    ]
  },
];

const WP_DATA = {
  title: 'ITR12 Working Paper',
  client: 'J.R. Reis - 2025 Tax Year',
  sections: [
    {
      header: 'Employment Income',
      rows: [
        { label: 'Gross remuneration', value: 'R450,000', src: '3601', docIdx: 0, fieldIdx: 0 },
        { label: 'Pension fund deduction', value: '-R38,250', src: '4001', docIdx: 0, fieldIdx: 1 },
        { label: 'PAYE deducted', value: 'R98,760', src: '4101', docIdx: 0, fieldIdx: 2 },
      ]
    },
    {
      header: 'Investment Income',
      rows: [
        { label: 'Local interest', value: 'R15,420', src: '4201', docIdx: 1, fieldIdx: 0 },
        { label: 'Local dividends', value: 'R8,200', src: '4216', docIdx: 1, fieldIdx: 1 },
      ]
    },
    {
      header: 'Medical Tax Credits',
      rows: [
        { label: 'Section 6A credit', value: 'R8,736', src: 'calc', docIdx: 2, fieldIdx: -1, calc: '2 x R364 x 12' },
      ]
    },
  ]
};

const SHEET_DATA = {
  'Summary': [
    { type: 'section', text: 'Tax Computation Summary' },
    { type: 'data', num: '1', desc: 'Total gross income', code: '', amount: 'R473,620.00' },
    { type: 'data', num: '2', desc: 'Less: Exemptions', code: '', amount: '-R23,800.00' },
    { type: 'data', num: '3', desc: 'Taxable income', code: '', amount: 'R449,820.00' },
    { type: 'data', num: '4', desc: 'Tax on taxable income', code: '', amount: 'R108,774.00' },
    { type: 'data', num: '5', desc: 'Less: Rebates', code: '', amount: '-R17,235.00' },
    { type: 'data', num: '6', desc: 'Less: Medical credits (S6A)', code: '', amount: '-R8,736.00' },
    { type: 'data', num: '7', desc: 'Tax liability', code: '', amount: 'R82,803.00' },
    { type: 'data', num: '8', desc: 'Less: PAYE paid', code: '4101', amount: '-R98,760.00' },
    { type: 'data', num: '9', desc: 'Refund due', code: '', amount: 'R15,957.00' },
  ],
  'Income': [
    { type: 'section', text: 'Employment Income' },
    { type: 'data', num: '1', desc: 'Gross remuneration', code: '3601', amount: 'R450,000.00' },
    { type: 'data', num: '2', desc: 'Pension fund contributions', code: '4001', amount: '-R38,250.00' },
    { type: 'data', num: '3', desc: 'PAYE deducted', code: '4101', amount: 'R98,760.00' },
    { type: 'section', text: 'Investment Income' },
    { type: 'data', num: '4', desc: 'Local interest earned', code: '4201', amount: 'R15,420.00' },
    { type: 'data', num: '5', desc: 'Local dividends', code: '4216', amount: 'R8,200.00' },
  ],
  'Deductions': [
    { type: 'section', text: 'Retirement Fund Deduction' },
    { type: 'data', num: '1', desc: 'Pension fund (S11F)', code: '4001', amount: 'R38,250.00' },
    { type: 'data', num: '2', desc: '27.5% of remuneration', code: '', amount: 'R123,750.00' },
    { type: 'data', num: '3', desc: 'Allowable deduction', code: '', amount: 'R38,250.00' },
    { type: 'section', text: 'Interest Exemption' },
    { type: 'data', num: '4', desc: 'Local interest (< 65)', code: '4201', amount: 'R15,420.00' },
    { type: 'data', num: '5', desc: 'Exempt portion', code: '', amount: '-R23,800.00' },
  ],
  'Medical': [
    { type: 'section', text: 'Medical Tax Credits (Section 6A)' },
    { type: 'data', num: '1', desc: 'Main member', code: '', amount: 'R364.00/mo' },
    { type: 'data', num: '2', desc: 'First dependant', code: '', amount: 'R364.00/mo' },
    { type: 'data', num: '3', desc: 'Annual credit', code: '', amount: 'R8,736.00' },
    { type: 'section', text: 'Contributions' },
    { type: 'data', num: '4', desc: 'Employer (S4005)', code: '4005', amount: 'R24,000.00' },
    { type: 'data', num: '5', desc: 'Total contributions', code: '', amount: 'R48,720.00' },
  ],
};

// ===== ITR14 DATA =====
const DOC_TYPES_C = [
  { id: 'trial', type: 'Trial Balance', sub: 'Sage Export', color: '#3B82F6', cat: 'Accounting' },
  { id: 'bank', type: 'Bank Stmts', sub: 'FNB Business', color: '#16A34A', cat: 'Transactions', hero: true },
  { id: 'it3b', type: 'IT3(b)', sub: 'Interest Certificate', color: '#8B5CF6', cat: 'Investment' },
  { id: 'depn', type: 'Depreciation', sub: 'Asset Schedule', color: '#F59E0B', cat: 'Assets' },
  { id: 'payroll', type: 'Payroll', sub: 'Annual Summary', color: '#EF4444', cat: 'Employee' },
];

const BANK_TX_C = [
  { desc: 'Sales deposit - inv #1042', amt: '+R48,200', cat: 'Revenue', catColor: '#3B82F6' },
  { desc: 'Makro - stock purchase', amt: '-R12,800', cat: 'CoS', catColor: '#F59E0B' },
  { desc: 'Vodacom monthly', amt: '-R2,450', cat: 'OpEx', catColor: '#8B5CF6' },
  { desc: 'FNB service fees', amt: '-R890', cat: 'Finance', catColor: '#EF4444' },
  { desc: 'Sales deposit - inv #1043', amt: '+R35,600', cat: 'Revenue', catColor: '#3B82F6' },
  { desc: 'Engen fleet card', amt: '-R8,200', cat: 'OpEx', catColor: '#8B5CF6' },
  { desc: 'SARS EMP201 payment', amt: '-R15,400', cat: 'Tax', catColor: '#14B8A6' },
  { desc: 'Interest charged', amt: '-R1,240', cat: 'Finance', catColor: '#EF4444' },
];

const DOC_DETAILS_C = [
  {
    type: 'Bank Statements', title: 'FNB Business Account',
    sub: 'Acc: 62-xxx-xxx-210 | 247 transactions',
    filename: 'BankStmt_2025_FNB_Business.pdf',
    color: '#16A34A',
    fields: [
      { code: '', label: 'Total credits (revenue)', value: 'R1,842,000' },
      { code: '', label: 'Stock purchases (CoS)', value: 'R-624,000' },
      { code: '', label: 'Operating expenses', value: 'R-318,400' },
      { code: '', label: 'Bank charges & interest', value: 'R-28,600' },
    ]
  },
  {
    type: 'Payroll', title: 'Payroll Summary - Annual',
    sub: 'Fish 4 Sure (Pty) Ltd | 12 employees',
    filename: 'Payroll_2025_Fish4Sure.pdf',
    color: '#EF4444',
    fields: [
      { code: '3601', label: 'Total gross remuneration', value: 'R486,000' },
      { code: '4101', label: 'PAYE deducted', value: 'R98,200' },
    ]
  },
  {
    type: 'IT3(b)', title: 'IT3(b) - Interest Certificate',
    sub: 'First National Bank',
    filename: 'IT3b_2025_FNB.pdf',
    color: '#8B5CF6',
    fields: [
      { code: '4201', label: 'Local interest earned', value: 'R45,230' },
    ]
  },
  {
    type: 'Depreciation', title: 'Depreciation Schedule',
    sub: 'Wear & tear allowances | 8 assets',
    filename: 'Depreciation_2025_Fish4Sure.pdf',
    color: '#F59E0B',
    fields: [
      { code: '', label: 'Annual depreciation', value: 'R62,400' },
    ]
  },
];

const WP_DATA_C = {
  title: 'ITR14 Working Paper',
  client: 'Fish 4 Sure (Pty) Ltd - 2025 Tax Year',
  sections: [
    {
      header: 'Revenue',
      rows: [
        { label: 'Gross revenue', value: 'R1,842,000', src: 'bank', docIdx: 0, fieldIdx: 0 },
      ]
    },
    {
      header: 'Cost of Sales',
      rows: [
        { label: 'Cost of goods sold', value: 'R624,000', src: 'bank', docIdx: 0, fieldIdx: 1 },
      ]
    },
    {
      header: 'Operating Expenses',
      rows: [
        { label: 'Operating costs', value: 'R318,400', src: 'bank', docIdx: 0, fieldIdx: 2 },
        { label: 'Salaries and wages', value: 'R486,000', src: 'payroll', docIdx: 1, fieldIdx: 0 },
        { label: 'Depreciation', value: 'R62,400', src: 'depn', docIdx: 3, fieldIdx: 0 },
      ]
    },
    {
      header: 'Finance Costs',
      rows: [
        { label: 'Interest and bank charges', value: 'R28,600', src: 'bank', docIdx: 0, fieldIdx: 3 },
      ]
    },
    {
      header: 'Tax Computation',
      rows: [
        { label: 'Taxable income', value: 'R367,830', src: 'calc', docIdx: -1, fieldIdx: -1,
          calc: 'R1,842,000 - R1,519,400 + R45,230' },
        { label: 'Tax @ 27%', value: 'R99,314', src: 'calc', docIdx: -1, fieldIdx: -1,
          calc: 'R367,830 x 27%' },
      ]
    },
  ]
};

// ===== VAT201 DATA =====
const BANK_TX_V = [
  { desc: 'PNP Hypermarket', amt: '-R4,280', vat: 'standard', vatAmt: 'R558' },
  { desc: 'Engen fuel - fleet', amt: '-R8,620', vat: 'standard', vatAmt: 'R1,124' },
  { desc: 'MTN Airtime', amt: '-R1,850', vat: 'standard', vatAmt: 'R241' },
  { desc: 'Telkom fibre', amt: '-R2,199', vat: 'standard', vatAmt: 'R287' },
  { desc: 'Export shipment', amt: '-R24,500', vat: 'zero', vatAmt: 'R0' },
  { desc: 'Office Depot', amt: '-R6,430', vat: 'unknown', vatAmt: '?', resolves: 'standard', resolveAmt: 'R838' },
  { desc: 'Insurance premium', amt: '-R3,800', vat: 'exempt', vatAmt: 'R0' },
  { desc: 'Makro bulk purchase', amt: '-R18,400', vat: 'standard', vatAmt: 'R2,400' },
];

const INVOICES_V = [
  { num: 'INV-1042', vendor: 'Coastal Traders', amt: 'R48,200', vat: 'R6,287', treatment: 'standard' },
  { num: 'INV-1043', vendor: 'Marine Supplies', amt: 'R35,600', vat: 'R4,643', treatment: 'standard' },
  { num: 'INV-1044', vendor: 'Export Client Ltd', amt: 'R62,000', vat: 'R0', treatment: 'zero' },
  { num: 'INV-1045', vendor: 'SA Fresh Foods', amt: 'R28,400', vat: 'R3,704', treatment: 'standard' },
  { num: 'CR-0012', vendor: 'Returns - Coastal', amt: '-R5,200', vat: '-R678', treatment: 'standard' },
];

const VAT_DETAILS_V = [
  {
    type: 'Output VAT', title: 'Output VAT - Revenue',
    sub: 'Standard-rated sales | 42 invoices',
    filename: 'OutputVAT_JanFeb2026_Fish4Sure.pdf',
    color: '#3B82F6',
    fields: [
      { code: 'F1', label: 'Standard-rated supplies (excl)', value: 'R850,000' },
      { code: 'F1A', label: 'Output tax @ 15%', value: 'R127,500' },
      { code: 'F2', label: 'Zero-rated supplies', value: 'R45,000' },
    ]
  },
  {
    type: 'Input VAT', title: 'Input VAT - Expenses',
    sub: 'Classified transactions | 205 items',
    filename: 'InputVAT_JanFeb2026_Fish4Sure.pdf',
    color: '#16A34A',
    fields: [
      { code: 'F8', label: 'Input tax - goods & services', value: 'R98,200' },
      { code: 'F7', label: 'Capital goods input VAT', value: 'R12,600' },
    ]
  },
];

const WP_DATA_V = {
  title: 'VAT201 Working Paper',
  client: 'Fish 4 Sure (Pty) Ltd - Jan/Feb 2026',
  sections: [
    {
      header: 'Output VAT',
      rows: [
        { label: 'Field 1: Standard-rated supplies', value: 'R850,000', src: 'calc', docIdx: 0, fieldIdx: 0 },
        { label: 'Field 1A: Output tax (15%)', value: 'R127,500', src: 'calc', docIdx: 0, fieldIdx: 1, calc: 'R850,000 x 15%' },
        { label: 'Field 2: Zero-rated supplies', value: 'R45,000', src: 'calc', docIdx: 0, fieldIdx: 2 },
      ]
    },
    {
      header: 'Input VAT',
      rows: [
        { label: 'Field 8: Input tax on expenses', value: 'R98,200', src: 'calc', docIdx: 1, fieldIdx: 0 },
        { label: 'Field 7: Capital goods VAT', value: 'R12,600', src: 'calc', docIdx: 1, fieldIdx: 1 },
      ]
    },
    {
      header: 'Net VAT',
      rows: [
        { label: 'Field 15: VAT payable', value: 'R16,700', src: 'calc', docIdx: -1, fieldIdx: -1,
          calc: 'R127,500 - R110,800' },
      ]
    },
  ]
};

// ===== UTILITIES =====
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

function schedule(steps) {
  const ids = [];
  let t = 0;
  for (const [delay, fn] of steps) {
    t += delay;
    ids.push(setTimeout(fn, t));
  }
  return { ids, total: t };
}

function clearSchedule(sched) {
  if (sched && sched.ids) sched.ids.forEach(clearTimeout);
}

// ===== STAGE SCALING =====
function scaleStage(wrapId, stageId) {
  const wrap = document.getElementById(wrapId);
  const stage = document.getElementById(stageId);
  if (!wrap || !stage) return;
  function update() {
    const w = wrap.clientWidth;
    const s = w / 960;
    stage.style.transform = `scale(${s})`;
  }
  update();
  new ResizeObserver(update).observe(wrap);
}

// ================================================================
//  PROCESSING ANIMATION
// ================================================================
class ProcessingAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // Upload zone
    const zone = el('div', 'upload-zone');
    zone.innerHTML = SVG_UPLOAD + '<span>Upload tax documents</span>';
    this.stage.appendChild(zone);
    this.zone = zone;

    // Calculate card positions - centered row
    const cardW = 120, cardH = 156, gap = 28;
    const totalW = DOC_TYPES.length * cardW + (DOC_TYPES.length - 1) * gap;
    const startX = (960 - totalW) / 2;
    const topY = 40;

    this.docs = DOC_TYPES.map((d, i) => {
      const card = el('div', 'doc');
      card.style.left = (startX + i * (cardW + gap)) + 'px';
      card.style.top = topY + 'px';

      const inner = el('div', 'doc-inner');
      const accent = el('div', 'doc-accent');
      accent.style.background = d.color;
      inner.appendChild(accent);

      const body = el('div', 'doc-body');
      const iconWrap = el('div', 'doc-icon-wrap');
      iconWrap.style.background = d.color + '12';
      iconWrap.innerHTML = SVG_DOC;
      iconWrap.querySelector('svg').style.stroke = d.color;
      body.appendChild(iconWrap);
      body.appendChild(el('div', 'doc-type', d.type));
      body.appendChild(el('div', 'doc-sub', d.sub));

      const lines = el('div', 'doc-lines');
      const widths = [85, 65, 75, 55];
      widths.forEach(w => {
        const line = el('div', 'doc-line');
        line.style.width = w + '%';
        lines.appendChild(line);
      });
      body.appendChild(lines);
      inner.appendChild(body);

      // Scan overlay
      const scan = el('div', 'doc-scan');
      scan.appendChild(el('div', 'doc-scan-bar'));
      inner.appendChild(scan);

      card.appendChild(inner);

      // Check mark
      const check = el('div', 'doc-check');
      check.innerHTML = SVG_CHECK;
      card.appendChild(check);

      // Category label
      const cat = el('div', 'doc-cat', d.cat);
      cat.style.color = d.color;
      card.appendChild(cat);

      this.stage.appendChild(card);
      return card;
    });

    // Counter
    const counter = el('div', 'anim-counter');
    counter.innerHTML = SVG_ZAP + '5 documents classified';
    this.stage.appendChild(counter);
    this.counter = counter;
  }

  play() {
    this.reset();
    const docs = this.docs;
    const zone = this.zone;
    const counter = this.counter;

    const steps = [
      // Phase 1: Documents arrive
      [500, () => { docs[0].classList.add('visible'); zone.classList.add('hidden'); }],
      [450, () => docs[1].classList.add('visible')],
      [450, () => docs[2].classList.add('visible')],
      [450, () => docs[3].classList.add('visible')],
      [450, () => docs[4].classList.add('visible')],

      // Phase 2: Classify each
      [900, () => { docs[0].classList.add('scanning'); }],
      [600, () => { docs[0].classList.add('classified'); docs[1].classList.add('scanning'); }],
      [600, () => { docs[1].classList.add('classified'); docs[2].classList.add('scanning'); }],
      [600, () => { docs[2].classList.add('classified'); docs[3].classList.add('scanning'); }],
      [600, () => { docs[3].classList.add('classified'); docs[4].classList.add('scanning'); }],
      [600, () => { docs[4].classList.add('classified'); }],

      // Phase 3: Counter
      [800, () => counter.classList.add('visible')],
    ];

    this.sched = schedule(steps);

    // Loop
    this.loopTimeout = setTimeout(() => {
      docs.forEach(d => d.classList.add('fade-out'));
      counter.classList.remove('visible');
      setTimeout(() => this.play(), 900);
    }, this.sched.total + 4000);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);
    this.docs.forEach(d => {
      d.className = 'doc';
      d.style.left = d.style.left; // keep position
      const scanBar = d.querySelector('.doc-scan-bar');
      if (scanBar) { scanBar.style.animation = 'none'; scanBar.offsetHeight; scanBar.style.animation = ''; }
    });
    this.zone.classList.remove('hidden');
    this.counter.classList.remove('visible');
  }
}

// ================================================================
//  PREPARATION ANIMATION
// ================================================================
class PreparationAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // Build detail documents as PDF viewers
    this.detailDocs = DOC_DETAILS.map((doc, di) => {
      const container = el('div', 'detail-doc');

      // Viewer toolbar
      const toolbar = el('div', 'detail-viewer-toolbar');
      toolbar.appendChild(el('span', 'detail-viewer-filename', doc.filename));
      container.appendChild(toolbar);

      // Viewer body
      const viewerBody = el('div', 'detail-viewer-body');

      // Page
      const page = el('div', 'detail-page');

      // Accent strip at top of page
      const accent = el('div', 'detail-page-accent');
      accent.style.background = doc.color;
      page.appendChild(accent);

      // Header (title + subtitle)
      const header = el('div', 'detail-header');
      header.appendChild(el('div', 'detail-title', doc.title));
      header.appendChild(el('div', 'detail-sub', doc.sub));
      page.appendChild(header);

      // Fields
      const fields = el('div', 'detail-fields');
      const fieldEls = doc.fields.map((f, fi) => {
        const field = el('div', 'detail-field');
        const top = el('div', 'detail-field-top');
        if (f.code) top.appendChild(el('span', 'field-code', f.code));
        top.appendChild(el('span', 'field-label', f.label));
        field.appendChild(top);
        const valueEl = el('div', 'field-value', f.value);
        field.appendChild(valueEl);
        field._valueEl = valueEl;
        fields.appendChild(field);
        return field;
      });
      page.appendChild(fields);

      viewerBody.appendChild(page);
      container.appendChild(viewerBody);

      // Page footer
      container.appendChild(el('div', 'detail-page-footer', 'Page 1 of 2'));

      // Scan line
      const scanLine = el('div', 'detail-scan-line');
      container.appendChild(scanLine);

      this.stage.appendChild(container);
      return { el: container, fields: fieldEls, scanLine, data: doc };
    });

    // Build working paper
    const wp = el('div', 'wp');
    const titleBar = el('div', 'wp-title-bar');
    titleBar.appendChild(el('div', 'wp-title', WP_DATA.title));
    titleBar.appendChild(el('div', 'wp-client', WP_DATA.client));
    wp.appendChild(titleBar);

    const wpBody = el('div', 'wp-body');
    this.wpSections = [];
    this.wpRows = [];
    this.wpDivider = null;

    WP_DATA.sections.forEach(section => {
      const sHeader = el('div', 'wp-section-header', section.header);
      wpBody.appendChild(sHeader);
      this.wpSections.push(sHeader);

      section.rows.forEach(row => {
        const r = el('div', 'wp-row' + (row.calc ? ' calc-row' : ''));
        r.appendChild(el('span', 'wp-row-label', row.label));
        const codeSpan = el('span', 'wp-row-code', row.src);
        r.appendChild(codeSpan);
        if (row.calc) {
          const formula = el('span', 'wp-calc-formula', row.calc);
          r.appendChild(formula);
          r._formula = formula;
        }
        const valSpan = el('span', 'wp-row-value');
        r.appendChild(valSpan);
        r._value = valSpan;
        r._data = row;
        wpBody.appendChild(r);
        this.wpRows.push(r);
      });
    });

    // Divider
    const divider = el('div', 'wp-divider');
    wpBody.appendChild(divider);
    this.wpDivider = divider;

    // Status row
    const status = el('div', 'wp-status');
    const statusCheck = el('div', 'wp-status-check');
    statusCheck.innerHTML = SVG_CHECK;
    status.appendChild(statusCheck);
    status.appendChild(el('div', 'wp-status-text', 'Ready for review'));
    wpBody.appendChild(status);
    this.wpStatus = status;

    wp.appendChild(wpBody);
    this.stage.appendChild(wp);
    this.wp = wp;

    // Flying pills container
    const pillsContainer = el('div', '');
    pillsContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:15;';
    this.stage.appendChild(pillsContainer);
    this.pillsContainer = pillsContainer;
  }

  getElCenter(elNode) {
    const stageRect = this.stage.getBoundingClientRect();
    const scale = stageRect.width / 960;
    const elRect = elNode.getBoundingClientRect();
    return {
      x: (elRect.left + elRect.width / 2 - stageRect.left) / scale,
      y: (elRect.top + elRect.height / 2 - stageRect.top) / scale,
    };
  }

  flyPill(value, fromX, fromY, toX, toY, callback) {
    const pill = el('div', 'flying-pill', value);
    pill.style.left = fromX + 'px';
    pill.style.top = fromY + 'px';
    this.pillsContainer.appendChild(pill);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pill.style.transform = `translate(${toX - fromX}px, ${toY - fromY}px)`;
      });
    });

    setTimeout(() => {
      pill.classList.add('arrived');
      if (callback) callback();
      setTimeout(() => pill.remove(), 500);
    }, 700);
  }

  play() {
    this.reset();

    const steps = [];

    // Track which WP row to fill next
    let wpRowIdx = 0;
    let wpSectionIdx = 0;

    // Show working paper
    steps.push([400, () => { this.wp.classList.add('active'); }]);

    // Process each document
    DOC_DETAILS.forEach((doc, di) => {
      const detail = this.detailDocs[di];
      const prevDetail = di > 0 ? this.detailDocs[di - 1] : null;

      // Enter document
      steps.push([di === 0 ? 300 : 700, () => {
        if (prevDetail) {
          prevDetail.el.classList.remove('active');
          prevDetail.el.classList.add('exiting');
        }
        detail.el.classList.add('active');
      }]);

      // Scan line
      steps.push([800, () => {
        detail.scanLine.classList.add('active');
      }]);

      // Show section header in WP
      const section = WP_DATA.sections[di];
      if (section) {
        steps.push([500, () => {
          this.wpSections[wpSectionIdx].classList.add('filled');
          wpSectionIdx++;
        }]);
      }

      // Extract each field
      const sectionRows = section ? section.rows : [];
      sectionRows.forEach((row, ri) => {
        const fieldIdx = row.fieldIdx;
        const rowEl = this.wpRows[wpRowIdx];

        steps.push([ri === 0 ? 400 : 650, () => {
          // Highlight field if valid
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            detail.fields[fieldIdx].classList.add('highlighted');
          } else if (fieldIdx === -1) {
            // Highlight all fields for calculation
            detail.fields.forEach(f => f.classList.add('highlighted'));
          }
        }]);

        steps.push([500, () => {
          // Get positions from DOM
          let fromPos;
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            const valueEl = detail.fields[fieldIdx]._valueEl || detail.fields[fieldIdx].querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || detail.fields[fieldIdx]);
          } else {
            // Calc row: use last field
            const lastField = detail.fields[detail.fields.length - 1];
            const valueEl = lastField._valueEl || lastField.querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || lastField);
          }
          const toPos = this.getElCenter(rowEl._value);

          // Fly pill
          this.flyPill(
            row.value,
            fromPos.x, fromPos.y,
            toPos.x, toPos.y,
            () => {
              // Fill WP row
              rowEl._value.textContent = row.value;
              rowEl.classList.add('filled');
              rowEl.classList.add('flash');
              setTimeout(() => rowEl.classList.remove('flash'), 600);

              // Show formula for calc rows
              if (row.calc && rowEl._formula) {
                setTimeout(() => rowEl._formula.classList.add('visible'), 200);
              }
            }
          );
        }]);

        wpRowIdx++;
      });

      // Clear field highlights after doc is done
      steps.push([400, () => {
        detail.fields.forEach(f => f.classList.remove('highlighted'));
        detail.scanLine.classList.remove('active');
        detail.scanLine.style.animation = 'none';
        detail.scanLine.offsetHeight;
        detail.scanLine.style.animation = '';
      }]);
    });

    // Divider + status
    steps.push([800, () => { this.wpDivider.classList.add('filled'); }]);
    steps.push([500, () => { this.wpStatus.classList.add('filled'); }]);
    steps.push([400, () => { this.wp.classList.add('glow'); }]);

    this.sched = schedule(steps);

    // Loop
    this.loopTimeout = setTimeout(() => {
      // Fade everything
      this.detailDocs.forEach(d => {
        d.el.classList.remove('active');
        d.el.classList.add('exiting');
      });
      this.wp.classList.remove('active');
      this.wp.style.opacity = '0';
      this.wp.style.transform = 'translateX(30px)';
      setTimeout(() => {
        this.wp.style.opacity = '';
        this.wp.style.transform = '';
        this.play();
      }, 900);
    }, this.sched.total + 4500);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);

    this.detailDocs.forEach(d => {
      d.el.className = 'detail-doc';
      d.fields.forEach(f => f.classList.remove('highlighted'));
      d.scanLine.classList.remove('active');
      d.scanLine.style.animation = 'none';
      d.scanLine.offsetHeight;
      d.scanLine.style.animation = '';
    });

    this.wp.className = 'wp';
    this.wpSections.forEach(s => s.classList.remove('filled'));
    this.wpRows.forEach(r => {
      r.className = r._data && r._data.calc ? 'wp-row calc-row' : 'wp-row';
      r._value.textContent = '';
      if (r._formula) r._formula.classList.remove('visible');
    });
    this.wpDivider.classList.remove('filled');
    this.wpStatus.classList.remove('filled');

    this.pillsContainer.innerHTML = '';
  }
}

// ================================================================
//  EXPORT ANIMATION
// ================================================================
class ExportAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // --- Browser frame (wraps WP + export button) ---
    const browser = el('div', 'ex-browser');

    // Tab bar
    const browserTabs = el('div', 'ex-browser-tabs');
    const dots = el('div', 'ex-browser-dots');
    dots.innerHTML = '<span class="ex-browser-dot"></span><span class="ex-browser-dot"></span><span class="ex-browser-dot"></span>';
    browserTabs.appendChild(dots);
    browserTabs.appendChild(el('div', 'ex-browser-tab', 'Taxonomic - Working Paper'));
    browser.appendChild(browserTabs);

    // Address bar
    const addr = el('div', 'ex-browser-addr');
    addr.innerHTML = '<span class="ex-browser-url"><span class="url-accent">taxonomic.co.za</span>/clients/jreis/workbook</span>';
    browser.appendChild(addr);

    // Content area
    const content = el('div', 'ex-browser-content');

    const titleBar = el('div', 'ex-wp-title-bar');
    titleBar.appendChild(el('div', 'ex-wp-title', WP_DATA.title));
    titleBar.appendChild(el('div', 'ex-wp-client', WP_DATA.client));
    content.appendChild(titleBar);

    const wpBody = el('div', 'ex-wp-body');

    this.wpRowEls = [];
    this.wpRowData = [];

    WP_DATA.sections.forEach(section => {
      wpBody.appendChild(el('div', 'ex-wp-section', section.header));
      section.rows.forEach(row => {
        const r = el('div', 'ex-wp-row');
        r.appendChild(el('span', 'ex-wp-row-label', row.label));
        r.appendChild(el('span', 'ex-wp-row-code', row.src));
        const valSpan = el('span', 'ex-wp-row-value', row.value);
        r.appendChild(valSpan);
        r._valueEl = valSpan;
        wpBody.appendChild(r);
        this.wpRowEls.push(r);
        this.wpRowData.push(row);
      });
    });

    const divider = el('div', 'ex-wp-divider');
    wpBody.appendChild(divider);

    const status = el('div', 'ex-wp-status');
    const statusCheck = el('div', 'ex-wp-status-check');
    statusCheck.innerHTML = SVG_CHECK;
    status.appendChild(statusCheck);
    status.appendChild(el('div', 'ex-wp-status-text', 'Ready for review'));
    wpBody.appendChild(status);

    content.appendChild(wpBody);

    // Export button (inside browser)
    const btn = el('div', 'ex-btn');
    btn.innerHTML = SVG_DOWNLOAD + ' Export to Excel';
    content.appendChild(btn);

    browser.appendChild(content);
    this.stage.appendChild(browser);
    this.browser = browser;
    this.btn = btn;

    // --- Excel workbook (right) ---
    const xls = el('div', 'ex-xls');

    // Green header
    const xlsHeader = el('div', 'ex-xls-header');
    xlsHeader.appendChild(el('span', 'ex-xls-filename', 'ITR12_JRReis_2025.xlsx'));
    const dlIcon = el('div', 'ex-xls-dl-icon');
    dlIcon.innerHTML = SVG_DOWNLOAD;
    xlsHeader.appendChild(dlIcon);
    xls.appendChild(xlsHeader);

    // Column headers
    const cols = el('div', 'ex-xls-cols');
    cols.appendChild(el('div', 'ex-xls-col ex-xls-col-num', '#'));
    cols.appendChild(el('div', 'ex-xls-col ex-xls-col-a', 'Description'));
    cols.appendChild(el('div', 'ex-xls-col ex-xls-col-b', 'Code'));
    cols.appendChild(el('div', 'ex-xls-col ex-xls-col-c', 'Amount'));
    xls.appendChild(cols);

    // Data rows (with section separators)
    const xlsBody = el('div', 'ex-xls-body');
    const xlsAllRows = [
      { type: 'section', text: 'Employment Income' },
      { type: 'data', num: '1', desc: 'Gross remuneration', code: '3601', amount: 'R450,000.00', wpIdx: 0 },
      { type: 'data', num: '2', desc: 'Pension fund contributions', code: '4001', amount: '-R38,250.00', wpIdx: 1 },
      { type: 'data', num: '3', desc: 'PAYE deducted', code: '4101', amount: 'R98,760.00', wpIdx: 2 },
      { type: 'section', text: 'Investment Income' },
      { type: 'data', num: '4', desc: 'Local interest earned', code: '4201', amount: 'R15,420.00', wpIdx: 3 },
      { type: 'data', num: '5', desc: 'Local dividends', code: '4216', amount: 'R8,200.00', wpIdx: 4 },
      { type: 'section', text: 'Medical Credits' },
      { type: 'data', num: '6', desc: 'Section 6A medical credit', code: 'S6A', amount: 'R8,736.00', wpIdx: 5 },
    ];

    this.xlsDataRows = [];
    this.xlsSectionRows = [];

    xlsAllRows.forEach(d => {
      if (d.type === 'section') {
        const row = el('div', 'ex-xls-row section-row');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', ''));
        const cell = el('div', 'ex-xls-cell ex-xls-cell-a');
        cell.style.flex = '4.2';
        cell.textContent = d.text;
        row.appendChild(cell);
        xlsBody.appendChild(row);
        this.xlsSectionRows.push(row);
      } else {
        const row = el('div', 'ex-xls-row');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', d.num));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-a', d.desc));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-b', d.code));
        const amountCell = el('div', 'ex-xls-cell ex-xls-cell-c', d.amount);
        row.appendChild(amountCell);
        xlsBody.appendChild(row);
        this.xlsDataRows.push({ el: row, wpIdx: d.wpIdx, amountCell: amountCell });
      }
    });

    xls.appendChild(xlsBody);
    this.xlsBody = xlsBody;

    // Sheet tabs
    const sheetTabsBar = el('div', 'ex-xls-tabs');
    this.xlsTabs = ['Summary', 'Income', 'Deductions', 'Medical'].map(name => {
      const tab = el('div', 'ex-xls-tab', name);
      sheetTabsBar.appendChild(tab);
      return tab;
    });
    xls.appendChild(sheetTabsBar);

    this.stage.appendChild(xls);
    this.xls = xls;

    // Mouse cursor
    const cursor = el('div', 'mouse-cursor');
    cursor.innerHTML = SVG_CURSOR;
    this.stage.appendChild(cursor);
    this.cursor = cursor;

    // Flying pills container
    const pillsContainer = el('div', '');
    pillsContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:15;';
    this.stage.appendChild(pillsContainer);
    this.pillsContainer = pillsContainer;

    // Download counter
    const counter = el('div', 'ex-counter');
    counter.innerHTML = SVG_ZAP + 'Workbook exported';
    this.stage.appendChild(counter);
    this.counter = counter;
  }

  getElCenter(elNode) {
    const stageRect = this.stage.getBoundingClientRect();
    const scale = stageRect.width / 960;
    const elRect = elNode.getBoundingClientRect();
    return {
      x: (elRect.left + elRect.width / 2 - stageRect.left) / scale,
      y: (elRect.top + elRect.height / 2 - stageRect.top) / scale,
    };
  }

  swapSheetContent(sheetName) {
    const data = SHEET_DATA[sheetName];
    if (!data) return;
    this.xlsBody.innerHTML = '';
    data.forEach(d => {
      if (d.type === 'section') {
        const row = el('div', 'ex-xls-row section-row filled');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', ''));
        const cell = el('div', 'ex-xls-cell ex-xls-cell-a');
        cell.style.flex = '4.2';
        cell.textContent = d.text;
        row.appendChild(cell);
        this.xlsBody.appendChild(row);
      } else {
        const row = el('div', 'ex-xls-row filled');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', d.num));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-a', d.desc));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-b', d.code));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-c', d.amount));
        this.xlsBody.appendChild(row);
      }
    });
  }

  flyPill(value, fromX, fromY, toX, toY, callback) {
    const pill = el('div', 'flying-pill', value);
    pill.style.left = fromX + 'px';
    pill.style.top = fromY + 'px';
    this.pillsContainer.appendChild(pill);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pill.style.transform = `translate(${toX - fromX}px, ${toY - fromY}px)`;
      });
    });

    setTimeout(() => {
      pill.classList.add('arrived');
      if (callback) callback();
      setTimeout(() => pill.remove(), 500);
    }, 700);
  }

  play() {
    this.reset();

    const steps = [];

    // Phase 1: Browser slides in (WP pre-filled, button visible)
    steps.push([400, () => { this.browser.classList.add('active'); }]);

    // Phase 2: Pause to view the working paper
    // Phase 3: Button click
    steps.push([2000, () => { this.btn.classList.add('clicked'); }]);

    // Phase 4: Excel workbook appears
    steps.push([500, () => { this.xls.classList.add('active'); }]);

    // Phase 4b: Section rows appear immediately
    steps.push([400, () => {
      this.xlsSectionRows.forEach(r => {
        r.classList.add('filled');
      });
    }]);

    // Phase 5: Data flies from WP to Excel, row by row
    this.xlsDataRows.forEach((xlsRow, i) => {
      const wpIdx = xlsRow.wpIdx;
      steps.push([i === 0 ? 500 : 650, () => {
        this.wpRowEls[wpIdx].classList.add('sending');
      }]);

      steps.push([300, () => {
        const fromPos = this.getElCenter(this.wpRowEls[wpIdx]._valueEl || this.wpRowEls[wpIdx]);
        const toPos = this.getElCenter(xlsRow.amountCell);
        this.flyPill(
          this.wpRowData[wpIdx].value,
          fromPos.x, fromPos.y,
          toPos.x, toPos.y,
          () => {
            xlsRow.el.classList.add('filled');
            xlsRow.el.classList.add('flash');
            setTimeout(() => xlsRow.el.classList.remove('flash'), 600);
            this.wpRowEls[wpIdx].classList.remove('sending');
          }
        );
      }]);
    });

    // Phase 6: All sheet tabs appear at once, Income is active (matches the data that flew in)
    steps.push([800, () => {
      this.xlsTabs.forEach(t => t.classList.add('visible'));
      this.xlsTabs[1].classList.add('active-tab');
    }]);

    // Phase 6b: Mouse cursor clicks through tabs
    // Tab names for reference
    const tabNames = ['Summary', 'Income', 'Deductions', 'Medical'];
    // Click sequence: Deductions -> Medical -> Summary -> back to Income
    const tabClickIndices = [2, 3, 0, 1];

    // Cursor appears near first target tab
    steps.push([600, () => {
      const firstTabPos = this.getElCenter(this.xlsTabs[tabClickIndices[0]]);
      this.cursor.style.transform = `translate(${firstTabPos.x}px, ${firstTabPos.y + 5}px)`;
      this.cursor.classList.add('visible');
    }]);

    tabClickIndices.forEach((tabIdx, i) => {
      steps.push([i === 0 ? 400 : 700, () => {
        // Move cursor to tab position
        const tabPos = this.getElCenter(this.xlsTabs[tabIdx]);
        this.cursor.style.transform = `translate(${tabPos.x}px, ${tabPos.y + 5}px)`;
      }]);
      steps.push([450, () => {
        // Click: activate this tab, deactivate others
        this.xlsTabs.forEach(t => t.classList.remove('active-tab'));
        this.xlsTabs[tabIdx].classList.add('active-tab');
        this.swapSheetContent(tabNames[tabIdx]);
      }]);
    });

    // Cursor fades
    steps.push([500, () => { this.cursor.classList.remove('visible'); }]);

    // Phase 7: Glow + counter
    steps.push([500, () => { this.xls.classList.add('glow'); }]);
    steps.push([400, () => { this.counter.classList.add('visible'); }]);

    this.sched = schedule(steps);

    // Loop
    this.loopTimeout = setTimeout(() => {
      this.browser.style.opacity = '0';
      this.browser.style.transform = 'translateX(-30px)';
      this.xls.style.opacity = '0';
      this.xls.style.transform = 'translateX(30px)';
      this.counter.classList.remove('visible');
      this.cursor.classList.remove('visible');
      setTimeout(() => {
        this.browser.style.opacity = '';
        this.browser.style.transform = '';
        this.xls.style.opacity = '';
        this.xls.style.transform = '';
        this.play();
      }, 900);
    }, this.sched.total + 4500);
  }

  rebuildXlsBody() {
    // Rebuild the initial Income tab data rows
    const xlsAllRows = [
      { type: 'section', text: 'Employment Income' },
      { type: 'data', num: '1', desc: 'Gross remuneration', code: '3601', amount: 'R450,000.00', wpIdx: 0 },
      { type: 'data', num: '2', desc: 'Pension fund contributions', code: '4001', amount: '-R38,250.00', wpIdx: 1 },
      { type: 'data', num: '3', desc: 'PAYE deducted', code: '4101', amount: 'R98,760.00', wpIdx: 2 },
      { type: 'section', text: 'Investment Income' },
      { type: 'data', num: '4', desc: 'Local interest earned', code: '4201', amount: 'R15,420.00', wpIdx: 3 },
      { type: 'data', num: '5', desc: 'Local dividends', code: '4216', amount: 'R8,200.00', wpIdx: 4 },
      { type: 'section', text: 'Medical Credits' },
      { type: 'data', num: '6', desc: 'Section 6A medical credit', code: 'S6A', amount: 'R8,736.00', wpIdx: 5 },
    ];

    this.xlsBody.innerHTML = '';
    this.xlsDataRows = [];
    this.xlsSectionRows = [];

    xlsAllRows.forEach(d => {
      if (d.type === 'section') {
        const row = el('div', 'ex-xls-row section-row');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', ''));
        const cell = el('div', 'ex-xls-cell ex-xls-cell-a');
        cell.style.flex = '4.2';
        cell.textContent = d.text;
        row.appendChild(cell);
        this.xlsBody.appendChild(row);
        this.xlsSectionRows.push(row);
      } else {
        const row = el('div', 'ex-xls-row');
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-num', d.num));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-a', d.desc));
        row.appendChild(el('div', 'ex-xls-cell ex-xls-cell-b', d.code));
        const amountCell = el('div', 'ex-xls-cell ex-xls-cell-c', d.amount);
        row.appendChild(amountCell);
        this.xlsBody.appendChild(row);
        this.xlsDataRows.push({ el: row, wpIdx: d.wpIdx, amountCell: amountCell });
      }
    });
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);

    this.browser.className = 'ex-browser';
    this.browser.style.opacity = '';
    this.browser.style.transform = '';
    this.wpRowEls.forEach(r => r.classList.remove('sending'));

    this.btn.className = 'ex-btn';

    this.xls.className = 'ex-xls';
    this.xls.style.opacity = '';
    this.xls.style.transform = '';

    // Rebuild the xls body to initial state (undoes swapSheetContent)
    this.rebuildXlsBody();

    this.xlsTabs.forEach(t => t.className = 'ex-xls-tab');

    this.cursor.className = 'mouse-cursor';
    this.cursor.style.transform = '';

    this.counter.classList.remove('visible');
    this.pillsContainer.innerHTML = '';
  }
}

// ================================================================
//  ITR14 PROCESSING ANIMATION
// ================================================================
class ITR14ProcessingAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.heroTimeouts = [];
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    const zone = el('div', 'upload-zone');
    zone.innerHTML = SVG_UPLOAD + '<span>Upload company documents</span>';
    this.stage.appendChild(zone);
    this.zone = zone;

    const cardW = 120, gap = 28;
    const totalW = DOC_TYPES_C.length * cardW + (DOC_TYPES_C.length - 1) * gap;
    const startX = (960 - totalW) / 2;
    const topY = 40;

    this.docs = [];
    this.heroTxEls = [];
    this.heroTagEls = [];

    DOC_TYPES_C.forEach((d, i) => {
      const card = el('div', 'doc');
      card.style.left = (startX + i * (cardW + gap)) + 'px';
      card.style.top = topY + 'px';

      const inner = el('div', 'doc-inner');
      const accent = el('div', 'doc-accent');
      accent.style.background = d.color;
      inner.appendChild(accent);

      if (d.hero) {
        const txContainer = el('div', 'doc-transactions');
        BANK_TX_C.forEach(tx => {
          const row = el('div', 'doc-tx');
          row.appendChild(el('span', 'doc-tx-desc', tx.desc));
          const amt = el('span', 'doc-tx-amt', tx.amt);
          amt.style.color = tx.amt.startsWith('+') ? 'var(--success)' : '#EF4444';
          const tag = el('span', 'doc-tx-tag', tx.cat);
          tag.style.background = tx.catColor + '18';
          tag.style.color = tx.catColor;
          row.appendChild(amt);
          row.appendChild(tag);
          txContainer.appendChild(row);
          this.heroTxEls.push(row);
          this.heroTagEls.push(tag);
        });
        inner.appendChild(txContainer);
      } else {
        const body = el('div', 'doc-body');
        const iconWrap = el('div', 'doc-icon-wrap');
        iconWrap.style.background = d.color + '12';
        iconWrap.innerHTML = SVG_DOC;
        iconWrap.querySelector('svg').style.stroke = d.color;
        body.appendChild(iconWrap);
        body.appendChild(el('div', 'doc-type', d.type));
        body.appendChild(el('div', 'doc-sub', d.sub));
        const lines = el('div', 'doc-lines');
        [85, 65, 75, 55].forEach(w => {
          const line = el('div', 'doc-line');
          line.style.width = w + '%';
          lines.appendChild(line);
        });
        body.appendChild(lines);
        inner.appendChild(body);
      }

      const scan = el('div', 'doc-scan');
      scan.appendChild(el('div', 'doc-scan-bar'));
      inner.appendChild(scan);
      card.appendChild(inner);

      const check = el('div', 'doc-check');
      check.innerHTML = SVG_CHECK;
      card.appendChild(check);

      const cat = el('div', 'doc-cat', d.cat);
      cat.style.color = d.color;
      card.appendChild(cat);

      this.stage.appendChild(card);
      this.docs.push(card);
    });

    const counter = el('div', 'anim-counter');
    counter.innerHTML = SVG_ZAP + '5 documents classified';
    this.stage.appendChild(counter);
    this.counter = counter;
  }

  play() {
    this.reset();
    const docs = this.docs;
    const zone = this.zone;
    const counter = this.counter;
    const heroTxEls = this.heroTxEls;
    const heroTagEls = this.heroTagEls;

    const steps = [];

    steps.push([400, () => { docs[0].classList.add('visible'); zone.classList.add('hidden'); }]);
    steps.push([350, () => docs[1].classList.add('visible')]);
    steps.push([350, () => docs[2].classList.add('visible')]);
    steps.push([350, () => docs[3].classList.add('visible')]);
    steps.push([350, () => docs[4].classList.add('visible')]);

    steps.push([700, () => { docs[0].classList.add('scanning'); }]);
    steps.push([450, () => { docs[0].classList.add('classified'); }]);

    steps.push([200, () => {
      heroTxEls.forEach((txEl, i) => {
        this.heroTimeouts.push(setTimeout(() => {
          txEl.classList.add('visible');
          this.heroTimeouts.push(setTimeout(() => {
            heroTagEls[i].classList.add('visible');
          }, 300));
        }, i * 200));
      });
      this.heroTimeouts.push(setTimeout(() => {
        docs[1].classList.add('classified');
      }, BANK_TX_C.length * 200 + 500));
    }]);

    const heroTime = BANK_TX_C.length * 200 + 800;

    steps.push([heroTime, () => { docs[2].classList.add('scanning'); }]);
    steps.push([450, () => { docs[2].classList.add('classified'); docs[3].classList.add('scanning'); }]);
    steps.push([450, () => { docs[3].classList.add('classified'); docs[4].classList.add('scanning'); }]);
    steps.push([450, () => { docs[4].classList.add('classified'); }]);

    steps.push([600, () => counter.classList.add('visible')]);

    this.sched = schedule(steps);

    this.loopTimeout = setTimeout(() => {
      docs.forEach(d => d.classList.add('fade-out'));
      counter.classList.remove('visible');
      setTimeout(() => this.play(), 700);
    }, this.sched.total + 3500);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);
    this.heroTimeouts.forEach(clearTimeout);
    this.heroTimeouts = [];
    this.docs.forEach(d => {
      d.className = 'doc';
      d.style.left = d.style.left;
      const scanBar = d.querySelector('.doc-scan-bar');
      if (scanBar) { scanBar.style.animation = 'none'; scanBar.offsetHeight; scanBar.style.animation = ''; }
    });
    this.heroTxEls.forEach(tx => tx.classList.remove('visible'));
    this.heroTagEls.forEach(tag => tag.classList.remove('visible'));
    this.zone.classList.remove('hidden');
    this.counter.classList.remove('visible');
  }
}

// ================================================================
//  ITR14 PREPARATION ANIMATION
// ================================================================
class ITR14PreparationAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // Build detail documents as PDF viewers
    this.detailDocs = DOC_DETAILS_C.map((doc) => {
      const container = el('div', 'detail-doc');

      // Viewer toolbar
      const toolbar = el('div', 'detail-viewer-toolbar');
      toolbar.appendChild(el('span', 'detail-viewer-filename', doc.filename));
      container.appendChild(toolbar);

      const viewerBody = el('div', 'detail-viewer-body');
      const page = el('div', 'detail-page');
      const accentStrip = el('div', 'detail-page-accent');
      accentStrip.style.background = doc.color;
      page.appendChild(accentStrip);

      const header = el('div', 'detail-header');
      header.appendChild(el('div', 'detail-title', doc.title));
      header.appendChild(el('div', 'detail-sub', doc.sub));
      page.appendChild(header);

      const fields = el('div', 'detail-fields');
      const fieldEls = doc.fields.map(f => {
        const field = el('div', 'detail-field');
        const top = el('div', 'detail-field-top');
        if (f.code) top.appendChild(el('span', 'field-code', f.code));
        top.appendChild(el('span', 'field-label', f.label));
        field.appendChild(top);
        const valueEl = el('div', 'field-value', f.value);
        field.appendChild(valueEl);
        field._valueEl = valueEl;
        fields.appendChild(field);
        return field;
      });
      page.appendChild(fields);

      viewerBody.appendChild(page);
      container.appendChild(viewerBody);
      container.appendChild(el('div', 'detail-page-footer', 'Page 1 of 2'));

      const scanLine = el('div', 'detail-scan-line');
      container.appendChild(scanLine);

      this.stage.appendChild(container);
      return { el: container, fields: fieldEls, scanLine, data: doc };
    });

    // Build working paper
    const wp = el('div', 'wp');
    const titleBar = el('div', 'wp-title-bar');
    titleBar.appendChild(el('div', 'wp-title', WP_DATA_C.title));
    titleBar.appendChild(el('div', 'wp-client', WP_DATA_C.client));
    wp.appendChild(titleBar);

    const wpBody = el('div', 'wp-body');
    this.wpSections = [];
    this.wpRows = [];

    WP_DATA_C.sections.forEach(section => {
      const sHeader = el('div', 'wp-section-header', section.header);
      wpBody.appendChild(sHeader);
      this.wpSections.push(sHeader);

      section.rows.forEach(row => {
        const r = el('div', 'wp-row' + (row.calc ? ' calc-row' : ''));
        r.appendChild(el('span', 'wp-row-label', row.label));
        const codeSpan = el('span', 'wp-row-code', row.src === 'calc' ? '' : row.src);
        r.appendChild(codeSpan);
        if (row.calc) {
          const formula = el('span', 'wp-calc-formula', row.calc);
          r.appendChild(formula);
          r._formula = formula;
        }
        const valSpan = el('span', 'wp-row-value');
        r.appendChild(valSpan);
        r._value = valSpan;
        r._data = row;
        wpBody.appendChild(r);
        this.wpRows.push(r);
      });
    });

    const divider = el('div', 'wp-divider');
    wpBody.appendChild(divider);
    this.wpDivider = divider;

    const status = el('div', 'wp-status');
    const statusCheck = el('div', 'wp-status-check');
    statusCheck.innerHTML = SVG_CHECK;
    status.appendChild(statusCheck);
    status.appendChild(el('div', 'wp-status-text', 'Ready for review'));
    wpBody.appendChild(status);
    this.wpStatus = status;

    wp.appendChild(wpBody);
    this.stage.appendChild(wp);
    this.wp = wp;

    const pillsContainer = el('div', '');
    pillsContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:15;';
    this.stage.appendChild(pillsContainer);
    this.pillsContainer = pillsContainer;
  }

  getElCenter(elNode) {
    const stageRect = this.stage.getBoundingClientRect();
    const scale = stageRect.width / 960;
    const elRect = elNode.getBoundingClientRect();
    return {
      x: (elRect.left + elRect.width / 2 - stageRect.left) / scale,
      y: (elRect.top + elRect.height / 2 - stageRect.top) / scale,
    };
  }

  flyPill(value, fromX, fromY, toX, toY, callback) {
    const pill = el('div', 'flying-pill', value);
    pill.style.left = fromX + 'px';
    pill.style.top = fromY + 'px';
    this.pillsContainer.appendChild(pill);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pill.style.transform = `translate(${toX - fromX}px, ${toY - fromY}px)`;
      });
    });
    setTimeout(() => {
      pill.classList.add('arrived');
      if (callback) callback();
      setTimeout(() => pill.remove(), 500);
    }, 700);
  }

  play() {
    this.reset();
    const steps = [];
    const shownSections = new Set();

    steps.push([400, () => { this.wp.classList.add('active'); }]);

    DOC_DETAILS_C.forEach((doc, di) => {
      const detail = this.detailDocs[di];
      const prevDetail = di > 0 ? this.detailDocs[di - 1] : null;

      steps.push([di === 0 ? 300 : 700, () => {
        if (prevDetail) {
          prevDetail.el.classList.remove('active');
          prevDetail.el.classList.add('exiting');
        }
        detail.el.classList.add('active');
      }]);

      steps.push([800, () => { detail.scanLine.classList.add('active'); }]);

      // Find matching WP rows for this document
      const matchingRows = [];
      let globalRowIdx = 0;
      WP_DATA_C.sections.forEach((section, si) => {
        section.rows.forEach(row => {
          if (row.docIdx === di) {
            matchingRows.push({ row, globalIdx: globalRowIdx, si });
          }
          globalRowIdx++;
        });
      });

      // Show section headers
      matchingRows.forEach(mr => {
        if (!shownSections.has(mr.si)) {
          shownSections.add(mr.si);
          steps.push([300, () => { this.wpSections[mr.si].classList.add('filled'); }]);
        }
      });

      // Extract fields and fly pills
      matchingRows.forEach((mr, mi) => {
        const { row, globalIdx } = mr;
        const fieldIdx = row.fieldIdx;
        const rowEl = this.wpRows[globalIdx];

        steps.push([mi === 0 ? 400 : 650, () => {
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            detail.fields[fieldIdx].classList.add('highlighted');
          }
        }]);

        steps.push([500, () => {
          let fromPos;
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            const valueEl = detail.fields[fieldIdx]._valueEl || detail.fields[fieldIdx].querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || detail.fields[fieldIdx]);
          } else {
            const lastField = detail.fields[detail.fields.length - 1];
            const valueEl = lastField._valueEl || lastField.querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || lastField);
          }
          const toPos = this.getElCenter(rowEl._value);

          this.flyPill(row.value, fromPos.x, fromPos.y, toPos.x, toPos.y, () => {
            rowEl._value.textContent = row.value;
            rowEl.classList.add('filled');
            rowEl.classList.add('flash');
            setTimeout(() => rowEl.classList.remove('flash'), 600);
            if (row.calc && rowEl._formula) {
              setTimeout(() => rowEl._formula.classList.add('visible'), 200);
            }
          });
        }]);
      });

      steps.push([400, () => {
        detail.fields.forEach(f => f.classList.remove('highlighted'));
        detail.scanLine.classList.remove('active');
        detail.scanLine.style.animation = 'none';
        detail.scanLine.offsetHeight;
        detail.scanLine.style.animation = '';
      }]);
    });

    // Calc rows (docIdx: -1)
    const calcRows = [];
    let calcIdx = 0;
    WP_DATA_C.sections.forEach((section, si) => {
      section.rows.forEach(row => {
        if (row.docIdx === -1) calcRows.push({ row, globalIdx: calcIdx, si });
        calcIdx++;
      });
    });

    if (calcRows.length > 0) {
      const calcSI = calcRows[0].si;
      if (!shownSections.has(calcSI)) {
        steps.push([500, () => { this.wpSections[calcSI].classList.add('filled'); }]);
      }
      calcRows.forEach((cr, ci) => {
        const rowEl = this.wpRows[cr.globalIdx];
        steps.push([ci === 0 ? 500 : 600, () => {
          rowEl._value.textContent = cr.row.value;
          rowEl.classList.add('filled');
          rowEl.classList.add('flash');
          setTimeout(() => rowEl.classList.remove('flash'), 600);
          if (cr.row.calc && rowEl._formula) {
            setTimeout(() => rowEl._formula.classList.add('visible'), 200);
          }
        }]);
      });
    }

    steps.push([800, () => { this.wpDivider.classList.add('filled'); }]);
    steps.push([500, () => { this.wpStatus.classList.add('filled'); }]);
    steps.push([400, () => { this.wp.classList.add('glow'); }]);

    this.sched = schedule(steps);

    this.loopTimeout = setTimeout(() => {
      this.detailDocs.forEach(d => {
        d.el.classList.remove('active');
        d.el.classList.add('exiting');
      });
      this.wp.classList.remove('active');
      this.wp.style.opacity = '0';
      this.wp.style.transform = 'translateX(30px)';
      setTimeout(() => {
        this.wp.style.opacity = '';
        this.wp.style.transform = '';
        this.play();
      }, 900);
    }, this.sched.total + 4500);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);

    this.detailDocs.forEach(d => {
      d.el.className = 'detail-doc';
      d.fields.forEach(f => f.classList.remove('highlighted'));
      d.scanLine.classList.remove('active');
      d.scanLine.style.animation = 'none';
      d.scanLine.offsetHeight;
      d.scanLine.style.animation = '';
    });

    this.wp.className = 'wp';
    this.wp.style.opacity = '';
    this.wp.style.transform = '';
    this.wpSections.forEach(s => s.classList.remove('filled'));
    this.wpRows.forEach(r => {
      r.className = r._data && r._data.calc ? 'wp-row calc-row' : 'wp-row';
      r._value.textContent = '';
      if (r._formula) r._formula.classList.remove('visible');
    });
    this.wpDivider.classList.remove('filled');
    this.wpStatus.classList.remove('filled');

    this.pillsContainer.innerHTML = '';
  }
}

// ================================================================
//  VAT INPUT COLLECTION ANIMATION
// ================================================================
class VATInputAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.resolveTimeouts = [];
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // Left stream - Bank Transactions (PDF style)
    const leftStream = el('div', 'stream-left');

    const stmtWrap = el('div', 'stmt-pdf-wrap');
    stmtWrap.appendChild(el('div', 'stmt-pdf-bar', 'FNB_Statement_JanFeb2026.pdf'));

    const stmtPageWrap = el('div', 'stmt-pdf-page-wrap');
    const stmtPage = el('div', 'stmt-pdf-page');
    stmtPage.appendChild(el('div', 'stmt-pdf-accent'));

    const stmtHdr = el('div', 'stmt-pdf-hdr');
    stmtHdr.appendChild(el('div', 'stmt-pdf-hdr-title', 'FNB Business Account'));
    stmtHdr.appendChild(el('div', 'stmt-pdf-hdr-sub', 'Acc: 62-xxx-xxx-210 | Jan - Feb 2026'));
    stmtPage.appendChild(stmtHdr);

    this.txRows = BANK_TX_V.map(tx => {
      const row = el('div', 'tx-row');
      row.appendChild(el('span', 'tx-desc', tx.desc));
      row.appendChild(el('span', 'tx-amt', tx.amt));

      const vatLabel = tx.vat === 'standard' ? 'Standard 15%'
        : tx.vat === 'zero' ? 'Zero-rated'
        : tx.vat === 'exempt' ? 'Exempt'
        : '?';

      const tag = el('span', 'vat-tag ' + tx.vat, vatLabel);
      row.appendChild(tag);
      row._tag = tag;
      row._txData = tx;

      stmtPage.appendChild(row);
      return row;
    });

    stmtPageWrap.appendChild(stmtPage);
    stmtWrap.appendChild(stmtPageWrap);
    leftStream.appendChild(stmtWrap);
    this.stage.appendChild(leftStream);

    // Right stream - Invoices
    const rightStream = el('div', 'stream-right');
    rightStream.appendChild(el('div', 'stream-label', 'Invoices'));

    this.invoiceCards = INVOICES_V.map(inv => {
      const card = el('div', 'invoice-card');

      const header = el('div', 'invoice-header');
      header.appendChild(el('span', 'invoice-num', inv.num));

      const treatLabel = inv.treatment === 'standard' ? 'Standard 15%'
        : inv.treatment === 'zero' ? 'Zero-rated' : 'Exempt';
      const treatTag = el('span', 'vat-tag ' + inv.treatment, treatLabel);
      header.appendChild(treatTag);
      card._tag = treatTag;

      card.appendChild(header);
      card.appendChild(el('div', 'invoice-vendor', inv.vendor));

      const details = el('div', 'invoice-details');
      details.appendChild(el('span', 'invoice-amount', inv.amt));
      details.appendChild(el('span', 'invoice-vat', 'VAT: ' + inv.vat));
      card.appendChild(details);

      rightStream.appendChild(card);
      return card;
    });

    this.stage.appendChild(rightStream);

    // Convergence indicator
    const converge = el('div', 'converge-indicator');
    converge.appendChild(el('div', 'converge-label', 'Classified'));
    converge.appendChild(el('div', 'converge-count', '13'));
    converge.appendChild(el('div', 'converge-sub', 'transactions matched'));
    this.stage.appendChild(converge);
    this.converge = converge;
  }

  play() {
    this.reset();

    const steps = [];
    const txRows = this.txRows;
    const invoiceCards = this.invoiceCards;
    const converge = this.converge;
    const self = this;

    let txIdx = 0;
    let invIdx = 0;

    for (let tick = 0; tick < 16; tick++) {
      const showTx = tick % 2 === 0 && txIdx < txRows.length;
      const showInv = tick % 3 === 0 && invIdx < invoiceCards.length;

      if (showTx) {
        const idx = txIdx;
        steps.push([400, () => {
          txRows[idx].classList.add('visible');
          setTimeout(() => {
            txRows[idx]._tag.classList.add('visible');
            if (txRows[idx]._txData.vat === 'unknown') {
              const resolveTimeout = setTimeout(() => {
                txRows[idx]._tag.className = 'vat-tag standard visible';
                txRows[idx]._tag.textContent = 'Standard 15%';
              }, 1000);
              self.resolveTimeouts.push(resolveTimeout);
            }
          }, 300);
        }]);
        txIdx++;
      }

      if (showInv) {
        const idx = invIdx;
        steps.push([showTx ? 200 : 400, () => {
          invoiceCards[idx].classList.add('visible');
          setTimeout(() => {
            invoiceCards[idx]._tag.classList.add('visible');
          }, 300);
        }]);
        invIdx++;
      }
    }

    while (txIdx < txRows.length) {
      const idx = txIdx;
      steps.push([400, () => {
        txRows[idx].classList.add('visible');
        setTimeout(() => {
          txRows[idx]._tag.classList.add('visible');
          if (txRows[idx]._txData.vat === 'unknown') {
            const resolveTimeout = setTimeout(() => {
              txRows[idx]._tag.className = 'vat-tag standard visible';
              txRows[idx]._tag.textContent = 'Standard 15%';
            }, 1000);
            self.resolveTimeouts.push(resolveTimeout);
          }
        }, 300);
      }]);
      txIdx++;
    }

    while (invIdx < invoiceCards.length) {
      const idx = invIdx;
      steps.push([400, () => {
        invoiceCards[idx].classList.add('visible');
        setTimeout(() => {
          invoiceCards[idx]._tag.classList.add('visible');
        }, 300);
      }]);
      invIdx++;
    }

    steps.push([800, () => converge.classList.add('visible')]);

    this.sched = schedule(steps);

    this.loopTimeout = setTimeout(() => {
      txRows.forEach(r => { r.style.opacity = '0'; r.style.transform = 'translateX(-20px)'; });
      invoiceCards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateX(20px)'; });
      converge.classList.remove('visible');
      setTimeout(() => {
        txRows.forEach(r => { r.style.opacity = ''; r.style.transform = ''; });
        invoiceCards.forEach(c => { c.style.opacity = ''; c.style.transform = ''; });
        this.play();
      }, 700);
    }, this.sched.total + 3500);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);
    this.resolveTimeouts.forEach(clearTimeout);
    this.resolveTimeouts = [];

    this.txRows.forEach(r => {
      r.classList.remove('visible');
      r.style.opacity = '';
      r.style.transform = '';
      const tx = r._txData;
      const vatLabel = tx.vat === 'standard' ? 'Standard 15%'
        : tx.vat === 'zero' ? 'Zero-rated'
        : tx.vat === 'exempt' ? 'Exempt'
        : '?';
      r._tag.className = 'vat-tag ' + tx.vat;
      r._tag.textContent = vatLabel;
    });

    this.invoiceCards.forEach(c => {
      c.classList.remove('visible');
      c.style.opacity = '';
      c.style.transform = '';
      c._tag.classList.remove('visible');
    });

    this.converge.classList.remove('visible');
  }
}

// ================================================================
//  VAT RECONCILIATION ANIMATION
// ================================================================
class VATReconAnimation {
  constructor(stageEl) {
    this.stage = stageEl;
    this.sched = null;
    this.loopTimeout = null;
    this.build();
  }

  build() {
    this.stage.innerHTML = '';

    // Build detail documents as PDF viewers
    this.detailDocs = VAT_DETAILS_V.map(doc => {
      const container = el('div', 'detail-doc');

      // Viewer toolbar
      const toolbar = el('div', 'detail-viewer-toolbar');
      toolbar.appendChild(el('span', 'detail-viewer-filename', doc.filename));
      container.appendChild(toolbar);

      const viewerBody = el('div', 'detail-viewer-body');
      const page = el('div', 'detail-page');
      const accentStrip = el('div', 'detail-page-accent');
      accentStrip.style.background = doc.color;
      page.appendChild(accentStrip);

      const header = el('div', 'detail-header');
      header.appendChild(el('div', 'detail-title', doc.title));
      header.appendChild(el('div', 'detail-sub', doc.sub));
      page.appendChild(header);

      const fields = el('div', 'detail-fields');
      const fieldEls = doc.fields.map(f => {
        const field = el('div', 'detail-field');
        const top = el('div', 'detail-field-top');
        if (f.code) top.appendChild(el('span', 'field-code', f.code));
        top.appendChild(el('span', 'field-label', f.label));
        field.appendChild(top);
        const valueEl = el('div', 'field-value', f.value);
        field.appendChild(valueEl);
        field._valueEl = valueEl;
        fields.appendChild(field);
        return field;
      });
      page.appendChild(fields);

      viewerBody.appendChild(page);
      container.appendChild(viewerBody);
      container.appendChild(el('div', 'detail-page-footer', 'Page 1 of 1'));

      const scanLine = el('div', 'detail-scan-line');
      container.appendChild(scanLine);

      this.stage.appendChild(container);
      return { el: container, fields: fieldEls, scanLine, data: doc };
    });

    // Build working paper
    const wp = el('div', 'wp');
    const titleBar = el('div', 'wp-title-bar');
    titleBar.appendChild(el('div', 'wp-title', WP_DATA_V.title));
    titleBar.appendChild(el('div', 'wp-client', WP_DATA_V.client));
    wp.appendChild(titleBar);

    const wpBody = el('div', 'wp-body');
    this.wpSections = [];
    this.wpRows = [];

    WP_DATA_V.sections.forEach(section => {
      const sHeader = el('div', 'wp-section-header', section.header);
      wpBody.appendChild(sHeader);
      this.wpSections.push(sHeader);

      section.rows.forEach(row => {
        const r = el('div', 'wp-row' + (row.calc ? ' calc-row' : ''));
        r.appendChild(el('span', 'wp-row-label', row.label));
        const codeSpan = el('span', 'wp-row-code', row.src === 'calc' ? '' : row.src);
        r.appendChild(codeSpan);
        if (row.calc) {
          const formula = el('span', 'wp-calc-formula', row.calc);
          r.appendChild(formula);
          r._formula = formula;
        }
        const valSpan = el('span', 'wp-row-value');
        r.appendChild(valSpan);
        r._value = valSpan;
        r._data = row;
        wpBody.appendChild(r);
        this.wpRows.push(r);
      });
    });

    const divider = el('div', 'wp-divider');
    wpBody.appendChild(divider);
    this.wpDivider = divider;

    const status = el('div', 'wp-status');
    const statusCheck = el('div', 'wp-status-check');
    statusCheck.innerHTML = SVG_CHECK;
    status.appendChild(statusCheck);
    status.appendChild(el('div', 'wp-status-text', 'Ready for review'));
    wpBody.appendChild(status);
    this.wpStatus = status;

    wp.appendChild(wpBody);
    this.stage.appendChild(wp);
    this.wp = wp;

    const pillsContainer = el('div', '');
    pillsContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:15;';
    this.stage.appendChild(pillsContainer);
    this.pillsContainer = pillsContainer;
  }

  getElCenter(elNode) {
    const stageRect = this.stage.getBoundingClientRect();
    const scale = stageRect.width / 960;
    const elRect = elNode.getBoundingClientRect();
    return {
      x: (elRect.left + elRect.width / 2 - stageRect.left) / scale,
      y: (elRect.top + elRect.height / 2 - stageRect.top) / scale,
    };
  }

  flyPill(value, fromX, fromY, toX, toY, callback) {
    const pill = el('div', 'flying-pill', value);
    pill.style.left = fromX + 'px';
    pill.style.top = fromY + 'px';
    this.pillsContainer.appendChild(pill);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pill.style.transform = `translate(${toX - fromX}px, ${toY - fromY}px)`;
      });
    });
    setTimeout(() => {
      pill.classList.add('arrived');
      if (callback) callback();
      setTimeout(() => pill.remove(), 500);
    }, 700);
  }

  play() {
    this.reset();
    const steps = [];
    const shownSections = new Set();

    steps.push([400, () => { this.wp.classList.add('active'); }]);

    VAT_DETAILS_V.forEach((doc, di) => {
      const detail = this.detailDocs[di];
      const prevDetail = di > 0 ? this.detailDocs[di - 1] : null;

      steps.push([di === 0 ? 300 : 700, () => {
        if (prevDetail) {
          prevDetail.el.classList.remove('active');
          prevDetail.el.classList.add('exiting');
        }
        detail.el.classList.add('active');
      }]);

      steps.push([800, () => { detail.scanLine.classList.add('active'); }]);

      // Find matching WP rows
      const matchingRows = [];
      let globalRowIdx = 0;
      WP_DATA_V.sections.forEach((section, si) => {
        section.rows.forEach(row => {
          if (row.docIdx === di) {
            matchingRows.push({ row, globalIdx: globalRowIdx, si });
          }
          globalRowIdx++;
        });
      });

      matchingRows.forEach(mr => {
        if (!shownSections.has(mr.si)) {
          shownSections.add(mr.si);
          steps.push([300, () => { this.wpSections[mr.si].classList.add('filled'); }]);
        }
      });

      matchingRows.forEach((mr, mi) => {
        const { row, globalIdx } = mr;
        const fieldIdx = row.fieldIdx;
        const rowEl = this.wpRows[globalIdx];

        steps.push([mi === 0 ? 400 : 650, () => {
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            detail.fields[fieldIdx].classList.add('highlighted');
          }
        }]);

        steps.push([500, () => {
          let fromPos;
          if (fieldIdx >= 0 && detail.fields[fieldIdx]) {
            const valueEl = detail.fields[fieldIdx]._valueEl || detail.fields[fieldIdx].querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || detail.fields[fieldIdx]);
          } else {
            const lastField = detail.fields[detail.fields.length - 1];
            const valueEl = lastField._valueEl || lastField.querySelector('.field-value');
            fromPos = this.getElCenter(valueEl || lastField);
          }
          const toPos = this.getElCenter(rowEl._value);

          this.flyPill(row.value, fromPos.x, fromPos.y, toPos.x, toPos.y, () => {
            rowEl._value.textContent = row.value;
            rowEl.classList.add('filled');
            rowEl.classList.add('flash');
            setTimeout(() => rowEl.classList.remove('flash'), 600);
            if (row.calc && rowEl._formula) {
              setTimeout(() => rowEl._formula.classList.add('visible'), 200);
            }
          });
        }]);
      });

      steps.push([400, () => {
        detail.fields.forEach(f => f.classList.remove('highlighted'));
        detail.scanLine.classList.remove('active');
        detail.scanLine.style.animation = 'none';
        detail.scanLine.offsetHeight;
        detail.scanLine.style.animation = '';
      }]);
    });

    // Calc rows (docIdx: -1)
    const calcRows = [];
    let calcIdx = 0;
    WP_DATA_V.sections.forEach((section, si) => {
      section.rows.forEach(row => {
        if (row.docIdx === -1) calcRows.push({ row, globalIdx: calcIdx, si });
        calcIdx++;
      });
    });

    if (calcRows.length > 0) {
      const calcSI = calcRows[0].si;
      if (!shownSections.has(calcSI)) {
        steps.push([500, () => { this.wpSections[calcSI].classList.add('filled'); }]);
      }
      calcRows.forEach((cr, ci) => {
        const rowEl = this.wpRows[cr.globalIdx];
        steps.push([ci === 0 ? 500 : 600, () => {
          rowEl._value.textContent = cr.row.value;
          rowEl.classList.add('filled');
          rowEl.classList.add('flash');
          setTimeout(() => rowEl.classList.remove('flash'), 600);
          if (cr.row.calc && rowEl._formula) {
            setTimeout(() => rowEl._formula.classList.add('visible'), 200);
          }
        }]);
      });
    }

    steps.push([800, () => { this.wpDivider.classList.add('filled'); }]);
    steps.push([500, () => { this.wpStatus.classList.add('filled'); }]);
    steps.push([400, () => { this.wp.classList.add('glow'); }]);

    this.sched = schedule(steps);

    this.loopTimeout = setTimeout(() => {
      this.detailDocs.forEach(d => {
        d.el.classList.remove('active');
        d.el.classList.add('exiting');
      });
      this.wp.classList.remove('active');
      this.wp.style.opacity = '0';
      this.wp.style.transform = 'translateX(30px)';
      setTimeout(() => {
        this.wp.style.opacity = '';
        this.wp.style.transform = '';
        this.play();
      }, 900);
    }, this.sched.total + 4500);
  }

  reset() {
    clearSchedule(this.sched);
    if (this.loopTimeout) clearTimeout(this.loopTimeout);

    this.detailDocs.forEach(d => {
      d.el.className = 'detail-doc';
      d.fields.forEach(f => f.classList.remove('highlighted'));
      d.scanLine.classList.remove('active');
      d.scanLine.style.animation = 'none';
      d.scanLine.offsetHeight;
      d.scanLine.style.animation = '';
    });

    this.wp.className = 'wp';
    this.wp.style.opacity = '';
    this.wp.style.transform = '';
    this.wpSections.forEach(s => s.classList.remove('filled'));
    this.wpRows.forEach(r => {
      r.className = r._data && r._data.calc ? 'wp-row calc-row' : 'wp-row';
      r._value.textContent = '';
      if (r._formula) r._formula.classList.remove('visible');
    });
    this.wpDivider.classList.remove('filled');
    this.wpStatus.classList.remove('filled');

    this.pillsContainer.innerHTML = '';
  }
}

// ================================================================
//  INIT - Safe initialization with element existence checks
// ================================================================

// Scale stages (only if both wrap and stage elements exist)
scaleStage('processing-wrap', 'processing-stage');
scaleStage('preparation-wrap', 'preparation-stage');
scaleStage('export-wrap', 'export-stage');
scaleStage('itr14-processing-wrap', 'itr14-processing-stage');
scaleStage('itr14-preparation-wrap', 'itr14-preparation-stage');
scaleStage('vat-input-wrap', 'vat-input-stage');
scaleStage('vat-recon-wrap', 'vat-recon-stage');

// Create animations only if their stage elements exist
let processing, preparation, exportAnim, itr14Processing, itr14Preparation, vatInput, vatRecon;

if (document.getElementById('processing-stage')) {
  processing = new ProcessingAnimation(document.getElementById('processing-stage'));
}
if (document.getElementById('preparation-stage')) {
  preparation = new PreparationAnimation(document.getElementById('preparation-stage'));
}
if (document.getElementById('export-stage')) {
  exportAnim = new ExportAnimation(document.getElementById('export-stage'));
}
if (document.getElementById('itr14-processing-stage')) {
  itr14Processing = new ITR14ProcessingAnimation(document.getElementById('itr14-processing-stage'));
}
if (document.getElementById('itr14-preparation-stage')) {
  itr14Preparation = new ITR14PreparationAnimation(document.getElementById('itr14-preparation-stage'));
}
if (document.getElementById('vat-input-stage')) {
  vatInput = new VATInputAnimation(document.getElementById('vat-input-stage'));
}
if (document.getElementById('vat-recon-stage')) {
  vatRecon = new VATReconAnimation(document.getElementById('vat-recon-stage'));
}

// Replay buttons (only attach if both button and animation exist)
const processingReplayEl = document.getElementById('processing-replay');
if (processingReplayEl && processing) processingReplayEl.addEventListener('click', () => processing.play());

const preparationReplayEl = document.getElementById('preparation-replay');
if (preparationReplayEl && preparation) preparationReplayEl.addEventListener('click', () => preparation.play());

const exportReplayEl = document.getElementById('export-replay');
if (exportReplayEl && exportAnim) exportReplayEl.addEventListener('click', () => exportAnim.play());

const itr14ProcessingReplayEl = document.getElementById('itr14-processing-replay');
if (itr14ProcessingReplayEl && itr14Processing) itr14ProcessingReplayEl.addEventListener('click', () => itr14Processing.play());

const itr14PreparationReplayEl = document.getElementById('itr14-preparation-replay');
if (itr14PreparationReplayEl && itr14Preparation) itr14PreparationReplayEl.addEventListener('click', () => itr14Preparation.play());

const vatInputReplayEl = document.getElementById('vat-input-replay');
if (vatInputReplayEl && vatInput) vatInputReplayEl.addEventListener('click', () => vatInput.play());

const vatReconReplayEl = document.getElementById('vat-recon-replay');
if (vatReconReplayEl && vatRecon) vatReconReplayEl.addEventListener('click', () => vatRecon.play());

// Auto-play on scroll into view (only observe elements that exist)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      if (id === 'processing-wrap' && processing) processing.play();
      if (id === 'preparation-wrap' && preparation) preparation.play();
      if (id === 'export-wrap' && exportAnim) exportAnim.play();
      if (id === 'itr14-processing-wrap' && itr14Processing) itr14Processing.play();
      if (id === 'itr14-preparation-wrap' && itr14Preparation) itr14Preparation.play();
      if (id === 'vat-input-wrap' && vatInput) vatInput.play();
      if (id === 'vat-recon-wrap' && vatRecon) vatRecon.play();
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const processingWrapEl = document.getElementById('processing-wrap');
if (processingWrapEl) observer.observe(processingWrapEl);

const preparationWrapEl = document.getElementById('preparation-wrap');
if (preparationWrapEl) observer.observe(preparationWrapEl);

const exportWrapEl = document.getElementById('export-wrap');
if (exportWrapEl) observer.observe(exportWrapEl);

const itr14ProcessingWrapEl = document.getElementById('itr14-processing-wrap');
if (itr14ProcessingWrapEl) observer.observe(itr14ProcessingWrapEl);

const itr14PreparationWrapEl = document.getElementById('itr14-preparation-wrap');
if (itr14PreparationWrapEl) observer.observe(itr14PreparationWrapEl);

const vatInputWrapEl = document.getElementById('vat-input-wrap');
if (vatInputWrapEl) observer.observe(vatInputWrapEl);

const vatReconWrapEl = document.getElementById('vat-recon-wrap');
if (vatReconWrapEl) observer.observe(vatReconWrapEl);

}); // end DOMContentLoaded
