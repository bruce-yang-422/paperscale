const keys = ['lab', 'reverseFormula', 'width', 'height', 'printWidth', 'effective', 'labNote',
  'title', 'answer', 'terms', 'labelQuestion', 'labelAnswer', 'labelExample', 'example', 'metric', 'photoshop', 'source'];

const translations = {
  'zh-Hans': [
    '同一张图能印多大？', '将像素宽、高分别除以 300，得到 300 PPI 时的英寸尺寸。换算成厘米再乘以 2.54。',
    '图像宽度（px）', '图像高度（px）', '成品宽度（cm）', '该宽度下的有效分辨率',
    '800 × 600 px 在 300 PPI 时约可印 6.77 × 5.08 cm。印得更大，有效 PPI 就会下降。计算假设不裁切、不拉伸。',
    '印刷厂说的“300 DPI”是什么意思？', '成品宽、高换成英寸后各乘以 300，就能算出需要的像素。只改 300 DPI 标记不会增加像素。',
    'PPI 是图像每英寸的像素数，DPI 是打印机每英寸的墨点数。连同成品尺寸一起看，才能判断图像实际有多少像素可用。',
    '为什么软件常写 DPI？', '送印或软件界面常用 DPI 称呼图像印刷分辨率。像素数除以成品英寸算出的是 PPI，打印机打点密度才是设备的 DPI。',
    '1200 px 印成 4 英寸宽是 300 PPI。打印机是 1200 DPI，也不会增加原图的像素。',
    '4 × 6 英寸成品在 300 PPI 时约需要 1200 × 1800 px。需裁切时，以留下的像素为准。',
    '10 cm 宽在 300 PPI 时约需要 1181 px。800 px 印成 10 cm 宽约为 203 PPI。',
    'Photoshop 取消“重新采样”后输入成品尺寸，或在 InDesign 链接面板查看有效 PPI。向印刷厂确认成品尺寸、最低分辨率和出血。',
    'Adobe 打印机分辨率'
  ],
  id: [
    'Seberapa besar gambar bisa dicetak?', 'Bagi lebar dan tinggi piksel dengan 300 untuk ukuran dalam inci. Kalikan hasilnya dengan 2,54 untuk sentimeter.',
    'Lebar gambar (px)', 'Tinggi gambar (px)', 'Lebar cetak (cm)', 'Resolusi efektif pada lebar tersebut',
    '800 × 600 px pada 300 PPI menghasilkan sekitar 6,77 × 5,08 cm. Cetakan lebih besar menurunkan PPI efektif. Perhitungan ini tidak memotong atau meregangkan gambar.',
    'Apa maksud “300 DPI” dari percetakan?', 'Ubah kedua sisi ukuran akhir ke inci, lalu kalikan masing-masing dengan 300. Mengubah label DPI saja tidak menambah piksel.',
    'PPI adalah piksel per inci pada gambar. DPI adalah titik per inci pada printer. Percetakan biasanya meminta 300 PPI pada ukuran akhir.',
    'Mengapa aplikasi sering menulis DPI?', 'DPI sering dipakai untuk menyebut resolusi cetak gambar. Jika dihitung dari piksel dan ukuran akhir, satuannya PPI.',
    'Gambar selebar 1.200 px yang dicetak 4 inci menghasilkan 300 PPI. Printer 1.200 DPI tidak menambah piksel asli.',
    'Cetakan 4 × 6 inci memerlukan sekitar 1.200 × 1.800 px pada 300 PPI. Jika dipotong, ukur piksel yang tersisa.',
    'Cetak selebar 10 cm pada 300 PPI membutuhkan sekitar 1.181 px. Gambar 800 px pada lebar itu menghasilkan sekitar 203 PPI.',
    'Nonaktifkan Resample di Photoshop atau lihat Effective PPI di panel Links InDesign. Konfirmasikan ukuran akhir, resolusi dan bleed ke percetakan.',
    'Resolusi printer Adobe'
  ],
  vi: [
    'Cùng một ảnh có thể in lớn đến đâu?', 'Chia chiều rộng và chiều cao theo pixel cho 300 để ra kích thước theo inch. Nhân tiếp với 2,54 để đổi sang cm.',
    'Chiều rộng ảnh (px)', 'Chiều cao ảnh (px)', 'Chiều rộng bản in (cm)', 'Độ phân giải hiệu dụng ở chiều rộng này',
    'Ảnh 800 × 600 px ở 300 PPI in được khoảng 6,77 × 5,08 cm. In lớn hơn làm giảm PPI hiệu dụng. Phép tính giữ nguyên tỷ lệ và toàn bộ ảnh.',
    'Nhà in yêu cầu “300 DPI” nghĩa là gì?', 'Đổi chiều rộng và chiều cao thành inch rồi nhân mỗi số với 300. Chỉ đổi thông số DPI không làm tăng số pixel.',
    'PPI là số pixel ảnh trên mỗi inch. DPI là số chấm máy in tạo ra trên mỗi inch. Nhà in thường muốn ảnh đạt 300 PPI ở kích thước thành phẩm.',
    'Vì sao phần mềm thường ghi DPI?', 'DPI thường được dùng để nói về độ phân giải ảnh khi in. Khi tính từ pixel và kích thước thành phẩm, đơn vị đúng là PPI.',
    'Ảnh rộng 1.200 px in rộng 4 inch đạt 300 PPI. Máy in 1.200 DPI không tăng pixel của ảnh gốc.',
    'Bản in 4 × 6 inch ở 300 PPI cần khoảng 1.200 × 1.800 px. Nếu cắt ảnh, hãy kiểm tra số pixel còn lại.',
    'Bản in rộng 10 cm ở 300 PPI cần khoảng 1.181 px. Ảnh rộng 800 px ở cỡ này chỉ đạt khoảng 203 PPI.',
    'Tắt Resample trong Photoshop hoặc kiểm tra Effective PPI ở bảng Links của InDesign. Xác nhận kích thước, độ phân giải và phần tràn lề với nhà in.',
    'Độ phân giải máy in theo Adobe'
  ],
  th: [
    'ภาพเดียวกันพิมพ์ได้ใหญ่แค่ไหน?', 'หารความกว้างและความสูงหน่วยพิกเซลด้วย 300 เพื่อได้ขนาดนิ้ว แล้วคูณ 2.54 เพื่อแปลงเป็นเซนติเมตร',
    'ความกว้างภาพ (px)', 'ความสูงภาพ (px)', 'ความกว้างงานพิมพ์ (ซม.)', 'ความละเอียดจริงที่ความกว้างนี้',
    'ภาพ 800 × 600 px ที่ 300 PPI พิมพ์ได้ประมาณ 6.77 × 5.08 ซม. ยิ่งพิมพ์ใหญ่ PPI ยิ่งลดลง โดยคำนวณแบบไม่ครอปและไม่ยืดภาพ',
    'โรงพิมพ์ขอ “300 DPI” หมายถึงอะไร?', 'แปลงความกว้างและสูงเป็นนิ้วแล้วคูณ 300 ทีละด้าน การเปลี่ยนค่า DPI อย่างเดียวไม่เพิ่มพิกเซล',
    'PPI คือพิกเซลภาพต่อนิ้ว ส่วน DPI คือจุดที่เครื่องพิมพ์สร้างต่อนิ้ว โรงพิมพ์มักต้องการ 300 PPI ที่ขนาดงานจริง',
    'ทำไมโปรแกรมมักใช้คำว่า DPI?', 'หลายโปรแกรมใช้ DPI เรียกความละเอียดภาพสำหรับพิมพ์ ถ้าคำนวณจากพิกเซลและขนาดจริง ค่านั้นคือ PPI',
    'ภาพกว้าง 1,200 px พิมพ์กว้าง 4 นิ้ว ได้ 300 PPI เครื่องพิมพ์ 1,200 DPI ไม่เพิ่มพิกเซลต้นฉบับ',
    'งานพิมพ์ 4 × 6 นิ้วที่ 300 PPI ต้องใช้ประมาณ 1,200 × 1,800 px หากครอป ให้ตรวจจำนวนพิกเซลที่เหลือ',
    'งานกว้าง 10 ซม. ที่ 300 PPI ต้องใช้ประมาณ 1,181 px ภาพ 800 px ที่ขนาดนี้ได้ประมาณ 203 PPI',
    'ปิด Resample ใน Photoshop หรือดู Effective PPI ในแผง Links ของ InDesign แล้วตรวจขนาดจริง ความละเอียด และระยะตัดตกกับโรงพิมพ์',
    'ความละเอียดเครื่องพิมพ์ของ Adobe'
  ],
  ja: [
    '同じ画像をどこまで大きく印刷できる？', '縦横のピクセル数をそれぞれ300で割るとインチになります。センチにするには2.54を掛けます。',
    '画像の幅（px）', '画像の高さ（px）', '印刷する幅（cm）', '指定幅での実効解像度',
    '800 × 600 px の画像は 300 PPI で約 6.77 × 5.08 cm です。大きく印刷すると実効 PPI は下がります。切り抜きや変形をしない前提です。',
    '印刷会社の「300 DPI」とは？', '仕上がりの縦横をインチに変換し、それぞれに300を掛けます。設定値だけ変えてもピクセル数は増えません。',
    'PPI は画像の1インチあたりのピクセル数、DPI はプリンターの1インチあたりのドット数です。入稿では仕上がりサイズでの 300 PPI を指すことがよくあります。',
    'ソフトでも DPI と表示されるのはなぜ？', '画像の印刷解像度を DPI と呼ぶことがあります。画像のピクセル数と仕上がり寸法から計算する値は PPI です。',
    '幅 1,200 px を 4 インチで印刷すると 300 PPI です。プリンターが 1,200 DPI でも原画像のピクセルは増えません。',
    '4 × 6 インチを 300 PPI で印刷するには約 1,200 × 1,800 px が必要です。切り抜く場合は残るピクセルを確認します。',
    '幅 10 cm を 300 PPI で印刷するには約 1,181 px 必要です。800 px では約 203 PPI になります。',
    'Photoshop では再サンプルを外し、InDesign ではリンクパネルの実効 PPI を確認します。仕上がり寸法、最低解像度、塗り足しは印刷会社に確認してください。',
    'Adobe のプリンター解像度解説'
  ],
  ko: [
    '같은 이미지를 얼마나 크게 인쇄할 수 있나요?', '가로와 세로 픽셀을 각각 300으로 나누면 인치가 됩니다. 센티미터로 바꾸려면 2.54를 곱하세요.',
    '이미지 너비(px)', '이미지 높이(px)', '인쇄 너비(cm)', '지정 너비에서의 유효 해상도',
    '800 × 600 px 이미지는 300 PPI에서 약 6.77 × 5.08 cm로 인쇄됩니다. 더 크게 인쇄하면 유효 PPI가 낮아집니다. 자르거나 늘리지 않는 조건입니다.',
    '인쇄소가 말하는 “300 DPI”란?', '완성 크기의 가로와 세로를 인치로 바꾼 뒤 각각 300을 곱하세요. DPI 표기만 바꿔도 픽셀이 늘어나지는 않습니다.',
    'PPI는 1인치당 이미지 픽셀 수이고 DPI는 1인치당 프린터 점 수입니다. 인쇄소는 보통 완성 크기에서 300 PPI를 요구합니다.',
    '프로그램에는 왜 DPI라고 표시되나요?', '이미지 인쇄 해상도를 관행적으로 DPI라고 부르기도 합니다. 픽셀 수와 완성 크기로 계산하는 값은 PPI입니다.',
    '너비 1,200 px를 4인치로 인쇄하면 300 PPI입니다. 프린터가 1,200 DPI여도 원본 픽셀은 늘지 않습니다.',
    '4 × 6인치 인쇄물을 300 PPI로 만들려면 약 1,200 × 1,800 px가 필요합니다. 자를 경우 남은 픽셀을 확인하세요.',
    '너비 10 cm에서 300 PPI를 내려면 약 1,181 px가 필요합니다. 800 px로 인쇄하면 약 203 PPI입니다.',
    'Photoshop에서 리샘플을 끄거나 InDesign의 링크 패널에서 유효 PPI를 확인하세요. 완성 크기, 최소 해상도, 재단 여백은 인쇄소에 확인하세요.',
    'Adobe 프린터 해상도 안내'
  ]
};

