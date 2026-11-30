import { $, $$, state, selected, fmt } from './model.js';

const labels = {
  'zh-Hant': ['1:1 實體尺寸', '關閉', '用信用卡長邊或尺比對校準線，調到 85.6 mm 後儲存。', '調整比例', '儲存校準', '螢幕回報解析度（估算）', '已套用校準', '預覽比例，尚未校準'],
  'zh-Hans': ['1:1 实物尺寸', '关闭', '用银行卡长边或尺比对校准线，调到 85.6 mm 后保存。', '调整比例', '保存校准', '屏幕报告的分辨率（估算）', '已应用校准', '预览比例，尚未校准'],
  en: ['1:1 actual size', 'Close', 'Match the line to the long edge of a credit card or 85.6 mm on a ruler, then save.', 'Adjust scale', 'Save calibration', 'Reported screen resolution (estimate)', 'Calibration applied', 'Preview scale · not calibrated'],
  id: ['Ukuran asli 1:1', 'Tutup', 'Samakan garis dengan sisi panjang kartu kredit atau 85,6 mm pada penggaris, lalu simpan.', 'Atur skala', 'Simpan kalibrasi', 'Perkiraan resolusi layar', 'Kalibrasi diterapkan', 'Skala pratinjau · belum dikalibrasi'],
  vi: ['Kích thước thật 1:1', 'Đóng', 'Chỉnh vạch bằng cạnh dài thẻ tín dụng hoặc 85,6 mm trên thước rồi lưu.', 'Điều chỉnh tỷ lệ', 'Lưu hiệu chuẩn', 'Độ phân giải màn hình ước tính', 'Đã áp dụng hiệu chuẩn', 'Tỷ lệ xem trước · chưa hiệu chuẩn'],
  th: ['ขนาดจริง 1:1', 'ปิด', 'ปรับเส้นให้เท่าด้านยาวของบัตรเครดิตหรือ 85.6 มม. บนไม้บรรทัด แล้วบันทึก', 'ปรับสเกล', 'บันทึกการปรับเทียบ', 'ความละเอียดหน้าจอโดยประมาณ', 'ใช้ค่าที่ปรับเทียบแล้ว', 'สเกลตัวอย่าง · ยังไม่ปรับเทียบ'],
  ja: ['実寸表示 1:1', '閉じる', '線をクレジットカードの長辺、または定規の 85.6 mm に合わせて保存してください。', '倍率を調整', '補正値を保存', '画面解像度（推定）', '補正値を適用済み', 'プレビュー倍率・未補正'],
  ko: ['실제 크기 1:1', '닫기', '선을 신용카드의 긴 변이나 자의 85.6 mm에 맞춘 뒤 저장하세요.', '배율 조정', '보정 저장', '화면 해상도 추정값', '보정 적용됨', '미리보기 배율 · 보정 전']
};
const keys = ['actual', 'close', 'guide', 'adjust', 'save', 'resolution', 'calibrated', 'preview'];
const referenceLabels = {
  'zh-Hant': ['校準參照物', '信用卡長邊', 'A4 紙短邊', '將參照物的指定邊與校準線對齊，調整到等長後儲存。'],
  'zh-Hans': ['校准参照物', '银行卡长边', 'A4 纸短边', '将参照物的指定边与校准线对齐，调整到等长后保存。'],
  en: ['Calibration reference', 'Credit card long edge', 'A4 short edge', 'Adjust the line to match the chosen edge, then save.'],
  id: ['Acuan kalibrasi', 'Sisi panjang kartu kredit', 'Sisi pendek kertas A4', 'Samakan panjang garis dengan sisi yang dipilih, lalu simpan.'],
  vi: ['Vật mẫu hiệu chuẩn', 'Cạnh dài thẻ tín dụng', 'Cạnh ngắn giấy A4', 'Chỉnh vạch bằng chiều dài cạnh đã chọn rồi lưu.'],
  th: ['วัตถุอ้างอิง', 'ด้านยาวของบัตรเครดิต', 'ด้านสั้นของกระดาษ A4', 'ปรับเส้นให้ยาวเท่าด้านที่เลือก แล้วบันทึก'],
  ja: ['補正の基準', 'クレジットカードの長辺', 'A4 用紙の短辺', '選んだ辺と線の長さを合わせてから保存してください。'],
  ko: ['보정 기준', '신용카드의 긴 변', 'A4 용지의 짧은 변', '선을 선택한 변과 같은 길이로 맞춘 다음 저장하세요.']
};

function label(key) {
  const [reference, card, a4, guide] = referenceLabels[state.lang] || referenceLabels.en;
  const overrides = { reference, card: `${card} · ${fmt(85.6)} mm`, a4: `${a4} · 210 mm`, guide };
  return overrides[key] ?? (labels[state.lang] || labels.en)[keys.indexOf(key)];
}

export function translateDisplayTools() {
  $$('[data-display-text]').forEach(element => {
    element.textContent = label(element.dataset.displayText);
  });
}

function displayProfile() {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.round(screen.width * ratio);
  const height = Math.round(screen.height * ratio);
  const signature = [screen.width, screen.height, ratio, window.visualViewport?.scale || 1].join(':');
  return { width, height, signature };
}

const calibrations = new Map();
function savedScale(signature) {
  if (calibrations.has(signature)) return calibrations.get(signature);
  try {
    const value = Number(localStorage.getItem('paperscale-display:' + signature));
    if (value >= 1 && value <= 10) return value;
  } catch { /* Session calibration remains available. */ }
  return null;
}

export function initDisplayTools() {
  const dialog = $('#actualDialog');
  const slider = $('#displayScale');
  const reference = $('#displayReference');
  let signature;
  let calibrated = false;
  let watch;

  function updatePreview() {
    const paper = selected();
    const scale = Number(slider.value);
    const scaleLabel = `${fmt(scale)} px/mm`;
    $('#scaleValue').textContent = scaleLabel;
    slider.setAttribute('aria-valuetext', scaleLabel);
    $('#calibrationLine').style.width = `${Number(reference.value) * scale}px`;
    $('#actualPaperName').textContent = `${paper.name} · ${fmt(paper.width_mm)} × ${fmt(paper.height_mm)} mm`;
    $('#actualPaper').style.width = `${paper.width_mm * scale}px`;
    $('#actualPaper').style.height = `${paper.height_mm * scale}px`;
    $('#actualStatus').textContent = label(calibrated ? 'calibrated' : 'preview');
  }

  function refreshProfile() {
    const profile = displayProfile();
    if (profile.signature !== signature) {
      signature = profile.signature;
      const saved = savedScale(signature);
      slider.value = saved ?? 96 / 25.4;
      calibrated = saved !== null;
    }
    $('#displayInfo').textContent = `${label('resolution')} · ${profile.width} × ${profile.height} px`;
    updatePreview();
  }

  $('#actualOpen').addEventListener('click', () => {
    if (!state.data) return;
    signature = null;
    refreshProfile();
    dialog.showModal();
    clearInterval(watch);
    watch = setInterval(() => {
      if (displayProfile().signature !== signature) refreshProfile();
    }, 300);
  });
  slider.addEventListener('input', () => {
    calibrated = false;
    updatePreview();
  });
  reference.addEventListener('change', updatePreview);
  $('#saveCalibration').addEventListener('click', () => {
    if (displayProfile().signature !== signature) return refreshProfile();
    calibrations.set(signature, Number(slider.value));
    try { localStorage.setItem('paperscale-display:' + signature, slider.value); } catch { /* Keep session value. */ }
    calibrated = true;
    updatePreview();
  });
  dialog.addEventListener('close', () => clearInterval(watch));
}
