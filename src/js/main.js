import { state, $, $$, dims, pixelDims, papers, selected, findPapers } from './model.js';
import { t, localUse } from './i18n.js';
import { renderCanvas as drawCanvas } from './canvas.js';
import { renderControls, renderCategories, renderList, renderSelection, renderCompare, calculate } from './panels.js';
import { initDisplayTools, translateDisplayTools } from './display.js';
import { bindCompareLayout, discardLayoutSheet } from './compare-layout.js';
import { referenceObjects, currentReference, referenceLabel } from './reference.js';

initDisplayTools();

function renderCanvas() {
  drawCanvas(choose);
  const layoutSvg = $('#canvas svg[data-layout-scale]');
  $('#layoutTools').hidden = !layoutSvg;
  if (layoutSvg) {
    const sheets = new Map([...layoutSvg.querySelectorAll('[data-overlay-paper]')].map(node => [
      node.dataset.overlayPaper, { node, cx: Number(node.dataset.cx), cy: Number(node.dataset.cy) }
    ]));
    bindCompareLayout(layoutSvg, sheets, Number(layoutSvg.dataset.layoutScale), id => {
      if (id.startsWith('reference-')) return;
      state.selected = id;
      renderSelection();
      renderList($('#search').value.trim());
    }, selector => {
      renderCanvas();
      $('#layoutTools').querySelector(selector)?.focus();
    }, id => {
      removeComparedSize(id);
      renderAll();
      $('#canvas').focus({ preventScroll: true });
    });
  }
  $('#referenceToggle').setAttribute('aria-pressed', state.reference);
  const picker = $('#referenceObject');
  $('#referencePicker').hidden = !state.reference;
  if (state.reference) {
    picker.replaceChildren(...referenceObjects().map(object => new Option(referenceLabel(object), object.id)));
    picker.value = currentReference().id;
  }
  const hasDiagram = Boolean($('#canvas svg'));
  $('#exportSvg').disabled = !hasDiagram;
  if (state.reference && hasDiagram) {
    const legend = document.createElement('span');
    legend.className = 'reference-legend';
    legend.textContent = referenceLabel(currentReference());
    $('#canvasSubtitle').append(' ', legend);
  }
}
const dataUrl = new URL('../data/paperscale_data.json', import.meta.url);

function syncLanguage() {
  const language = localStorage.getItem('paperscale-lang') || 'zh-Hant';
  if (language === state.lang || ![...$('#language').options].some(option => option.value === language)) return;
  state.lang = language;
  applyLanguage();
}
window.addEventListener('storage', event => {
  if (event.key === 'paperscale-lang') syncLanguage();
});
window.addEventListener('pageshow', syncLanguage);

const seoTitle=document.title;
function applyLanguage(){document.documentElement.lang=state.lang;document.title=state.lang==='zh-Hant'?seoTitle:(t('brand')==='PaperScale'?'PaperScale':`${t('brand')} PaperScale`);$$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));$$('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));$('#language').value=state.lang;localStorage.setItem('paperscale-lang',state.lang);translateDisplayTools();renderAll()}

function renderAll(){if(!state.data)return;renderControls();renderCategories();renderList($('#search').value.trim());renderSelection();renderCanvas();renderCompare();renderPresets();calculate()}
function toast(msg){const el=$('#toast');el.textContent=`✓ ${msg}`;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2000)}
function choose(id){const p=state.data.papers.find(x=>x.id===id);if(!p)return;state.selected=id;state.category=p.category;$('#search').value='';$('#searchResults').hidden=true;renderAll()}