export const dpiCopy = language => translations[language]
  ? Object.fromEntries(keys.map((key, index) => [key, translations[language][index]])) : null;

const mythTranslations = {
  'zh-Hans': [
    ['72 DPI 的图能印吗？', '可以。看成品尺寸下的有效 PPI 是否足够。'],
    ['网页图片一定要设 72 DPI 吗？', '一般网页显示取决于像素尺寸、排版和设备缩放。'],
    ['放大像素数能找回细节吗？', '重新采样会估算新像素，无法保证找回原图没有的细节。'],
    ['版面上放大两倍会怎样？', '宽、高都放到 200% 时，有效 PPI 减半，例如 300 变成 150。']
  ],
  id: [
    ['Apakah gambar 72 DPI bisa dicetak?', 'Bisa, jika PPI efektif pada ukuran akhir mencukupi.'],
    ['Apakah gambar web harus 72 DPI?', 'Tampilan web umumnya bergantung pada piksel, tata letak dan skala perangkat.'],
    ['Apakah memperbesar gambar mengembalikan detail?', 'Resampling menambahkan piksel perkiraan dan tidak menjamin detail asli kembali.'],
    ['Apa akibat memperbesar ke 200%?', 'Jika kedua sisi menjadi dua kali lipat, PPI efektif turun separuh, dari 300 ke 150.']
  ],
  vi: [
    ['Ảnh ghi 72 DPI có in được không?', 'Có, nếu PPI hiệu dụng ở kích thước in đủ cao.'],
    ['Ảnh web có cần đặt 72 DPI không?', 'Hiển thị web thường phụ thuộc pixel, bố cục và tỷ lệ thiết bị.'],
    ['Phóng to ảnh có khôi phục chi tiết không?', 'Lấy mẫu lại thêm pixel ước tính và không bảo đảm khôi phục chi tiết gốc.'],
    ['Phóng ảnh lên 200% thì sao?', 'Nếu cả hai chiều tăng gấp đôi, PPI hiệu dụng giảm một nửa, từ 300 còn 150.']
  ],
  th: [
    ['ภาพที่ระบุ 72 DPI พิมพ์ได้ไหม?', 'ได้ ถ้า PPI ที่ขนาดพิมพ์จริงเพียงพอ'],
    ['ภาพเว็บต้องตั้ง 72 DPI หรือไม่?', 'การแสดงผลบนเว็บขึ้นอยู่กับพิกเซล การจัดหน้า และสเกลอุปกรณ์'],
    ['ขยายภาพแล้วรายละเอียดจะกลับมาไหม?', 'การสุ่มตัวอย่างใหม่เพิ่มพิกเซลที่คาดคะเน ไม่รับประกันว่าจะได้รายละเอียดเดิม'],
    ['ขยายภาพเป็น 200% จะเกิดอะไรขึ้น?', 'ถ้าขยายทั้งสองด้านเป็นสองเท่า PPI จริงจะลดครึ่งหนึ่ง เช่น 300 เหลือ 150']
  ],
  ja: [
    ['72 DPI の画像でも印刷できますか？', '仕上がりサイズで実効 PPI が十分なら印刷できます。'],
    ['ウェブ画像は 72 DPI にすべきですか？', 'ウェブ表示は通常、画素数、レイアウト、端末の拡大率で決まります。'],
    ['拡大すれば細部は元に戻りますか？', '再サンプルでは推定画素が追加されます。元の細部が復元されるとは限りません。'],
    ['200% に配置するとどうなりますか？', '縦横を2倍にすると実効 PPI は半分になり、300 は 150 になります。']
  ],
  ko: [
    ['72 DPI 이미지도 인쇄할 수 있나요?', '완성 크기에서 유효 PPI가 충분하면 가능합니다.'],
    ['웹 이미지는 72 DPI여야 하나요?', '웹 표시는 보통 픽셀 크기, 배치와 기기 확대율에 따라 달라집니다.'],
    ['확대하면 세부 정보가 살아나나요?', '리샘플링으로 추가되는 픽셀은 추정값입니다. 원본에 없던 정보가 복원된다는 보장은 없습니다.'],
    ['배치에서 200%로 확대하면 어떻게 되나요?', '가로와 세로가 두 배가 되면 유효 PPI가 절반으로 줄어 300에서 150이 됩니다.']
  ]
};
export const dpiMyths = language => mythTranslations[language];
