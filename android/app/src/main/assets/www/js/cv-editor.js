/* =====================================================================
   CV & PDF STUDIO v3 — CORE APP CONTROLLER
   - 100% Unified Light/Dark Mode Toggle
   - 100% Color Theme Sync across ALL 15 CV Templates
   - 100% Complete Bilingual AR/EN Switching (UI + CV Headings + Samples)
   ===================================================================== */
(function () {
  window.siteLang = 'ar';
  window.currentCvLang = 'ar';
  let activeView = 'landing';
  let deferredPwaPrompt = null;
  let userPickedColor = null; // persists user's chosen swatch or custom color

  /* ===== TOAST ===== */
  let toastTimer;
  window.showToast = function (msg) {
    const el = document.getElementById('appToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  /* ===== VIEW NAVIGATION ===== */
  window.switchView = function (view, opts = {}) {
    activeView = view;
    toggleMobileControls(false);
    document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('view-' + view);
    if (target) target.classList.add('active');
    document.querySelectorAll('.mode-btn, .mbn-btn[data-view]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-view') === view);
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (view === 'cv') {
      if (opts.theme) sTheme(opts.theme);
      if (opts.doc) switchDocMode(opts.doc);
      computeCvScore(window.siteLang);
      updateQrWidget();
      requestAnimationFrame(fitCvToPhoneViewport);
    }
    if (view === 'pdf' && opts.tool && typeof window.switchPdfTab === 'function') {
      window.switchPdfTab(opts.tool);
    }
  };

  /* ===== MOBILE BOTTOM SHEET DRAWER & PHONE A4 VIEWPORT SCALING ===== */
  window.toggleMobileControls = function (open) {
    const panel = document.getElementById('studioPanel');
    const bg = document.getElementById('sheetBackdrop');
    if (!panel || !bg) return;
    const shouldOpen = typeof open === 'boolean' ? open : !panel.classList.contains('mob-open');
    panel.classList.toggle('mob-open', shouldOpen);
    bg.classList.toggle('open', shouldOpen);
    document.body.classList.toggle('sheet-locked', shouldOpen);
  };

  function syncMobModeBtnLabel() {
    const lbl = document.getElementById('mobModeToggleLbl');
    const btn = document.getElementById('mobModeToggleBtn');
    const isEdit = document.body.classList.contains('mob-edit-mode');
    const dict = window.I18N[window.siteLang] || window.I18N.ar;
    if (lbl) lbl.textContent = isEdit ? (dict['mob.viewFit'] || 'منظور A4') : (dict['mob.viewEdit'] || 'تعديل مريح');
    if (btn) btn.classList.toggle('active', isEdit);
  }

  window.toggleMobileCvMode = function () {
    document.body.classList.toggle('mob-edit-mode');
    syncMobModeBtnLabel();
    requestAnimationFrame(fitCvToPhoneViewport);
  };

  window.fitCvToPhoneViewport = function () {
    const wrap = document.getElementById('cvSheetWrap');
    const cvEl = document.getElementById('cvPageEl');
    const clEl = document.getElementById('coverLetterEl');
    if (!wrap || !cvEl) return;

    const isMobile = window.innerWidth <= 900;
    const isEdit = document.body.classList.contains('mob-edit-mode');
    const isCover = document.body.classList.contains('printing-cover');
    const activeSheet = (isCover && clEl) ? clEl : cvEl;
    const inactiveSheet = (isCover && clEl) ? cvEl : clEl;

    if (inactiveSheet) inactiveSheet.style.transform = '';

    if (!isMobile || isEdit) {
      cvEl.style.transform = '';
      if (clEl) clEl.style.transform = '';
      wrap.style.height = '';
      return;
    }

    const availW = wrap.clientWidth || (window.innerWidth - 20);
    const baseW = 850;
    const scale = Math.min(1, availW / baseW);
    activeSheet.style.transform = 'scale(' + scale.toFixed(4) + ')';
    // Adjust wrapper height so there is zero trailing blank space below scaled paper
    const naturalH = activeSheet.scrollHeight || 1120;
    wrap.style.height = Math.ceil(naturalH * scale) + 'px';
  };

  window.addEventListener('resize', () => {
    if (activeView === 'cv') fitCvToPhoneViewport();
  });

  window.openEditorWith = function (themeId) {
    switchView('cv', { theme: themeId, doc: 'cv' });
  };

  /* ===== UNIFIED DARK / LIGHT MODE ===== */
  function syncDarkBtnLabel() {
    const isDark = document.body.classList.contains('dark-ui');
    const ico = document.getElementById('darkModeIco');
    const mobIco = document.getElementById('mobDarkIco');
    const lbl = document.getElementById('darkModeLbl');
    const dict = window.I18N[window.siteLang] || window.I18N.ar;
    if (ico) ico.textContent = isDark ? '☀️' : '🌙';
    if (mobIco) mobIco.textContent = isDark ? '☀️' : '🌙';
    if (lbl) lbl.textContent = isDark ? dict['nav.modeLight'] : dict['nav.modeDark'];
  }

  window.toggleDarkUi = function () {
    document.body.classList.toggle('dark-ui');
    const isDark = document.body.classList.contains('dark-ui');
    try { localStorage.setItem('studioDarkUi', isDark ? '1' : '0'); } catch (e) {}
    syncDarkBtnLabel();
  };

  /* ===== HERO STAGE TAB ===== */
  window.switchHeroStage = function (tab, btn) {
    document.querySelectorAll('.stage-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const cvBox = document.getElementById('heroStageCv');
    const pdfBox = document.getElementById('heroStagePdf');
    if (cvBox) cvBox.style.display = tab === 'cv' ? 'grid' : 'none';
    if (pdfBox) pdfBox.style.display = tab === 'pdf' ? 'grid' : 'none';
  };

  /* ===== TRANSLATE CV HEADINGS & BUTTONS SPECIFICALLY BY CV LANGUAGE ===== */
  function translateCvChrome(cvLang) {
    const dict = window.I18N[cvLang] || window.I18N.ar;
    const cvRoot = document.getElementById('cvPageEl');
    if (!cvRoot) return;
    cvRoot.querySelectorAll('[data-i18n^="cv."]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
  }

  /* ===== FULL SITE I18N ENGINE ===== */
  window.applyI18n = function (lang) {
    window.siteLang = lang;
    const dict = window.I18N[lang] || window.I18N.ar;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      // Leave cv.* headings to follow currentCvLang when inside CV sheet
      if (k.startsWith('cv.')) return;
      const v = dict[k];
      if (!v) return;
      if (k.endsWith('.html')) el.innerHTML = v;
      else el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const v = dict[el.getAttribute('data-i18n-placeholder')];
      if (v) el.placeholder = v;
    });
    if (dict['meta.title']) document.title = dict['meta.title'];
    const langTxt = document.getElementById('siteLangTxt');
    if (langTxt) langTxt.textContent = lang === 'ar' ? 'EN' : 'عربي';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.body.classList.toggle('lang-ar', lang === 'ar');
    document.body.classList.toggle('lang-en', lang === 'en');
    syncDarkBtnLabel();
    syncMobModeBtnLabel();
    syncTplSelect();
    renderAllGalleries();
    const cur = window.ALL_THEMES.find(c => document.body.classList.contains(c)) || 'theme-nova';
    updateAtsNotice(cur);
    computeCvScore(lang);
  };

  window.toggleSiteLang = function () {
    const next = window.siteLang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('siteLang', next); } catch (e) {}
    applyI18n(next);
    // Sync CV language too so zero Arabic remains when switching site to English (and vice versa!)
    sLang(next);
  };

  /* ===== SIDEBAR PANEL TABS ===== */
  window.switchPanelTab = function (tab, btn) {
    document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('.panel-pane').forEach(p => p.classList.remove('active'));
    const pane = document.getElementById('pane-' + tab);
    if (pane) pane.classList.add('active');
    if (tab === 'score') computeCvScore(window.siteLang);
  };

  /* ===== CV vs COVER LETTER MODE ===== */
  window.switchDocMode = function (mode) {
    const clEl = document.getElementById('coverLetterEl');
    document.querySelectorAll('.doc-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-doc') === mode));
    if (mode === 'cover') {
      syncCoverFromCv();
      if (clEl) clEl.classList.add('active');
      document.body.classList.add('printing-cover');
    } else {
      if (clEl) clEl.classList.remove('active');
      document.body.classList.remove('printing-cover');
    }
    requestAnimationFrame(fitCvToPhoneViewport);
  };

  window.syncCoverFromCv = function () {
    const nm = document.querySelector('.cname')?.innerText || '';
    const tt = document.querySelector('.ctit')?.innerText || '';
    const cn = document.querySelector('.ccon')?.innerHTML || '';
    const set = (id, v, html) => { const el = document.getElementById(id); if (el) { if (html) el.innerHTML = v; else el.innerText = v; } };
    set('clName', nm);
    set('clTitle', tt);
    set('clContact', cn, true);
    set('clSigName', nm);
  };

  /* ===== GALLERIES & TEMPLATE SWITCHER ===== */
  window.syncTplSelect = function () {
    const sel = document.getElementById('tplSelect');
    if (!sel) return;
    const cur = window.ALL_THEMES.find(c => document.body.classList.contains(c)) || sel.value || 'theme-nova';
    const lang = window.siteLang === 'en' ? 'en' : 'ar';
    sel.innerHTML = window.TEMPLATES.map(o => `<option value="${o.id}">${o[lang].name} — ${o[lang].badge}</option>`).join('');
    sel.value = window.ALL_THEMES.includes(cur) ? cur : 'theme-nova';
  };

  function renderGalleryInto(containerId, isModal) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    const lang = window.siteLang === 'en' ? 'en' : 'ar';
    const activeTheme = window.ALL_THEMES.find(c => document.body.classList.contains(c)) || 'theme-nova';
    grid.innerHTML = window.TEMPLATES.map((o, i) => {
      const t = o[lang];
      const clickFn = isModal ? `sTheme('${o.id}');closeTplModal()` : `openEditorWith('${o.id}')`;
      const activeCls = (isModal && activeTheme === o.id) ? ' active-tpl' : '';
      return `<div class="tc tpl-item${activeCls}" data-cat="${o.cat}" data-theme="${o.id}" onclick="${clickFn}">
        ${window.buildMiniPreview(o, i, lang)}
        <div class="tlbl"><span class="tn">${t.name}</span><span class="tbdg" style="background:${o.badgeBg};color:${o.badgeClr}">${t.badge}</span></div>
        <div class="t-desc">${t.desc}</div>
      </div>`;
    }).join('');
  }

  window.renderAllGalleries = function () {
    renderGalleryInto('tplGrid', false);
    renderGalleryInto('tplModGrid', true);
  };

  window.filterTpls = function (cat, btn, gridId) {
    const parent = btn?.parentElement;
    if (parent) parent.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    document.querySelectorAll('#' + gridId + ' .tpl-item').forEach(item => {
      item.style.display = (cat === 'all' || item.getAttribute('data-cat') === cat) ? 'flex' : 'none';
    });
  };

  window.openTplModal = function () {
    renderAllGalleries();
    const m = document.getElementById('tplModal');
    if (m) m.style.display = 'flex';
  };
  window.closeTplModal = function () {
    const m = document.getElementById('tplModal');
    if (m) m.style.display = 'none';
  };

  window.updateAtsNotice = function (t) {
    const banner = document.getElementById('atsNotice');
    if (!banner) return;
    const isNoPhoto = window.NO_PHOTO_THEMES.includes(t);
    if (isNoPhoto) {
      banner.style.display = 'flex';
      banner.innerHTML = window.siteLang === 'ar'
        ? '<strong>قالب ATS معتمد بدون صورة:</strong> مصمم لاجتياز أنظمة الفرز الآلي للشركات العالمية بنسبة 100%.'
        : '<strong>ATS-Certified (No Photo):</strong> Engineered for maximum compatibility with global corporate ATS scanners.';
    } else {
      banner.style.display = 'none';
    }
  };

  function applyColorVars(p, r, s) {
    document.documentElement.style.setProperty('--cv-primary', p);
    document.documentElement.style.setProperty('--cv-rgb', r);
    if (s) document.documentElement.style.setProperty('--cv-sidebar', s);
    document.querySelectorAll('.cd').forEach(d => {
      const hex = (d.getAttribute('data-hex') || '').toLowerCase();
      d.classList.toggle('active', hex === p.toLowerCase());
    });
  }

  window.sTheme = function (rawT) {
    const t = window.ALL_THEMES.includes(rawT) ? rawT : (window.LEGACY_THEME_MAP[rawT] || 'theme-nova');
    window.ALL_THEMES.forEach(c => document.body.classList.remove(c));
    document.body.classList.add(t);
    const sel = document.getElementById('tplSelect');
    if (sel && sel.value !== t) sel.value = t;
    document.querySelectorAll('#tplModGrid .tpl-item').forEach(c => {
      c.classList.toggle('active-tpl', c.getAttribute('data-theme') === t);
    });
    // Apply template's signature default palette unless user already chose a custom color swatch
    const meta = window.TEMPLATES.find(x => x.id === t);
    if (userPickedColor) {
      applyColorVars(userPickedColor[0], userPickedColor[1], userPickedColor[2]);
    } else if (meta && meta.palette) {
      applyColorVars(meta.palette[0], meta.palette[1], meta.palette[2]);
    }
    updateAtsNotice(t);
  };

  /* ===== COLOR SWATCHES & CUSTOM COLOR (WORKS ON ALL 15 TEMPLATES!) ===== */
  window.sClr = function (p, r, s, el) {
    userPickedColor = [p, r, s];
    applyColorVars(p, r, s);
    if (el && el.classList.contains('cd')) {
      document.querySelectorAll('.cd').forEach(d => d.classList.remove('active'));
      el.classList.add('active');
    }
  };
  window.sCclr = function (i) {
    const h = i.value;
    const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16);
    const dark = `rgb(${Math.round(r * 0.45)},${Math.round(g * 0.45)},${Math.round(b * 0.45)})`;
    userPickedColor = [h, `${r},${g},${b}`, dark];
    applyColorVars(h, `${r},${g},${b}`, dark);
    document.querySelectorAll('.cd').forEach(d => d.classList.remove('active'));
  };

  window.setPhotoShape = function (shape, btn) {
    ['photo-circle', 'photo-rounded', 'photo-arch', 'photo-square', 'photo-hidden'].forEach(c => document.body.classList.remove(c));
    if (shape !== 'auto') document.body.classList.add('photo-' + shape);
    if (btn) {
      btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
  };
  window.setDensity = function (d, btn) {
    document.body.classList.remove('density-compact', 'density-airy');
    if (d !== 'normal') document.body.classList.add('density-' + d);
    if (btn) {
      btn.parentElement.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
  };
  window.setFontScale = function (v) {
    document.documentElement.style.setProperty('--cv-font-scale', v);
    const lbl = document.getElementById('fontScaleVal');
    if (lbl) lbl.textContent = Math.round(v * 100) + '%';
  };
  window.toggleKpis = function (checked) { document.body.classList.toggle('show-kpis', !!checked); };
  window.toggleQr = function (checked) { document.body.classList.toggle('show-qr', !!checked); if (checked) updateQrWidget(); };

  /* ===== LOAD BILINGUAL CV & COVER LETTER SAMPLE ===== */
  window.loadCvSample = function (l) {
    window.currentCvLang = l;
    const s = window.CV_SAMPLES[l];
    if (!s) return;
    translateCvChrome(l);

    const q = sel => document.querySelector(sel);
    if (q('.cname')) q('.cname').innerText = s.name;
    if (q('.ctit')) q('.ctit').innerText = s.title;
    if (q('.ccon')) q('.ccon').innerHTML = s.contact;
    const sumEl = document.getElementById('sumEl');
    if (sumEl) sumEl.innerText = s.summary;

    const kpiBox = document.getElementById('kpiStrip');
    if (kpiBox && s.kpis) {
      kpiBox.innerHTML = s.kpis.map(k =>
        `<div class="kpi-card"><div class="kpi-num eb" contenteditable="true">${k.n}</div><div class="kpi-lbl eb" contenteditable="true">${k.l}</div></div>`
      ).join('');
    }
    const sList = document.getElementById('skillsList');
    if (sList) {
      sList.innerHTML = s.skills.map(sk =>
        `<div class="ei"><div class="iact"><button type="button" class="ab cl" onclick="cln(this)" title="Copy">📋</button><button type="button" class="ab dl" onclick="dl(this)" title="Delete">🗑️</button></div><div class="eb" contenteditable="true" style="font-size:12.5px">${sk}</div></div>`
      ).join('');
    }
    const langBox = document.getElementById('languagesList');
    if (langBox) {
      langBox.innerHTML = s.languages.map(lg =>
        `<div class="ei"><div class="iact"><button type="button" class="ab dl" onclick="dl(this)" title="Delete">🗑️</button></div><div class="eb" contenteditable="true" style="font-size:12.5px">${lg}</div></div>`
      ).join('');
    }
    const contactBox = document.getElementById('contactList');
    if (contactBox) {
      contactBox.innerHTML = `<div class="ei"><div class="iact"><button type="button" class="ab dl" onclick="dl(this)" title="Delete">🗑️</button></div><div class="eb" contenteditable="true" style="font-size:12px">${s.social}</div></div>`;
    }
    const expList = document.getElementById('expList');
    if (expList) {
      const enhTxt = l === 'ar' ? 'حسّن' : 'Enhance';
      expList.innerHTML = s.experiences.map(exp =>
        `<div class="ei">
          <div class="iact"><button type="button" class="ab mg" onclick="enh(this)">🪄 <span>${enhTxt}</span></button><button type="button" class="ab cl" onclick="cln(this)">📋</button><button type="button" class="ab dl" onclick="dl(this)">🗑️</button></div>
          <div class="jh"><div><span class="jr eb" contenteditable="true">${exp.role}</span><span style="color:#94a3b8;margin:0 4px">—</span><span class="jco eb" contenteditable="true">${exp.company}</span></div><div class="jd eb" contenteditable="true">${exp.period}</div></div>
          <ul class="buls eb" contenteditable="true">${exp.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        </div>`
      ).join('');
    }
    const eduList = document.getElementById('eduList');
    if (eduList) {
      eduList.innerHTML = s.educations.map(edu =>
        `<div class="ei">
          <div class="iact"><button type="button" class="ab cl" onclick="cln(this)">📋</button><button type="button" class="ab dl" onclick="dl(this)">🗑️</button></div>
          <div class="jh"><span class="jr eb" contenteditable="true">${edu.degree}</span><div class="jd eb" contenteditable="true">${edu.period}</div></div>
          <div class="buls eb" contenteditable="true">${edu.school}</div>
        </div>`
      ).join('');
    }
    if (s.cover) {
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.innerText = v; };
      set('clDate', s.cover.date);
      set('clTo', s.cover.to);
      set('clCompany', s.cover.company);
      set('clSubject', s.cover.subject);
      set('clP1', s.cover.p1);
      set('clP2', s.cover.p2);
      set('clP3', s.cover.p3);
      set('clSignOff', s.cover.signOff);
      syncCoverFromCv();
    }
    const qrInp = document.getElementById('qrUrlInput');
    if (qrInp && !qrInp.value) qrInp.value = s.qrUrl;
    updateQrWidget();
    computeCvScore(window.siteLang);
  };

  window.sLang = function (l, btn, preserve = false) {
    window.currentCvLang = l;
    document.querySelectorAll('.cv-lang-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-cvlang') === l));
    const cvp = document.getElementById('cvPageEl');
    const cl = document.getElementById('coverLetterEl');
    [cvp, cl].forEach(el => {
      if (!el) return;
      el.classList.toggle('cv-rtl', l === 'ar');
      el.classList.toggle('cv-ltr', l === 'en');
    });
    // Always translate CV headings, buttons, and photo prompt immediately!
    translateCvChrome(l);
    if (!preserve) loadCvSample(l);
  };

  /* ===== INLINE ITEM CRUD ===== */
  window.dl = function (b) {
    const i = b.closest('.ei');
    if (i && confirm(window.siteLang === 'ar' ? 'حذف هذا العنصر؟' : 'Delete this item?')) { i.remove(); computeCvScore(window.siteLang); }
  };
  window.cln = function (b) {
    const i = b.closest('.ei');
    if (i) { i.after(i.cloneNode(true)); computeCvScore(window.siteLang); }
  };
  window.addSkill = function (t) {
    const l = document.getElementById('skillsList'), ar = window.currentCvLang === 'ar';
    const d = document.createElement('div'); d.className = 'ei';
    d.innerHTML = `<div class="iact"><button type="button" class="ab cl" onclick="cln(this)">📋</button><button type="button" class="ab dl" onclick="dl(this)">🗑️</button></div><div class="eb" contenteditable="true" style="font-size:12.5px">${t || (ar ? '• مهارة جديدة' : '• New Skill')}</div>`;
    l.appendChild(d); computeCvScore(window.siteLang);
  };
  window.addExp = function () {
    const l = document.getElementById('expList'), ar = window.currentCvLang === 'ar';
    const d = document.createElement('div'); d.className = 'ei';
    d.innerHTML = `<div class="iact"><button type="button" class="ab mg" onclick="enh(this)">🪄 <span>${ar ? 'حسّن' : 'Enhance'}</span></button><button type="button" class="ab cl" onclick="cln(this)">📋</button><button type="button" class="ab dl" onclick="dl(this)">🗑️</button></div><div class="jh"><div><span class="jr eb" contenteditable="true">${ar ? 'المسمى الوظيفي' : 'Job Title'}</span><span style="color:#94a3b8;margin:0 4px">—</span><span class="jco eb" contenteditable="true">${ar ? 'اسم الشركة' : 'Company Name'}</span></div><div class="jd eb" contenteditable="true">${ar ? '2025 – الحالي' : '2025 – Present'}</div></div><ul class="buls eb" contenteditable="true"><li>${ar ? 'اكتب أبرز إنجاز رقمي حققته هنا...' : 'Key quantifiable achievement here...'}</li></ul>`;
    l.appendChild(d); computeCvScore(window.siteLang);
  };
  window.addEdu = function () {
    const l = document.getElementById('eduList'), ar = window.currentCvLang === 'ar';
    const d = document.createElement('div'); d.className = 'ei';
    d.innerHTML = `<div class="iact"><button type="button" class="ab cl" onclick="cln(this)">📋</button><button type="button" class="ab dl" onclick="dl(this)">🗑️</button></div><div class="jh"><span class="jr eb" contenteditable="true">${ar ? 'اسم الشهادة أو الدبلوم' : 'Degree Title'}</span><div class="jd eb" contenteditable="true">2024</div></div><div class="buls eb" contenteditable="true">${ar ? 'اسم الجامعة' : 'University Name'}</div>`;
    l.appendChild(d); computeCvScore(window.siteLang);
  };

  /* ===== PHOTO UPLOAD & DRAG ===== */
  window.ldImg = function (e) {
    const f = e.target.files[0]; if (!f) return;
    if (!f.type.startsWith('image/')) { alert(window.siteLang === 'ar' ? 'الرجاء اختيار ملف صورة.' : 'Please pick an image file.'); return; }
    if (f.size > 6 * 1024 * 1024) { alert(window.siteLang === 'ar' ? 'الحجم الأقصى 6 ميغابايت.' : 'Max image size is 6 MB.'); return; }
    const r = new FileReader();
    r.onload = ev => {
      const img = document.getElementById('pImg');
      img.src = ev.target.result; img.style.display = 'block'; img.style.objectPosition = '50% 50%'; img.setAttribute('draggable', 'false');
      document.getElementById('pPh').style.display = 'none';
      img.closest('.phwrap')?.classList.add('has-photo');
    };
    r.readAsDataURL(f);
    e.target.value = '';
  };
  window.clearPhoto = function () {
    const img = document.getElementById('pImg'); if (!img) return;
    img.src = ''; img.style.display = 'none';
    const ph = document.getElementById('pPh'); if (ph) ph.style.display = '';
    img.closest('.phwrap')?.classList.remove('has-photo');
  };

  (function initPhotoDrag() {
    const img = document.getElementById('pImg'); if (!img) return;
    let dragging = false, sx, sy, ox, oy;
    const readPos = () => { const p = (img.style.objectPosition || '50% 50%').split(' '); return [parseFloat(p[0]) || 50, parseFloat(p[1]) || 50]; };
    img.addEventListener('pointerdown', e => {
      if (img.style.display === 'none') return;
      dragging = true; sx = e.clientX; sy = e.clientY; [ox, oy] = readPos();
      try { img.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    });
    img.addEventListener('pointermove', e => {
      if (!dragging) return;
      const nx = Math.max(0, Math.min(100, ox - (e.clientX - sx) / (img.clientWidth || 160) * 100));
      const ny = Math.max(0, Math.min(100, oy - (e.clientY - sy) / (img.clientHeight || 160) * 100));
      img.style.objectPosition = `${nx.toFixed(1)}% ${ny.toFixed(1)}%`;
    });
    img.addEventListener('pointerup', () => dragging = false);
    img.addEventListener('pointercancel', () => dragging = false);
  })();

  /* ===== QUICK-FILL ASSISTANT ===== */
  const skD = {
    cc: ['Customer Operations (CRM)', 'SLA & KPI Tracking', 'Escalation Management', 'Quality Assurance', 'Workforce Management', 'Zendesk & Freshdesk', 'CSAT Optimization'],
    da: ['Data Analysis & BI', 'SQL Optimization', 'Power BI & Tableau', 'Advanced Excel', 'Python Analytics', 'Dashboard Automation', 'ETL Pipelines'],
    it: ['JavaScript / TypeScript', 'React & Next.js', 'Node.js & REST APIs', 'Cloudflare Workers', 'Docker & CI/CD', 'Git & DevOps', 'System Architecture'],
    sm: ['B2B & B2C Sales', 'Lead Generation', 'Contract Negotiation', 'Account Management', 'Growth Marketing', 'Revenue Analytics', 'CRM Pipelines'],
    mg: ['Strategic Leadership', 'Performance Coaching', 'Agile & Scrum', 'Budget Optimization', 'Process Automation', 'OKR Planning', 'Change Management']
  };
  const sT = {
    ex: { ar: 'قائد عمليات ذو خبرة استراتيجية في رفع كفاءة فرق العمل، تحسين مؤشرات الجودة (SLA)، وبناء لوحات تقارير مؤتمتة تدعم اتخاذ القرار.', en: 'Strategic Operations Leader with proven track record optimizing team performance, exceeding SLA targets, and engineering automated BI reporting systems.' },
    rs: { ar: 'أخصائي عمليات موجه للنتائج، ساهم في رفع رضا العملاء بنسبة 25% وتقليص وقت التقارير 40% عبر الأتمتة وتحليل البيانات.', en: 'Metrics-focused specialist who elevated CSAT scores by 25% and cut reporting turnaround by 40% through workflow automation.' },
    mo: { ar: 'محترف عصري يجمع بين القيادة الفعّالة وأدوات التحليل والأتمتة الحديثة لبناء عمليات مرنة وسريعة النمو.', en: 'Modern leader blending agile team mentorship with real-time data analytics and automation to build high-velocity operations.' }
  };
  let draftSum = '';
  window.openAI = function () { document.getElementById('aiOv').style.display = 'flex'; sugSkl(); };
  window.cAI = function () { document.getElementById('aiOv').style.display = 'none'; };
  window.swTab = function (t, b) {
    document.querySelectorAll('.mtabs .mtab').forEach(x => x.classList.remove('active'));
    if (b) b.classList.add('active');
    ['p', 's', 'su'].forEach(k => { const el = document.getElementById('t' + k.toUpperCase()); if (el) el.style.display = k === t ? 'flex' : 'none'; });
  };
  window.pFill = function () {
    const tx = document.getElementById('rawT').value.trim(); if (!tx) return;
    const em = tx.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    const ph = tx.match(/(\+?\d[\d -]{7,}\d)/);
    const ls = tx.split('\n').map(l => l.trim()).filter(Boolean);
    if (ls[0]) {
      const fl = ls[0].replace(/اسمي|أنا|name is|i am|my name is/gi, '').replace(/[:\-]/g, '').trim();
      if (fl.length > 2 && fl.length < 40) document.querySelector('.cname').innerText = fl;
    }
    let cs = [];
    if (/بغداد|baghdad/i.test(tx)) cs.push('📍 ' + (window.currentCvLang === 'ar' ? 'بغداد، العراق' : 'Baghdad, Iraq'));
    if (ph) cs.push('📞 ' + ph[0]);
    if (em) cs.push('✉️ ' + em[0]);
    if (cs.length) document.querySelector('.ccon').innerText = cs.join(' | ');
    const bio = ls.find(l => l.length > 42 && !l.includes('@'));
    if (bio) document.getElementById('sumEl').innerText = bio;
    showToast(window.siteLang === 'ar' ? 'تم استخراج البيانات وتعبئة السيرة' : 'Details extracted and applied');
    computeCvScore(window.siteLang); cAI();
  };
  window.sugSkl = function () {
    const d = document.getElementById('domS').value, g = document.getElementById('sGrid');
    g.innerHTML = '';
    (skD[d] || skD.cc).forEach(s => {
      const p = document.createElement('div'); p.className = 'ap'; p.textContent = '+ ' + s;
      p.onclick = () => { addSkill('• ' + s); p.style.background = '#059669'; p.style.color = '#fff'; p.textContent = '✓ ' + s; };
      g.appendChild(p);
    });
  };
  window.gSum = function (t) { draftSum = window.currentCvLang === 'ar' ? sT[t].ar : sT[t].en; document.getElementById('sumOut').innerText = draftSum; };
  window.aSum = function () { if (!draftSum) gSum('ex'); document.getElementById('sumEl').innerText = draftSum; computeCvScore(window.siteLang); showToast(window.siteLang === 'ar' ? 'تم تطبيق النبذة المهنية' : 'Summary applied'); cAI(); };
  window.enh = function (b) {
    const ul = b.closest('.ei')?.querySelector('.buls'); if (!ul) return;
    const ar = window.currentCvLang === 'ar';
    ul.innerHTML = ar
      ? '<li>قيادة وتوجيه فريق العمل لتحقيق التزام 98% باتفاقيات مستوى الخدمة (SLA).</li><li>بناء لوحات تقارير مؤتمتة خفّضت وقت العمل اليدوي بنسبة 40%.</li><li>حل الشكاوى الحرجة والتنسيق المباشر مع الإدارات التقنية.</li>'
      : '<li>Led high-performing operations team, maintaining 98% SLA compliance.</li><li>Engineered automated BI dashboards, cutting manual reporting time by 40%.</li><li>Resolved critical customer escalations across cross-functional teams.</li>';
    computeCvScore(window.siteLang);
    showToast(ar ? 'تم تحسين الصياغة بأرقام إنجاز' : 'Enhanced with impact metrics');
  };

  /* ===== AUTO-SAVE + JSON EXPORT/IMPORT ===== */
  const KEY = 'cvStudioV3';
  const cvp = document.getElementById('cvPageEl');
  function currentTheme() { return window.ALL_THEMES.find(c => document.body.classList.contains(c)) || 'theme-nova'; }
  function saveCV() {
    if (!cvp) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({
        cvp: cvp.innerHTML,
        theme: currentTheme(),
        cvLang: window.currentCvLang,
        color: userPickedColor,
        kpis: document.body.classList.contains('show-kpis'),
        qr: document.body.classList.contains('show-qr'),
        qrUrl: document.getElementById('qrUrlInput')?.value || '',
        ts: Date.now()
      }));
      computeCvScore(window.siteLang);
    } catch (e) {}
  }
  let svTimer;
  const debouncedSave = () => { clearTimeout(svTimer); svTimer = setTimeout(saveCV, 600); };

  window.exportCV = function () {
    saveCV();
    const data = localStorage.getItem(KEY) || JSON.stringify({ cvp: cvp.innerHTML, theme: currentTheme() });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    a.download = 'cv-studio-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click(); URL.revokeObjectURL(a.href);
    showToast(window.siteLang === 'ar' ? 'تم تصدير نسخة JSON' : 'JSON backup exported');
  };
  window.importCV = function (input) {
    const f = input?.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if (!d || typeof d.cvp !== 'string') throw new Error('invalid');
        localStorage.setItem(KEY, JSON.stringify(d));
        location.reload();
      } catch (e) { alert(window.siteLang === 'ar' ? 'ملف JSON غير صالح.' : 'Invalid JSON file.'); }
    };
    r.readAsText(f); input.value = '';
  };
  window.clearSavedCV = function () {
    if (!confirm(window.siteLang === 'ar' ? 'هل تريد إعادة السيرة الذاتية للبيانات الافتراضية؟' : 'Reset CV to default sample?')) return;
    try { localStorage.removeItem(KEY); localStorage.removeItem('cvStudioV2'); localStorage.removeItem('cvStudioData'); } catch (e) {}
    location.reload();
  };

  /* ===== PWA ===== */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferredPwaPrompt = e;
    const btn = document.getElementById('pwaInstallBtn'); if (btn) btn.style.display = 'inline-flex';
  });
  window.installPwa = async function () {
    if (!deferredPwaPrompt) return;
    deferredPwaPrompt.prompt(); await deferredPwaPrompt.userChoice; deferredPwaPrompt = null;
    const btn = document.getElementById('pwaInstallBtn'); if (btn) btn.style.display = 'none';
  };

  /* ===== BOOTSTRAP INIT ===== */
  try {
    const urlP = new URLSearchParams(window.location.search);
    if (window.AndroidBridge || urlP.get('app') === 'android') {
      document.body.classList.add('is-android-app');
    }
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash.includes('dark') || localStorage.getItem('studioDarkUi') === '1') {
      document.body.classList.add('dark-ui');
    }
    const hasEn = /(^|[-_])en($|[-_])/.test(hash);
    const hasAr = /(^|[-_])ar($|[-_])/.test(hash);
    const isEn = hasEn || urlP.get('lang') === 'en' || (!hasAr && localStorage.getItem('siteLang') === 'en');
    const initLang = isEn ? 'en' : 'ar';

    applyI18n(initLang);
    sLang(initLang);

    const hashTheme = window.ALL_THEMES.find(t => hash.includes(t)) || '';
    const raw = localStorage.getItem(KEY);
    if (raw && !hashTheme && !hasEn && !hasAr) {
      try {
        const d = JSON.parse(raw);
        if (d.cvp && cvp) cvp.innerHTML = d.cvp;
        if (d.cvLang) sLang(d.cvLang, null, true);
        if (d.color) userPickedColor = d.color;
        if (d.theme) sTheme(d.theme);
        if (d.kpis) { document.body.classList.add('show-kpis'); const c = document.getElementById('kpiToggleEl'); if (c) c.checked = true; }
        if (d.qr) { document.body.classList.add('show-qr'); const c = document.getElementById('qrToggleEl'); if (c) c.checked = true; }
        if (d.qrUrl) { const inp = document.getElementById('qrUrlInput'); if (inp) inp.value = d.qrUrl; }
      } catch (e) {}
    } else {
      sTheme(hashTheme || 'theme-nova');
    }

    // Optional URL test color param (?clr=crimson)
    if (urlP.get('clr') === 'crimson') sClr('#9F1239', '159,18,57', '#4C0519');

    if (hash.includes('pdf')) {
      switchView('pdf');
    } else if (hash.includes('cover')) {
      switchView('cv', { doc: 'cover' });
    } else if (hash.includes('editor')) {
      switchView('cv', { theme: hashTheme || undefined });
      if (hash.includes('tplmodal')) openTplModal();
    } else {
      switchView('landing');
    }

    updateQrWidget();
    computeCvScore(window.siteLang);

    if (cvp) {
      new MutationObserver(() => {
        debouncedSave();
        if (activeView === 'cv') requestAnimationFrame(fitCvToPhoneViewport);
      }).observe(cvp, { subtree: true, childList: true, characterData: true, attributes: true });
      new MutationObserver(() => {
        debouncedSave();
        if (activeView === 'cv') requestAnimationFrame(fitCvToPhoneViewport);
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    setTimeout(fitCvToPhoneViewport, 120);
  } catch (e) { console.error(e); }
})();
