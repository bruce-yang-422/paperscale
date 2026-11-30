const sources = {
  office: ['Microsoft Office', 'https://support.microsoft.com/zh-tw/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps'],
  line: ['LINE', 'https://help.line.me/line/smartphone?contentId=20000236&ctype=article&lang=zh-Hant'],
  art: ['吉佳紙品', 'https://uuss191.com.tw/products_detail.php?id=2015'],
  b5: ['HP 紙張規格', 'https://printersetup.ext.hp.com/ts/manual/Samsung%20C406x%20Series/English/manual/BABCHFBC.htm'],
  ibon: ['7-ELEVEN ibon', 'https://print.ibon.com.tw/about'],
  family: ['全家 FamiPort', 'https://www.family.com.tw/Marketing/th/Convenience/Photographic'],
  library: ['國立臺灣大學醫學圖書館', 'https://ntuml.mc.ntu.edu.tw/Fpage.action?fid=447&muid=189'],
  duplex: ['國立臺北大學圖書館', 'https://library.ntpu.edu.tw/NTPUWeb/download/4a61291eb52f454c83549a7a0b902d8e'],
  thesis: ['國立臺灣大學圖書館', 'https://www.lib.ntu.edu.tw/node/103'],
  binding: ['德昌數位影印印刷', 'https://ecopy.com.tw/'],
  passport: ['外交部領事事務局', 'https://www.boca.gov.tw/cp-25-4123-c2932-1.html'],
  gainhow: ['健豪印刷', 'https://gainhow.tw/Home/faq?b=a03&c=faqcolor_3'],
  gang: ['健豪合版完稿須知', 'https://www.gding.com.tw/about/member_s.htm'],
  apple: ['蘋果印刷', 'https://apple-print.com.tw/printing-precautions/'],
  large: ['永豐雲印刷 IYouHe', 'https://iyouhe.ppnet.tw/questions/8'],
  stock: ['經典數位印刷', 'https://www.jdprinting.com.tw/front/Knowledge/Details?Know_id=181'],
};

