/* Universal UI - shared behaviour
   ページは data 属性で部品を宣言し、この1ファイルが動きを付ける。
   外部ライブラリ不要。file:// でも動く。 */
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
    more: '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>'
  };

  function svg(name, cls) {
    return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>';
  }

  /* ---------- Page registry (サイドバーの内容) ---------- */
  const PAGES = [
    { id: 'index', href: 'index.html', label: 'ホーム', group: '概要' },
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
    { id: 'data', href: 'data.html', label: 'リスト・表・カード', group: 'コンポーネント' }
  ];

  /* ---------- Shell: sidebar + topbar を組み立てる ---------- */
  function buildShell() {
    const current = document.body.dataset.page || '';
    const main = $('main');
    if (!main) return;

    const groups = [];
    PAGES.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });
    const navHTML = groups.map(g =>
      '<div class="nav__group">' + g + '</div>' +
      PAGES.filter(p => p.group === g).map(p =>
        '<a href="' + p.href + '"' + (p.id === current ? ' aria-current="page"' : '') + '><span class="nav__label">' + p.label + '</span></a>'
      ).join('')
    ).join('');

    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    sidebar.setAttribute('aria-label', 'ページ一覧');
    sidebar.innerHTML =
      '<div class="sidebar__head">' +
        '<button class="icon-btn" id="sbToggle" type="button" aria-label="サイドバーを開閉">' + svg('menu') + '</button>' +
        '<span class="sidebar__brand">Universal UI</span>' +
      '</div>' +
      '<nav class="nav">' + navHTML + '</nav>';

    const wrap = document.createElement('div');
    wrap.className = 'main';
    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML =
      '<button class="icon-btn" id="mobileMenu" type="button" aria-label="メニューを開く">' + svg('menu') + '</button>' +
      '<label class="searchbar">' + svg('search') +
        '<input id="navFilter" type="search" placeholder="コンポーネントを検索" aria-label="コンポーネントを検索" autocomplete="off"/>' +
      '</label>' +
      '<button class="icon-btn" id="themeBtn" type="button" aria-label="ダーク/ライトを切り替え">' + svg('moon') + '</button>';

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

    $('#navFilter').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      $$('.nav a', sidebar).forEach(a => { a.hidden = q !== '' && !a.textContent.toLowerCase().includes(q); });
      $$('.nav__group', sidebar).forEach(g => {
        let n = g.nextElementSibling, any = false;
        while (n && n.tagName === 'A') { if (!n.hidden) any = true; n = n.nextElementSibling; }
        g.hidden = !any;
      });
    });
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

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    const btn = $('#themeBtn');
    if (btn) {
      btn.innerHTML = svg(t === 'dark' ? 'sun' : 'moon');
      btn.setAttribute('aria-label', t === 'dark' ? 'ライトに切り替え' : 'ダークに切り替え');
    }
    try { localStorage.setItem('ui-theme', t); } catch (e) { /* */ }
  }

  /* ---------- Snackbar ---------- */
  let snackStack = null;
  function showSnack(message, actionLabel, onAction) {
    if (!snackStack) {
      snackStack = document.createElement('div');
      snackStack.className = 'snack-stack';
      snackStack.setAttribute('role', 'status');
      snackStack.setAttribute('aria-live', 'polite');
      document.body.append(snackStack);
    }
    const el = document.createElement('div');
    el.className = 'snack';
    const text = document.createElement('span');
    text.textContent = message;
    el.append(text);
    let timer;
    const remove = () => {
      clearTimeout(timer);
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 200);
    };
    if (actionLabel) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'snack__action';
      b.textContent = actionLabel;
      b.addEventListener('click', () => { if (onAction) onAction(); remove(); });
      el.append(b);
    }
    snackStack.append(el);
    timer = setTimeout(remove, 4500);
  }
  window.showSnack = showSnack;

  /* ---------- Menus (dropdown / select / checkable) ---------- */
  function closeMenus(except) {
    $$('.menu.is-open').forEach(m => {
      if (m === except) return;
      m.classList.remove('is-open');
      const t = document.querySelector('[aria-controls="' + m.id + '"]');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }

  function initMenus() {
    $$('[data-menu-toggle]').forEach(btn => {
      const menu = document.getElementById(btn.getAttribute('aria-controls'));
      if (!menu) return;
      btn.setAttribute('aria-haspopup', 'menu');
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = !menu.classList.contains('is-open');
        closeMenus(menu);
        menu.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
        if (open) {
          const first = $('.menu__item:not(:disabled)', menu);
          if (first && e.detail === 0) first.focus();
        }
      });
    });

    $$('.menu').forEach(menu => {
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
        const i = items.indexOf(document.activeElement);
        const n = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
        items[n].focus();
      });
    });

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
        if (!inside) d.close();
      });
      $$('[data-close-dialog]', d).forEach(b => b.addEventListener('click', () => d.close()));
    });
  }

  /* ---------- Bottom sheet ---------- */
  function initSheets() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    document.body.append(scrim);
    const close = () => {
      $$('.sheet.is-open').forEach(s => s.classList.remove('is-open'));
      scrim.classList.remove('is-open');
    };
    $$('[data-open-sheet]').forEach(b => b.addEventListener('click', () => {
      const s = document.getElementById(b.dataset.openSheet);
      if (!s) return;
      s.classList.add('is-open');
      scrim.classList.add('is-open');
    }));
    scrim.addEventListener('click', close);
    $$('[data-close-sheet]').forEach(b => b.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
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
            dlg.close();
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

  /* ---------- Pager demo ---------- */
  function initPagers() {
    $$('[data-pager]').forEach(p => {
      const nums = $$('button[data-num]', p);
      const prev = $('[data-prev]', p);
      const next = $('[data-next]', p);
      const total = nums.length;
      let cur = 1;
      const set = n => {
        cur = Math.min(Math.max(n, 1), total);
        nums.forEach(b => {
          if (+b.dataset.num === cur) b.setAttribute('aria-current', 'page');
          else b.removeAttribute('aria-current');
        });
        prev.disabled = cur === 1;
        next.disabled = cur === total;
      };
      nums.forEach(b => b.addEventListener('click', () => set(+b.dataset.num)));
      prev.addEventListener('click', () => set(cur - 1));
      next.addEventListener('click', () => set(cur + 1));
      set(1);
    });
  }

  /* ---------- Init ---------- */
  function init() {
    let theme = 'dark';
    try { theme = localStorage.getItem('ui-theme') || 'dark'; } catch (e) { /* */ }
    buildShell();
    setTheme(theme);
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
