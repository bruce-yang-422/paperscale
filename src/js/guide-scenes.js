import { scenes, sceneSources } from './guide-taiwan-scenes.js';

const copy = {
  'zh-Hant': ['我想做什麼？', '尺寸與印刷原理', '看相關圖解', '準備文件與校園用紙', 'PDF、4 開圖畫紙、B5 筆記', '沖照片與印證件照', 'LINE 原圖、相框比例、護照', '到超商列印', 'ibon、FamiPort、文件與相片', '找影印店或圖書館', '雙面翻頁、論文裝訂、掃描', '交稿給印刷廠', '名片、傳單、貼紙、校稿與詢價', '選紙材與做大圖', '紙張磅數、海報、看板加工'],
  'zh-Hans': ['我想做什么？', '尺寸与印刷原理', '查看相关图解', '准备文件与校园用纸', 'PDF、4 开图画纸、B5 笔记', '冲印照片与证件照', 'LINE 原图、相框比例、护照', '到便利店打印', 'ibon、FamiPort、文件与照片', '找复印店或图书馆', '双面翻页、论文装订、扫描', '交稿给印刷厂', '名片、传单、贴纸、校稿与询价', '选纸材与做大图', '纸张克重、海报、展板加工'],
  en: ['What are you making or printing?', 'Sizes and print basics', 'See the illustrated guide', 'Prepare a file or school project', 'PDFs, Taiwanese art paper and B5 notes', 'Print photos or ID photos', 'LINE originals, frames and passports', 'Print at a convenience store', 'ibon, FamiPort, documents and photos', 'Use a copy shop or library', 'Duplex, thesis binding and scanning', 'Send a job to a print vendor', 'Cards, flyers, stickers, proofing and quotes', 'Choose paper or print a poster', 'Paper weight, posters and display finishing'],
  id: ['Apa yang ingin Anda buat atau cetak?', 'Ukuran dan dasar cetak', 'Lihat panduan bergambar', 'Siapkan berkas atau tugas sekolah', 'PDF, kertas gambar, dan catatan B5', 'Cetak foto atau pasfoto', 'Foto LINE, bingkai, dan paspor', 'Cetak di minimarket', 'ibon, FamiPort, dokumen dan foto', 'Gunakan tempat fotokopi atau perpustakaan', 'Cetak bolak-balik, jilid, dan pindai', 'Kirim berkas ke percetakan', 'Kartu, selebaran, stiker, dan penawaran', 'Pilih kertas atau cetak poster', 'Gramatur, poster, dan penyelesaian'],
  vi: ['Bạn muốn làm hoặc in gì?', 'Kích thước và kiến thức in', 'Xem hướng dẫn minh họa', 'Chuẩn bị tệp hoặc bài tập', 'PDF, giấy vẽ và vở B5', 'In ảnh hoặc ảnh giấy tờ', 'Ảnh gốc LINE, khung ảnh và hộ chiếu', 'In tại cửa hàng tiện lợi', 'ibon, FamiPort, tài liệu và ảnh', 'In tại tiệm photocopy hoặc thư viện', 'In hai mặt, đóng luận văn và quét', 'Gửi tệp cho nhà in', 'Danh thiếp, tờ rơi, nhãn dán và báo giá', 'Chọn giấy hoặc in áp phích', 'Định lượng giấy và gia công'],
  th: ['คุณต้องการทำหรือพิมพ์อะไร?', 'ขนาดและพื้นฐานการพิมพ์', 'ดูคู่มือภาพ', 'เตรียมไฟล์หรืองานโรงเรียน', 'PDF กระดาษวาดรูป และสมุด B5', 'พิมพ์รูปถ่ายหรือรูปติดบัตร', 'ไฟล์ต้นฉบับ LINE กรอบรูป และหนังสือเดินทาง', 'พิมพ์ที่ร้านสะดวกซื้อ', 'ibon, FamiPort เอกสารและภาพถ่าย', 'ใช้ร้านถ่ายเอกสารหรือห้องสมุด', 'พิมพ์สองหน้า เข้าเล่ม และสแกน', 'ส่งงานให้โรงพิมพ์', 'นามบัตร ใบปลิว สติกเกอร์ และใบเสนอราคา', 'เลือกกระดาษหรือพิมพ์โปสเตอร์', 'น้ำหนักกระดาษและงานป้าย'],
  ja: ['何を作る・印刷する？', 'サイズと印刷の基本', '関連する図解を見る', 'ファイルと学校用の紙を準備', 'PDF、画用紙、B5 ノート', '写真・証明写真を印刷', 'LINE の元画像、額縁、パスポート', 'コンビニで印刷', 'ibon、FamiPort、文書と写真', 'コピー店・図書館で印刷', '両面印刷、論文製本、スキャン', '印刷会社へ入稿', '名刺、チラシ、シール、校正と見積もり', '用紙を選ぶ・大判印刷', '紙の重さ、ポスター、加工'],
  ko: ['무엇을 만들거나 인쇄하나요?', '크기와 인쇄 기초', '관련 그림 안내 보기', '파일과 학교용 종이 준비', 'PDF, 도화지, B5 노트', '사진과 증명사진 인쇄', 'LINE 원본, 액자 비율, 여권', '편의점에서 인쇄', 'ibon, FamiPort, 문서와 사진', '복사점과 도서관 이용', '양면 인쇄, 논문 제본, 스캔', '인쇄소에 파일 제출', '명함, 전단, 스티커, 교정과 견적', '용지 선택과 대형 출력', '평량, 포스터, 후가공'],
};

