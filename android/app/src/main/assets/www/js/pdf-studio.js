/* =====================================================================
   CV & PDF STUDIO v2 — 100% CLIENT-SIDE 7-TOOL PDF STUDIO
   1. Images → PDF   2. Word/Excel/Text → PDF   3. Merge PDF
   4. Split/Rotate   5. PDF → Images            6. Sign PDF
   7. Career Pack Bundler (PDFs + Certificate Images in 1 PDF)
   Powered locally by pdf-lib, PDF.js, jsPDF, html2canvas, Mammoth, SheetJS
   ===================================================================== */
(function () {
  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  }

  function downloadBlob(bytes, filename, mime = 'application/pdf') {
    const blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }

  function loadImageEl(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  // Convert any image (JPG/PNG/WebP) + optional rotation into clean JPEG/PNG bytes for pdf-lib
  async function imageToNormalizedBytes(dataUrl, rotation = 0) {
    const img = await loadImageEl(dataUrl);
    const rad = (rotation % 360) * Math.PI / 180;
    const swap = (rotation % 180) !== 0;
    const w = swap ? img.naturalHeight : img.naturalWidth;
    const h = swap ? img.naturalWidth : img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.rotate(rad);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.92));
    return { bytes: await blob.arrayBuffer(), width: w, height: h };
  }

  /* ===== PDF STUDIO TABS ===== */
  window.switchPdfTab = function (tool, btn) {
    document.querySelectorAll('.pdf-tab').forEach(b => b.classList.toggle('active', b.getAttribute('data-tool') === tool));
    document.querySelectorAll('.pdf-pane').forEach(p => p.classList.toggle('active', p.id === 'pdf-' + tool));
  };

  /* ===== DRAG & DROP HELPER ===== */
  window.bindDrop = function (zoneId, handler) {
    const z = document.getElementById(zoneId);
    if (!z) return;
    ['dragenter', 'dragover'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.add('dragover'); }));
    ['dragleave', 'drop'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.remove('dragover'); }));
    z.addEventListener('drop', e => {
      if (e.dataTransfer?.files?.length) handler(e.dataTransfer.files);
    });
  };

  /* =================================================================
     TOOL 1: IMAGES → PDF
     ================================================================= */
  let imgItems = []; // { id, name, dataUrl, rot }

  window.handleImgFiles = function (files) {
    Array.from(files).forEach(f => {
      if (!f.type.startsWith('image/')) return;
      const r = new FileReader();
      r.onload = ev => {
        imgItems.push({ id: Math.random().toString(36).slice(2), name: f.name, dataUrl: ev.target.result, rot: 0 });
        renderImgThumbs();
      };
      r.readAsDataURL(f);
    });
  };

  function renderImgThumbs() {
    const grid = document.getElementById('imgThumbGrid');
    const bar = document.getElementById('imgActionRow');
    if (!grid) return;
    if (bar) bar.style.display = imgItems.length ? 'flex' : 'none';
    grid.innerHTML = imgItems.map((it, idx) => `
      <div class="thumb-card">
        <div class="thumb-img-wrap">
          <img src="${it.dataUrl}" style="transform:rotate(${it.rot}deg)" alt="${it.name}">
        </div>
        <div class="thumb-bar">
          <span>#${idx + 1}</span>
          <div style="display:flex;gap:3px">
            <button type="button" class="mini-act" onclick="moveImgItem(${idx},-1)" title="Move">◀</button>
            <button type="button" class="mini-act" onclick="moveImgItem(${idx},1)" title="Move">▶</button>
            <button type="button" class="mini-act" onclick="rotImgItem(${idx})" title="Rotate">↻</button>
            <button type="button" class="mini-act" onclick="delImgItem(${idx})" title="Delete">✕</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  window.moveImgItem = function (i, dir) {
    const j = i + dir;
    if (j < 0 || j >= imgItems.length) return;
    [imgItems[i], imgItems[j]] = [imgItems[j], imgItems[i]];
    renderImgThumbs();
  };
  window.rotImgItem = function (i) { imgItems[i].rot = (imgItems[i].rot + 90) % 360; renderImgThumbs(); };
  window.delImgItem = function (i) { imgItems.splice(i, 1); renderImgThumbs(); };
  window.clearImgItems = function () { imgItems = []; renderImgThumbs(); };

  window.buildImagesPdf = async function () {
    if (!imgItems.length) return alert(window.siteLang === 'ar' ? 'أضف صورة واحدة على الأقل.' : 'Please add at least one image.');
    if (!window.PDFLib) return alert('PDF engine loading, please wait a second.');
    const btn = document.getElementById('btnBuildImgPdf');
    if (btn) btn.disabled = true;
    try {
      const pdfDoc = await window.PDFLib.PDFDocument.create();
      const sizeMode = document.getElementById('imgPageSize')?.value || 'a4';
      const margin = parseInt(document.getElementById('imgMargin')?.value || '20', 10);
      const outName = (document.getElementById('imgPdfName')?.value || 'images-to-pdf').replace(/\.pdf$/i, '') + '.pdf';

      for (const it of imgItems) {
        const { bytes, width, height } = await imageToNormalizedBytes(it.dataUrl, it.rot);
        const embedded = await pdfDoc.embedJpg(bytes);
        let pw, ph;
        if (sizeMode === 'a4') { pw = 595.28; ph = 841.89; }
        else if (sizeMode === 'letter') { pw = 612; ph = 792; }
        else { pw = width + margin * 2; ph = height + margin * 2; }
        const page = pdfDoc.addPage([pw, ph]);
        const availW = Math.max(20, pw - margin * 2);
        const availH = Math.max(20, ph - margin * 2);
        const scale = Math.min(availW / width, availH / height);
        const dw = width * scale, dh = height * scale;
        page.drawImage(embedded, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
      }
      const pdfBytes = await pdfDoc.save();
      downloadBlob(pdfBytes, outName);
      window.showToast(window.siteLang === 'ar' ? '✅ تم إنشاء وتحميل ملف PDF بنجاح!' : '✅ PDF created and downloaded!');
    } catch (e) {
      alert((window.siteLang === 'ar' ? 'حدث خطأ أثناء التحويل: ' : 'Conversion error: ') + e.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  /* =================================================================
     TOOL 2: WORD (.docx) / EXCEL (.xlsx/.csv) / TEXT → PDF (ARABIC SAFE!)
     ================================================================= */
  let docHtmlSource = '';
  let docTitle = 'document';

  window.handleDocFile = async function (files) {
    const f = files?.[0]; if (!f) return;
    docTitle = f.name.replace(/\.[^.]+$/, '');
    const ext = f.name.split('.').pop().toLowerCase();
    const preview = document.getElementById('docPreviewSheet');
    const editor = document.getElementById('docTextEditor');
    try {
      if (ext === 'docx') {
        if (!window.mammoth) throw new Error('Mammoth library loading...');
        const buf = await f.arrayBuffer();
        const res = await window.mammoth.convertToHtml({ arrayBuffer: buf });
        docHtmlSource = res.value || '<p>(Empty document)</p>';
        if (preview) preview.innerHTML = docHtmlSource;
        if (editor) editor.value = preview.innerText;
      } else if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') {
        if (!window.XLSX) throw new Error('SheetJS library loading...');
        const buf = await f.arrayBuffer();
        const wb = window.XLSX.read(buf, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        docHtmlSource = window.XLSX.utils.sheet_to_html(ws);
        if (preview) preview.innerHTML = `<h3 style="margin-bottom:10px">${wb.SheetNames[0]}</h3>` + docHtmlSource;
      } else {
        const txt = await f.text();
        if (editor) editor.value = txt;
        syncTextToDocPreview();
      }
      window.showToast(window.siteLang === 'ar' ? `✅ تم تحميل: ${f.name}` : `✅ Loaded: ${f.name}`);
    } catch (e) {
      alert(e.message);
    }
  };

  window.syncTextToDocPreview = function () {
    const txt = document.getElementById('docTextEditor')?.value || '';
    const preview = document.getElementById('docPreviewSheet');
    if (!preview) return;
    const isAr = /[\u0600-\u06FF]/.test(txt);
    preview.style.direction = isAr ? 'rtl' : 'ltr';
    preview.style.textAlign = isAr ? 'right' : 'left';
    const esc = txt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const html = esc.split(/\n{2,}/).map(block => {
      if (block.startsWith('# ')) return `<h1 style="font-size:22px;margin:0 0 10px;color:#0F172A">${block.slice(2)}</h1>`;
      if (block.startsWith('## ')) return `<h2 style="font-size:17px;margin:14px 0 8px;color:#1E3A8A">${block.slice(3)}</h2>`;
      return `<p style="margin:0 0 10px;line-height:1.8">${block.replace(/\n/g, '<br>')}</p>`;
    }).join('');
    docHtmlSource = html;
    preview.innerHTML = html || `<p style="color:#94A3B8">${window.siteLang === 'ar' ? 'معاينة المستند ستظهر هنا...' : 'Document preview will appear here...'}</p>`;
  };

  window.exportDocToPdf = async function () {
    const preview = document.getElementById('docPreviewSheet');
    if (!preview || !preview.innerText.trim()) {
      return alert(window.siteLang === 'ar' ? 'اكتب نصاً أو ارفع ملفاً أولاً.' : 'Please upload a file or type text first.');
    }
    if (!window.html2canvas || !window.jspdf) return alert('PDF libraries loading, try again in a second.');
    const btn = document.getElementById('btnExportDocPdf');
    if (btn) btn.disabled = true;
    try {
      // Clone to clean full-width offscreen A4 paper so scrollbars don't clip content
      const holder = document.createElement('div');
      holder.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;background:#fff;color:#0F172A;padding:42px 48px;font-family:Cairo,Plus Jakarta Sans,sans-serif;font-size:14px;line-height:1.8;z-index:-1';
      holder.style.direction = preview.style.direction || (window.siteLang === 'ar' ? 'rtl' : 'ltr');
      holder.style.textAlign = preview.style.textAlign || (window.siteLang === 'ar' ? 'right' : 'left');
      holder.innerHTML = preview.innerHTML;
      document.body.appendChild(holder);

      const canvas = await window.html2canvas(holder, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
      document.body.removeChild(holder);

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = 210, pageH = 297;
      const imgW = pageW;
      const imgH = (canvas.height * imgW) / canvas.width;
      const imgData = canvas.toDataURL('image/jpeg', 0.94);

      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, 'JPEG', 0, position, imgW, imgH);
      heightLeft -= pageH;
      while (heightLeft > 2) {
        position = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgW, imgH);
        heightLeft -= pageH;
      }
      pdf.save(docTitle + '.pdf');
      window.showToast(window.siteLang === 'ar' ? '✅ تم تصدير المستند بصيغة PDF!' : '✅ Document exported as PDF!');
    } catch (e) {
      alert(e.message);
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  /* =================================================================
     TOOL 3: MERGE MULTIPLE PDFS
     ================================================================= */
  let mergeFiles = []; // { name, bytes, pages }

  window.handleMergeFiles = async function (files) {
    if (!window.PDFLib) return;
    for (const f of Array.from(files)) {
      if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) continue;
      try {
        const bytes = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
        mergeFiles.push({ name: f.name, bytes, pages: doc.getPageCount() });
      } catch (e) {
        alert(`Could not read ${f.name}`);
      }
    }
    renderMergeList();
  };

  function renderMergeList() {
    const box = document.getElementById('mergeFileList');
    const btn = document.getElementById('btnMergePdf');
    if (!box) return;
    if (btn) btn.style.display = mergeFiles.length >= 2 ? 'inline-flex' : 'none';
    box.innerHTML = mergeFiles.map((f, idx) => `
      <div class="file-row">
        <span>📄 ${idx + 1}. ${f.name} <small style="color:var(--text-3)">(${f.pages} ${window.siteLang === 'ar' ? 'صفحة' : 'pages'})</small></span>
        <div style="display:flex;gap:4px">
          <button type="button" class="mini-act" onclick="moveMerge(${idx},-1)">▲</button>
          <button type="button" class="mini-act" onclick="moveMerge(${idx},1)">▼</button>
          <button type="button" class="mini-act" onclick="delMerge(${idx})">✕</button>
        </div>
      </div>
    `).join('');
  }
  window.moveMerge = function (i, d) { const j = i + d; if (j < 0 || j >= mergeFiles.length) return; [mergeFiles[i], mergeFiles[j]] = [mergeFiles[j], mergeFiles[i]]; renderMergeList(); };
  window.delMerge = function (i) { mergeFiles.splice(i, 1); renderMergeList(); };

  window.runMergePdfs = async function () {
    if (mergeFiles.length < 2) return;
    const merged = await window.PDFLib.PDFDocument.create();
    for (const item of mergeFiles) {
      const src = await window.PDFLib.PDFDocument.load(item.bytes, { ignoreEncryption: true });
      const pages = await merged.copyPages(src, src.getPageIndices());
      pages.forEach(p => merged.addPage(p));
    }
    const out = await merged.save();
    downloadBlob(out, 'merged-document.pdf');
    window.showToast(window.siteLang === 'ar' ? '🔗 تم دمج ملفات PDF بنجاح!' : '🔗 PDFs merged successfully!');
  };

  /* =================================================================
     TOOL 4: SPLIT, SELECT & ROTATE PDF PAGES (PDF.js + pdf-lib)
     ================================================================= */
  let splitSrcBytes = null;
  let splitFileName = 'extracted.pdf';
  let splitPages = []; // { index, selected, rot }

  window.handleSplitFile = async function (files) {
    const f = files?.[0]; if (!f) return;
    if (!window.pdfjsLib) return alert('PDF.js loading...');
    splitFileName = f.name.replace(/\.pdf$/i, '') + '-split.pdf';
    splitSrcBytes = await f.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: splitSrcBytes.slice(0) }).promise;
    splitPages = [];
    const grid = document.getElementById('splitPageGrid');
    if (grid) grid.innerHTML = '';
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale: 0.45 });
      const canvas = document.createElement('canvas');
      canvas.width = vp.width; canvas.height = vp.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const thumbUrl = canvas.toDataURL('image/png');
      splitPages.push({ index: p - 1, selected: true, rot: 0, thumbUrl });
    }
    renderSplitGrid();
  };

  function renderSplitGrid() {
    const grid = document.getElementById('splitPageGrid');
    const bar = document.getElementById('splitActionRow');
    if (!grid) return;
    if (bar) bar.style.display = splitPages.length ? 'flex' : 'none';
    grid.innerHTML = splitPages.map((p, idx) => `
      <div class="thumb-card ${p.selected ? 'selected' : ''}" onclick="toggleSplitPage(${idx})" style="cursor:pointer;opacity:${p.selected ? 1 : .45}">
        <div class="thumb-img-wrap">
          <img src="${p.thumbUrl}" style="transform:rotate(${p.rot}deg)">
        </div>
        <div class="thumb-bar">
          <span>${p.selected ? '✅' : '⬜'} ${window.siteLang === 'ar' ? 'صفحة' : 'Page'} ${p.index + 1}</span>
          <button type="button" class="mini-act" onclick="event.stopPropagation();rotSplitPage(${idx})">↻</button>
        </div>
      </div>
    `).join('');
  }
  window.toggleSplitPage = function (i) { splitPages[i].selected = !splitPages[i].selected; renderSplitGrid(); };
  window.rotSplitPage = function (i) { splitPages[i].rot = (splitPages[i].rot + 90) % 360; renderSplitGrid(); };

  window.runSplitPdf = async function () {
    const chosen = splitPages.filter(p => p.selected);
    if (!chosen.length) return alert(window.siteLang === 'ar' ? 'اختر صفحة واحدة على الأقل.' : 'Select at least one page.');
    const src = await window.PDFLib.PDFDocument.load(splitSrcBytes, { ignoreEncryption: true });
    const out = await window.PDFLib.PDFDocument.create();
    const copied = await out.copyPages(src, chosen.map(p => p.index));
    copied.forEach((pg, idx) => {
      if (chosen[idx].rot) {
        const curRot = pg.getRotation().angle || 0;
        pg.setRotation(window.PDFLib.degrees((curRot + chosen[idx].rot) % 360));
      }
      out.addPage(pg);
    });
    downloadBlob(await out.save(), splitFileName);
    window.showToast(window.siteLang === 'ar' ? '✂️ تم استخراج الصفحات بنجاح!' : '✂️ Selected pages exported!');
  };

  /* =================================================================
     TOOL 5: PDF → HIGH-RES IMAGES (PNG)
     ================================================================= */
  let renderedPngs = [];

  window.handlePdfToImg = async function (files) {
    const f = files?.[0]; if (!f || !window.pdfjsLib) return;
    const base = f.name.replace(/\.pdf$/i, '');
    const buf = await f.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
    renderedPngs = [];
    const grid = document.getElementById('pdfToImgGrid');
    if (grid) grid.innerHTML = '';
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const vp = page.getViewport({ scale: 2 });
      const c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      const url = c.toDataURL('image/png');
      renderedPngs.push({ name: `${base}-page-${p}.png`, url });
    }
    if (grid) {
      grid.innerHTML = renderedPngs.map((it, idx) => `
        <div class="thumb-card">
          <div class="thumb-img-wrap"><img src="${it.url}" alt="${it.name}"></div>
          <div class="thumb-bar">
            <span>#${idx + 1}</span>
            <a href="${it.url}" download="${it.name}" class="mini-act" style="text-decoration:none">⬇️ PNG</a>
          </div>
        </div>
      `).join('');
    }
    window.showToast(window.siteLang === 'ar' ? `📸 تم تحويل ${renderedPngs.length} صفحة إلى صور` : `📸 Rendered ${renderedPngs.length} PNG pages`);
  };

  /* =================================================================
     TOOL 6: ELECTRONIC SIGNATURE ON PDF (DRAW + DRAG + EMBED)
     ================================================================= */
  let signPdfBytes = null;
  let signPdfDocJs = null;
  let signPageNum = 1;
  let sigDataUrl = '';
  let sigBoxState = { x: 40, y: 40, w: 160, h: 64 };

  function initSigPad() {
    const pad = document.getElementById('sigPad');
    if (!pad || pad._wired) return;
    pad._wired = true;
    const ctx = pad.getContext('2d');
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 2.6;
    let drawing = false;
    const pos = e => {
      const r = pad.getBoundingClientRect();
      return [(e.clientX - r.left) * (pad.width / r.width), (e.clientY - r.top) * (pad.height / r.height)];
    };
    pad.addEventListener('pointerdown', e => {
      drawing = true;
      ctx.strokeStyle = document.getElementById('sigColor')?.value || '#0F172A';
      const [x, y] = pos(e);
      ctx.beginPath(); ctx.moveTo(x, y);
      try { pad.setPointerCapture(e.pointerId); } catch (_) {}
    });
    pad.addEventListener('pointermove', e => {
      if (!drawing) return;
      const [x, y] = pos(e);
      ctx.lineTo(x, y); ctx.stroke();
    });
    pad.addEventListener('pointerup', () => drawing = false);
    pad.addEventListener('pointercancel', () => drawing = false);

    // Drag signature overlay on PDF canvas
    const ov = document.getElementById('sigOverlayBox');
    if (ov) {
      let drag = false, sx, sy, ox, oy;
      ov.addEventListener('pointerdown', e => {
        drag = true; sx = e.clientX; sy = e.clientY; ox = sigBoxState.x; oy = sigBoxState.y;
        try { ov.setPointerCapture(e.pointerId); } catch (_) {}
        e.preventDefault();
      });
      ov.addEventListener('pointermove', e => {
        if (!drag) return;
        const c = document.getElementById('signPdfCanvas');
        const maxX = Math.max(0, c.clientWidth - sigBoxState.w);
        const maxY = Math.max(0, c.clientHeight - sigBoxState.h);
        sigBoxState.x = Math.max(0, Math.min(maxX, ox + (e.clientX - sx)));
        sigBoxState.y = Math.max(0, Math.min(maxY, oy + (e.clientY - sy)));
        ov.style.left = sigBoxState.x + 'px';
        ov.style.top = sigBoxState.y + 'px';
      });
      ov.addEventListener('pointerup', () => drag = false);
    }
  }

  window.clearSigPad = function () {
    const pad = document.getElementById('sigPad');
    if (pad) pad.getContext('2d').clearRect(0, 0, pad.width, pad.height);
    const ov = document.getElementById('sigOverlayBox');
    if (ov) ov.style.display = 'none';
    sigDataUrl = '';
  };

  window.handleSignPdfFile = async function (files) {
    const f = files?.[0]; if (!f || !window.pdfjsLib) return;
    initSigPad();
    signPdfBytes = await f.arrayBuffer();
    signPdfDocJs = await window.pdfjsLib.getDocument({ data: signPdfBytes.slice(0) }).promise;
    signPageNum = 1;
    const sel = document.getElementById('signPageSelect');
    if (sel) {
      sel.innerHTML = Array.from({ length: signPdfDocJs.numPages }, (_, i) =>
        `<option value="${i + 1}">${window.siteLang === 'ar' ? 'الصفحة' : 'Page'} ${i + 1}</option>`
      ).join('');
    }
    document.getElementById('signWorkspace').style.display = 'grid';
    await renderSignPage(1);
  };

  window.renderSignPage = async function (num) {
    if (!signPdfDocJs) return;
    signPageNum = parseInt(num, 10) || 1;
    const page = await signPdfDocJs.getPage(signPageNum);
    const vp = page.getViewport({ scale: 1.15 });
    const c = document.getElementById('signPdfCanvas');
    c.width = vp.width; c.height = vp.height;
    await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
  };

  window.placeSignatureOnPage = function () {
    const pad = document.getElementById('sigPad');
    if (!pad) return;
    sigDataUrl = pad.toDataURL('image/png');
    const ov = document.getElementById('sigOverlayBox');
    const img = document.getElementById('sigOverlayImg');
    if (img) img.src = sigDataUrl;
    if (ov) {
      ov.style.display = 'block';
      ov.style.left = sigBoxState.x + 'px';
      ov.style.top = sigBoxState.y + 'px';
      ov.style.width = sigBoxState.w + 'px';
      ov.style.height = sigBoxState.h + 'px';
    }
  };

  window.resizeSigOverlay = function (w) {
    sigBoxState.w = parseInt(w, 10);
    sigBoxState.h = Math.round(sigBoxState.w * 0.42);
    const ov = document.getElementById('sigOverlayBox');
    if (ov) { ov.style.width = sigBoxState.w + 'px'; ov.style.height = sigBoxState.h + 'px'; }
  };

  window.saveSignedPdf = async function () {
    if (!signPdfBytes || !sigDataUrl) {
      return alert(window.siteLang === 'ar' ? 'ارسم التوقيع ثم اضغط "وضع التوقيع على الصفحة" أولاً.' : 'Draw and place your signature on the page first.');
    }
    const pdfDoc = await window.PDFLib.PDFDocument.load(signPdfBytes, { ignoreEncryption: true });
    const page = pdfDoc.getPage(signPageNum - 1);
    const { width: pw, height: ph } = page.getSize();
    const c = document.getElementById('signPdfCanvas');
    const cw = c.clientWidth || c.width;
    const ch = c.clientHeight || c.height;

    const pngBytes = await (await fetch(sigDataUrl)).arrayBuffer();
    const sigImg = await pdfDoc.embedPng(pngBytes);

    const relX = sigBoxState.x / cw;
    const relY = sigBoxState.y / ch;
    const relW = sigBoxState.w / cw;
    const relH = sigBoxState.h / ch;

    const drawW = relW * pw;
    const drawH = relH * ph;
    const drawX = relX * pw;
    const drawY = ph - (relY * ph) - drawH;

    page.drawImage(sigImg, { x: drawX, y: drawY, width: drawW, height: drawH });
    downloadBlob(await pdfDoc.save(), 'signed-document.pdf');
    window.showToast(window.siteLang === 'ar' ? '✍️ تم حفظ وتحميل الـ PDF الموقّع!' : '✍️ Signed PDF downloaded!');
  };

  /* =================================================================
     TOOL 7: CAREER PACK BUNDLER (PDFs + CERTIFICATE IMAGES IN 1 PDF)
     ================================================================= */
  let packItems = []; // { name, kind: 'pdf'|'img', bytes/dataUrl, detail }

  window.handlePackFiles = async function (files) {
    for (const f of Array.from(files)) {
      if (f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')) {
        const bytes = await f.arrayBuffer();
        const doc = await window.PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true });
        packItems.push({ name: f.name, kind: 'pdf', bytes, detail: doc.getPageCount() + 'p' });
      } else if (f.type.startsWith('image/')) {
        const dataUrl = await new Promise(res => { const r = new FileReader(); r.onload = e => res(e.target.result); r.readAsDataURL(f); });
        packItems.push({ name: f.name, kind: 'img', dataUrl, detail: 'IMG' });
      }
    }
    renderPackList();
  };

  function renderPackList() {
    const box = document.getElementById('packFileList');
    const btn = document.getElementById('btnBuildPack');
    if (!box) return;
    if (btn) btn.style.display = packItems.length ? 'inline-flex' : 'none';
    box.innerHTML = packItems.map((it, idx) => `
      <div class="file-row">
        <span>${it.kind === 'pdf' ? '📄' : '🖼️'} ${idx + 1}. ${it.name} <small style="color:var(--text-3)">(${it.detail})</small></span>
        <div style="display:flex;gap:4px">
          <button type="button" class="mini-act" onclick="movePack(${idx},-1)">▲</button>
          <button type="button" class="mini-act" onclick="movePack(${idx},1)">▼</button>
          <button type="button" class="mini-act" onclick="delPack(${idx})">✕</button>
        </div>
      </div>
    `).join('');
  }
  window.movePack = function (i, d) { const j = i + d; if (j < 0 || j >= packItems.length) return; [packItems[i], packItems[j]] = [packItems[j], packItems[i]]; renderPackList(); };
  window.delPack = function (i) { packItems.splice(i, 1); renderPackList(); };

  window.buildCareerPackPdf = async function () {
    if (!packItems.length) return;
    const out = await window.PDFLib.PDFDocument.create();
    for (const it of packItems) {
      if (it.kind === 'pdf') {
        const src = await window.PDFLib.PDFDocument.load(it.bytes, { ignoreEncryption: true });
        const pages = await out.copyPages(src, src.getPageIndices());
        pages.forEach(p => out.addPage(p));
      } else {
        const { bytes, width, height } = await imageToNormalizedBytes(it.dataUrl, 0);
        const emb = await out.embedJpg(bytes);
        const pw = 595.28, ph = 841.89, m = 24;
        const page = out.addPage([pw, ph]);
        const sc = Math.min((pw - m * 2) / width, (ph - m * 2) / height);
        const dw = width * sc, dh = height * sc;
        page.drawImage(emb, { x: (pw - dw) / 2, y: (ph - dh) / 2, width: dw, height: dh });
      }
    }
    downloadBlob(await out.save(), 'Career-Pack-Complete.pdf');
    window.showToast(window.siteLang === 'ar' ? '📦 تم تجهيز حزمة التقديم الموحدة بنجاح!' : '📦 Career Pack PDF downloaded!');
  };

  /* ===== WIRE DROPZONES ON LOAD ===== */
  window.addEventListener('DOMContentLoaded', () => {
    bindDrop('dropImg', handleImgFiles);
    bindDrop('dropDoc', handleDocFile);
    bindDrop('dropMerge', handleMergeFiles);
    bindDrop('dropSplit', handleSplitFile);
    bindDrop('dropToImg', handlePdfToImg);
    bindDrop('dropSign', handleSignPdfFile);
    bindDrop('dropPack', handlePackFiles);
    initSigPad();
  });
})();
