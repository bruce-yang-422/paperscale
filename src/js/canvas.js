import { state, $, dims, unitValue, papers, selected } from './model.js';
import { categoryNames, t } from './i18n.js';
import { currentReference, referenceLabel } from './reference.js';

function referenceShape(object, x, y, scale) {
  const width = object.width_mm * scale;
  const height = object.height_mm * scale;
  const card = object.kind === 'card';
  const banknote = object.kind === 'banknote';
  const trim = card ? '#7a4600' : banknote ? '#8c2947' : '#24496c';
  const fill = card ? '#ffe39b' : banknote ? '#f7cbd8' : '#c6ddef';
  let detail = '';
  if (card) detail = `<rect x="${width * .18}" y="${height * .31}" width="${width * .19}" height="${height * .26}" rx="1" fill="${trim}"/>`;
  if (banknote) detail = `
    <rect x="${width * .06}" y="${height * .1}" width="${width * .88}" height="${height * .8}"
      rx="${height * .05}" fill="none" stroke="${trim}" stroke-width="${height * .025}" stroke-dasharray="${height * .08} ${height * .06}"/>
    <path d="M${width * .13} ${height * .27}h${width * .16}m${-width * .16} ${height * .46}h${width * .16}"
      stroke="${trim}" stroke-width="${height * .03}" stroke-linecap="round"/>
    <rect x="${width * .32}" y="${height * .25}" width="${width * .56}" height="${height * .5}" rx="${height * .08}" fill="#fff0f4"/>
    <text x="${width * .6}" y="${height * .51}" text-anchor="middle" dominant-baseline="central"
      font-family="system-ui, sans-serif" font-weight="750" font-size="${height * .29}" fill="${trim}">NT$100</text>`;
  if (object.kind === 'phone') {
    const edge = width * .055;
    detail = `<rect x="${edge}" y="${edge}" width="${width - edge * 2}" height="${height - edge * 2}" rx="${edge}" fill="#eaf4ff" stroke="${trim}" stroke-width=".75"/>
      <circle cx="${width / 2}" cy="${edge * 1.8}" r="${edge * .35}" fill="${trim}"/>`;
  }
  if (object.kind === 'tablet') {
    const bezel = width * .055;
    detail = `
      <rect x="${bezel}" y="${bezel}" width="${width - 2 * bezel}" height="${height - 2 * bezel}" rx="${bezel * .7}" fill="#e7f4ff"/>
      <path d="M${width * .09} ${height * .75}Q${width * .34} ${height * .47} ${width * .91} ${height * .42}
        V${height * .9}H${width * .09}Z" fill="#9ac4e6"/>
      <path d="M${width * .09} ${height * .83}Q${width * .44} ${height * .53} ${width * .91} ${height * .57}
        V${height * .9}H${width * .09}Z" fill="#5f9ac6"/>
      <rect x="${bezel}" y="${bezel}" width="${width - 2 * bezel}" height="${height - 2 * bezel}" rx="${bezel * .7}"
        fill="none" stroke="${trim}" stroke-width="${width * .009}"/>
      <circle cx="${width - bezel / 2}" cy="${height / 2}" r="${bezel * .22}" fill="${trim}"/>
      <path d="M${width * .39} ${height * .93}h${width * .22}" stroke="${trim}" stroke-width="${width * .012}" stroke-linecap="round"/>`;
  }
  if (object.kind === 'laptop') detail = `
    <rect x="${width * .025}" y="${height * .035}" width="${width * .95}" height="${height * .93}"
      rx="${height * .04}" fill="#d7e8f6" stroke="#6686a5" stroke-width="${height * .008}"/>
    <path d="M${width * .11} ${height * .075}H${width * .89}" stroke="#6686a5"
      stroke-width="${height * .016}" stroke-linecap="round"/>
    <path d="M${width * .09} ${height * .93}H${width * .91}M${width * .452} ${height * .93}q${width * .048} ${height * .04} ${width * .096} 0"
      fill="none" stroke="#6686a5" stroke-width="${height * .009}" stroke-linecap="round"/>
    <text x="${width / 2}" y="${height * .51}" text-anchor="middle" dominant-baseline="central"
      font-family="system-ui, sans-serif" font-size="${height * .075}" font-weight="650" fill="${trim}">MacBook Air</text>`;
  return `<g transform="translate(${x} ${y})" pointer-events="none">
    <title>${referenceLabel(object)}</title>
    <rect width="${width}" height="${height}" rx="${(banknote ? 0 : 3) * scale}" fill="${fill}" stroke="${trim}" stroke-width="2"/>
    ${detail}
  </g>`;
}

