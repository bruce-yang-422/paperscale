import { $, $$, state } from './model.js';
import { t } from './i18n.js';
import { guideTopicCopy } from './guide-topic-locales.js';
import { printTopics, printTopicCopy, printTopicIllustration } from './guide-print-topics.js';
import { renderScenes } from './guide-scenes.js';
import { faqIllustration } from './guide-faq-illustrations.js';

const chinese = {
  back: '返回尺寸工具', nav: ['紙張規格', '相片與列印', '常見問題'],
  paper: 'A3（297 × 420 mm）沿長邊對半裁切後，可得到兩張 A4（210 × 297 mm）。同號的 ISO B 系列比 A 系列大，C 系列信封則比對應的 A 系列紙張略大，方便裝入。',
  regional: '菊版 G 和四六版 K 的全開原紙不同。以本站資料為例，菊 8 開是 222 × 317 mm，四六 8 開是 273 × 393 mm。買紙或送印時，最好直接核對毫米尺寸。',
  crop: '手機拍的 4:3 照片想保留全圖？下單時可找「4D」「4:3」或「數位相片」，並確認標示的長寬比。4D（約 4.5 × 6 英吋）接近手機照片的 4:3。若選 4R（4 × 6 英吋），可在預覽選擇「保留全圖」或留白邊；選滿版通常會裁掉一些畫面。',
  formula: '需要的像素數 = 毫米 ÷ 25.4 × DPI，再四捨五入。寬和高各算一次。',
  faq: [
    ['A4 和 Letter 能互換嗎？', 'A4 較窄、較高。列印時請選對紙張規格，並在預覽確認版面與頁邊距。'],
    ['A4 不折疊要用什麼信封？', '一般可用 C4 信封。若文件較厚，請再確認信封的內部尺寸和容量。'],
    ['把照片設成 300 DPI 就會更清楚嗎？', '只修改 DPI 標記不會增加原始細節。請用原圖的實際像素和預計印刷尺寸判斷。'],
    ['為什麼實體尺寸模式需要校準？', '解析度不足以決定螢幕上的實際長度。用信用卡長邊（85.6 mm）或 A4 短邊（210 mm）比對校準線。更換螢幕或縮放後再確認一次。'],
    ['拿到的紙和網站數字有差，該以哪個為準？', '購買或送印時，以供應商提供的成品尺寸為準。需要出血時，另外確認四邊要預留多少。']
  ]
};

const english = {
  back: 'Back to the size tool', nav: ['Paper sizes', 'Photos and printing', 'Frequently asked questions'],
  paper: 'Cut an A3 sheet (297 × 420 mm) halfway along its long edge to make two A4 sheets (210 × 297 mm). The same-numbered ISO B size is larger than its A counterpart. C envelopes are sized to accommodate the corresponding A sheets.',
  regional: 'Taiwan’s G and K formats start with different full sheets. In PaperScale, G8 is 222 × 317 mm, while 8K is 273 × 393 mm. Check the actual dimensions when buying paper or ordering prints.',
  crop: 'To keep the whole 4:3 phone photo, look for 4D, 4:3 or a digital photo option when ordering, and check the listed aspect ratio. 4D (about 4.5 × 6 inches) is close to 4:3. If you choose 4R (4 × 6 inches), select the fit or border option in the preview. A full-bleed 4R usually crops part of the image.',
  formula: 'Required pixels = millimetres ÷ 25.4 × DPI, rounded to a whole number. Calculate width and height separately.',
  faq: [
    ['Can I substitute Letter for A4?', 'A4 is narrower and taller. Select the correct paper size and check the layout and margins in print preview.'],
    ['Which envelope fits an unfolded A4 sheet?', 'A C4 envelope usually fits. For a thick document, check the interior dimensions and capacity.'],
    ['Does setting a photo to 300 DPI make it sharper?', 'Changing the DPI tag alone adds no image detail. Check the original pixel dimensions against your desired print size.'],
    ['Why does actual-size mode need calibration?', 'Resolution alone cannot determine physical length. Match the line to a credit card’s long edge (85.6 mm) or A4’s short edge (210 mm). Check again after changing displays or zoom.'],
    ['What if the sheet I receive differs from the listed size?', 'Use your supplier’s finished dimensions. For print jobs with bleed, also confirm how much extra artwork is needed on each edge.']
  ]
};

const localized = {
  id: ['Kembali ke alat ukuran', 'Ukuran kertas', 'Foto dan cetak', 'Pertanyaan umum'],
  vi: ['Quay lại công cụ', 'Khổ giấy', 'Ảnh và in ấn', 'Câu hỏi thường gặp'],
  th: ['กลับไปที่เครื่องมือ', 'ขนาดกระดาษ', 'ภาพถ่ายและงานพิมพ์', 'คำถามที่พบบ่อย'],
  ja: ['サイズツールに戻る', '用紙サイズ', '写真と印刷', 'よくある質問'],
  ko: ['크기 도구로 돌아가기', '용지 크기', '사진과 인쇄', '자주 묻는 질문'],
  'zh-Hans': ['返回尺寸工具', '纸张规格', '照片与打印', '常见问题']
};

