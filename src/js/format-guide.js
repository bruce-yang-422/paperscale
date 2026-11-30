import { $, state } from './model.js';
import { formatCopy } from './guide-format-locales.js';

const zh = state.lang === 'zh-Hant';
const rows = [
  ['.ai', 'Adobe Illustrator 原始檔，適合交付可編輯的標誌或插畫。', 'Illustrator source file for editable logos and illustrations.'],
  ['.cdr', 'CorelDRAW 原始檔，交件前確認對方能開啟該版本。', 'CorelDRAW source file. Confirm the recipient supports your file version.'],
  ['.eps', '較早期的印刷交換格式，可包含路徑和點陣圖。店家指定時再用。', 'Older print interchange format that can contain paths and raster images. Use it when requested.'],
  ['.svg', '適合網頁圖示、標誌和線條圖，也能內嵌照片。送印前確認店家是否收 SVG。', 'Common for web icons, logos and line art. It can also embed photos. Check whether your print shop accepts SVG.'],
  ['.png', '無損壓縮，可保留透明背景。常用於截圖和透明圖案。', 'Lossless compression with optional transparency. Common for screenshots and transparent graphics.'],
  ['.jpg / .jpeg', '通常使用有損壓縮，適合照片分享。反覆壓縮可能留下色塊或模糊。', 'Typically uses lossy compression. Good for sharing photos. Repeated compression can introduce artifacts.'],
  ['.bmp', '常見於 Windows 舊流程，通常未壓縮，檔案可能很大。', 'Common in older Windows workflows. Often uncompressed and large.'],
  ['.tif / .tiff', '常用於掃描和印刷影像，能選用無損壓縮。交件仍要核對像素與店家規格。', 'Common for scans and print images, with lossless compression options. Check pixel dimensions and the shop’s requirements.']
];

const extra = formatCopy(state.lang);
const title = extra?.[0] || (zh ? '向量、點陣與檔案格式' : 'Vector, raster and file formats');
const section = $('#formats');
section.lang = extra ? state.lang : zh ? 'zh-Hant' : 'en';
section.innerHTML = `
  <h2 id="formatTitle">${title}</h2>
  <div class="format-types">
    <div><h3>${zh ? '向量圖｜用線條與形狀畫出來' : 'Vector · shapes and paths'}</h3>
      <p>${zh ? '例如用曲線畫出的 Logo。從名片放到招牌，曲線會按新尺寸重畫，邊緣仍清楚。' : 'A logo drawn with paths stays sharp from a business card to a sign because its curves can be redrawn at the new size.'}</p></div>
    <div><h3>${zh ? '點陣圖｜由一格格像素組成' : 'Raster · a grid of pixels'}</h3>
      <p>${zh ? '例如手機拍的照片。印得越大，每英吋分到的像素越少，近看可能會模糊。' : 'A phone photo is a pixel grid. A larger print spreads the same pixels over more inches and may look softer up close.'}</p></div>
  </div>
  <dl class="format-list">${rows.map(([extension, chinese, english]) => `<div><dt>${extension}</dt><dd>${zh ? chinese : english}</dd></div>`).join('')}</dl>
  <p class="guide-example">${zh ? '把 JPG 放進 AI 或 SVG，裡面的照片仍是點陣圖。另存成 TIFF 也不會找回 JPG 已經丟失的細節。送印時，請看成品大小下的有效 PPI，並確認店家收哪種格式。' : 'A JPG placed inside an AI or SVG remains a raster image. Saving a JPG as TIFF does not restore detail already lost. For print, check effective PPI at the final size and confirm the accepted file format.'}</p>
  <p class="dpi-sources"><a href="https://product.corel.com/help/CorelDRAW/Documentation-Windows/CorelDRAW-en/CorelDRAW-CorelDRAW-CDR.html">CorelDRAW · CDR</a><a href="https://www.w3.org/TR/SVG2/embedded.html">W3C · SVG</a></p>
`;

if (extra) {
  const elements = section.querySelectorAll('.format-types h3, .format-types p, .format-list dd, .guide-example');
  elements.forEach((element, index) => { element.textContent = extra[index + 1]; });
}
