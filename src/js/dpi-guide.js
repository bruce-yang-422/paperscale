import { $, $$, state, fmt } from './model.js';
import { dpiCopy, dpiMyths } from './guide-dpi-locales.js';
import { faqIllustration } from './guide-faq-illustrations.js';

const chinese = state.lang === 'zh-Hant';
const english = {
  title: 'What does a print shop mean by “300 DPI”?',
  answer: 'Start with the final print size. Convert the width and height to inches, then multiply each by 300 to find the pixels you need. Tagging an 800 × 600 px file as 300 DPI still leaves you with 800 × 600 pixels.',
  lab: 'How large can the same image print?',
  reverseFormula: 'Already have a photo? Divide its pixel width and height by 300 to get the print dimensions in inches at 300 PPI. Multiply each by 2.54 for centimetres.',
  width: 'Image width (px)', height: 'Image height (px)', printWidth: 'Desired print width (cm)',
  effective: 'Effective resolution at that width',
  labNote: 'For example, an 800 × 600 px image prints at about 6.77 × 5.08 cm at 300 PPI. A smaller print packs the same pixels more densely. Printing larger lowers effective PPI and can look softer up close. These calculations assume the full photo is printed without stretching or cropping.',
  meaning: 'Check the effective PPI at the final print size',
  terms: 'PPI measures image pixels per inch. DPI measures printer dots per inch. When a shop asks for a 300 DPI image, it usually means about 300 PPI at the final size in the layout.',
  labelQuestion: 'Why do print shops and apps often say DPI?',
  labelAnswer: 'In print conversations and some apps, “DPI” is also used as shorthand for image print resolution. If the value comes from the photo’s pixel count and final print size, it means PPI. If it describes how many dots the printer puts down per inch, it means printer DPI.',
  labelExample: 'A 1,200-pixel-wide photo printed 4 inches wide gives 300 PPI. That is what PaperScale’s “300 DPI” setting means in photo size calculations. A printer labelled 1,200 DPI does not add pixels to the original photo.',
  example: 'For a 4 × 6 inch portrait print, you need 4 × 300 = 1,200 px across and 6 × 300 = 1,800 px down. Swap the dimensions for landscape. If you crop the photo to fit, check the pixels that remain.',
  metric: 'For centimetres, divide by 2.54 first. A 10 cm wide print at 300 PPI needs about 1,181 pixels across. An 800 px wide photo at that size gives about 203 PPI.',
  photoshop: 'In Photoshop, turn off Resample and enter the final print size to check resolution without changing the pixels. In InDesign, check Effective PPI in the Links panel. Confirm the finished size, minimum resolution and bleed with your print shop.',
  source: 'Adobe printer resolution'
};

if (!chinese) {
  const localized = dpiCopy(state.lang);
  $('.dpi-lab').lang = localized ? state.lang : 'en';
  $('#dpiMeaning').parentElement.lang = localized ? state.lang : 'en';
  $$('[data-dpi-text]').forEach(element => {
    element.textContent = (localized || english)[element.dataset.dpiText];
  });
}

const width = $('#guidePixelWidth');
const height = $('#guidePixelHeight');
const printWidth = $('#guidePrintWidth');

function updateResults() {
  const validImage = width.validity.valid && height.validity.valid;
  for (const ppi of [72, 300]) {
    $('#size' + ppi).textContent = validImage
      ? `${fmt(width.valueAsNumber * 2.54 / ppi)} × ${fmt(height.valueAsNumber * 2.54 / ppi)} cm`
      : '—';
  }
  $('#effectivePpi').textContent = width.validity.valid && printWidth.validity.valid
    ? `${fmt(width.valueAsNumber * 2.54 / printWidth.valueAsNumber)} PPI`
    : '—';
}

[width, height, printWidth].forEach(input => input.addEventListener('input', updateResults));
updateResults();

const myths = chinese ? [
  ['72 DPI 的圖一定不能印嗎？', '可以印。只要原圖在成品尺寸下仍有足夠的有效 PPI，72 的檔案標記本身不是問題。'],
  ['螢幕或網頁圖片一定要設成 72 DPI 嗎？', '一般網頁以像素尺寸、版面設定與裝置縮放決定顯示大小。同樣的像素內容和顯示尺寸，只改 PPI 標記通常看不出差別。'],
  ['把 800 × 600 px 放大到 3,200 × 2,400 px，就有更多真實細節嗎？', '重新取樣會新增估算的像素。它能改善外觀，但無法保證還原原圖沒有拍到的細節。'],
  ['排版時把圖片放大兩倍，300 PPI 還是 300 嗎？', '如果長和寬都放到原來的 200%，有效解析度會減半，原本 300 PPI 會變成 150 PPI。']
] : [
  ['Can an image tagged 72 DPI be printed?', 'Yes, if the original pixels provide enough effective PPI at the final print size.'],
  ['Do web images need a 72 DPI tag?', 'Web display usually depends on pixel dimensions, layout and device scaling. Changing only the tag typically makes no visible difference at the same display size.'],
  ['Does enlarging 800 × 600 px to 3,200 × 2,400 px recover detail?', 'Resampling adds estimated pixels. It can improve appearance but cannot guarantee recovery of details the source never captured.'],
  ['Is a 300 PPI image still 300 PPI after scaling it to 200% in a layout?', 'Doubling both dimensions halves the effective resolution, from 300 to 150 PPI.']
];

for (const [index, [question, answer]] of [...(dpiMyths(state.lang) || myths).entries()].reverse()) {
  const item = document.createElement('details');
  const summary = document.createElement('summary');
  const body = document.createElement('p');
  summary.textContent = question;
  body.textContent = answer;
  item.append(summary, body, faqIllustration(index, state.lang));
  $('#faqList').prepend(item);
}