const icons = {
  document: 'M15 5h21l9 9v32H15z M36 5v10h9 M21 23h18m-18 7h18m-18 7h12',
  photo: 'M8 9h48v34H8z M8 36l13-12 9 8 10-12 16 14 M30 18a3 3 0 1 0-6 0 3 3 0 0 0 6 0z',
  printer: 'M18 18V6h28v12 M18 36H8V18h48v18H46 M18 29h28v17H18z M46 24h4 M24 35h16m-16 5h16',
  pages: 'M10 8h19q3 0 3 4 0-4 3-4h19v32H35q-3 0-3 4-0-4-3-4H10z M32 12v32 M16 19h10m-10 7h10m12-7h10m-10 7h10',
  package: 'M8 15l24-9 24 9v23l-24 9-24-9z M8 15l24 10 24-10 M32 25v22 M19 11l24 9',
  poster: 'M14 5h36v42H14z M20 12h24v15H20z M20 34h24m-24 6h16 M8 5v42m48-42v42',
};

const arrow = '<path d="M110 39h40m-8-7 8 7-8 7"/>';
const diagrams = {
  'make-document': `<path d="M42 14h29l12 12v39H42z M71 14v12h12 M49 38h27m-27 8h27m-27 8h19"/>${arrow}
    <rect x="181" y="14" width="44" height="51" rx="4"/><text x="203" y="45">PDF</text>
    <text x="62" y="86">A4</text><text x="203" y="86">210 × 297 mm</text>`,
  'photo-files': '<rect x="8" y="11" width="108" height="81" rx="4"/><rect x="8" y="11" width="108" height="4.5" class="crop-band"/><rect x="8" y="87.5" width="108" height="4.5" class="crop-band"/><path d="M9 69l26-23 16 14 23-26 40 35 M8 15.5h108 M8 87.5h108" stroke-dasharray="4 3"/><path d="M129 48h23m-7-5 7 5-7 5"/><rect x="159" y="17" width="108" height="72" rx="4"/><path d="M160 70l26-23 16 14 23-26 40 35"/><text x="62" y="109">4:3</text><text x="213" y="109">4R · 3:2</text>',
  'convenience-print': '<rect x="16" y="15" width="46" height="53" rx="6"/><path d="M26 29h25m-25 8h25m-25 8h25m-17 12h10 M74 41h30m-7-6 7 6-7 6 M157 41h30m-7-6 7 6-7 6 M208 31V17h34v14 M208 58h-10V31h54v27h-10 M208 49h34v22h-34z M213 57h24m-24 6h24"/><rect x="114" y="29" width="32" height="24" rx="4"/><text x="130" y="44">••••</text><text x="39" y="88">PDF</text><text x="225" y="88">A4 / A3</text>',
  'copy-shop': '<rect x="31" y="14" width="53" height="65" rx="4"/><rect x="184" y="14" width="53" height="65" rx="4"/><path d="M31 20v53 M190 14h41" class="diagram-accent"/><path d="M32 45c-22 0-22 16 0 16m-6-6 6 6-6 6 M208 16c0-19 20-19 20 0m-6-5 6 5 6-5"/><text x="58" y="54">↑</text><text x="210" y="54">↑</text><text x="58" y="97">↔</text><text x="210" y="97">↕</text>',
  'printer-handoff': `<rect x="37" y="18" width="52" height="49" rx="4"/><text x="63" y="47">PDF</text>${arrow}
    <rect x="172" y="19" width="79" height="49" rx="4" stroke-dasharray="4 3"/><rect x="179" y="26" width="65" height="35" rx="2"/><path d="M194 40h35m-35 8h24"/><text x="211" y="87">148 × 210 mm</text>`,
  'paper-and-posters': '<rect x="35" y="38" width="20" height="15" rx="2"/><path d="M85 43h63m-8-7 8 7-8 7"/><rect x="166" y="15" width="80" height="60" rx="4"/><text x="45" y="28">1:4</text><text x="206" y="50">1:1</text><text x="45" y="96">400 PPI</text><text x="206" y="96">100 PPI</text>',
};

