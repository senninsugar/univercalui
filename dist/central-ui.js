/* Central UI - shared behaviour (v1.1.0)
   ページは data 属性で部品を宣言し、この1ファイルが動きを付ける。
   外部ライブラリ不要。file:// でも動く。
   data-shell を <body> に付けたときだけ、サイドバー・上部バー・検索・アカウントを組み立てる。
   部品だけ使う場合は付けなくてよい。 */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const ICON = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M4 12l16-8-6 16-2-7z"/>',
    more: '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
    home: '<path d="M3 11l9-7 9 7v8a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2z"/>',
    screen: '<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/>',
    grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    command: '<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'
  };

  /* 項目のアイコン（縮小サイドバーで表示）: グループごとに割り当て */
  const GROUP_ICON = { '概要': 'home', '画面': 'screen', 'コンポーネント': 'grid' };

  function svg(name, cls) {
    return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }

  /* ---------- Page registry（検索・コマンドパレットの一覧） ---------- */
  const PAGES = [
    { id: 'index', href: 'index.html', label: 'ホーム', group: '概要' },
    { id: 'wiki', href: 'wiki.html', label: 'デザイン方針（wiki）', group: '資料' },
    { id: 'auth', href: 'auth.html', label: '認証（ログイン・コード）', group: '画面' },
    { id: 'chat', href: 'chat.html', label: 'チャット', group: '画面' },
    { id: 'settings', href: 'settings.html', label: '設定', group: '画面' },
    { id: 'buttons', href: 'buttons.html', label: 'ボタン', group: 'コンポーネント' },
    { id: 'inputs', href: 'inputs.html', label: '入力・選択', group: 'コンポーネント' },
    { id: 'selection', href: 'selection.html', label: 'チェック・スイッチ・スライダー', group: 'コンポーネント' },
    { id: 'menus', href: 'menus.html', label: 'メニュー・ツールチップ', group: 'コンポーネント' },
    { id: 'navigation', href: 'navigation.html', label: 'タブ・ページ送り', group: 'コンポーネント' },
    { id: 'feedback', href: 'feedback.html', label: 'ダイアログ・通知', group: 'コンポーネント' },
    { id: 'progress', href: 'progress.html', label: '進捗・読み込み', group: 'コンポーネント' },
    { id: 'data', href: 'data.html', label: 'リスト・表・カード', group: 'コンポーネント' },
    { id: 'extras', href: 'extras.html', label: '追加コンポーネント', group: 'コンポーネント' },
    { id: 'layout', href: 'layout.html', label: '表示・レイアウト', group: 'コンポーネント' }
  ];

  /* ---------- アカウント（全ページで共有し、localStorage に保存。別のタブにも反映） ---------- */
  const ACCOUNTS = [
    { id: 'misaki', name: '佐藤 美咲', mail: 'misaki@example.com', color: '#0d7a72', initial: '佐', role: '管理者' },
    { id: 'kenta', name: '田中 健太', mail: 'kenta@example.com', color: '#188038', initial: '田', role: '編集者' },
    { id: 'akari', name: '鈴木 あかり', mail: 'akari@example.com', color: '#b06000', initial: '鈴', role: '閲覧者' }
  ];
  const ACCT_KEY = 'ui-account';
  let memAccount = null;
  const acctListeners = [];

  function currentAccount() {
    let id = memAccount;
    try { id = localStorage.getItem(ACCT_KEY) || memAccount; } catch (e) { /* storage unavailable */ }
    return ACCOUNTS.find(a => a.id === id) || ACCOUNTS[0];
  }
  function saveAccount(id) {
    memAccount = id;
    try { localStorage.setItem(ACCT_KEY, id); } catch (e) { /* storage unavailable */ }
  }
  function paintAccount() {
    const a = currentAccount();
    $$('[data-acct-avatar]').forEach(el => { el.textContent = a.initial; el.style.setProperty('--c', a.color); });
    $$('[data-acct-name]').forEach(el => { el.textContent = a.name; });
    $$('[data-acct-mail]').forEach(el => { el.textContent = a.mail; });
    $$('[data-acct-role]').forEach(el => { el.textContent = a.role; });
    acctListeners.forEach(fn => fn(a));
  }
  function pulseAccount() {
    $$('[data-acct-avatar]').forEach(el => {
      el.classList.remove('is-pop');
      void el.offsetWidth;
      el.classList.add('is-pop');
    });
  }

  /* 切り替え: 押した位置から新しいアカウントの色が広がり、その後に切り替わる */
  function switchAccount(id, origin) {
    const next = ACCOUNTS.find(a => a.id === id);
    if (!next || next.id === currentAccount().id) return;
    const finish = () => {
      saveAccount(next.id);
      paintAccount();
      pulseAccount();
      showToast(next.name + ' に切り替えました', 'success');
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !origin || !origin.getBoundingClientRect || !origin.isConnected) { finish(); return; }

    const r = origin.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const veil = document.createElement('div');
    veil.className = 'switch-veil';
    veil.style.background = next.color;
    veil.innerHTML = '<span class="switch-veil__initial"></span><span class="switch-veil__name"></span>';
    veil.querySelector('.switch-veil__initial').textContent = next.initial;
    veil.querySelector('.switch-veil__name').textContent = next.name;
    document.body.appendChild(veil);
    const grow = veil.animate([
      { clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' },
      { clipPath: 'circle(' + R + 'px at ' + x + 'px ' + y + 'px)' }
    ], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    grow.onfinish = () => {
      finish();
      veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 360, easing: 'ease', fill: 'forwards' })
        .onfinish = () => veil.remove();
    };
  }

  /* アカウントの一覧（プルダウン内）を、現在のアカウント以外で作る */
  function paintAccountLists() {
    const cur = currentAccount();
    $$('[data-acct-list]').forEach(list => {
      list.innerHTML = '';
      ACCOUNTS.filter(a => a.id !== cur.id).forEach((a, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'menu__item acct-item';
        b.setAttribute('role', 'menuitem');
        b.style.animationDelay = (i * 60) + 'ms';
        b.innerHTML = '<span class="avatar avatar--sm"></span>' +
          '<span class="acct-item__text"><span class="acct-item__name"></span><span class="acct-item__mail"></span></span>';
        const av = b.querySelector('.avatar');
        av.textContent = a.initial;
        av.style.setProperty('--c', a.color);
        b.querySelector('.acct-item__name').textContent = a.name;
        b.querySelector('.acct-item__mail').textContent = a.mail;
        b.addEventListener('click', () => switchAccount(a.id, $('.acct-trigger')));
        list.appendChild(b);
      });
    });
  }

  function accountMenuHTML(id) {
    return '<div class="menu menu--end acct-menu" id="' + id + '" role="menu">' +
      '<div class="acct-menu__head">' +
        '<span class="avatar" data-acct-avatar></span>' +
        '<span class="acct-menu__text"><span class="acct-menu__name" data-acct-name></span>' +
        '<span class="acct-menu__mail" data-acct-mail></span><span class="acct-menu__role" data-acct-role></span></span>' +
      '</div>' +
      '<div class="menu__head">アカウントを切り替え</div>' +
      '<div data-acct-list></div>' +
      '<div class="menu__sep" role="separator"></div>' +
      '<button class="menu__item" type="button" role="menuitem" data-snack="アカウントの追加は準備中です">' + svg('plus') + 'アカウントを追加</button>' +
      '<button class="menu__item" type="button" role="menuitem" data-go="settings.html">' + svg('user') + '設定を開く</button>' +
      '<button class="menu__item menu__item--danger" type="button" role="menuitem" data-go="auth.html">' + svg('logout') + 'ログアウト</button>' +
    '</div>';
  }

  function initAccount() {
    $$('[data-go]').forEach(b => b.addEventListener('click', () => {
      setTimeout(() => { location.href = b.dataset.go; }, 160);
    }));
    acctListeners.push(paintAccountLists);
    window.addEventListener('storage', e => { if (e.key === ACCT_KEY) paintAccount(); });
    paintAccount();
  }

  const accountApi = {
    list: () => ACCOUNTS.slice(),
    current: currentAccount,
    switchTo: switchAccount,
    onChange: fn => { acctListeners.push(fn); }
  };

  /* ---------- Shell: サイドバー（3項目だけ）と上部バー ---------- */
  const NAV_ICON = { '概要': 'home', '資料': 'file', '画面': 'screen', 'コンポーネント': 'grid' };

  function buildShell() {
    const main = $('main');
    if (!main) return;
    const current = document.body.dataset.page || '';
    const navGroups = [];
    PAGES.forEach(p => {
      let g = navGroups.find(x => x.name === p.group);
      if (!g) navGroups.push(g = { name: p.group, items: [] });
      g.items.push(p);
    });

    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    sidebar.setAttribute('aria-label', 'サイドバー');
    sidebar.innerHTML =
      '<div class="sidebar__head">' +
        '<button class="icon-btn" id="sbToggle" type="button" aria-label="サイドバーを開閉">' + svg('menu') + '</button>' +
        '<span class="sidebar__brand">Central UI</span>' +
      '</div>' +
      '<nav class="nav">' + navGroups.map(g =>
        '<div class="nav__group">' + g.name + '</div>' + g.items.map(p =>
          '<a href="' + p.href + '" title="' + p.label + '"' + (p.id === current ? ' aria-current="page"' : '') + '>' +
            svg(NAV_ICON[g.name], 'nav__icon') + '<span class="nav__label">' + p.label + '</span></a>'
        ).join('')
      ).join('') + '</nav>';

    const wrap = document.createElement('div');
    wrap.className = 'main';
    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML =
      '<button class="icon-btn" id="mobileMenu" type="button" aria-label="メニューを開く">' + svg('menu') + '</button>' +
      '<div class="searchwrap">' +
        '<label class="searchbar">' + svg('search') +
          '<input id="navFilter" type="search" placeholder="ページを検索" aria-label="ページを検索" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="suggest" aria-autocomplete="list"/>' +
        '</label>' +
        '<ul class="suggest" id="suggest" role="listbox" aria-label="検索候補" hidden></ul>' +
      '</div>' +
      '<div class="topbar__end">' +
      '<button class="icon-btn" id="cmdBtn" type="button" aria-label="コマンドパレットを開く（Ctrl K）">' + svg('command') + '</button>' +
      '<button class="icon-btn" id="themeBtn" type="button" aria-label="ダーク/ライトを切り替え">' + svg('moon') + '</button>' +
      '<div class="dd acct-dd">' +
        '<button class="acct-trigger" type="button" data-menu-toggle aria-controls="acctMenu" aria-label="アカウントメニュー"><span class="avatar avatar--sm" data-acct-avatar></span></button>' +
        accountMenuHTML('acctMenu') +
      '</div>' +
      '</div>';

    main.parentNode.insertBefore(wrap, main);
    wrap.append(topbar, main);
    document.body.prepend(sidebar);

    const isNarrow = () => window.matchMedia('(max-width: 840px)').matches;
    try {
      if (localStorage.getItem('ui-sb') === 'collapsed' && !isNarrow()) document.body.classList.add('sb-collapsed');
    } catch (e) { /* storage unavailable */ }

    $('#sbToggle').addEventListener('click', () => {
      if (isNarrow()) { sidebar.classList.toggle('is-open'); return; }
      document.body.classList.toggle('sb-collapsed');
      try { localStorage.setItem('ui-sb', document.body.classList.contains('sb-collapsed') ? 'collapsed' : 'open'); } catch (e) { /* */ }
    });
    $('#mobileMenu').addEventListener('click', () => sidebar.classList.toggle('is-open'));
    document.addEventListener('click', e => {
      if (isNarrow() && sidebar.classList.contains('is-open') && !sidebar.contains(e.target) && !e.target.closest('#mobileMenu')) {
        sidebar.classList.remove('is-open');
      }
    });

    initSuggest();
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault(); $('#navFilter').focus();
      }
    });

    $('#themeBtn').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  /* 検索: 入力に合うページを候補として出す。押すと右へ流れてから移動する */
  function initSuggest() {
    const input = $('#navFilter');
    const box = $('#suggest');
    let items = [];
    let active = -1;
    const norm = t => t.toLowerCase().replace(/\s+/g, '');

    const close = () => {
      box.hidden = true;
      active = -1;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    };
    const mark = i => {
      active = i;
      items.forEach((li, n) => li.classList.toggle('is-active', n === i));
      if (items[i]) input.setAttribute('aria-activedescendant', items[i].id);
      else input.removeAttribute('aria-activedescendant');
    };
    const launch = (li, href) => {
      if (li.classList.contains('is-launch')) return;
      li.classList.add('is-launch');
      setTimeout(() => { location.href = href; }, 320);
    };
    const render = () => {
      const q = norm(input.value);
      items = [];
      box.innerHTML = '';
      if (!q) { close(); return; }
      const hits = PAGES.filter(p => norm(p.label + ' ' + p.group).includes(q)).slice(0, 6);
      if (!hits.length) {
        box.innerHTML = '<li class="suggest__empty" role="option" aria-disabled="true">一致するページがありません</li>';
      } else {
        hits.forEach((p, n) => {
          const li = document.createElement('li');
          li.className = 'suggest__item';
          li.id = 'sg-' + n;
          li.setAttribute('role', 'option');
          li.innerHTML = '<a href="' + p.href + '"><span></span><span class="suggest__group"></span></a>';
          li.querySelector('a span').textContent = p.label;
          li.querySelector('.suggest__group').textContent = p.group;
          li.querySelector('a').addEventListener('click', e => { e.preventDefault(); launch(li, p.href); });
          box.appendChild(li);
          items.push(li);
        });
      }
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      mark(items.length ? 0 : -1);
    };

    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('blur', () => setTimeout(close, 150));
    box.addEventListener('mousedown', e => e.preventDefault());
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); mark((active + 1) % items.length); }
      else if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); mark((active - 1 + items.length) % items.length); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const li = items[Math.max(active, 0)];
        if (li) li.querySelector('a').click();
      }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });
  }

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const btn = $('#themeBtn');
    if (btn) {
      btn.innerHTML = svg(t === 'dark' ? 'sun' : 'moon');
      btn.setAttribute('aria-label', t === 'dark' ? 'ライトに切り替え' : 'ダークに切り替え');
    }
    try { localStorage.setItem('ui-theme', t); } catch (e) { /* */ }
  }

  /* ---------- Toasts (stacked, swipe to dismiss) ---------- */
  const TOAST_ICONS = {
    success: '<path d="M20 6 9 17l-5-5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',
    warn: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    danger: '<path d="M18 6 6 18M6 6l12 12"/>'
  };
  let toastHost = null;
  function ensureToastHost() {
    if (!toastHost) {
      toastHost = document.createElement('div');
      toastHost.className = 'toast-container';
      toastHost.setAttribute('role', 'status');
      toastHost.setAttribute('aria-live', 'polite');
      document.body.append(toastHost);
    }
    return toastHost;
  }
  function layoutToasts() {
    $$('.toast:not(.leaving)', ensureToastHost()).reverse().forEach((el, i) => {
      el.style.setProperty('--off', (i * 12) + 'px');
      el.style.setProperty('--sc', String(1 - i * 0.05));
      el.style.setProperty('--op', i > 2 ? '0' : String(1 - i * 0.25));
      el.style.zIndex = String(100 - i);
      el.style.pointerEvents = i > 1 ? 'none' : 'auto';
    });
  }
  function dismissToast(el, dir) {
    if (el.dataset.gone) return;
    el.dataset.gone = '1';
    clearTimeout(Number(el.dataset.timer));
    el.classList.add('leaving');
    if (dir) el.style.translate = (dir * 120) + '% 0';
    layoutToasts();
    setTimeout(() => el.remove(), 320);
  }
  function attachSwipe(el) {
    let sx = 0, dx = 0, down = false;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('.toast-action')) return;
      down = true; sx = e.clientX; dx = 0;
      el.classList.add('dragging');
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      if (!down) return;
      dx = e.clientX - sx;
      el.style.translate = dx + 'px 0';
    });
    const up = () => {
      if (!down) return;
      down = false;
      el.classList.remove('dragging');
      if (Math.abs(dx) > 80) dismissToast(el, dx > 0 ? 1 : -1);
      else el.style.translate = '';
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  }
  function showToast(message, type, action, onAction) {
    type = type || 'success';
    const el = document.createElement('div');
    el.className = 'toast toast-' + type;
    el.innerHTML =
      '<span class="toast-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + (TOAST_ICONS[type] || TOAST_ICONS.success) + '</svg></span>' +
      '<span class="toast-msg"></span><span class="toast-progress"></span>';
    el.querySelector('.toast-msg').textContent = message;
    if (action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'toast-action';
      b.textContent = action;
      b.addEventListener('click', e => { e.stopPropagation(); if (onAction) onAction(); dismissToast(el); });
      el.insertBefore(b, el.querySelector('.toast-progress'));
    }
    ensureToastHost().appendChild(el);
    attachSwipe(el);
    el.dataset.timer = String(setTimeout(() => dismissToast(el), 3200));
    layoutToasts();
    return el;
  }
  window.showToast = showToast;
  // 既存の呼び出し（成功扱いの通知）との互換
  function showSnack(message, actionLabel, onAction) { return showToast(message, 'success', actionLabel, onAction); }
  window.showSnack = showSnack;

  // data-toast: 押したら通知。data-toast-toggle: スイッチの切替で通知。data-dismiss: アラートを閉じる
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-toast]');
    if (t) { showToast(t.dataset.toast, t.dataset.type || 'success'); return; }
    const d = e.target.closest('[data-dismiss]');
    if (d) {
      const a = d.closest('.alert');
      if (a) { a.classList.add('leaving'); setTimeout(() => a.remove(), 300); }
    }
  });
  document.addEventListener('change', e => {
    const t = e.target.closest('[data-toast-toggle]');
    if (t) showToast(t.dataset.toastToggle + 'を' + (t.checked ? 'オン' : 'オフ') + 'にしました', 'info');
  });

  /* ---------- Menus（ドロップダウン / 選択 / チェック / プラスボタンのメニュー） ----------
     メニューは position: fixed で画面の上に出す。親の overflow や transform で切れない。
     向き: data-place="auto"（既定）は下に入れば下、入らなければ上へ。
           "up" / "down" は優先する向き（入らなければ反対へ）。
           どちらにも入らないときは高さを抑えて、中をスクロールさせる。
     左右: data-align="start" / "end"（menu--end は end）。 */
  const MENU_GAP = 8;
  const MENU_EDGE = 8;

  function closeMenus(except) {
    $$('.menu.is-open').forEach(m => {
      if (m === except) return;
      m.classList.remove('is-open');
      const t = document.querySelector('[aria-controls="' + m.id + '"]');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }

  /* position: fixed の基準になる祖先（transform・filter・backdrop-filter などを持つ要素）を探す */
  function fixedBase(el) {
    let p = el.parentElement;
    while (p && p !== document.documentElement) {
      const cs = getComputedStyle(p);
      if (cs.transform !== 'none' || cs.perspective !== 'none' || cs.filter !== 'none' ||
          cs.backdropFilter !== 'none' || /transform|filter/.test(cs.willChange) ||
          /paint|layout/.test(cs.contain)) return p;
      p = p.parentElement;
    }
    return null;
  }

  /* 開く前に、トリガーの位置から上下どちらに出すかと、最大の高さを決める */
  function placeMenu(btn, menu) {
    if (!btn || !menu) return;
    const r = btn.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;

    // 基準要素があれば、その左上と下端を基準にして座標を合わせる
    const base = fixedBase(menu);
    let ox = 0, baseBottom = vh;
    if (base) {
      const br = base.getBoundingClientRect();
      ox = br.left + base.clientLeft;
      baseBottom = br.top + base.clientTop + base.clientHeight;
    }

    menu.style.position = 'fixed';
    menu.style.maxHeight = '';
    menu.style.overflowY = '';
    menu.style.maxWidth = (vw - MENU_EDGE * 2) + 'px';
    menu.style.minWidth = menu.classList.contains('menu--full') ? r.width + 'px' : '';

    const natural = menu.offsetHeight;
    const below = vh - r.bottom - MENU_GAP - MENU_EDGE;
    const above = r.top - MENU_GAP - MENU_EDGE;
    const fitsBelow = below >= natural;
    const fitsAbove = above >= natural;
    const up = menu.dataset.place === 'up'
      ? (fitsAbove || (!fitsBelow && above >= below))
      : (!fitsBelow && above > below);

    const room = Math.max(up ? above : below, 80);
    if (natural > room) {
      menu.style.maxHeight = room + 'px';
      menu.style.overflowY = 'auto';
    }

    if (up) {
      menu.style.top = 'auto';
      menu.style.bottom = (baseBottom - r.top + MENU_GAP) + 'px';
    } else {
      menu.style.bottom = 'auto';
      menu.style.top = (r.bottom + MENU_GAP - (base ? base.getBoundingClientRect().top + base.clientTop : 0)) + 'px';
    }

    const w = menu.offsetWidth;
    const align = menu.dataset.align || (menu.classList.contains('menu--end') ? 'end' : 'start');
    let left = align === 'end' ? r.right - w : r.left;
    left = Math.min(Math.max(left, MENU_EDGE), vw - w - MENU_EDGE);   // 画面の左右の内側に収める
    menu.style.left = (left - ox) + 'px';
    menu.style.right = 'auto';
    menu.classList.toggle('is-up', up);
  }

  function reflowMenus() {
    $$('.menu.is-open').forEach(m => {
      const t = document.querySelector('[aria-controls="' + m.id + '"]');
      if (!t) return;
      const r = t.getBoundingClientRect();
      // 押したボタンが画面の外へ出たら、メニューは閉じる（宙に浮いたままにしない）
      if (r.bottom < 0 || r.top > window.innerHeight) {
        m.classList.remove('is-open');
        t.setAttribute('aria-expanded', 'false');
        return;
      }
      placeMenu(t, m);
    });
  }
  let reflowQueued = false;
  function queueReflow() {
    if (reflowQueued) return;
    reflowQueued = true;
    requestAnimationFrame(() => { reflowQueued = false; reflowMenus(); });
  }

  /* トリガー（ボタン）とメニューを結びつける。プラスボタンの作成時にも使う */
  function bindMenu(btn, menu) {
    if (!menu.id) return;
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = !menu.classList.contains('is-open');
      closeMenus(menu);
      if (open) placeMenu(btn, menu);        // 位置を決めてから開く（出る方向がぶれない）
      menu.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open && e.detail === 0) {
        const first = $('.menu__item:not(:disabled)', menu);
        if (first) first.focus();
      }
    });
  }

  function wireMenu(menu) {
    menu.setAttribute('role', 'menu');
    menu.addEventListener('click', e => {
      const item = e.target.closest('.menu__item');
      if (!item || item.disabled) return;
      if (item.dataset.checkable !== undefined) {
        item.setAttribute('aria-checked', String(item.getAttribute('aria-checked') !== 'true'));
        return;
      }
      if (menu.dataset.select !== undefined) {
        $$('.menu__item', menu).forEach(i => i.setAttribute('aria-selected', String(i === item)));
        const target = document.getElementById(menu.dataset.target);
        if (target) target.textContent = item.dataset.value || item.textContent.trim();
      }
      if (item.dataset.snack) showSnack(item.dataset.snack);
      closeMenus();
    });
    menu.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const items = $$('.menu__item:not(:disabled)', menu);
      if (!items.length) return;
      const i = items.indexOf(document.activeElement);
      const n = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
      items[n].focus();
    });
  }

  function initMenus() {
    $$('[data-menu-toggle]').forEach(btn => {
      const menu = document.getElementById(btn.getAttribute('aria-controls'));
      if (menu) bindMenu(btn, menu);
    });
    $$('.menu').forEach(wireMenu);

    document.addEventListener('click', () => closeMenus());
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const open = $('.menu.is-open');
        if (open) {
          const t = document.querySelector('[aria-controls="' + open.id + '"]');
          closeMenus();
          if (t) t.focus();
        }
      }
    });
    // 画面の大きさが変わった・スクロールした時も、開いているメニューを付け直す
    window.addEventListener('resize', queueReflow);
    window.addEventListener('scroll', queueReflow, true);
  }

  /* ---------- Tabs ---------- */
  function initTabs(wrap) {
    const list = $('.tabs', wrap);
    const tabs = $$('.tab', list);
    const ind = document.createElement('span');
    ind.className = 'tabs__ind';
    list.append(ind);

    const place = t => {
      if (!t) return;
      ind.style.left = t.offsetLeft + 'px';
      ind.style.width = t.offsetWidth + 'px';
    };
    const select = (t, focus) => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      place(t);
      if (focus) t.focus();
    };
    tabs.forEach(t => t.addEventListener('click', () => select(t, false)));
    list.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const i = tabs.indexOf(document.activeElement);
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      select(tabs[(i + dir + tabs.length) % tabs.length], true);
    });
    const cur = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
    select(cur, false);
    window.addEventListener('resize', () => place(tabs.find(t => t.getAttribute('aria-selected') === 'true')));
  }

  /* ---------- Dialogs ---------- */
  /* 閉じるときは退場アニメーションを再生してから close する */
  function closeDialog(d) {
    if (!d.open || d.classList.contains('is-closing')) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { d.close(); return; }
    d.classList.add('is-closing');
    setTimeout(() => {
      d.classList.remove('is-closing');
      d.close();
    }, 280);
  }

  function initDialogs() {
    $$('[data-open-dialog]').forEach(b => {
      b.addEventListener('click', () => {
        const d = document.getElementById(b.dataset.openDialog);
        if (d && !d.open) d.showModal();
      });
    });
    $$('dialog').forEach(d => {
      d.addEventListener('click', e => {
        // 背景クリックで閉じる（ダイアログ外枠の判定）
        const r = d.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) closeDialog(d);
      });
      // Esc キーも同じ退場アニメーションを通す
      d.addEventListener('cancel', e => { e.preventDefault(); closeDialog(d); });
      $$('[data-close-dialog]', d).forEach(b => b.addEventListener('click', () => closeDialog(d)));
    });
  }

  /* ---------- Bottom sheet: 指に追従して上下に動く（閉じる・途中・全開） ---------- */
  function initSheets() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    document.body.append(scrim);
    const SHEETS = $$('.sheet');
    const ORDER = ['open', 'peek', 'closed'];   // 画面の上から順
    // data-peek="px" を持つシートだけ、途中（一部見えた状態）で止まれる
    const posOf = s => {
      const H = s.offsetHeight;
      return { open: 0, peek: H - (+s.dataset.peek || 0), closed: H + 24 };
    };
    const stopsOf = s => ORDER.filter(k => k !== 'peek' || s.dataset.peek);
    const place = (s, y, anim) => {
      s.style.transition = anim ? '' : 'none';
      s.style.transform = 'translate(-50%, ' + y + 'px)';
    };
    const anyOpen = () => SHEETS.some(s => s.dataset.state === 'open');
    const goTo = (s, state) => {
      s.dataset.state = state;
      s.classList.toggle('is-open', state === 'open');
      place(s, posOf(s)[state], true);
      scrim.classList.toggle('is-open', anyOpen());
    };
    const closeAll = () => SHEETS.forEach(s => { if (s.dataset.state === 'open') goTo(s, 'closed'); });
    SHEETS.forEach(s => { s.dataset.state = 'closed'; place(s, posOf(s).closed, false); });

    SHEETS.forEach(s => {
      let d = null;
      s.addEventListener('pointerdown', e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target.closest('button, a, input, textarea, select, label, .list, .tbl-wrap')) return;
        const base = posOf(s)[s.dataset.state];
        d = { y0: e.clientY, base: base, y: base, moved: false, pts: [[e.clientY, performance.now()]] };
        s.setPointerCapture(e.pointerId);
      });
      s.addEventListener('pointermove', e => {
        if (!d) return;
        const dy = e.clientY - d.y0;
        if (!d.moved && Math.abs(dy) < 5) return;
        d.moved = true;
        s.classList.add('is-dragging');
        const P = posOf(s);
        let y = d.base + dy;
        // 下限の外は引っ張った分だけ抵抗をかける（ゴムのような感触）。上限は止める
        if (y < P.open) y = P.open;   // 上へは開いた位置より先に行かない（シートの下に空白を作らない）
        if (y > P.closed) y = P.closed + (y - P.closed) * 0.25;
        d.y = y;
        d.pts.push([e.clientY, performance.now()]);
        if (d.pts.length > 6) d.pts.shift();
        place(s, y, false);
        if (d.base === P.open) {
          scrim.style.transition = 'none';
          scrim.style.opacity = String(Math.max(0, Math.min(1, 1 - (y - P.open) / (P.closed - P.open))));
        }
      });
      const end = () => {
        if (!d) return;
        const cur = d;
        d = null;
        s.classList.remove('is-dragging');
        scrim.style.opacity = '';
        scrim.style.transition = '';
        if (!cur.moved) return;
        const P = posOf(s);
        const a = cur.pts[0], b = cur.pts[cur.pts.length - 1];
        const v = (b[0] - a[0]) / Math.max(1, b[1] - a[1]);   // px/ms。正の値は下向き
        const stops = stopsOf(s);
        let idx = 0, best = Infinity;
        stops.forEach((k, i) => { const dist = Math.abs(P[k] - cur.y); if (dist < best) { best = dist; idx = i; } });
        if (Math.abs(v) > 0.45) idx += v > 0 ? 1 : -1;     // 素早く払ったら、次の位置へ進める
        idx = Math.min(Math.max(idx, 0), stops.length - 1);
        goTo(s, stops[idx]);
      };
      s.addEventListener('pointerup', end);
      s.addEventListener('pointercancel', end);
    });

    $$('[data-open-sheet]').forEach(b => b.addEventListener('click', () => {
      const s = document.getElementById(b.dataset.openSheet);
      if (s) goTo(s, 'open');
    }));
    $$('[data-close-sheet]').forEach(b => b.addEventListener('click', () => {
      const s = b.closest('.sheet');
      if (s) goTo(s, 'closed');
    }));
    scrim.addEventListener('click', closeAll);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  }

  /* ---------- Toggle groups (segmented / chips) ---------- */
  function initToggles() {
    $$('[data-single]').forEach(group => {
      group.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b || !group.contains(b)) return;
        $$('button', group).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      });
    });
    $$('.chip:not([data-say])').forEach(c => {
      if (!c.hasAttribute('aria-pressed')) c.setAttribute('aria-pressed', 'false');
      c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')));
    });
  }

  /* ---------- Slider value ---------- */
  function initSliders() {
    $$('input.range').forEach(r => {
      const out = r.closest('.slider') && $('.slider__value', r.closest('.slider'));
      const update = () => {
        const p = (r.value - r.min) / (r.max - r.min) * 100;
        r.style.setProperty('--p', p + '%');
        if (out) out.textContent = r.value;
      };
      r.addEventListener('input', update);
      update();
    });
  }

  /* ---------- Text field helpers ---------- */
  function initFields() {
    $$('[data-pw-toggle]').forEach(b => {
      b.addEventListener('click', () => {
        const i = document.getElementById(b.dataset.pwToggle);
        const show = i.type === 'password';
        i.type = show ? 'text' : 'password';
        b.setAttribute('aria-pressed', String(show));
        b.setAttribute('aria-label', show ? 'パスワードを隠す' : 'パスワードを表示');
      });
    });
    $$('[data-count-for]').forEach(out => {
      const i = document.getElementById(out.dataset.countFor);
      const update = () => { out.textContent = i.value.length + ' / ' + i.maxLength; };
      i.addEventListener('input', update);
      update();
    });
    $$('[data-validate="email"]').forEach(i => {
      const f = i.closest('.field');
      const help = $('.field__help', f);
      const check = () => {
        const ok = i.value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value);
        f.classList.toggle('is-error', !ok);
        help.textContent = ok ? '例: name@example.com' : 'メールアドレスの形式が正しくありません';
      };
      i.addEventListener('blur', check);
      i.addEventListener('input', () => { if (f.classList.contains('is-error')) check(); });
    });
  }

  /* ---------- Date picker (dialog calendar) ---------- */
  function initDatePickers() {
    $$('[data-datepicker]').forEach(wrap => {
      const input = $('input', wrap);
      const dlg = document.getElementById(wrap.dataset.datepicker);
      const grid = $('.cal__grid', dlg);
      const title = $('.cal__title', dlg);
      let view = new Date();
      let sel = null;

      const render = () => {
        title.textContent = view.getFullYear() + '年' + (view.getMonth() + 1) + '月';
        grid.innerHTML = '';
        const start = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
        const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
        const today = new Date().toDateString();
        for (let i = 0; i < start; i++) grid.append(document.createElement('span'));
        for (let d = 1; d <= days; d++) {
          const dt = new Date(view.getFullYear(), view.getMonth(), d);
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'cal__day';
          b.textContent = d;
          if (dt.toDateString() === today) b.classList.add('is-today');
          if (sel && dt.toDateString() === sel.toDateString()) b.setAttribute('aria-pressed', 'true');
          b.addEventListener('click', () => {
            sel = dt;
            input.value = dt.getFullYear() + '/' + (dt.getMonth() + 1) + '/' + d;
            closeDialog(dlg);
          });
          grid.append(b);
        }
      };

      input.addEventListener('click', () => { render(); dlg.showModal(); });
      const prev = $('[data-cal-prev]', dlg);
      const next = $('[data-cal-next]', dlg);
      prev.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); render(); });
      next.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); render(); });
    });
  }

  /* ---------- OTP (6桁コード入力) ---------- */
  function initOtp() {
    $$('[data-otp]').forEach(group => {
      const cells = $$('.otp__cell', group);
      const emit = () => group.dispatchEvent(new CustomEvent('otpchange', { detail: cells.map(c => c.value).join('') }));
      const fill = (digits, start) => {
        digits.split('').forEach((d, k) => { if (cells[start + k]) cells[start + k].value = d; });
        const next = Math.min(start + digits.length, cells.length - 1);
        cells[next].focus();
        emit();
      };
      cells.forEach((c, i) => {
        c.addEventListener('input', () => {
          const v = c.value.replace(/\D/g, '');
          if (v.length > 1) { fill(v, i); return; }
          c.value = v.slice(-1);
          if (c.value && cells[i + 1]) cells[i + 1].focus();
          emit();
        });
        c.addEventListener('keydown', e => {
          if (e.key === 'Backspace' && !c.value && cells[i - 1]) {
            cells[i - 1].value = '';
            cells[i - 1].focus();
            emit();
            e.preventDefault();
          }
          if (e.key === 'ArrowLeft' && cells[i - 1]) { e.preventDefault(); cells[i - 1].focus(); }
          if (e.key === 'ArrowRight' && cells[i + 1]) { e.preventDefault(); cells[i + 1].focus(); }
        });
        c.addEventListener('focus', () => c.select());
        c.addEventListener('paste', e => {
          e.preventDefault();
          const t = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
          if (t) fill(t, i);
        });
      });
      group.otpReset = () => { cells.forEach(c => { c.value = ''; }); cells[0].focus(); emit(); };
      group.otpValue = () => cells.map(c => c.value).join('');
    });
  }

  /* ---------- Sortable table + select all ---------- */
  function initTables() {
    $$('table[data-sortable]').forEach(tbl => {
      const tbody = tbl.tBodies[0];
      $$('th[data-sort]', tbl).forEach(th => {
        const label = th.textContent.trim();
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'th-btn';
        btn.textContent = label;
        th.textContent = '';
        th.append(btn);
        btn.addEventListener('click', () => {
          const asc = btn.dataset.dir !== 'asc';
          $$('.th-btn', tbl).forEach(b => { delete b.dataset.dir; });
          btn.dataset.dir = asc ? 'asc' : 'desc';
          const col = Array.from(th.parentNode.children).indexOf(th);
          const key = cell => cell.dataset.value !== undefined ? cell.dataset.value : cell.textContent.trim();
          const rows = Array.from(tbody.rows);
          rows.sort((a, b) => {
            const x = key(a.cells[col]), y = key(b.cells[col]);
            const n = parseFloat(x), m = parseFloat(y);
            const r = (!isNaN(n) && !isNaN(m)) ? n - m : x.localeCompare(y, 'ja');
            return asc ? r : -r;
          });
          rows.forEach(r => tbody.append(r));
        });
      });
    });

    $$('[data-select-all]').forEach(all => {
      const tbl = all.closest('table');
      const boxes = $$('tbody input[type="checkbox"]', tbl);
      const sync = () => {
        const n = boxes.filter(b => b.checked).length;
        all.checked = n === boxes.length;
        all.indeterminate = n > 0 && n < boxes.length;
        boxes.forEach(b => b.closest('tr').classList.toggle('is-selected', b.checked));
      };
      all.addEventListener('change', () => { boxes.forEach(b => { b.checked = all.checked; }); sync(); });
      boxes.forEach(b => b.addEventListener('change', sync));
      sync();
    });
  }

  /* ---------- Progress demo ---------- */
  function initProgress() {
    $$('[data-progress-run]').forEach(b => {
      b.addEventListener('click', () => {
        const bar = document.getElementById(b.dataset.progressRun);
        const label = b.dataset.progressLabel && document.getElementById(b.dataset.progressLabel);
        const holder = bar.closest('[role="progressbar"]');
        let v = 0;
        bar.style.width = '0%';
        const t = setInterval(() => {
          v = Math.min(v + 10, 100);
          bar.style.width = v + '%';
          if (label) label.textContent = v + '%';
          if (holder) holder.setAttribute('aria-valuenow', String(v));
          if (v >= 100) { clearInterval(t); showSnack('完了しました'); }
        }, 300);
      });
    });
  }

  /* ---------- Loading button demo ---------- */
  function initLoadButtons() {
    $$('[data-load]').forEach(b => {
      b.addEventListener('click', () => {
        b.classList.add('is-loading');
        b.disabled = true;
        setTimeout(() => {
          b.classList.remove('is-loading');
          b.disabled = false;
          showSnack(b.dataset.load || '完了しました');
        }, 1600);
      });
    });
  }

  /* ---------- Pager: 現在のページの丸を、ばね状に滑らせて動かす ---------- */
  function initPagers() {
    $$('[data-pager]').forEach(p => {
      const nums = $$('button[data-num]', p);
      const prev = $('[data-prev]', p);
      const next = $('[data-next]', p);
      const total = nums.length;
      const pill = document.createElement('span');
      pill.className = 'pager__pill';
      p.prepend(pill);
      let cur = 1;
      const place = () => {
        const b = nums[cur - 1];
        if (!b) return;
        pill.style.width = b.offsetWidth + 'px';
        pill.style.transform = 'translateX(' + b.offsetLeft + 'px)';
      };
      const set = n => {
        cur = Math.min(Math.max(n, 1), total);
        nums.forEach(b => {
          if (+b.dataset.num === cur) b.setAttribute('aria-current', 'page');
          else b.removeAttribute('aria-current');
        });
        prev.disabled = cur === 1;
        next.disabled = cur === total;
        place();
      };
      nums.forEach(b => b.addEventListener('click', () => set(+b.dataset.num)));
      prev.addEventListener('click', () => set(cur - 1));
      next.addEventListener('click', () => set(cur + 1));
      window.addEventListener('resize', place);
      set(1);
    });
  }

  /* ---------- Command palette (Ctrl K) ---------- */
  function initCommandPalette() {
    const CMDS = [
      { label: '新規作成', key: 'Ctrl N', run: () => showToast('新規作成の画面を開きます', 'info') },
      { label: '検索', key: '/', run: () => { const f = $('#navFilter'); if (f) f.focus(); } },
      { label: '設定を開く', key: '', run: () => { location.href = 'settings.html'; } },
      { label: 'テーマを切り替え', key: 'Ctrl T', run: () => $('#themeBtn').click() },
      { label: 'ホーム', key: '', run: () => { location.href = 'index.html'; } },
      { label: 'サインアウト', key: '', run: () => { location.href = 'auth.html'; } }
    ];

    const backdrop = document.createElement('div');
    backdrop.className = 'cmd-backdrop';
    backdrop.innerHTML =
      '<div class="cmd-panel" role="dialog" aria-modal="true" aria-label="コマンドパレット">' +
        '<input class="cmd-input" id="cmdInput" placeholder="コマンドを検索" aria-label="コマンドを検索" autocomplete="off">' +
        '<ul class="cmd-list" id="cmdList" role="listbox"><li class="cmd-hl" id="cmdHl" aria-hidden="true"></li></ul>' +
      '</div>';
    document.body.appendChild(backdrop);

    const input = $('#cmdInput', backdrop);
    const list = $('#cmdList', backdrop);
    const hl = $('#cmdHl', backdrop);
    let shown = [];
    let launching = false;
    const isOpen = () => backdrop.classList.contains('open');

    /* 選択はキーボードだけで動く。マウスを乗せても項目は動かない */
    function setSel(i) {
      const items = $$('.cmd-item', list);
      items.forEach((el, n) => { el.classList.toggle('sel', n === i); el.setAttribute('aria-selected', String(n === i)); });
      if (items[i]) hl.style.transform = 'translateY(' + (items[i].offsetTop - 8) + 'px)';
    }

    function render() {
      const q = input.value.trim().toLowerCase();
      shown = CMDS.filter(c => c.label.toLowerCase().includes(q));
      $$('.cmd-item, .cmd-empty', list).forEach(n => n.remove());
      if (!shown.length) {
        list.insertAdjacentHTML('beforeend', '<li class="cmd-empty">一致するコマンドがありません</li>');
        hl.style.opacity = 0;
        return;
      }
      hl.style.opacity = 1;
      shown.forEach((c, i) => {
        const li = document.createElement('li');
        li.className = 'cmd-item';
        li.setAttribute('role', 'option');
        const name = document.createElement('span');
        name.textContent = c.label;
        li.appendChild(name);
        if (c.key) {
          const k = document.createElement('kbd');
          k.className = 'cmd-key';
          k.textContent = c.key;
          li.appendChild(k);
        }
        li.addEventListener('click', () => run(i));
        list.appendChild(li);
      });
      setSel(0);
    }

    function open() {
      launching = false;
      backdrop.classList.add('open');
      input.value = '';
      render();
      setTimeout(() => input.focus(), 60);
    }
    function close() { backdrop.classList.remove('open'); }

    /* 押した項目が右へ流れて消え、パネルが閉じてから実行する */
    function run(i) {
      const c = shown[i];
      if (!c || launching) return;
      launching = true;
      setSel(i);
      const el = $$('.cmd-item', list)[i];
      if (el) el.classList.add('is-launch');
      setTimeout(() => { close(); launching = false; c.run(); }, 340);
    }
    function move(delta) {
      const items = $$('.cmd-item', list);
      if (!items.length) return;
      const cur = items.findIndex(el => el.classList.contains('sel'));
      const next = (cur + delta + items.length) % items.length;
      setSel(next);
      items[next].scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('input', render);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const cur = $$('.cmd-item', list).findIndex(el => el.classList.contains('sel'));
        run(Math.max(cur, 0));
      }
    });
    backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        isOpen() ? close() : open();
      } else if (e.key === 'Escape' && isOpen()) {
        close();
      }
    });
    const cb = $('#cmdBtn');
    if (cb) cb.addEventListener('click', open);
  }

  /* ---------- プラスボタン（作成メニュー）: 一行で作れる ----------
     CentralUI.fab({
       label: '作成',
       position: 'bottom-right',          // 省略で、置いた場所に出す
       items: [
         { label: 'メモ', icon: 'edit', onSelect: () => showToast('メモを作成') },
         { separator: true },
         { label: '削除', icon: 'trash', danger: true, onSelect: () => {} }
       ]
     }); */
  let fabSeq = 0;
  function fab(opts) {
    opts = opts || {};
    const n = ++fabSeq;
    const host = document.createElement('div');
    host.className = 'cui-fab' + (opts.position ? ' cui-fab--' + opts.position : '');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'float';
    btn.id = 'cui-fab-' + n;
    btn.setAttribute('aria-label', opts.label || '作成');
    btn.innerHTML = svg('plus');

    const menu = document.createElement('div');
    menu.className = 'menu menu--end';
    menu.id = 'cui-fab-menu-' + n;
    menu.dataset.place = opts.place || 'auto';
    menu.dataset.align = opts.align || 'end';
    btn.setAttribute('aria-controls', menu.id);
    btn.setAttribute('data-menu-toggle', '');

    (opts.items || []).forEach(it => {
      if (it.separator) {
        const sep = document.createElement('div');
        sep.className = 'menu__sep';
        sep.setAttribute('role', 'separator');
        menu.append(sep);
        return;
      }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'menu__item' + (it.danger ? ' menu__item--danger' : '');
      b.setAttribute('role', 'menuitem');
      if (it.icon) b.insertAdjacentHTML('beforeend', svg(it.icon));
      b.append(document.createTextNode(it.label));
      if (it.disabled) b.disabled = true;
      b.addEventListener('click', () => { if (typeof it.onSelect === 'function') it.onSelect(it); });
      menu.append(b);
    });

    host.append(btn, menu);
    (opts.parent || document.body).append(host);
    bindMenu(btn, menu);
    wireMenu(menu);
    return { button: btn, menu: menu, element: host, remove() { host.remove(); } };
  }

  /* 他のアプリから使う公開の窓口 */
  window.CentralUI = {
    version: '1.1.0',
    showToast: showToast,
    showSnack: showSnack,
    placeMenu: placeMenu,
    fab: fab,
    icons: ICON,
    theme: {
      get: () => document.documentElement.dataset.theme,
      set: setTheme,
      toggle: () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
    },
    account: accountApi
  };
  window.showToast = showToast;
  window.showSnack = showSnack;

  /* ---------- Tree（フォルダー）: 開閉を高さの変化でなめらかにし、項目を選べる ---------- */
  function initTrees() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('.tree details').forEach(d => {
      const sum = d.querySelector(':scope > summary');
      const kids = d.querySelector(':scope > .tree__kids');
      if (!sum || !kids) return;
      sum.setAttribute('aria-expanded', String(d.open));
      sum.addEventListener('click', e => {
        e.preventDefault();                       // ブラウザ標準の即時の開閉は使わない
        if (d.dataset.anim === '1') return;       // 動いている途中は受け付けない
        const opening = !d.open;
        sum.setAttribute('aria-expanded', String(opening));
        if (reduce) { d.open = opening; return; }
        d.dataset.anim = '1';
        if (opening) d.open = true;
        const h = kids.scrollHeight;
        kids.style.overflow = 'hidden';
        const body = kids.animate([
          { height: (opening ? 0 : h) + 'px', opacity: opening ? 0 : 1, transform: opening ? 'translateY(-6px)' : 'none' },
          { height: (opening ? h : 0) + 'px', opacity: opening ? 1 : 0, transform: opening ? 'none' : 'translateY(-6px)' }
        ], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
        // 中の項目も、少しずつずらして出入りさせる
        Array.from(kids.children).forEach((c, i) => {
          if (!c.animate) return;
          c.animate([
            { opacity: opening ? 0 : 1, transform: opening ? 'translateX(-6px)' : 'none' },
            { opacity: opening ? 1 : 0, transform: opening ? 'none' : 'translateX(-6px)' }
          ], { duration: 260, delay: (opening ? i : Math.max(0, kids.children.length - 1 - i)) * 28, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        });
        body.onfinish = () => {
          if (!opening) d.open = false;
          kids.style.overflow = '';
          d.dataset.anim = '';
        };
      });
    });

    // 項目を押すと選択になる（一つだけ選べる）
    $$('.tree').forEach(tree => {
      tree.addEventListener('click', e => {
        const row = e.target.closest('.tree__row, .tree__leaf');
        if (!row || !tree.contains(row)) return;
        $$('[aria-selected="true"]', tree).forEach(x => x.setAttribute('aria-selected', 'false'));
        row.setAttribute('aria-selected', 'true');
      });
    });
  }

  /* ---------- Code block: コピーボタン ---------- */
  function initCodeCopy() {
    $$('[data-copy]').forEach(b => {
      const label = $('.code__copy-label', b) || b;
      const idle = label.textContent;
      b.addEventListener('click', () => {
        const src = document.getElementById(b.dataset.copy);
        if (!src) return;
        const text = src.textContent;
        const fallback = () => {
          const ta = document.createElement('textarea');
          ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.append(ta); ta.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
          ta.remove();
          return ok;
        };
        const done = ok => {
          b.classList.toggle('is-done', ok);
          label.textContent = ok ? 'コピーしました' : 'コピーできませんでした';
          clearTimeout(b._t);
          b._t = setTimeout(() => { b.classList.remove('is-done'); label.textContent = idle; }, 1600);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(() => done(true), () => done(fallback()));
        } else {
          done(fallback());
        }
      });
    });
  }

  /* ---------- Init ---------- */
  function init() {
    let theme = 'dark';
    try { theme = localStorage.getItem('ui-theme') || 'dark'; } catch (e) { /* */ }
    const shell = document.body.hasAttribute('data-shell');
    if (shell) buildShell();
    setTheme(theme);
    if (shell) initCommandPalette();
    initAccount();
    initMenus();
    $$('[data-tabs]').forEach(initTabs);
    initDialogs();
    initSheets();
    initToggles();
    initSliders();
    initFields();
    initDatePickers();
    initOtp();
    initTables();
    initProgress();
    initLoadButtons();
    initPagers();
    initTrees();
    initCodeCopy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