const extra = guideTopicCopy(state.lang);
const content = state.lang === 'zh-Hant' ? chinese : extra ? {
  paper: extra.body[0], regional: extra.body[1], crop: extra.body[2], formula: extra.body[3], faq: extra.faq
} : english;
const contentLanguage = extra ? state.lang : content === chinese ? 'zh-Hant' : 'en';
const [back, ...navigation] = localized[state.lang] || [content.back, ...content.nav];
document.documentElement.lang = state.lang;
const guideLanguage = $('#guideLanguage');
guideLanguage.value = state.lang;
guideLanguage.addEventListener('change', () => {
  localStorage.setItem('paperscale-lang', guideLanguage.value);
  location.reload();
});
window.addEventListener('storage', event => {
  if (event.key === 'paperscale-lang' && event.newValue !== state.lang) location.reload();
});
window.addEventListener('pageshow', event => {
  if (event.persisted && localStorage.getItem('paperscale-lang') !== state.lang) location.reload();
});
if (state.lang !== 'zh-Hant') document.title = `${t('knowledge')}｜PaperScale`;
$$('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
$('#backToTool').textContent = back;
$('#faqTitle').textContent = navigation[2];
const topicCards = [
  ['paper', navigation[0], 'A4、B5 和台灣開數怎麼看？', 'Understand A4, B5 and Taiwanese paper formats.'],
  ['photos', navigation[1], '選相片尺寸，避免裁掉想保留的畫面。', 'Choose a photo format and check what may be cropped.'],
  ['dpi', 'DPI / PPI', '算照片能印多大，或成品需要多少像素。', 'Calculate print sizes and the pixels you need.'],
  ['formats', extra?.formats || (content === chinese ? '檔案格式' : 'File formats'), '分辨向量、點陣與常見副檔名。', 'Understand vector, raster and common file extensions.'],
  ['faq', navigation[2], '快速查找列印、畫質與實體尺寸問題。', 'Find quick answers about printing, image quality and actual size.']
];

for (const [index, [section, title, zhDescription, enDescription]] of topicCards.entries()) {
  const link = document.createElement('a');
  link.href = `#${section}`;
  const heading = document.createElement('strong');
  heading.textContent = title;
  const description = document.createElement('span');
  description.textContent = extra?.descriptions[index] || (content === chinese ? zhDescription : enDescription);
  description.lang = contentLanguage;
  link.append(heading, description);
  $('#guideNav').append(link);
}

const faqLink = $('#guideNav a[href="#faq"]');
for (const [index, { id, source, localSource }] of printTopics.entries()) {
  const { title, description, body, bodyLanguage } = printTopicCopy(state.lang, index);
  const link = document.createElement('a');
  link.href = `#${id}`;
  const label = document.createElement('strong');
  label.textContent = title;
  const subtitle = document.createElement('span');
  subtitle.textContent = description;
  link.append(label, subtitle);
  faqLink.before(link);

  const section = document.createElement('section');
  section.className = 'guide-topic';
  section.id = id;
  section.setAttribute('aria-labelledby', `${id}-title`);
  const heading = document.createElement('h2');
  heading.id = `${id}-title`;
  heading.textContent = title;
  const visual = document.createElement('div');
  visual.className = 'print-topic-diagram';
  visual.append(printTopicIllustration(id, state.lang));
  const explanation = document.createElement('p');
  explanation.lang = bodyLanguage;
  explanation.textContent = body;
  const references = document.createElement('div');
  references.className = 'scene-links';
  for (const [label, href, language] of [['Adobe Help', source, 'en'], ...(localSource ? [[...localSource, 'zh-Hant']] : [])]) {
    const reference = document.createElement('a');
    reference.href = href;
    reference.textContent = label;
    reference.lang = language;
    references.append(reference);
  }
  section.append(heading, visual, explanation, references);
  $('#faq').before(section);
}

function showTopic() {
  const activeId = location.hash.slice(1);
  for (const topic of $$('.guide-topic')) topic.hidden = topic.id !== activeId;
  for (const link of $$('.guide-nav a')) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  const active = document.getElementById(activeId);
  if (active?.classList.contains('guide-topic')) {
    requestAnimationFrame(() => active.scrollIntoView({ block: 'nearest' }));
  }
}

renderScenes($('.guide'), $('#guideNav'), state.lang);
showTopic();
window.addEventListener('hashchange', showTopic);

for (const [id, value] of Object.entries({
  paperExample: content.paper, regionalExample: content.regional,
  cropExample: content.crop, dpiFormula: content.formula
})) {
  const paragraph = document.getElementById(id);
  paragraph.lang = contentLanguage;
  paragraph.textContent = value;
}

$('#faqList').lang = contentLanguage;
$('#faqList').replaceChildren();
for (const [index, [question, answer]] of content.faq.entries()) {
  const item = document.createElement('details');
  const summary = document.createElement('summary');
  const paragraph = document.createElement('p');
  summary.textContent = question;
  paragraph.textContent = answer;
  item.append(summary, paragraph, faqIllustration(index + 4, state.lang));
  $('#faqList').append(item);
}
