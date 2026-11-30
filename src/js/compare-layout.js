import { $, state } from './model.js';

const copy = {
  'zh-Hant': ['解鎖排列', '鎖定排列', '恢復排列', '拖曳可移動，雙擊紙張可移出比較。', '拖曳紙張或參照物，也可點選後調整角度。', '旋轉', '傾斜'],
  'zh-Hans': ['解锁排列', '锁定排列', '恢复排列', '拖动可移动，双击纸张可移出对比。', '拖动纸张或参照物，也可选中后调整角度。', '旋转', '倾斜'],
  en: ['Unlock layout', 'Lock layout', 'Reset layout', 'Drag to move. Double-click a sheet to remove it.', 'Drag a sheet or reference card, or select it to adjust its angles.', 'Rotate', 'Skew'],
  id: ['Buka kunci tata letak', 'Kunci tata letak', 'Atur ulang', 'Seret untuk memindahkan. Klik ganda kertas untuk menghapusnya.', 'Pilih kertas untuk mengatur sudut.', 'Putar', 'Miringkan'],
  vi: ['Mở khóa bố cục', 'Khóa bố cục', 'Đặt lại bố cục', 'Kéo để di chuyển. Nhấp đúp vào giấy để bỏ khỏi so sánh.', 'Chọn một tờ giấy để chỉnh góc.', 'Xoay', 'Nghiêng'],
  th: ['ปลดล็อกการจัดวาง', 'ล็อกการจัดวาง', 'คืนตำแหน่งเดิม', 'ลากเพื่อย้าย ดับเบิลคลิกกระดาษเพื่อนำออกจากการเปรียบเทียบ', 'เลือกกระดาษก่อนปรับมุม', 'หมุน', 'เอียง'],
  ja: ['配置のロックを解除', '配置をロック', '配置をリセット', 'ドラッグで移動。用紙をダブルクリックして比較から削除。', '用紙を選んで角度を調整します。', '回転', '傾斜'],
  ko: ['배치 잠금 해제', '배치 잠금', '배치 초기화', '드래그하여 이동하고 용지를 더블 클릭하면 비교에서 삭제됩니다.', '용지를 선택한 뒤 각도를 조절하세요.', '회전', '기울이기']
};

let unlocked = false;
let activeId = null;
const positions = new Map();
const original = () => ({ x: 0, y: 0, rotate: 0, skew: 0 });
const position = id => positions.get(id) || original();

export function discardLayoutSheet(id) {
  positions.delete(id);
  if (activeId === id) activeId = null;
}