function renderOtherCanvas() {
  const list = state.compare.map(id => state.data.papers.find(paper => paper.id === id)).filter(Boolean);
  list.sort((a, b) => b.width_mm * b.height_mm - a.width_mm * a.height_mm);
  const width = 720;
  const height = 430;
  const pad = 58;
  const object = state.reference ? currentReference() : null;
  const maxWidth = Math.max(...list.map(paper => paper.width_mm));
  const maxHeight = Math.max(object?.height_mm || 0, ...list.map(paper => paper.height_mm));
  const referenceGap = 14;
  const usableWidth = width - pad * 2 - (state.reference ? referenceGap : 0);
  const scale = Math.min(usableWidth / (maxWidth + (object?.width_mm || 0)), (height - pad * 2) / maxHeight);
  const colors = ['#9fc7ed', '#f0a76e', '#81c4a0', '#c6a6dc'];
  const measurements = [];
  const shapes = list.map((paper, index) => {
    const w = paper.width_mm * scale;
    const h = paper.height_mm * scale;
    const x = pad;
    const y = height - pad - h;
    const lineX = x - 13;
    const lineY = y - 13;
    const marker = 'marker-start="url(#overlay-arrow)" marker-end="url(#overlay-arrow)"';
    measurements.push(`<g data-measure-paper="${paper.id}" pointer-events="none" display="${index === 0 ? 'inline' : 'none'}">
      <g stroke="#153e75" stroke-width="1">
        <line x1="${x}" y1="${lineY}" x2="${x + w}" y2="${lineY}" ${marker}/>
        <line x1="${lineX}" y1="${y}" x2="${lineX}" y2="${y + h}" ${marker}/>
      </g>
      <g fill="#153e75" text-anchor="middle" font-size="11" paint-order="stroke"
        stroke="#fdfcf8" stroke-width="3" stroke-linejoin="round">
        <text x="${x + w / 2}" y="${lineY - 6}">${unitValue(paper.width_mm)}</text>
        <text transform="translate(${lineX - 6} ${y + h / 2}) rotate(-90)">${unitValue(paper.height_mm)}</text>
      </g>
    </g>`);
    return `<g class="sheet" data-overlay-paper="${paper.id}" data-cx="${x + w / 2}" data-cy="${y + h / 2}"
      role="button" tabindex="0" aria-label="${paper.name} · ${dims(paper)}">
      <title>${paper.name} · ${dims(paper)}</title>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${colors[index]}"
        fill-opacity=".62" stroke="#172033" stroke-width="1.5"/>
      <text x="${x + 8}" y="${y + 18}" font-size="13" font-weight="700" pointer-events="none">${paper.name}</text>
    </g>`;
  }).join('');
  const cardX = pad + maxWidth * scale + referenceGap;
  const cardY = height - pad - (object?.height_mm || 0) * scale;
  const reference = object ? `<g class="sheet reference-sheet" data-overlay-paper="reference-${object.id}"
    data-cx="${cardX + object.width_mm * scale / 2}" data-cy="${cardY + object.height_mm * scale / 2}"
    role="button" tabindex="0" aria-label="${referenceLabel(object)}">
    <rect x="${cardX}" y="${cardY}" width="${object.width_mm * scale}" height="${object.height_mm * scale}" fill="transparent" pointer-events="all"/>
    ${referenceShape(object, cardX, cardY, scale)}
  </g>` : '';
  $('#canvasTitle').textContent = t('overlay');
  $('#canvasSubtitle').textContent = `${list.map(paper => paper.name).join(' · ')} · ${state.dpi} DPI`;
  $('#canvas').innerHTML = `<svg viewBox="0 0 ${width} ${height}" data-layout-scale="${scale}"
    role="group" aria-label="${t('overlay')}" font-family="system-ui, sans-serif">
    <defs><marker id="overlay-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3"
      orient="auto-start-reverse"><path d="M0 0l6 3-6 3z" fill="#153e75"/></marker></defs>
    ${shapes}${reference}${measurements.join('')}</svg>`;
}

