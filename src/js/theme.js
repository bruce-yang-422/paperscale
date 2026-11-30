(() => {
  const key = 'paperscale-theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  const modes = ['system', 'light', 'dark'];
  const names = {
    'zh-Hant': ['跟隨系統', '亮色', '暗色', '切換成'],
    'zh-Hans': ['跟随系统', '浅色', '深色', '切换为'],
    en: ['System', 'Light', 'Dark', 'Switch to'],
    id: ['Sistem', 'Terang', 'Gelap', 'Beralih ke'],
    vi: ['Hệ thống', 'Sáng', 'Tối', 'Chuyển sang'],
    th: ['ตามระบบ', 'สว่าง', 'มืด', 'สลับเป็น'],
    ja: ['システム', 'ライト', 'ダーク', '切替先'],
    ko: ['시스템', '라이트', '다크', '전환']
  };
  const icons = [
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
    '<path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/>'
  ];
  const normalize = value => modes.includes(value) ? value : 'system';
  let mode = normalize(localStorage.getItem(key));

  function apply() {
    document.documentElement.dataset.theme = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode;
    const index = modes.indexOf(mode);
    const words = names[document.documentElement.lang] || names.en;
    const label = `${words[index]} · ${words[3]} ${words[(index + 1) % modes.length]}`;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.title = label;
      button.setAttribute('aria-label', label);
      button.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[index]}</svg>`;
    });
  }

  apply();
  media.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    mode = normalize(event.newValue);
    apply();
  });
  window.addEventListener('pageshow', () => {
    mode = normalize(localStorage.getItem(key));
    apply();
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        mode = modes[(modes.indexOf(mode) + 1) % modes.length];
        localStorage.setItem(key, mode);
        apply();
      });
    });
    new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    apply();
  });
})();
