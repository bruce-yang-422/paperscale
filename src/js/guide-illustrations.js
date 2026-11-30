import { $, state } from './model.js';
import { visualCopy } from './guide-visual-locales.js';

const zh = state.lang === 'zh-Hant';
const illustrations = [
  {
    after: '#paper h2',
    notes: zh
      ? [['看虛線', 'A3 的長邊是 420 mm，從中間切開，每張寬 210 mm。'], ['看成品', '另一邊仍是 297 mm，轉正後就是 A4。']]
      : [['Follow the dashed line', 'Cut the 420 mm side in half to get 210 mm on each sheet.'], ['Check the result', 'The other side stays 297 mm, so each piece is A4.']],
    caption: zh ? 'A3 的 420 mm 長邊對半切，兩張都成為 210 × 297 mm 的 A4。'
      : 'Halving the 420 mm side of A3 makes two A4 sheets, each 210 × 297 mm.',
    drawing: `
      <rect x="31" y="23" width="134.4" height="95.04" rx="2" fill="#d9e8f7" stroke="#385d83"/>
      <path d="M98.2 23v95.04" fill="none" stroke="#385d83" stroke-dasharray="4 3"/>
      <text x="98.2" y="16">A3</text>
      <text x="98.2" y="134" class="svg-measure">420 mm</text>
      <path d="M180 70h24m-6-6 6 6-6 6" fill="none" stroke="#385d83" stroke-width="2"/>
      <rect x="220" y="23" width="67.2" height="95.04" rx="2" fill="#b6d3eb" stroke="#385d83"/>
      <rect x="297" y="23" width="67.2" height="95.04" rx="2" fill="#d9e8f7" stroke="#385d83"/>
      <text x="253.6" y="75">A4</text><text x="330.6" y="75">A4</text>`
  },
  {
    after: '#photos h2',
    notes: zh
      ? [['看斜線區', '4:3 照片滿版印成 3:2 時，線框外的畫面會被裁掉。'], ['保留整張照片', '優先選 4D 或接近 4:3 的相紙。若要印 4R，就在預覽選擇保留全圖或留白邊。']]
      : [['Check the hatched areas', 'A borderless 3:2 print crops the parts outside the frame.'], ['Keep the whole photo', 'Choose 4D or a print close to 4:3. For 4R, choose fit or allow borders in the preview.']],
    caption: zh ? '4:3 照片置中裁成 3:2 時，圖中上下的斜線區域會被裁掉。'
      : 'A centered crop from 4:3 to 3:2 removes the hatched strips at the top and bottom.',
    drawing: `
      <defs><pattern id="crop-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0v5" stroke="#385d83" stroke-width="2"/></pattern></defs>
      <rect x="116" y="10" width="160" height="120" rx="2" fill="#d9e8f7" stroke="#385d83"/>
      <circle cx="226" cy="48" r="10" fill="#f6cf6c"/>
      <path d="M117 101l47-47 37 36 22-22 52 41v11H117z" fill="#a3c5a1"/>
      <path d="M116 10h160v6.67H116zm0 113.33h160V130H116z" fill="url(#crop-hatch)"/>
      <rect x="116" y="16.67" width="160" height="106.66" fill="none" stroke="#153e75" stroke-width="1.5" stroke-dasharray="5 3"/>
      <text x="77" y="75">4:3</text><text x="315" y="75">3:2</text>`
  },
  {
    after: '#dpiLabTitle',
    notes: zh
      ? [['像素一樣多', '兩塊都是同一張 800 × 600 px 照片。'], ['印越大，像素排越疏', '300 PPI 約印 6.77 × 5.08 cm。若要印得更大又維持這個密度，就需要更多原始像素。']]
      : [['Same pixels', 'Both rectangles represent the same 800 × 600 px photo.'], ['Larger prints spread pixels out', 'At 300 PPI it prints about 6.77 × 5.08 cm. A larger print at that density needs more source pixels.']],
    caption: zh ? '固定同一張 800 × 600 px 圖片。以 300 PPI 印出的寬和高，約是以 72 PPI 印出的四分之一。'
      : 'With the same 800 × 600 px image, the print at 300 PPI is about one quarter as wide and tall as the print at 72 PPI.',
    drawing: `
      <rect x="79" y="14" width="128" height="96" rx="2" fill="#c4dbef" stroke="#385d83"/>
      <rect x="252" y="86.96" width="30.72" height="23.04" rx="1" fill="#669bc8" stroke="#385d83"/>
      <path d="M63 111h235" stroke="#385d83" stroke-dasharray="4 3"/>
      <text x="143" y="130">72 PPI</text><text x="267.36" y="130">300 PPI</text>`
  },
  {
    after: '#formatTitle',
    notes: zh
      ? [['左邊是向量', '標誌若由曲線和形狀畫成，放大後能重新描繪平滑邊緣。'], ['右邊是點陣', '照片放大後受原始像素數限制。存成 SVG 或 AI，仍要檢查內嵌照片的像素。']]
      : [['Vector on the left', 'A logo drawn with paths can be redrawn with smooth edges at a larger size.'], ['Raster on the right', 'An enlarged photo still depends on its original pixels, even inside SVG or AI.']],
    caption: zh ? '放大邊緣時，向量曲線可重新描繪，低解析度點陣圖則會顯出像素階梯。'
      : 'Zoom in on an edge: vector curves can be redrawn, while low-resolution raster edges may show pixel steps.',
    drawing: `
      <rect x="59" y="12" width="108" height="108" rx="4" fill="#e1edf7"/>
      <rect x="224" y="12" width="108" height="108" rx="4" fill="#e1edf7"/>
      <path d="M59 120V78Q123 78 123 12h44v108z" fill="#669bc8"/>
      <path d="M224 120V84h36V66h18V48h18V12h36v108z" fill="#669bc8"/>
      <path d="M242 12v108m18-108v108m18-108v108m18-108v108m18-108v108M224 30h108m-108 18h108m-108 18h108m-108 18h108m-108 18h108" stroke="#385d83" stroke-opacity=".32"/>
      <text x="113" y="136">${zh ? '向量' : 'Vector'}</text>
      <text x="278" y="136">${zh ? '點陣' : 'Raster'}</text>`
  }
];