function renderSizeGallery(canvas, choose) {
  const scale = 0.8;
  const gap = 24;
  const padding = 20;
  const labelHeight = 48;
  const items = papers();
  const columns = 4;
  let bottom = padding;
  let right = 0;
  const groups = [];
  for (let start = 0; start < items.length; start += columns) {
    const row = items.slice(start, start + columns);
    const baseline = bottom + Math.max(...row.map(paper => paper.height_mm * scale));
    let x = padding;
    for (const paper of row) {
      const width = paper.width_mm * scale;
      const height = paper.height_mm * scale;
      const active = paper.id === state.selected;
      groups.push(`<g class="sheet" role="button" tabindex="0" data-paper="${paper.id}"
        aria-label="${paper.name} · ${dims(paper)}" aria-pressed="${active}">
        <rect x="${x}" y="${baseline - height}" width="${width}" height="${height}"
          fill="${active ? '#153e75' : '#d7e7f6'}" stroke="#153e75"/>
        <text x="${x}" y="${baseline + 18}" font-size="13" font-weight="650">${paper.name}</text>
        <text x="${x}" y="${baseline + 35}" font-size="12">${dims(paper)}</text>
      </g>`);
      x += Math.max(width, 138) + gap;
    }
    right = Math.max(right, x - gap);
    bottom = baseline + labelHeight + gap;
  }
  const current = selected();
  $('#canvasTitle').textContent = categoryNames[state.category][state.lang];
  $('#canvasSubtitle').textContent = `${current.name} · ${dims(current)} · ${state.dpi} DPI`;
  const object = state.reference ? currentReference() : null;
  const reference = object ? referenceShape(object, padding, bottom, scale) : '';
  if (object) right = Math.max(right, padding + object.width_mm * scale);
  canvas.innerHTML = `<svg viewBox="0 0 ${right + padding} ${bottom + (object ? object.height_mm * scale + padding : 0)}"
    role="group" aria-label="${categoryNames[state.category][state.lang]}" font-family="system-ui, sans-serif"
    fill="#172033">${groups.join('')}${reference}</svg>`;
  bindSheetKeys(canvas, choose);
}

const sheetPalettes = {
  iso_a: [211, 29], iso_b: [111, 33], iso_c: [43, 34],
  tw_chrysanthemum: [320, 24], tw_46: [22, 32]
};

const emptyCompare = {
  'zh-Hant': '從尺寸清單選擇「加入比較」。',
  'zh-Hans': '从尺寸列表选择“加入对比”。',
  en: 'Use “Add to compare” in the size list.',
  id: 'Pilih “Tambahkan ke perbandingan” pada daftar ukuran.',
  vi: 'Chọn “Thêm vào so sánh” trong danh sách kích thước.',
  th: 'เลือกเพิ่มเพื่อเปรียบเทียบจากรายการขนาด',
  ja: 'サイズ一覧から「比較に追加」を選んでください。',
  ko: '크기 목록에서 “비교에 추가”를 선택하세요.'
};

