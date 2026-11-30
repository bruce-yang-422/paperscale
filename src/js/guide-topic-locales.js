const topics = {
  'zh-Hans': {
    descriptions: ['认识 A4、B5 和台湾开数。', '选相纸规格，避免裁掉重要画面。', '换算成品尺寸和所需像素。', '分辨矢量、位图和常见后缀。', '查找打印、画质和实物尺寸问题。'],
    formats: '文件格式',
    body: ['A3（297 × 420 mm）的长边对半裁切可得到两张 A4（210 × 297 mm）。同号 B 系列通常更大，C 系列信封可装对应 A 纸。', '台湾菊版 G 和四六版 K 使用不同的原纸。G8 为 222 × 317 mm，8K 为 273 × 393 mm。购纸前核对尺寸。', '想保留 4:3 全图，可选 4D（约 4.5 × 6 英寸）。选 4R（4 × 6 英寸）时，满版会裁切，可在预览选保留全图或留白边。', '像素数 = 毫米 ÷ 25.4 × DPI，宽和高分别计算，再四舍五入。'],
    faq: [['A4 和 Letter 可以互换吗？', 'A4 较窄、较高，请核对打印预览的纸张和页边距。'], ['A4 不折叠要用什么信封？', '通常用 C4。厚文件还需核对信封内尺寸。'], ['修改 DPI 会更清楚吗？', '只改标记不会增加细节，请看原始像素和成品尺寸。'], ['为什么实物尺寸要校准？', '用 85.6 mm 银行卡长边或 210 mm A4 短边比对，更换屏幕或缩放后再检查。'], ['实际纸张和网站有差异怎么办？', '以供应商成品尺寸为准，并核对出血。']]
  },
  id: {
    descriptions: ['Kenali A4, B5 dan ukuran Taiwan.', 'Pilih kertas foto tanpa kehilangan bagian penting.', 'Hitung ukuran cetak dan kebutuhan piksel.', 'Bedakan vektor, raster dan ekstensi berkas.', 'Cari jawaban tentang cetak, kualitas dan ukuran asli.'],
    formats: 'Format berkas',
    body: ['Potong sisi panjang A3 (297 × 420 mm) menjadi dua untuk mendapatkan dua A4 (210 × 297 mm). Seri B bernomor sama lebih besar, sedangkan amplop seri C memuat kertas seri A yang sesuai.', 'Format G dan K Taiwan memakai lembar induk berbeda. G8 berukuran 222 × 317 mm, sedangkan 8K 273 × 393 mm. Periksa ukurannya sebelum membeli.', 'Untuk mempertahankan foto 4:3, pilih 4D (sekitar 4,5 × 6 inci). Pada 4R (4 × 6 inci), pilih opsi muat utuh atau beri bingkai agar tidak terpotong.', 'Piksel yang dibutuhkan = milimeter ÷ 25,4 × DPI. Hitung lebar dan tinggi secara terpisah, lalu bulatkan.'],
    faq: [['Apakah A4 bisa diganti Letter?', 'A4 lebih sempit dan tinggi. Periksa ukuran dan margin pada pratinjau.'], ['Amplop apa untuk A4 tanpa dilipat?', 'Biasanya C4. Periksa ruang dalamnya untuk dokumen tebal.'], ['Apakah mengganti DPI menambah detail?', 'Tidak. Periksa jumlah piksel asli dan ukuran cetak akhir.'], ['Mengapa ukuran asli perlu dikalibrasi?', 'Cocokkan garis dengan kartu 85,6 mm atau sisi pendek A4 210 mm. Ulangi setelah berpindah layar atau mengubah zoom.'], ['Bagaimana jika ukuran kertas berbeda?', 'Gunakan ukuran akhir dari pemasok dan pastikan kebutuhan bleed.']]
  },
  vi: {
    descriptions: ['Tìm hiểu A4, B5 và khổ giấy Đài Loan.', 'Chọn khổ ảnh để tránh cắt phần quan trọng.', 'Tính cỡ in và số pixel cần thiết.', 'Phân biệt ảnh vector, raster và định dạng tệp.', 'Tìm nhanh câu trả lời về in, chất lượng và kích thước thật.'],
    formats: 'Định dạng tệp',
    body: ['Chia đôi cạnh dài của A3 (297 × 420 mm) sẽ được hai tờ A4 (210 × 297 mm). Khổ B cùng số lớn hơn khổ A, còn phong bì C vừa với khổ A tương ứng.', 'Khổ G và K của Đài Loan dùng hai cỡ giấy gốc khác nhau. G8 là 222 × 317 mm, còn 8K là 273 × 393 mm. Hãy kiểm tra trước khi mua.', 'Để giữ trọn ảnh 4:3, chọn 4D (khoảng 4,5 × 6 inch). Với 4R (4 × 6 inch), chọn giữ toàn ảnh hoặc chừa viền trong phần xem trước.', 'Số pixel cần = milimét ÷ 25,4 × DPI. Tính riêng chiều rộng và chiều cao rồi làm tròn.'],
    faq: [['Có thể thay A4 bằng Letter không?', 'A4 hẹp và cao hơn. Kiểm tra khổ giấy và lề trước khi in.'], ['Phong bì nào vừa A4 không gấp?', 'Thường là C4. Kiểm tra kích thước bên trong nếu tài liệu dày.'], ['Đổi DPI có làm ảnh rõ hơn không?', 'Chỉ đổi thông số không thêm chi tiết. Hãy kiểm tra pixel gốc và cỡ in.'], ['Vì sao cần hiệu chuẩn kích thước thật?', 'So vạch với thẻ 85,6 mm hoặc cạnh ngắn A4 210 mm. Kiểm tra lại khi đổi màn hình hoặc mức thu phóng.'], ['Giấy thực tế khác số liệu thì sao?', 'Dùng kích thước thành phẩm của nhà cung cấp và xác nhận phần tràn lề.']]
  },
  th: {
    descriptions: ['ทำความรู้จัก A4, B5 และขนาดกระดาษไต้หวัน', 'เลือกขนาดภาพและดูส่วนที่จะถูกตัด', 'คำนวณขนาดพิมพ์และจำนวนพิกเซล', 'รู้จักภาพเวกเตอร์ แรสเตอร์ และนามสกุลไฟล์', 'คำตอบเรื่องขนาดจริง งานพิมพ์ และคุณภาพภาพ'],
    formats: 'รูปแบบไฟล์',
    body: ['แบ่งด้านยาวของ A3 (297 × 420 มม.) ครึ่งหนึ่ง จะได้ A4 สองแผ่น (210 × 297 มม.) กระดาษชุด B เบอร์เดียวกันใหญ่กว่า A และซองชุด C ใส่กระดาษ A เบอร์ตรงกันได้', 'ชุด G และ K ของไต้หวันใช้กระดาษตั้งต้นคนละขนาด G8 คือ 222 × 317 มม. ส่วน 8K คือ 273 × 393 มม. ตรวจขนาดก่อนซื้อ', 'ถ้าต้องการเก็บภาพ 4:3 ครบ ให้เลือก 4D (ประมาณ 4.5 × 6 นิ้ว) หากเลือก 4R (4 × 6 นิ้ว) ให้เลือกแสดงทั้งภาพหรือเว้นขอบในหน้าตัวอย่าง', 'พิกเซลที่ต้องใช้ = มิลลิเมตร ÷ 25.4 × DPI คำนวณความกว้างและความสูงแยกกันแล้วปัดเศษ'],
    faq: [['ใช้ Letter แทน A4 ได้ไหม?', 'A4 แคบและสูงกว่า ตรวจขนาดกระดาษและระยะขอบในหน้าตัวอย่าง'], ['ใช้ซองอะไรใส่ A4 โดยไม่พับ?', 'โดยทั่วไปใช้ C4 ถ้าเอกสารหนา ให้ตรวจขนาดด้านในซอง'], ['เปลี่ยน DPI แล้วภาพชัดขึ้นไหม?', 'เปลี่ยนค่าอย่างเดียวไม่เพิ่มรายละเอียด ตรวจพิกเซลต้นฉบับและขนาดพิมพ์'], ['ทำไมต้องปรับเทียบขนาดจริง?', 'เทียบกับบัตรด้านยาว 85.6 มม. หรือ A4 ด้านสั้น 210 มม. แล้วตรวจใหม่เมื่อเปลี่ยนจอหรือซูม'], ['ถ้ากระดาษจริงมีขนาดต่างกัน?', 'ใช้ขนาดสำเร็จของผู้ขายและตรวจระยะตัดตกกับโรงพิมพ์']]
  },
  ja: {
    descriptions: ['A4、B5、台湾の用紙規格を確認。', '写真サイズを選び、切れる部分を確認。', '印刷サイズと必要な画素数を計算。', 'ベクター、ラスター、拡張子の違い。', '印刷、画質、実寸表示の疑問を解決。'],
    formats: 'ファイル形式',
    body: ['A3（297 × 420 mm）の長辺を半分にすると、A4（210 × 297 mm）が2枚取れます。同じ番号の ISO B 判は A 判より大きく、C 判封筒には対応する A 判の用紙が入ります。', '台湾の G 判と K 判は原紙サイズが異なります。G8 は 222 × 317 mm、8K は 273 × 393 mm です。購入前に実寸を確認しましょう。', '4:3 の写真全体を残すなら、約 4.5 × 6 インチの 4D が選択肢です。4R（4 × 6 インチ）なら、プレビューで全体表示または余白ありを選びます。', '必要な画素数 = ミリメートル ÷ 25.4 × DPI。縦横を別々に計算し、四捨五入します。'],
    faq: [['A4 と Letter は入れ替えられますか？', 'A4 は幅が狭く、高さがあります。印刷プレビューで用紙と余白を確認してください。'], ['A4 を折らずに入れる封筒は？', '通常は C4 です。厚い書類は封筒の内寸を確認してください。'], ['DPI を変えると画質は上がりますか？', '値だけ変えても細部は増えません。元画像の画素数と仕上がり寸法を確認します。'], ['実寸表示に補正が必要なのはなぜ？', 'カードの長辺 85.6 mm または A4 の短辺 210 mm と照合します。画面やズームを変えたら再確認してください。'], ['購入した紙のサイズが異なる場合は？', '購入先の仕上がり寸法に従い、塗り足しの条件も確認します。']]
  },
  ko: {
    descriptions: ['A4, B5와 대만 용지 규격을 알아봅니다.', '사진 규격을 고르고 잘리는 부분을 확인합니다.', '인쇄 크기와 필요한 픽셀 수를 계산합니다.', '벡터, 래스터와 확장자를 구분합니다.', '인쇄, 화질과 실제 크기 질문을 확인합니다.'],
    formats: '파일 형식',
    body: ['A3(297 × 420 mm)의 긴 변을 반으로 나누면 A4(210 × 297 mm) 두 장이 됩니다. 같은 번호의 ISO B 용지는 A보다 크고, C 규격 봉투에는 같은 번호의 A 용지가 들어갑니다.', '대만 G와 K 규격은 원지 크기가 다릅니다. G8은 222 × 317 mm, 8K는 273 × 393 mm입니다. 구매 전에 크기를 확인하세요.', '4:3 사진 전체를 담으려면 4D(약 4.5 × 6인치)를 선택하세요. 4R(4 × 6인치)에서는 미리 보기의 전체 맞춤 또는 여백 옵션을 선택하세요.', '필요한 픽셀 = 밀리미터 ÷ 25.4 × DPI. 너비와 높이를 따로 계산해 반올림하세요.'],
    faq: [['A4 대신 Letter를 써도 되나요?', 'A4는 폭이 좁고 높이가 큽니다. 인쇄 미리 보기에서 용지와 여백을 확인하세요.'], ['A4를 접지 않고 넣을 봉투는?', '보통 C4입니다. 문서가 두꺼우면 봉투 내부 크기를 확인하세요.'], ['DPI를 바꾸면 더 선명해지나요?', '표시값만 바꿔도 세부 정보는 늘지 않습니다. 원본 픽셀과 인쇄 크기를 확인하세요.'], ['실제 크기 보정이 필요한 이유는?', '카드 긴 변 85.6 mm 또는 A4 짧은 변 210 mm로 맞추세요. 화면이나 확대율을 바꾼 뒤 다시 확인하세요.'], ['실제 용지 크기가 다르면 어떻게 하나요?', '공급처의 완성 크기를 사용하고 재단 여백도 확인하세요.']]
  }
};

export const guideTopicCopy = language => topics[language];