export function bindCompareLayout(svg, sheets, scale, onSelect, redraw, onRemove) {
  const tools = $('#layoutTools');
  tools.hidden = false;
  for (const id of positions.keys()) if (!sheets.has(id)) positions.delete(id);
  if (!sheets.has(activeId)) activeId = null;
  const [unlock, lock, reset, dragTip, selectTip, rotate, skew] = copy[state.lang] || copy.en;
  const lockAction = unlocked ? lock : unlock;
  const shackle = unlocked ? 'M8 10V7a4 4 0 0 1 7.8-1.2' : 'M8 10V7a4 4 0 1 1 8 0v3';
  tools.innerHTML = `<button type="button" class="quiet layout-lock" data-lock aria-pressed="${unlocked}"
      aria-label="${lockAction}" title="${lockAction}">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="${shackle}"/><rect x="5" y="10" width="14" height="11" rx="2"/>
        <path d="M12 14.5v2.5"/>
      </svg>
    </button>
    <button type="button" class="quiet layout-reset" data-reset aria-label="${reset}" title="${reset}">
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 11a8 8 0 1 1 2.1 6.4M4 5v6h6"/>
      </svg>
    </button>
    <span class="layout-hint"></span>
    <div class="layout-angles" hidden>
      <label>${rotate} <input aria-label="${rotate}" data-angle="rotate" type="range" min="-180" max="180" step="1"><output></output></label>
      <label>${skew} <input aria-label="${skew}" data-angle="skew" type="range" min="-45" max="45" step="1"><output></output></label>
    </div>`;
  const angles = tools.querySelector('.layout-angles');
  const sliders = [...angles.querySelectorAll('input')];
  const resetButton = tools.querySelector('[data-reset]');
  const measurements = new Map([...svg.querySelectorAll('[data-measure-paper]')].map(node => [node.dataset.measurePaper, node]));

  function updateSheet(id) {
    const sheet = sheets.get(id);
    const { x, y, rotate, skew } = position(id);
    const transform = `translate(${x * scale} ${y * scale})
      translate(${sheet.cx} ${sheet.cy}) rotate(${rotate}) skewX(${skew}) translate(${-sheet.cx} ${-sheet.cy})`;
    sheet.node.setAttribute('transform', transform);
    measurements.get(id)?.setAttribute('transform', transform);
    sheet.node.setAttribute('aria-pressed', id === activeId);
    const outline = sheet.node.classList.contains('reference-sheet')
      ? sheet.node.querySelector('g rect') : sheet.node.querySelector('rect');
    outline.setAttribute('stroke-width', id === activeId ? '3' : '1.5');
  }

  function updateControls() {
    const measuredId = measurements.has(activeId) ? activeId : measurements.keys().next().value;
    for (const [id, node] of measurements) node.setAttribute('display', id === measuredId ? 'inline' : 'none');
    angles.hidden = !unlocked || !activeId;
    tools.querySelector('.layout-hint').textContent = unlocked ? (activeId ? dragTip : selectTip) : '';
    resetButton.disabled = positions.size === 0;
    const current = position(activeId);
    for (const slider of sliders) {
      slider.value = current[slider.dataset.angle];
      slider.nextElementSibling.textContent = slider.value + '°';
    }
  }

  function select(id) {
    const previous = activeId;
    activeId = id;
    if (previous) updateSheet(previous);
    if (id) {
      updateSheet(id);
      onSelect(id);
    }
    updateControls();
  }

  tools.querySelector('[data-lock]').onclick = () => {
    unlocked = !unlocked;
    redraw('[data-lock]');
  };
  resetButton.onclick = () => {
    positions.clear();
    activeId = null;
    redraw('[data-lock]');
  };
  for (const slider of sliders) {
    slider.oninput = () => {
      if (!unlocked || !activeId) return;
      positions.set(activeId, { ...position(activeId), [slider.dataset.angle]: Number(slider.value) });
      updateSheet(activeId);
      updateControls();
    };
  }

  svg.classList.toggle('layout-unlocked', unlocked);
  for (const [id, sheet] of sheets) {
    const node = sheet.node;
    updateSheet(id);
    node.onclick = () => select(id);
    const removeOrDeselect = () => {
      if (id.startsWith('reference-')) select(null);
      else onRemove(id);
    };
    node.ondblclick = event => {
      event.preventDefault();
      removeOrDeselect();
    };
    node.onkeydown = event => {
      if (event.key === 'Escape') select(null);
      if (event.key === 'Delete') {
        event.preventDefault();
        removeOrDeselect();
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(activeId === id ? null : id);
      }
    };
    node.onpointerdown = event => {
      if (!unlocked || event.button !== 0) return;
      const matrix = svg.getScreenCTM()?.inverse();
      if (!matrix) return;
      const point = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix);
      const start = point(event);
      const initial = position(id);
      let moved = false;
      node.setPointerCapture(event.pointerId);
      node.onpointermove = move => {
        const current = point(move);
        if (!moved && Math.hypot(move.clientX - event.clientX, move.clientY - event.clientY) < 3) return;
        moved = true;
        if (activeId !== id) select(id);
        const bounds = svg.viewBox.baseVal;
        const x = Math.max(8 - sheet.cx, Math.min(bounds.width - 8 - sheet.cx, initial.x * scale + current.x - start.x));
        const y = Math.max(8 - sheet.cy, Math.min(bounds.height - 8 - sheet.cy, initial.y * scale + current.y - start.y));
        positions.set(id, { ...initial, x: x / scale, y: y / scale });
        updateSheet(id);
        updateControls();
      };
      node.onlostpointercapture = () => { node.onpointermove = null; };
    };
  }
  updateControls();
}
