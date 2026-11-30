const localeMap={'zh-Hant':'zh-TW',en:'en-US',id:'id-ID',vi:'vi-VN',th:'th-TH',ja:'ja-JP',ko:'ko-KR','zh-Hans':'zh-CN'};
const state={lang:localStorage.getItem('paperscale-lang')||'zh-Hant',unit:'mm',dpi:300,category:'iso_a',selected:'a4',view:'nest',compare:[],reference:false,data:null};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const fmt=n=>new Intl.NumberFormat(localeMap[state.lang],{maximumFractionDigits:2}).format(n);
const px=(mm)=>Math.round(mm/25.4*state.dpi);
function unitValue(mm){if(state.unit==='cm')return `${fmt(mm/10)} cm`;if(state.unit==='inch')return `${fmt(mm/25.4)} inch`;if(state.unit==='px')return `${fmt(px(mm))} px`;return `${fmt(mm)} mm`}
function dims(p){return `${unitValue(p.width_mm)} × ${unitValue(p.height_mm)}`}
function pixelDims(p){return `${fmt(px(p.width_mm))} × ${fmt(px(p.height_mm))} px`}
function papers(){return state.data.papers.filter(p=>p.category===state.category)}
function selected(){return state.data.papers.find(p=>p.id===state.selected)||state.data.papers[0]}

const normalizeQuery = value => String(value).normalize('NFKC').toLowerCase()
  .replace(/[×✕]/g, 'x').replace(/\s+/g, '');

function findPapers(query, describe = () => '') {
  const needle = normalizeQuery(query);
  if (!needle || !state.data) return [];
  const exact = [];
  const partial = [];
  for (const paper of state.data.papers) {
    if (paper.category === 'everyday_objects') continue;
    const local = paper.local_names?.['zh-TW'];
    const names = [paper.name, ...(paper.alias || []), ...(local?.aliases || [])];
    const supporting = [local?.label || '', describe(paper), ...(paper.use_cases || []), paper.width_mm, paper.height_mm,
      px(paper.width_mm), px(paper.height_mm)];
    if (names.some(name => normalizeQuery(name) === needle)) exact.push(paper);
    else if ([...names, ...supporting].some(value => normalizeQuery(value).includes(needle))) partial.push(paper);
  }
  return [...exact, ...partial];
}

export { state, $, $$, fmt, px, unitValue, dims, pixelDims, papers, selected, findPapers };