const localized = visualCopy(state.lang);
for (const [index, { after, caption, drawing, notes }] of illustrations.entries()) {
  const heading = $(after);
  if (!heading) continue;
  const figure = document.createElement('figure');
  figure.className = 'guide-illustration';
  figure.lang = localized ? state.lang : zh ? 'zh-Hant' : 'en';
  const words = localized?.[index];
  const translatedDrawing = index === 3 && words
    ? drawing.replace('>Vector<', `>${words[1]}<`).replace('>Raster<', `>${words[3]}<`) : drawing;
  figure.innerHTML = `<svg viewBox="0 0 392 145" aria-hidden="true" focusable="false"
    font-family="system-ui, sans-serif" font-size="12" text-anchor="middle" fill="#153e75">${translatedDrawing}</svg>`;
  const description = document.createElement('figcaption');
  description.textContent = words?.[0] ?? caption;
  figure.append(description);
  const infographic = document.createElement('div');
  infographic.className = 'guide-infographic';
  infographic.lang = figure.lang;
  const readingNotes = document.createElement('dl');
  readingNotes.className = 'guide-reading-notes';
  for (const [label, detail] of words ? [[words[1], words[2]], [words[3], words[4]]] : notes) {
    const item = document.createElement('div');
    const term = document.createElement('dt');
    const explanation = document.createElement('dd');
    term.textContent = label;
    explanation.textContent = detail;
    item.append(term, explanation);
    readingNotes.append(item);
  }
  infographic.append(figure, readingNotes);
  heading.after(infographic);
}
