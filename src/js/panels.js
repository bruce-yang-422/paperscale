import { state, $, fmt, px, dims, pixelDims, papers, selected, findPapers } from './model.js';
import { categoryNames, t, localUse } from './i18n.js';

const northAmericanLabels = {
  na_letter: ['美規信紙', '美式信纸'],
  na_legal: ['美規法律用紙', '美式法律用纸'],
  na_tabloid: ['小報／帳簿用紙', '小报／账簿用纸'],
  na_junior_legal: ['小型法律用紙', '小型法律用纸']
};

function paperNameNote(paper) {
  const labels = northAmericanLabels[paper.id];
  const label = state.lang === 'zh-Hant' ? (paper.local_names?.['zh-TW']?.label || labels?.[0])
    : state.lang === 'zh-Hans' ? labels?.[1] : '';
  return label ? `<small class="paper-name-note">${label}</small>` : '';
}

function physicalDimensions(paper) {
  return state.unit === 'px' ? `${fmt(paper.width_mm)} × ${fmt(paper.height_mm)} mm` : dims(paper);
}

function renderControls(){const units=['mm','cm','inch','px'];$('#unitGroup').innerHTML=units.map(u=>`<button class="${u===state.unit?'active':''}" data-unit="${u}">${u}</button>`).join('');$('#dpiGroup').innerHTML=[72,150,300,600].map(d=>`<button class="${d===state.dpi?'active':''}" data-dpi="${d}">${d} DPI</button>`).join('');$('#dpiHint').textContent=state.dpi===72?t('screen'):state.dpi===150?t('office'):state.dpi===300?t('print'):t('fine')}

function renderCategories(){const cats=state.data.categories.filter(c=>categoryNames[c.id]);$('#categories').innerHTML=cats.map(c=>`<button data-category="${c.id}" class="${state.category===c.id?'active':''}">${categoryNames[c.id][state.lang]}</button>`).join('')}
function renderList(filter = '') {
  const list = filter ? findPapers(filter, localUse) : papers();

  $('#resultCount').textContent = `${fmt(list.length)} ${t('results')}`;
  $('#paperList').innerHTML = list.length ? list.map(paper => {
    const added = state.compare.includes(paper.id);
    return `<article class="paper-card ${paper.id === state.selected ? 'active' : ''}">
      <button class="paper-select" data-paper="${paper.id}" aria-pressed="${paper.id === state.selected}">
        <span class="paper-title"><span><b>${paper.name}</b>${paperNameNote(paper)}</span><span class="tag">${localUse(paper) || paper.aspect_ratio}</span></span>
        <span class="physical">${physicalDimensions(paper)}</span>
        <span class="pixels">${pixelDims(paper)} · ${fmt(px(paper.width_mm) * px(paper.height_mm) / 1e6)} MP</span>
      </button>
      <button class="compare-action" data-compare="${paper.id}" aria-pressed="${added}">
        ${added ? '✓ ' + t('remove') + ' · ' + t('compareTitle') : '+ ' + t('add')}
      </button>
    </article>`;
  }).join('') : `<div class="paper-card">${t('noResults')}</div>`;
}

function renderSelection(){const p=selected();$('#selection').innerHTML=`<div><h2>${p.name}</h2><p>${localUse(p)||p.aspect_ratio}${p.cut_fraction?' · '+p.cut_fraction+' '+t('full'):''}</p></div><div class="numbers"><b>${physicalDimensions(p)}</b><span>${pixelDims(p)} · ${fmt(px(p.width_mm)*px(p.height_mm)/1e6)} MP</span><button class="copy-btn" data-copy>${t('copy')}</button></div>`}

function renderCompare(){const ps=state.compare.map(id=>state.data.papers.find(p=>p.id===id)).filter(Boolean);$('#compareChips').innerHTML=ps.map(p=>`<button class="chip" data-remove="${p.id}">${p.name} ×</button>`).join(''); const tab=$('[data-view="overlay"]');tab.textContent=t('overlay')+' ('+ps.length+'/4)'}

function largestPrintablePaper(width, height, dpi, catalog, category) {
  const shortEdge = Math.min(width, height) * 25.4 / dpi;
  const longEdge = Math.max(width, height) * 25.4 / dpi;
  let best;
  let largestArea = 0;
  for (const paper of catalog) {
    if (paper.category !== category || paper.id.startsWith('id_')) continue;
    const { width_mm, height_mm } = paper;
    const area = width_mm * height_mm;
    if (area <= largestArea || Math.min(width_mm, height_mm) > shortEdge
      || Math.max(width_mm, height_mm) > longEdge) continue;
    best = paper;
    largestArea = area;
  }
  return best;
}

function calculate(showError = false) {
  const width = $('#pixelWidth').valueAsNumber;
  const height = $('#pixelHeight').valueAsNumber;
  const result = $('#reverseResult');
  const valid = [width, height].every(value => Number.isSafeInteger(value) && value > 0);
  result.hidden = !valid && !showError;
  if (!valid) {
    result.textContent = showError ? t('reverseInvalid') : '';
    return;
  }
  const printWidth = fmt(width * 2.54 / state.dpi);
  const printHeight = fmt(height * 2.54 / state.dpi);
  const catalog = state.data?.papers ?? [];
  const recommendations = [
    ['iso_a', categoryNames.iso_a[state.lang] || categoryNames.iso_a.en],
    ['photo_standard', t('photoSizes')]
  ].map(([category, label]) => ({
    label,
    paper: largestPrintablePaper(width, height, state.dpi, catalog, category)
  }));
  result.innerHTML = `<span>${t('printAt')}</span><strong>${printWidth} × ${printHeight} cm</strong>
    <p>${t('reverseTip').replace('{dpi}', state.dpi)}</p>
    <div class="reverse-paper"><span>${t('largestPaper')}</span>
      <dl>${recommendations.map(({ label, paper }) => `<div><dt>${label}</dt><dd>${paper
        ? `${paper.name} · ${fmt(paper.width_mm / 10)} × ${fmt(paper.height_mm / 10)} cm`
        : t('noPrintablePaper')}</dd></div>`).join('')}</dl>
      ${recommendations.some(({ paper }) => paper) ? `<p>${t('printPaperMargins')}</p>` : ''}
    </div>`;
}

export { renderControls, renderCategories, renderList, renderSelection, renderCompare, calculate };
