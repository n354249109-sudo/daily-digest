(function () {
  const manifest = window.DIGEST_MANIFEST || [];
  const currentDate = document.documentElement.getAttribute('data-issue-date') || '';
  const currentIdx = manifest.findIndex((m) => m.date === currentDate);

  function countFeedback(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return 0;
      const obj = JSON.parse(raw);
      return Object.values(obj).filter((v) => v && (v.vote || (v.note && v.note.trim()))).length;
    } catch (e) {
      return 0;
    }
  }

  const newer = currentIdx > 0 ? manifest[currentIdx - 1] : null;
  const older = currentIdx >= 0 && currentIdx < manifest.length - 1 ? manifest[currentIdx + 1] : null;

  const topbar = document.createElement('header');
  topbar.className = 'site-topbar';
  topbar.innerHTML = `
    <div class="site-topbar-inner">
      <a class="site-home-btn" href="../index.html">← 全部往期</a>
      <div class="site-date-controls">
        <a class="site-step-btn ${older ? '' : 'disabled'}" href="${older ? '../' + older.file : '#'}" title="上一期（更早）" aria-label="上一期">‹</a>
        <button type="button" class="site-date-btn" id="openHistoryBtn">📅 ${currentDate || '选择日期'} ▾</button>
        <a class="site-step-btn ${newer ? '' : 'disabled'}" href="${newer ? '../' + newer.file : '#'}" title="下一期（更新）" aria-label="下一期">›</a>
      </div>
    </div>
  `;

  const backdrop = document.createElement('div');
  backdrop.className = 'site-drawer-backdrop';

  const drawer = document.createElement('aside');
  drawer.className = 'site-drawer';
  drawer.setAttribute('aria-label', '历史简报列表');

  const itemsHtml = manifest.map((item) => {
    const isCurrent = item.date === currentDate;
    const fbCount = countFeedback(item.storageKey);
    const fbBadge = fbCount > 0 ? `<span class="site-fb-badge">已标记 ${fbCount} 条</span>` : '';
    return `
      <a class="site-drawer-item ${isCurrent ? 'active' : ''}" href="../${item.file}">
        <div class="site-drawer-meta">
          <span>${item.date} · ${item.weekday || ''} · ${item.readingTime || ''}</span>
          ${fbBadge}
        </div>
        <div class="site-drawer-item-title">${item.title}</div>
      </a>
    `;
  }).join('');

  drawer.innerHTML = `
    <div class="site-drawer-head">
      <span class="site-drawer-title">往期简报（共 ${manifest.length} 期）</span>
      <button type="button" class="site-drawer-close" id="closeHistoryBtn" aria-label="关闭">✕</button>
    </div>
    <div class="site-drawer-list">${itemsHtml}</div>
  `;

  document.body.insertBefore(topbar, document.body.firstChild);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  function openDrawer() {
    backdrop.classList.add('open');
    drawer.classList.add('open');
  }
  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
  }

  document.getElementById('openHistoryBtn').addEventListener('click', openDrawer);
  document.getElementById('closeHistoryBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
})();