export function renderScenes(main, guideNav, language) {
  const [taskHeading, basicsHeading, relatedLabel, ...labels] = copy[language] || copy.en;
  const taskNav = document.createElement('nav');
  taskNav.className = 'guide-nav scene-nav';
  const heading = document.createElement('h2');
  heading.id = 'scene-heading';
  heading.className = 'guide-directory-heading';
  heading.textContent = taskHeading;
  taskNav.setAttribute('aria-labelledby', heading.id);
  const basics = document.createElement('h2');
  basics.id = 'guide-basics-heading';
  basics.className = heading.className;
  basics.textContent = basicsHeading;
  guideNav.before(heading, taskNav, basics);
  guideNav.setAttribute('aria-labelledby', basics.id);

  const traditional = language === 'zh-Hant';
  const answerLanguage = traditional ? 'zh-Hant' : 'en';
  for (const [index, { id, icon, answers }] of scenes.entries()) {
    const [title, description] = labels.slice(index * 2, index * 2 + 2);
    const link = document.createElement('a');
    link.href = `#${id}`;
    const iconSvg = `<svg viewBox="0 0 64 52" aria-hidden="true" focusable="false"><path d="${icons[icon]}"/></svg>`;
    link.innerHTML = `${iconSvg}<strong></strong><span></span>`;
    link.querySelector('strong').textContent = title;
    link.querySelector('span').textContent = description;
    taskNav.append(link);

    const section = document.createElement('section');
    section.id = id;
    section.className = 'guide-topic scene-topic';
    section.setAttribute('aria-labelledby', `${id}-heading`);
    section.innerHTML = `<div class="scene-banner"><div><h2 id="${id}-heading"></h2><p></p></div>
      <figure aria-hidden="true"><svg viewBox="0 0 275 116" focusable="false">${diagrams[id]}</svg></figure></div>`;
    section.querySelector('h2').textContent = title;
    section.querySelector('p').textContent = description;

    for (const [answerIndex, [zhQuestion, zhBody, enQuestion, enBody, refs, related]] of answers.entries()) {
      const item = document.createElement('details');
      item.open = answerIndex === 0;
      item.lang = answerLanguage;
      const summary = document.createElement('summary');
      summary.textContent = traditional ? zhQuestion : enQuestion;
      const explanation = document.createElement('p');
      explanation.textContent = traditional ? zhBody : enBody;
      item.append(summary, explanation);
      if (refs.length || related) {
        const links = document.createElement('div');
        links.className = 'scene-links';
        for (const key of refs) {
          const [label, href] = sceneSources[key];
          links.append(makeLink(label, href));
        }
        if (related) {
          const relatedLink = makeLink(relatedLabel, `#${related}`);
          relatedLink.lang = language;
          links.append(relatedLink);
        }
        item.append(links);
      }
      section.append(item);
    }
    main.append(section);
  }
}

function makeLink(label, href) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  return link;
}