export function renderCanvas(choose) {
  const category = state.data.categories.find(item => item.id === state.category);
  const root = state.data.papers.find(paper => paper.id === category?.cut_sheet_base);
  const canvas = $('#canvas');
  canvas.classList.toggle('cut-diagram', state.view === 'nest' && Boolean(root));
  canvas.classList.toggle('size-gallery', state.view === 'nest' && !root);
  if (state.view === 'overlay' && !state.compare.length) {
    $('#canvasTitle').textContent = t('overlay');
    $('#canvasSubtitle').textContent = t('compareHint');
    canvas.innerHTML = `<p class="canvas-empty">${emptyCompare[state.lang] || emptyCompare.en}</p>`;
    return;
  }
  if (state.view === 'overlay') return renderOtherCanvas();
  if (!root) return renderSizeGallery(canvas, choose);

  const width = 560;
  const height = width * root.height_mm / root.width_mm;
  const [hue, saturation] = sheetPalettes[state.category] || [205, 25];
  const sheets = papers().filter(paper => paper.cut_grid && paper.id !== root.id);
  const code = paper => paper.name.match(/\(([A-Z0-9]+)\)$/)?.[1] || paper.name;
  const ink = '#151515';
  const tiles = sheets.map((paper, index) => {
    const grid = paper.cut_grid;
    const x = grid.x * width;
    const y = grid.y * height;
    const w = grid.w * width;
    const h = grid.h * height;
    const active = paper.id === state.selected;
    const lightness = Math.max(73, 97 - index * 2.8);
    const fill = `hsl(${hue} ${saturation}% ${active ? Math.min(lightness, 76) : lightness}%)`;
    const label = code(paper);
    const fontSize = Math.min(h * .43, w * .82 / (label.length * .65));
    return `<g class="sheet" role="button" tabindex="0" data-paper="${paper.id}"
      aria-pressed="${active}" aria-label="${paper.name} · ${dims(paper)}">
      <title>${paper.name} · ${dims(paper)}</title>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${ink}" stroke-width="1"/>
      <text x="${x + w / 2}" y="${y + h / 2}" font-size="${fontSize}" pointer-events="none">${label}</text>
    </g>`;
  }).join('');

  const object = state.reference ? currentReference() : null;
  const cardScale = width / root.width_mm;
  const cardX = 14;
  const cardY = height - 14 - (object?.height_mm || 0) * cardScale;
  const cardCenterX = cardX + (object?.width_mm || 0) * cardScale / 2;
  const reference = object ? `<g pointer-events="none">
    <rect x="${cardX - 5}" y="${cardY - 5}" width="${object.width_mm * cardScale + 10}"
      height="${object.height_mm * cardScale + 10}" rx="5" fill="none" stroke="#7a4600" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M${cardCenterX} ${cardY - 5}v-15h16" fill="none" stroke="#7a4600" stroke-width="2.5"/>
    <rect x="${cardCenterX + 16}" y="${cardY - 39}" width="340" height="38" rx="7"
      fill="#fff0c7" stroke="#7a4600" stroke-width="1.5"/>
    <text x="${cardCenterX + 26}" y="${cardY - 20}" text-anchor="start"
      font-size="13" fill="#673b00">${referenceLabel(object)}</text>
    ${referenceShape(object, cardX, cardY, cardScale)}
  </g>` : '';
  $('#canvasTitle').textContent = `${t('canvas')} · ${categoryNames[state.category][state.lang]}`;
  $('#canvasSubtitle').textContent = `${root.name} · ${dims(root)} · ${state.dpi} DPI`;
  canvas.innerHTML = `<svg viewBox="-2 -56 ${width + 4} ${height + 58}" role="group"
    aria-label="${root.name} · ${t('canvas')}${state.reference ? ' · ' + t('referenceLabel') : ''}" font-family="system-ui, sans-serif" font-weight="650"
    text-anchor="middle" dominant-baseline="central" fill="${ink}">
    <rect width="${width}" height="${height}" fill="#888"/>
    ${tiles}
    <g class="sheet" role="button" tabindex="0" data-paper="${root.id}"
      aria-pressed="${root.id === state.selected}" aria-label="${root.name} · ${dims(root)}">
      <rect x="0" y="-54" width="${width}" height="43" rx="7" fill="${root.id === state.selected ? '#153e75' : '#253244'}"/>
      <text x="16" y="-32" text-anchor="start" font-size="23" fill="white">${code(root)}</text>
      <text x="${width - 16}" y="-32" text-anchor="end" font-size="21" fill="white">${dims(root)}</text>
    </g>
    <rect width="${width}" height="${height}" fill="none" stroke="${ink}" stroke-width="2" pointer-events="none"/>
    ${reference}
  </svg>`;
  bindSheetKeys(canvas, choose);
}

function bindSheetKeys(canvas, choose) {
  canvas.querySelectorAll('[data-paper]').forEach(tile => {
    tile.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      choose(tile.dataset.paper);
      canvas.querySelector(`[data-paper="${tile.dataset.paper}"]`)?.focus();
    });
  });
}