export const scenes = [
  { id: 'make-document', icon: 'document', answers: [
    ['用 Word、簡報或平板做作業，出門前怎麼存？', '先依用途設定頁面尺寸和方向，再匯出 PDF。重新打開 PDF，逐頁看有沒有跑版、字被截掉或多出空白頁。Office 若提供「標準」與「最小檔案大小」，要印時可先用「標準」。', 'How do I prepare homework made in Word, slides or a tablet app?', 'Set the page size and orientation first. Export a PDF, reopen it and check pagination, clipped text and blank pages. In Office, start with Standard optimization for printing.', ['office']],
    ['老師寫「4 開圖畫紙、8 開素描本」，可以買 A3 嗎？', '先核對老師或比賽簡章指定的公分數與紙種。4 開、8 開是按原紙裁切的叫法，菊版、四六版與文具店商品可能有不同長寬。圖畫紙、水彩紙和素描本也要分開確認。', 'Can I replace 4K or 8K art paper with A3?', 'Check the required dimensions and paper type first. Taiwanese 4K and 8K names refer to cuts of a parent sheet, so dimensions can differ by series and supplier.', ['art'], 'paper'],
    ['B5 筆記、資料夾、活頁紙只要都寫 B5 就合嗎？', '先看商品標的毫米尺寸。常見 JIS B5 是 182 × 257 mm，本站 ISO B5 是 176 × 250 mm。用活頁夾還要核對孔數、孔距與打孔留邊。', 'Will any B5 notebook, refill and binder fit together?', 'Check the dimensions in millimetres. Common JIS B5 is 182 × 257 mm, whereas ISO B5 is 176 × 250 mm. Match the ring spacing and hole layout too.', ['b5'], 'paper'],
    ['印傳單的檔案可以直接貼社群嗎？', '兩個版本各設自己的框。傳單用成品毫米數與廠商的出血設定。社群版依貼文位置的像素寬高重新排版，預覽文字會不會被介面遮住。圖可共用，版面通常要重排。', 'Can I use the same flyer file on social media?', 'Make two layouts. Use finished dimensions and printer-specified bleed for print, and the pixel dimensions and crop of your selected placement for social media.', [], 'dpi'],
  ] },
  { id: 'photo-files', icon: 'photo', answers: [
    ['LINE 收到一張照片，可以印進 5×7 相框嗎？', '先存檔並查實際像素寬高。以 5×7 英吋、300 PPI 為估算目標，約需 1500 × 2100 px；若為了滿版而裁圖，要用裁完後的像素重算。若檔案很小，請對方傳原圖，再看能否符合。', 'Can I print a LINE photo to fit a 5×7 frame?', 'Check the downloaded file’s actual dimensions. At 300 PPI, a 5×7-inch print calls for about 1500 × 2100 px. If you crop the image to fill the frame, check the remaining pixels. Ask for the original if the file is too small.', ['line'], 'dpi'],
    ['手機照片印 4R，為什麼邊緣被切掉？', '直式 4:3 照片印成較修長的 4R 時，滿版會裁左右兩側。若相同照片橫放，則裁上下。想保留整張，選留白，或看看店家有沒有接近 4:3 的 4D。預覽時把人臉移離裁切線。', 'Why does a 4R print cut off the edges of my phone photo?', 'A 4:3 photo and a 4R print have different proportions. Filling 4R crops the sides in portrait or the top and bottom in landscape. Choose borders or a 4D size if offered, and check the crop preview.', ['ibon'], 'photos'],
    ['證件照只要跟店家說「兩吋」嗎？', '先告訴店家用途。以臺灣護照為例，外交部規定成品寬 35、高 45 mm，頭頂到下顎需在 32–36 mm，並有背景、拍攝時間與相紙要求。學生證、身分證或他國簽證直接核對收件單位。', 'Is “two-inch photo” enough when ordering an ID photo?', 'Tell the shop what it is for. Taiwan’s passport photo is 35 mm wide by 45 mm high, with a head height of 32–36 mm and additional rules. Check the receiving agency for other IDs and visas.', ['passport']],
  ] },
  { id: 'convenience-print', icon: 'printer', answers: [
    ['臨時要印申請表或講義，超商怎麼印？', '先備好 PDF。到 7-ELEVEN ibon 或全家 FamiPort 的雲端列印服務上傳，取得列印碼後到機台取件。確認 A4 或 A3、黑白或彩色、頁數和份數。檔案上限與取件期限依上傳方式查各家說明。', 'How do I print a form or handout at a convenience store?', 'Prepare a PDF and use 7-ELEVEN ibon or FamilyMart FamiPort cloud printing. Take the code to the kiosk and confirm paper size, color, page count and copies. Check provider limits and pickup deadlines for your upload method.', ['ibon', 'family']],
    ['同樣是 4×6，文件 PDF 和相片要選哪個？', '要用 4×6 相片模式時，先照服務要求準備支援的圖片檔，再看裁切預覽。一般文件選文件列印。7-ELEVEN 的文件服務也列有 4×6 明信片等選項，下單前核對品項與紙材。', 'Should I choose document printing or 4×6 photo printing?', 'For a 4×6 photo, prepare an accepted image format and check cropping in the photo workflow. Use document printing for PDFs and check which stock is offered for 4×6 cards.', ['ibon', 'family'], 'photos'],
    ['印出來變小、有白邊，或者尺寸對不上怎麼辦？', '先核對 PDF 頁面和選用紙張是否同尺寸。印尺規或樣板要確認有沒有 100% 選項，印一張量尺試印。若機台固定縮放或不能印到紙邊，可改到能指定比例的影印店，或用較大的紙印完再裁。', 'Why is my print smaller or bordered?', 'Check the PDF page size and selected paper. For a scale drawing, test a 100% print and measure it. If the kiosk forces scaling or has margins, use a shop that can specify scale, or print on a larger sheet and trim.', [], 'print-scale'],
  ] },
  { id: 'copy-shop', icon: 'pages', answers: [
    ['影印店怎麼交代雙面、翻頁方向和份數？', '例如「A4 直式，黑白，雙面長邊翻頁，20 份，左上角釘」。像直式書本從左邊翻，選長邊；像直式月曆往上翻，選短邊。橫式先看要翻哪一側，再試印兩頁。報價時問清楚按面、按張或按份。', 'How do I specify duplex printing and copies to a copy shop?', 'For example: A4 portrait, black and white, flip on long edge, 20 copies, top-left staple. In portrait, long-edge flip reads like a book and short-edge flip like a calendar. Test two pages and ask how the job is priced.', ['duplex', 'library']],
    ['要印論文、講義或作品集，先給影印店哪些資料？', '告知成品尺寸、頁數、份數、彩色頁、單雙面、紙材、裝訂方式和交件日。論文另核對系所的封面、書背、簽名頁和紙本份數。厚本要試翻一份，確認書背旁的字讀得到。', 'What should I send the shop for a thesis, handout or portfolio?', 'Specify finished size, page count, copies, color pages, simplex or duplex, paper, binding and deadline. For a thesis, check departmental rules for covers, spine, signed pages and copies. Review a bound sample if possible.', ['thesis', 'binding'], 'booklet'],
    ['掃描合約或表單，怎麼兼顧清楚與檔案大小？', '從灰階或彩色約 300 dpi 試掃一頁，放大檢查小字、印章和筆跡，再試整份文件與上傳上限。印章顏色有用途時保留彩色。需要能搜尋文字時，另外做 OCR（文字辨識）並抽查姓名和數字。', 'How can I scan a form without creating a huge file?', 'Start with a one-page scan at around 300 dpi and inspect fine text, stamps and handwriting. Keep color if it carries information and check the full file against the upload limit. If you use OCR, verify names and numbers.', ['family']],
  ] },
  { id: 'printer-handoff', icon: 'package', answers: [
    ['名片、DM、貼紙用 Canva 或 Word 做好，可以直接送印嗎？', '先跟印刷廠要該商品的完稿規格或公版。可以交 PDF 時，依店家要求設定頁面尺寸、出血、色彩和字型，再開啟匯出的檔案核對。若店家只收指定格式或版本，製作前就先確認。', 'Can I send a Canva or Word file straight to a print vendor?', 'Ask for the product template and accepted formats. If PDF is accepted, follow the vendor’s page size, bleed, color and font instructions and reopen the exported file for inspection.', ['gainhow', 'apple'], 'print-pdf'],
    ['出血一定是 3 mm？貼紙的刀模要怎麼交？', '依商品規格。台灣業者各品項可能要求每邊 1、2 或 3 mm。做貼紙或特殊形狀時，先問刀模線要獨立圖層還是另一份檔，並把背景延伸出刀模，留住重要文字的安全距離。', 'Does bleed always have to be 3 mm? How do I supply a dieline?', 'Follow the product specification. Local vendors use different bleed amounts by product. For shaped stickers, ask how to deliver the cut path, extend the background and keep important text inside the safe area.', ['gainhow', 'large'], 'bleed'],
    ['「校稿」會幫我改錯字嗎？合版、打樣怎麼選？', '先問校稿涵蓋哪些項目。合版是把多個案子的稿件排在同一版印製，檔案檢查通常有範圍。回簽前自己核對姓名、日期、電話、QR Code、正反面和裁切。如有品牌色或紙色要求，詢問打樣及量產的色差條件。', 'Will proofing fix typos? What about gang printing and color proofs?', 'Ask what preflight includes. Gang-run printing combines jobs on one plate. Proofread names, dates, numbers, QR codes, sides and trim before approval. For critical color, ask about proofs and variation in the final run.', ['gang', 'apple']],
    ['第一次詢價，要提供哪些資訊？', '例如「A5 雙面彩色活動 DM，148 × 210 mm，300 張，希望週五取件」。請店家補報可選紙材、是否要折線或上膜、打樣費、交期和交貨方式。送件時加上檔名版本，避免錯印舊檔。', 'What should I include when requesting a quote?', 'For example: 300 A5 flyers, 148 × 210 mm, color both sides, pickup Friday. Ask about stock, folding, lamination, proof fees and delivery. Identify the final file version.', ['gainhow', 'stock']],
  ] },
  { id: 'paper-and-posters', icon: 'poster', answers: [
    ['「磅數」就是厚度嗎？道林、銅版怎麼挑？', '比較紙張時可先問基重 g/m²（每平方公尺幾克）與實際厚度，同基重也可能手感不同。要書寫的表單可先試道林紙，彩色照片多的型錄可試銅版紙，名片或邀請卡則可請店家給紙樣比較挺度。', 'Does paper weight tell me thickness? Which stock should I choose?', 'Ask for basis weight in g/m² and thickness. Stocks with the same basis weight may feel different. Try uncoated paper for writing, coated stock for photo-heavy catalogs, and samples for cards.', ['stock']],
    ['A1 海報、布條或展場看板都要做 300 DPI 嗎？', '先說明成品長寬、觀賞距離、材質和安裝方式。大圖店可能接受較低的成品 PPI，或要求縮尺製稿。若用 1:4 製稿，放大到成品後有效 PPI 會變為四分之一，例如檔內 400 PPI 到成品是 100 PPI。', 'Do posters and banners all need 300 DPI?', 'Tell the vendor the finished dimensions, viewing distance, material and installation. Some vendors accept lower effective PPI or scaled layouts. Enlarging a 1:4 layout divides effective PPI by four, so 400 PPI becomes 100 PPI.', ['large'], 'dpi'],
    ['戶外貼紙、展架、海報要怎麼交代加工？', '說明張貼位置、預計用多久、要不要上膜、割字或裱板。請店家確認含加工的成品尺寸，以及孔洞、底座遮擋區或包邊要留多少，拿到公版後再放文字與圖片。', 'What finishing details should I give for outdoor stickers or displays?', 'Describe installation, expected lifespan, lamination, cutting and mounting. Confirm the finished size and any grommet, stand or wrap allowance before placing important content.', ['large']],
  ] },
];

export const sceneSources = sources;
