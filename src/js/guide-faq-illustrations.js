const diagrams = [
  { left: '1200 px ÷ 4 in = 300 PPI', right: '1200 px ÷ 8 in = 150 PPI', asset: 'faq-effective-ppi', caption: ['同一張圖的有效解析度', 'Effective resolution of the same image'] },
  { left: '72 DPI · 800 × 600 px', right: '300 DPI · 800 × 600 px', asset: 'faq-web-dpi', caption: ['同樣像素與顯示大小', 'Same pixels and display size'] },
  { left: '800 × 600 px', right: '3200 × 2400 px', asset: 'faq-resampling', caption: ['重新取樣會增加估算的像素', 'Resampling adds estimated pixels'] },
  { left: '4 in · 300 PPI', right: '8 in · 150 PPI', asset: 'faq-layout-scaling', caption: ['長寬加倍，像素密度減半', 'Twice the width and height, half the pixel density'] },
  { left: 'A4 · 210 × 297 mm', right: 'Letter · 215.9 × 279.4 mm', asset: 'faq-a4-letter', caption: ['尺寸以同一比例繪製', 'Sheets drawn at the same scale'] },
  { left: 'A4 · 210 × 297 mm', right: 'C4 · 229 × 324 mm', asset: 'faq-a4-c4', caption: ['將 A4 平放入 C4，虛線為紙張', 'Unfolded A4 fits inside C4; dashed line shows the sheet'] },
  { left: '72 DPI · 800 × 600 px', right: '300 DPI · 800 × 600 px', asset: 'faq-dpi-metadata', caption: ['只改標記，圖像內容相同', 'Changing the tag leaves the image unchanged'] },
  { left: '85.6 mm', right: '85.6 mm', asset: 'faq-screen-calibration', caption: ['讓螢幕校準線對齊信用卡長邊', 'Match the calibration line to the card’s long edge'] },
  { left: '210 × 297 mm', right: '208 × 296 mm', asset: 'faq-finished-size', caption: ['尺寸差異示例。送印請核對供應商的成品尺寸', 'Example difference. Confirm the supplier’s finished dimensions'] },
];

export function faqIllustration(index, language) {
  const { left, right, asset, caption } = diagrams[index];
  const figure = document.createElement('figure');
  figure.className = 'standards-figure';
  const image = document.createElement('img');
  image.src = `src/assets/infographics/${asset}.svg`;
  image.alt = '';
  image.loading = 'lazy';
  figure.append(image);
  const text = document.createElement('figcaption');
  text.lang = language === 'zh-Hant' ? 'zh-Hant' : 'en';
  text.textContent = caption[language === 'zh-Hant' ? 0 : 1] + ' · ' + left + ' → ' + right;
  figure.append(text);
  return figure;
}
