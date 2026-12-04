export const printTopics = [
  {
    id: 'bleed',
    source: 'https://helpx.adobe.com/indesign/desktop/save-export-and-publish/save-and-export/adobe-pdf-export-options.html',
    localSource: ['永豐雲印刷 IYouHe', 'https://iyouhe.ppnet.tw/questions/8'],
  },
  {
    id: 'print-scale',
    source: 'https://helpx.adobe.com/acrobat/desktop/print-documents/set-up-and-print-pdfs/page-size.html',
  },
  {
    id: 'print-pdf',
    source: 'https://helpx.adobe.com/be_en/indesign/desktop/print/print-production-and-file-creation/produce-print-ready-pdf-files.html',
    localSource: ['蘋果印刷', 'https://apple-print.com.tw/printing-precautions/'],
  },
  {
    id: 'booklet',
    source: 'https://helpx.adobe.com/indesign/desktop/print/print-booklets/booklet-types.html',
    localSource: ['健豪印刷', 'https://gainhow.tw/Home/faq?b=a03&c=faqcolor_3'],
  },
];

export function printTopicIllustration(id, language) {
  const image = document.createElement('img');
  const locale = language === 'zh-Hant' ? 'zh-Hant' : 'en';
  image.src = `src/assets/infographics/${id}-${locale}.svg`;
  image.alt = '';
  image.loading = 'lazy';
  return image;
}

const printCopy = {
  'zh-Hant': [
    ['出血、裁切與安全範圍', '底色印到邊，文字留在安全範圍內。', '裁切線是成品的邊界。想讓底色或照片印到紙邊，就把它延伸到裁切線外。文字和標誌則往內留空間。以 A4 為例，若店家要求四邊各 3 mm 出血，含出血的範圍就是 216 × 303 mm，成品仍是 210 × 297 mm。安全距離依店家規格設定。'],
    ['照原尺寸列印', '看懂「實際大小」和「符合頁面」。', '印樣板或尺規時，請選「實際大小」或 100%，並印一張量測。選「符合頁面」會依印表機可印的區域縮放。若 100% 時邊緣被裁掉，可改用更大的紙，或確認機器是否支援該尺寸的無邊界列印。'],
    ['送印 PDF 與顏色', '確認頁面尺寸、字型、色彩與出血。', '先問店家接受哪種 PDF 規格與色彩設定，例如是否要 PDF/X-4、指定 ICC 色彩描述檔，以及是否需要裁切標記。匯出後打開 PDF，核對頁面尺寸、出血與字型顯示。顏色很重要時，可先確認打樣。'],
    ['小冊子頁序與裝訂', '用四頁小冊子認識騎馬釘與拼版。', '一張紙雙面印刷後對折會有四頁。四頁小冊子的一面排第 4、1 頁，另一面排第 2、3 頁。騎馬釘以四頁為一組，缺頁時可預留空白頁。委託店家印製前，先確認要交閱讀順序的單頁檔，還是已拼版的檔案。'],
  ],
  en: [
    ['Bleed, trim and safe margins', 'Extend backgrounds and keep text inside the cut.', 'The trim line marks the finished edge. Extend edge-to-edge artwork beyond it and keep text and logos inside the safe area. An A4 page with 3 mm bleed on each edge extends to 216 × 303 mm and trims to 210 × 297 mm. Ask your printer for its safe margins.'],
    ['Print at actual size', 'Choose between Actual Size and Fit.', 'For a template or ruler, choose Actual Size or 100% and measure a test print. Fit scales the page to the printable area. If 100% clips the edges, try a larger sheet or check borderless support.'],
    ['Print-ready PDFs and color', 'Check page size, fonts, color and bleed.', 'Ask which PDF preset, ICC profile and crop marks the printer expects. Open the exported PDF to inspect size, bleed and fonts. Request a proof when color matters.'],
    ['Booklet pages and binding', 'See how a four-page saddle-stitched booklet is arranged.', 'A double-sided sheet folded in half makes four pages. In a four-page booklet, one side pairs 4 and 1 and the other pairs 2 and 3. Plan in multiples of four and ask whether to submit single pages or imposed spreads.'],
  ],
  'zh-Hans': [
    ['出血、裁切与安全范围', '底色延伸到裁切线外，文字往内留。'],
    ['按实际大小打印', '了解实际大小和适合页面的区别。'],
    ['印刷 PDF 与色彩', '检查页面尺寸、字体、色彩和出血。'],
    ['小册子页序与装订', '用四页小册子了解骑马钉拼版。'],
  ],
  id: [['Bleed, potong, dan margin aman', 'Jaga teks di dalam batas potong.'], ['Cetak ukuran asli', 'Pilih skala 100% atau sesuaikan ke halaman.'], ['PDF siap cetak dan warna', 'Periksa ukuran, font, warna, dan bleed.'], ['Urutan halaman buklet', 'Lihat susunan buklet empat halaman.']],
  vi: [['Tràn lề, đường cắt và lề an toàn', 'Giữ chữ bên trong đường cắt.'], ['In đúng kích thước', 'Chọn tỷ lệ 100% hoặc vừa trang.'], ['PDF in ấn và màu sắc', 'Kiểm tra kích thước, phông chữ, màu và lề tràn.'], ['Thứ tự trang và đóng sách', 'Xem cách xếp một tập sách bốn trang.']],
  th: [['ระยะตัดตกและขอบปลอดภัย', 'วางข้อความให้อยู่ด้านในเส้นตัด'], ['พิมพ์ขนาดจริง', 'เลือกขนาดจริง 100% หรือปรับให้พอดีหน้า'], ['PDF สำหรับพิมพ์และสี', 'ตรวจขนาด ฟอนต์ สี และระยะตัดตก'], ['การจัดหน้าและเข้าเล่ม', 'ดูตัวอย่างสมุดสี่หน้า']],
  ja: [['塗り足し・仕上がり・安全域', '背景は外へ、文字は内側へ。'], ['実際のサイズで印刷', '実際のサイズと用紙に合わせる設定を確認。'], ['入稿用 PDF と色', 'サイズ、フォント、色、塗り足しを確認。'], ['冊子のページ順と製本', '4ページの中綴じで面付けを確認。']],
  ko: [['재단 여유와 안전 여백', '배경은 재단선 밖으로, 글자는 안쪽으로.'], ['실제 크기로 인쇄', '실제 크기와 페이지 맞춤을 비교하세요.'], ['인쇄용 PDF와 색상', '크기, 글꼴, 색상, 재단 여유를 확인하세요.'], ['책자 페이지 순서와 제본', '4페이지 중철 책자의 배열을 확인하세요.']],
};

export function printTopicCopy(language, index) {
  const [title, description, body] = (printCopy[language] || printCopy.en)[index];
  return { title, description, body: body || printCopy.en[index][2], bodyLanguage: body ? language : 'en' };
}