function exportSvg(){const svg=$('#canvas svg').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');const blob=new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`paperscale-${selected().id}-${state.dpi}dpi.svg`;a.click();URL.revokeObjectURL(a.href);toast(t('downloaded'))}
function setView(view) {
  state.view = view;
  $$('[data-view]').forEach(button => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
}

function removeComparedSize(id) {
  state.compare = state.compare.filter(size => size !== id);
  discardLayoutSheet(id);
  if (state.selected === id && state.compare.length) state.selected = state.compare[0];
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-unit],[data-dpi],[data-category],[data-paper],[data-view],[data-remove],[data-compare],[data-copy]');
  if (!button || !state.data) return;
  const { unit, dpi, category, paper, view, remove, compare } = button.dataset;
  if (paper) return choose(paper);
  if (unit) state.unit = unit;
  if (dpi) state.dpi = Number(dpi);
  if (category) {
    state.category = category;
    const featured = { iso_a: 'a4', iso_b: 'b5', iso_c: 'c4', tw_chrysanthemum: 'g8', tw_46: 'k4', photo_standard: 'photo_4r' };
    setView('nest');
    choose(featured[category] || papers()[0].id);
    $('#categories').querySelector('[data-category="' + category + '"]').focus();
    return;
  }
  if (view) setView(view);
  if (remove) removeComparedSize(remove);
  if (compare) {
    if (state.compare.includes(compare)) removeComparedSize(compare);
    else {
      if (state.compare.length >= 4) return toast(t('maxCompare'));
      state.compare.push(compare);
      setView('overlay');
    }
  }
  if (button.hasAttribute('data-copy')) {
    return navigator.clipboard.writeText(pixelDims(selected())).then(() => toast(t('copied')));
  }
  renderAll();
  if (compare) $('#paperList').querySelector('[data-compare="' + compare + '"]')?.focus();
  if (view) button.focus();
});
$('#reverseOpen').onclick = () => {
  $('#reverseDialog').showModal();
  $('#pixelWidth').focus();
};
$('#calculate').onclick = () => calculate(true);
$('#referenceObject').addEventListener('change', event => {
  state.referenceId = event.target.value;
  renderCanvas();
});

const featuredPresets = [
  'generic-12', 'video-1080p', 'video-4k', 'canon-r50', 'sony-a7-v', 'nikon-z8',
  'iphone18-pro-24', 'iphone18-pro-48', 's26-ultra-12', 's26-ultra-200',
  's23-ultra-12', 's23-ultra-50', 's23-ultra-200',
  'galaxy-a57-50', 'poco-x8-pro-50', 'galaxy-a37-50'
];

function renderPresets() {
  const picker = $('#outputPreset');
  const previous = picker.value;
  const presets = state.data.metadata.camera_megapixel_presets;
  const options = featuredPresets.map(id => presets.find(preset => preset.id === id)).filter(Boolean);
  picker.replaceChildren(new Option(t('customPixels'), ''), ...options.map(preset => {
    const estimate = preset.pixel_dimensions_basis.startsWith('estimated_');
    const name = preset.model || ({ 'generic-12': '12 MP', 'video-1080p': '1080p Full HD', 'video-4k': '4K UHD' }[preset.id]);
    const mode = preset.category === 'smartphone' ? ` · ${preset.mp} MP` : '';
    return new Option(`${name}${mode} · ${estimate ? '≈ ' : ''}${preset.width_px} × ${preset.height_px} px`, preset.id);
  }));
  picker.value = options.some(preset => preset.id === previous) ? previous : '';
  renderPresetHint(options.find(preset => preset.id === picker.value));
}

function renderPresetHint(preset) {
  const hint = $('#presetHint');
  hint.hidden = !preset?.pixel_dimensions_basis.startsWith('estimated_');
  hint.textContent = hint.hidden ? '' : t('presetEstimate');
}

$('#outputPreset').addEventListener('change', event => {
  const preset = state.data?.metadata.camera_megapixel_presets.find(item => item.id === event.target.value);
  renderPresetHint(preset);
  if (!preset) return;
  $('#pixelWidth').value = preset.width_px;
  $('#pixelHeight').value = preset.height_px;
  calculate();
});
for (const input of [$('#pixelWidth'), $('#pixelHeight')]) {
  input.addEventListener('input', () => {
    $('#reverseResult').hidden = true;
    $('#outputPreset').value = '';
    renderPresetHint();
  });
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    calculate(true);
  });
}
$('#language').addEventListener('change',e=>{state.lang=e.target.value;applyLanguage()});$('#referenceToggle').onclick=()=>{state.reference=!state.reference;renderCanvas()};$('#exportSvg').onclick=exportSvg;$('#search').addEventListener('input',e=>{const q=e.target.value.trim();renderList(q);const hits=findPapers(q, localUse).slice(0,7);$('#searchResults').hidden=!q;$('#searchResults').innerHTML=hits.length?hits.map(p=>`<button class="search-item" data-paper="${p.id}"><b>${p.name}</b><span>${dims(p)}</span></button>`).join(''):`<div class="search-item">${t('noResults')}</div>`});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').focus()}if(e.key==='Escape')$('#searchResults').hidden=true});
fetch(dataUrl).then(response => {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}).then(data=>{state.data=data;applyLanguage()}).catch(()=>{$('#paperList').innerHTML='<div class="paper-card">Unable to load paperscale_data.json. Serve this folder with a local web server.</div>'});
