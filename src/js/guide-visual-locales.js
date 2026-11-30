const copy = {
  'zh-Hans': [
    ['A3 对半裁切可得两张 A4。', '沿虚线裁切', '420 mm 的长边对半裁开，每张宽 210 mm。', '核对另一边', '另一边仍是 297 mm。'],
    ['斜线区是 4:3 裁成 3:2 时会失去的画面。', '看斜线区', '无边框 4R 会裁掉框外部分。', '保留全图', '选择 4D，或在 4R 预览选择留白边。'],
    ['同一张图按 300 PPI 输出，宽高约为 72 PPI 时的四分之一。', '像素相同', '两张都是 800 × 600 px。', '比较印刷尺寸', '300 PPI 约为 6.77 × 5.08 cm。'],
    ['左侧是平滑矢量曲线，右侧是位图像素阶梯。', '矢量', '放大时可重新绘制路径。', '位图', '清晰度取决于原始像素。']
  ],
  id: [
    ['Membelah A3 menghasilkan dua A4.', 'Ikuti garis putus-putus', 'Sisi 420 mm dibagi dua menjadi 210 mm.', 'Periksa sisi lain', 'Sisi lainnya tetap 297 mm.'],
    ['Potongan 4:3 ke 3:2 membuang bagian bergaris.', 'Lihat arsiran', 'Cetak 4R tanpa bingkai memotong bagian di luar garis.', 'Pertahankan seluruh foto', 'Pilih 4D atau opsi muat utuh untuk 4R.'],
    ['Pada 300 PPI, sisi cetak kira-kira seperempat dari ukuran pada 72 PPI.', 'Piksel sama', 'Kedua gambar berukuran 800 × 600 px.', 'Bandingkan ukuran', 'Pada 300 PPI ukurannya sekitar 6,77 × 5,08 cm.'],
    ['Kurva vektor tetap halus, tepi raster dapat terlihat bertangga.', 'Vektor', 'Jalur bisa digambar ulang ketika diperbesar.', 'Raster', 'Ketajaman bergantung pada piksel asli.']
  ],
  vi: [
    ['Chia đôi A3 được hai tờ A4.', 'Theo đường đứt nét', 'Cạnh 420 mm chia đôi còn 210 mm.', 'Xem cạnh còn lại', 'Cạnh kia vẫn dài 297 mm.'],
    ['Vùng gạch chéo bị cắt khi đổi từ 4:3 sang 3:2.', 'Xem phần gạch chéo', 'In 4R tràn viền sẽ cắt phần ngoài khung.', 'Giữ toàn ảnh', 'Chọn 4D hoặc chế độ giữ toàn ảnh khi in 4R.'],
    ['Ở 300 PPI, mỗi chiều bản in khoảng một phần tư so với 72 PPI.', 'Số pixel như nhau', 'Cả hai đều là ảnh 800 × 600 px.', 'So sánh cỡ in', 'Ở 300 PPI, cỡ in khoảng 6,77 × 5,08 cm.'],
    ['Đường cong vector mượt, còn cạnh raster có thể lộ bậc pixel.', 'Vector', 'Đường nét được vẽ lại khi phóng to.', 'Raster', 'Độ rõ phụ thuộc vào pixel gốc.']
  ],
  th: [
    ['แบ่ง A3 ครึ่งหนึ่งได้ A4 สองแผ่น', 'ดูเส้นประ', 'แบ่งด้าน 420 มม. เป็นด้านละ 210 มม.', 'ตรวจอีกด้าน', 'อีกด้านยังยาว 297 มม.'],
    ['ส่วนลายเฉียงจะถูกตัดเมื่อเปลี่ยนจาก 4:3 เป็น 3:2', 'ดูส่วนลายเฉียง', 'พิมพ์ 4R แบบเต็มขอบจะตัดส่วนที่อยู่นอกกรอบ', 'เก็บภาพให้ครบ', 'เลือก 4D หรือเลือกให้แสดงทั้งภาพเมื่อพิมพ์ 4R'],
    ['ที่ 300 PPI แต่ละด้านยาวประมาณหนึ่งในสี่ของ 72 PPI', 'พิกเซลเท่ากัน', 'ทั้งสองภาพมีขนาด 800 × 600 px', 'เทียบขนาดพิมพ์', 'ที่ 300 PPI พิมพ์ได้ประมาณ 6.77 × 5.08 ซม.'],
    ['เวกเตอร์มีขอบโค้งเรียบ แต่แรสเตอร์อาจเห็นเป็นขั้นพิกเซล', 'เวกเตอร์', 'วาดเส้นใหม่ได้เมื่อขยาย', 'แรสเตอร์', 'ความคมชัดขึ้นอยู่กับพิกเซลต้นฉบับ']
  ],
  ja: [
    ['A3 を半分に切ると A4 が2枚できます。', '破線を見る', '420 mm の辺を半分にすると 210 mm になります。', 'もう一方の辺', '297 mm のままです。'],
    ['4:3 から 3:2 に切り抜くと、斜線部が削られます。', '斜線部を見る', '4R のフチなし印刷では枠の外が切れます。', '全体を残す', '4D を選ぶか、4R で全体が収まる設定にします。'],
    ['300 PPI の縦横は 72 PPI の約4分の1です。', '画素数は同じ', 'どちらも 800 × 600 px の画像です。', '印刷サイズを比較', '300 PPI では約 6.77 × 5.08 cm です。'],
    ['ベクターの曲線は滑らかで、ラスターの輪郭には画素が見える場合があります。', 'ベクター', '拡大時にパスを描き直せます。', 'ラスター', '鮮明さは元の画素数に依存します。']
  ],
  ko: [
    ['A3를 반으로 자르면 A4 두 장이 됩니다.', '점선을 보세요', '420 mm인 변을 반으로 나누면 210 mm입니다.', '다른 변 확인', '다른 변은 297 mm 그대로입니다.'],
    ['4:3을 3:2로 자르면 빗금 부분이 사라집니다.', '빗금 부분 확인', '4R 무테 인화는 틀 바깥을 자릅니다.', '전체 사진 유지', '4D를 선택하거나 4R에서 전체 맞춤을 선택하세요.'],
    ['300 PPI의 가로와 세로는 72 PPI일 때의 약 4분의 1입니다.', '픽셀은 동일', '두 그림 모두 800 × 600 px입니다.', '인쇄 크기 비교', '300 PPI에서는 약 6.77 × 5.08 cm입니다.'],
    ['벡터 곡선은 매끄럽고 래스터 가장자리는 계단처럼 보일 수 있습니다.', '벡터', '확대할 때 경로를 다시 그릴 수 있습니다.', '래스터', '선명도는 원본 픽셀에 좌우됩니다.']
  ]
};
export const visualCopy = language => copy[language];
