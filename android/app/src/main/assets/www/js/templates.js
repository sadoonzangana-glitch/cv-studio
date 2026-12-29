/* =====================================================================
   CV & PDF STUDIO v2 — 15 GLOBAL TEMPLATES REGISTRY + MINI PREVIEWS
   + LIVE ATS SCORE ENGINE + SMART QR CODE GENERATOR
   ===================================================================== */
window.TEMPLATES = [
  {
    id: 'theme-nova', cat: 'pro', kind: 'nova', palette: ['#1E3A8A', '30,58,138', '#0F172A'],
    ar: { name: 'Nova Split', badge: 'أسلوب Novorésumé', desc: 'ترويسة مقسومة + صورة متداخلة وشارات مهارات بارزة' },
    en: { name: 'Nova Split', badge: 'Novorésumé Style', desc: 'Split dark header, overlapping portrait & bold skill pills' },
    badgeBg: '#DBEAFE', badgeClr: '#1D4ED8'
  },
  {
    id: 'theme-metric', cat: 'pro', kind: 'metric', palette: ['#047857', '4,120,87', '#064E3B'],
    ar: { name: 'Metric Pro', badge: 'أسلوب Enhancv', desc: 'بطاقات إنجازات رقمية (KPIs) + شريط احترافي' },
    en: { name: 'Metric Pro', badge: 'Enhancv Style', desc: 'KPI achievement cards + executive colored sidebar' },
    badgeBg: '#D1FAE5', badgeClr: '#047857'
  },
  {
    id: 'theme-stockholm', cat: 'pro', kind: 'stockholm', palette: ['#0F172A', '15,23,42', '#09090B'],
    ar: { name: 'Stockholm Minimal', badge: 'أسلوب FlowCV', desc: 'تقسيم أوروبي 30/70 معكوس وفائق النظافة والأناقة' },
    en: { name: 'Stockholm Minimal', badge: 'FlowCV Style', desc: 'Reversed 30/70 European minimalism with airy typography' },
    badgeBg: '#F4F4F5', badgeClr: '#18181B'
  },
  {
    id: 'theme-ribbon', cat: 'pro', kind: 'ribbon', palette: ['#1E3A8A', '30,58,138', '#0F172A'],
    ar: { name: 'Ribbon Hero', badge: 'ترويسة علوية', desc: 'شريط علوي كامل العرض يجمع الاسم والصورة بعمودين أسفله' },
    en: { name: 'Ribbon Hero', badge: 'Full Top Banner', desc: 'Seamless full-width hero top banner with split body below' },
    badgeBg: '#E0E7FF', badgeClr: '#3730A3'
  },
  {
    id: 'theme-executive', cat: 'pro', kind: 'executive', palette: ['#1E3A8A', '30,58,138', '#0F172A'],
    ar: { name: 'Executive Pro', badge: 'تنفيذي كلاسيكي', desc: 'شريط جانبي فخم وترويسة قيادية واضحة' },
    en: { name: 'Executive Pro', badge: 'Executive', desc: 'Classic prestige dark sidebar & corporate header' },
    badgeBg: '#E2E8F0', badgeClr: '#0F172A'
  },
  {
    id: 'theme-bento', cat: 'pro', kind: 'bento', palette: ['#4F46E5', '79,70,229', '#1E1B4B'],
    ar: { name: 'Bento Modular', badge: 'بطاقات حديثة', desc: 'بطاقات بيضاء عائمة بتصميم Apple وشارات مهارات ملونة' },
    en: { name: 'Bento Modular', badge: 'Apple Bento', desc: 'Floating white modular cards with rounded skill chips' },
    badgeBg: '#E0F2FE', badgeClr: '#0369A1'
  },

  // CREATIVE & TECH (6)
  {
    id: 'theme-kick', cat: 'creative', kind: 'kick', palette: ['#6D28D9', '109,40,217', '#4C1D95'],
    ar: { name: 'Kinetic Timeline', badge: 'أسلوب Kickresume', desc: 'ترويسة مائلة متدرجة ومسار زمني متصل بنقاط ملونة' },
    en: { name: 'Kinetic Timeline', badge: 'Kickresume Style', desc: 'Diagonal gradient banner & graphic connected timeline' },
    badgeBg: '#F3E8FF', badgeClr: '#6D28D9'
  },
  {
    id: 'theme-terminal', cat: 'creative', kind: 'terminal', palette: ['#0891B2', '8,145,178', '#0B1120'],
    ar: { name: 'Cyber Terminal', badge: 'برمجي تقني', desc: 'شريط IDE داكن (//) + ترويسة تيرمينال ومسار Git' },
    en: { name: 'Cyber Terminal', badge: 'Developer IDE', desc: 'Dark IDE sidebar, terminal header & Git commit nodes' },
    badgeBg: '#CFFAFE', badgeClr: '#0E7490'
  },
  {
    id: 'theme-adeline', cat: 'creative', kind: 'adeline', palette: ['#D97706', '217,119,6', '#78350F'],
    ar: { name: 'Adeline Agency', badge: 'أسلوب Canva', desc: 'هالة لونية دافئة حول صورة دائرية وخط زمني بنقاط' },
    en: { name: 'Adeline Agency', badge: 'Canva Creative', desc: 'Halo portrait & connected agency timeline' },
    badgeBg: '#FEF3C7', badgeClr: '#B45309'
  },
  {
    id: 'theme-ackerman', cat: 'creative', kind: 'ackerman', palette: ['#D97706', '217,119,6', '#111827'],
    ar: { name: 'Ackerman Studio', badge: 'بروتاليست جريء', desc: 'بوكسات سوداء جريئة وظلال هندسية وكتلة اسم ملونة' },
    en: { name: 'Ackerman Studio', badge: 'Brutalist', desc: 'Bold black borders, hard shadows & vivid title box' },
    badgeBg: '#FEF9C3', badgeClr: '#854D0E'
  },
  {
    id: 'theme-yonne', cat: 'creative', kind: 'yonne', palette: ['#C85A32', '200,90,50', '#7C2D12'],
    ar: { name: 'Yonne Editorial', badge: 'مجلاتي دافئ', desc: 'ورق دافئ وخط سيريف فاخر وأقواس {تاريخ}' },
    en: { name: 'Yonne Editorial', badge: 'Editorial', desc: 'Warm eggshell paper, serif headlines & {dates}' },
    badgeBg: '#FFEDD5', badgeClr: '#C2410C'
  },
  {
    id: 'theme-botanical', cat: 'creative', kind: 'botanical', palette: ['#2F6F55', '47,111,85', '#1E332A'],
    ar: { name: 'Sage Boutique', badge: 'بوتيك فاخر', desc: 'صورة مقوّسة (Arch)، شريط ناعم وإطار رفيع أنيق' },
    en: { name: 'Sage Boutique', badge: 'Arch Luxury', desc: 'Arch portrait, soft tinted sidebar & fine inner frame' },
    badgeBg: '#DCFCE7', badgeClr: '#166534'
  },

  // NO PHOTO - ATS (3)
  {
    id: 'theme-ats', cat: 'nophoto', kind: 'ats', palette: ['#1E3A8A', '30,58,138', '#0F172A'],
    ar: { name: 'ATS Clean', badge: 'بدون صورة • ATS', desc: 'عمود واحد نظيف بترويسة مركزية للفرز الآلي العالمي' },
    en: { name: 'ATS Clean', badge: 'No Photo • ATS', desc: 'Pure single-column corporate ATS standard' },
    badgeBg: '#F1F5F9', badgeClr: '#334155'
  },
  {
    id: 'theme-harvard', cat: 'nophoto', kind: 'harvard', palette: ['#0F172A', '15,23,42', '#0F172A'],
    ar: { name: 'Ivy League ATS', badge: 'بدون صورة • ATS', desc: 'أكاديمي وبنكي بخط سيريف وفواصل مزدوجة (أسلوب Harvard)' },
    en: { name: 'Ivy League ATS', badge: 'No Photo • ATS', desc: 'Harvard & Wall Street formal serif academic layout' },
    badgeBg: '#F1F5F9', badgeClr: '#0F172A'
  },
  {
    id: 'theme-metro', cat: 'nophoto', kind: 'metro', palette: ['#1E3A8A', '30,58,138', '#0F172A'],
    ar: { name: 'Silicon Metro ATS', badge: 'بدون صورة • ATS', desc: 'عمود واحد عصري بأشرطة أقسام مظللة وشارات مهارات' },
    en: { name: 'Silicon Metro ATS', badge: 'No Photo • ATS', desc: 'FAANG-style accent header, shaded strips & skill chips' },
    badgeBg: '#E2E8F0', badgeClr: '#1E293B'
  }
];

window.ALL_THEMES = window.TEMPLATES.map(t => t.id);
window.NO_PHOTO_THEMES = ['theme-ats', 'theme-harvard', 'theme-metro'];
window.LEGACY_THEME_MAP = {
  'theme-swiss': 'theme-stockholm',
  'theme-onyx': 'theme-executive',
  'theme-corporate': 'theme-executive',
  'theme-meridian': 'theme-stockholm',
  'theme-twocolumn': 'theme-stockholm',
  'theme-nordic': 'theme-ribbon',
  'theme-azure': 'theme-kick',
  'theme-aurora': 'theme-adeline',
  'theme-garnet': 'theme-botanical',
  'theme-ember': 'theme-terminal',
  'theme-verdant': 'theme-metric',
  'theme-tech': 'theme-terminal'
};

window.buildMiniPreview = function (o, i, lang) {
  const AV = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%23eef2f7%22/%3E%3Cstop offset=%221%22 stop-color=%22%23cbd5e1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22100%22 height=%22100%22 fill=%22url(%23g)%22/%3E%3Ccircle cx=%2250%22 cy=%2239%22 r=%2217%22 fill=%22%238b9ab0%22/%3E%3Cpath d=%22M21 92c0-17 13-28 29-28s29 11 29 28z%22 fill=%22%238b9ab0%22/%3E%3C/svg%3E";
  const samples = lang === 'en'
    ? [['Sarah Ahmad','Marketing Lead'],['Omar Farooq','Ops Director'],['Noor Al-Ali','Product Designer'],['Yousef Kareem','Project Director'],['Laila Hassan','Finance Lead'],['Dania Rateb','UX Architect'],['Tariq Waleed','Growth Lead'],['Mariam Salem','Senior Dev'],['Aya Salah','Creative Lead'],['Ahmed Khalid','Art Director'],['Bilal Nouri','Brand Editor'],['Karar Munem','HR Director'],['Zaid Ali','Data Analyst'],['Huda Salim','Legal Counsel'],['Rami Nabil','Tech Lead']]
    : [['سارة الأحمد','مديرة تسويق'],['عمر فاروق','مدير عمليات'],['نور العلي','مصممة منتجات'],['يوسف كريم','مدير مشاريع'],['ليلى حسن','مديرة مالية'],['دانيا راتب','مصممة واجهات'],['طارق وليد','مدير نمو'],['مريم سالم','مهندسة برمجيات'],['آية صلاح','مديرة إبداعية'],['أحمد خالد','مخرج فني'],['بلال نوري','كاتب تحريري'],['كرار منعم','مدير موارد'],['زيد علي','محلل بيانات'],['هدى سالم','مستشارة قانونية'],['رامي نبيل','قائد تقني']];
  const [nm, rl] = samples[i % samples.length];
  const exp = lang === 'en' ? 'EXPERIENCE' : 'الخبرات';
  const edu = lang === 'en' ? 'EDUCATION' : 'التعليم';
  const skl = lang === 'en' ? 'SKILLS' : 'المهارات';

  switch (o.kind) {
    case 'nova':
      return `<div class="mini" style="background:#fff;position:relative">
        <div style="position:absolute;top:0;left:0;right:0;height:52px;background:linear-gradient(120deg,#1E293B,#1E3A8A)"></div>
        <div class="mini-side" style="position:relative;z-index:1;background:linear-gradient(to bottom,transparent 52px,#F8FAFC 52px);padding-top:26px;color:#334155">
          <div class="mini-ava" style="width:42px;height:42px;background-image:url('${AV}');border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.2)"></div>
          <div class="mini-h" style="color:#1E3A8A;width:100%">${skl}</div>
          <div class="mini-chips"><span class="mini-chip" style="background:#1E3A8A;color:#fff;border-radius:3px">CRM</span><span class="mini-chip" style="background:#1E3A8A;color:#fff;border-radius:3px">SLA</span></div>
        </div>
        <div class="mini-main" style="position:relative;z-index:1;padding-top:12px">
          <div style="height:40px;display:flex;flex-direction:column;justify-content:center;margin-bottom:8px">
            <div class="mini-name" style="color:#fff">${nm}</div>
            <div class="mini-role" style="color:#93C5FD;margin:0">${rl}</div>
          </div>
          <div class="mini-h" style="color:#1E3A8A;border-bottom:1.5px solid #E2E8F0">${exp}</div>
          <div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln m" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div>
          <div class="mini-h" style="color:#1E3A8A;margin-top:4px">${edu}</div>
          <div class="mini-ln m" style="color:#0F172A"></div>
        </div>
      </div>`;

    case 'metric':
      return `<div class="mini" style="background:#fff">
        <div class="mini-side" style="background:#064E3B;color:#D1FAE5">
          <div class="mini-ava" style="background-image:url('${AV}');border-color:#34D399"></div>
          <div class="mini-h" style="color:#6EE7B7">${skl}</div>
          <div style="width:100%;height:7px;background:rgba(255,255,255,.12);border-inline-start:2.5px solid #34D399;border-radius:2px"></div>
          <div style="width:85%;height:7px;background:rgba(255,255,255,.12);border-inline-start:2.5px solid #34D399;border-radius:2px;align-self:flex-start"></div>
          <div style="width:92%;height:7px;background:rgba(255,255,255,.12);border-inline-start:2.5px solid #34D399;border-radius:2px;align-self:flex-start"></div>
        </div>
        <div class="mini-main" style="padding:9px">
          <div style="background:#ECFDF5;border-inline-start:3px solid #059669;padding:5px 7px;border-radius:4px">
            <div class="mini-name" style="color:#0F172A">${nm}</div>
            <div class="mini-role" style="color:#047857;margin:0">${rl}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:4px 0">
            <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:4px;padding:3px;text-align:center;font-size:7px;font-weight:900;color:#047857">98%</div>
            <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:4px;padding:3px;text-align:center;font-size:7px;font-weight:900;color:#047857">20+</div>
            <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:4px;padding:3px;text-align:center;font-size:7px;font-weight:900;color:#047857">40%</div>
          </div>
          <div class="mini-h" style="color:#047857">${exp}</div>
          <div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div>
        </div>
      </div>`;

    case 'stockholm':
      return `<div class="mini" style="border-top:5px solid #09090B;background:#fff">
        <div class="mini-main" style="padding:11px">
          <div class="mini-name" style="color:#09090B;font-size:12px">${nm}</div>
          <div class="mini-role" style="color:#71717A;border-bottom:1px solid #E4E4E7;padding-bottom:4px;margin-bottom:4px">${rl}</div>
          <div class="mini-h" style="color:#09090B;border-bottom:1px solid #D4D4D8">${exp}</div>
          <div class="mini-ln" style="color:#18181B"></div><div class="mini-ln m" style="color:#18181B"></div><div class="mini-ln s" style="color:#18181B"></div>
          <div class="mini-h" style="color:#09090B;border-bottom:1px solid #D4D4D8;margin-top:4px">${edu}</div>
          <div class="mini-ln m" style="color:#18181B"></div>
        </div>
        <div class="mini-side" style="width:33%;background:#FAFAFA;border-inline-start:1px solid #E4E4E7;color:#52525B">
          <div class="mini-ava" style="width:34px;height:34px;background-image:url('${AV}');border:1.5px solid #D4D4D8"></div>
          <div class="mini-h" style="color:#09090B;width:100%">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div><div class="mini-ln"></div>
        </div>
      </div>`;

    case 'kick':
      return `<div class="mini" style="background:#fff">
        <div class="mini-side" style="background:#F5F3FF;border-inline-end:1px solid #DDD6FE;color:#4C1D95">
          <div class="mini-ava" style="background-image:url('${AV}');border:2.5px solid #7C3AED"></div>
          <div class="mini-h" style="color:#6D28D9;width:100%">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div><div class="mini-ln"></div>
        </div>
        <div class="mini-main" style="padding:8px">
          <div style="background:linear-gradient(125deg,#4F46E5,#9333EA);padding:7px 8px 11px;border-radius:6px;clip-path:polygon(0 0,100% 0,100% 80%,0 100%);margin-bottom:4px">
            <div class="mini-name" style="color:#fff;font-size:10.5px">${nm}</div>
            <div class="mini-role" style="color:#E9D5FF;margin:0">${rl}</div>
          </div>
          <div class="mini-h" style="color:#6D28D9">${exp}</div>
          <div style="border-inline-start:2px solid #7C3AED;padding-inline-start:7px;display:flex;flex-direction:column;gap:3px"><div class="mini-ln" style="color:#1E1B4B"></div><div class="mini-ln s" style="color:#1E1B4B"></div></div>
        </div>
      </div>`;

    case 'ribbon':
      return `<div class="mini" style="flex-direction:column;background:#fff">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 11px;background:linear-gradient(125deg,#0F172A,#1E3A8A);gap:8px">
          <div style="min-width:0;flex:1"><div class="mini-name" style="color:#fff">${nm}</div><div class="mini-role" style="color:rgba(255,255,255,.85);margin:0">${rl}</div></div>
          <div class="mini-ava sq" style="width:32px;height:32px;background-image:url('${AV}');border:2px solid #fff"></div>
        </div>
        <div style="display:flex;flex:1">
          <div class="mini-main" style="padding:9px"><div class="mini-h" style="color:#1E3A8A">${exp}</div><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln m" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div>
          <div class="mini-side" style="width:34%;background:#F8FAFC;border-inline-start:1px solid #E2E8F0;color:#475569"><div class="mini-h" style="color:#1E3A8A">${skl}</div><div class="mini-ln"></div><div class="mini-ln s"></div></div>
        </div>
      </div>`;

    case 'bento':
      return `<div class="mini" style="background:#EEF2F7;padding:7px;gap:6px">
        <div style="width:36%;display:flex;flex-direction:column;gap:5px">
          <div style="background:#fff;border-radius:7px;padding:6px;display:flex;justify-content:center;border:1px solid #E2E8F0"><div class="mini-ava sq" style="width:34px;height:34px;background-image:url('${AV}')"></div></div>
          <div style="background:#fff;border-radius:7px;padding:6px;flex:1;border:1px solid #E2E8F0"><div class="mini-h" style="color:#1E3A8A;margin:0 0 3px">${skl}</div><div class="mini-chips"><span class="mini-chip" style="background:#DBEAFE;color:#1E40AF">BI</span><span class="mini-chip" style="background:#E0E7FF;color:#3730A3">KPIs</span></div></div>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:5px;min-width:0">
          <div style="background:#fff;border-radius:7px;padding:6px 7px;border:1px solid #E2E8F0;border-top:3px solid #1E3A8A"><div class="mini-name" style="color:#0F172A">${nm}</div><div class="mini-role" style="color:#1E3A8A;margin:0">${rl}</div></div>
          <div style="background:#fff;border-radius:7px;padding:6px 7px;flex:1;border:1px solid #E2E8F0;display:flex;flex-direction:column;gap:3px"><div class="mini-h" style="color:#1E3A8A;margin:0">${exp}</div><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div>
        </div>
      </div>`;

    case 'terminal':
      return `<div class="mini" style="background:#fff">
        <div class="mini-side" style="background:#0B1120;border-inline-end:2.5px solid #06B6D4;color:#CBD5E1">
          <div class="mini-ava sq" style="width:34px;height:34px;background-image:url('${AV}');border:2px solid #06B6D4"></div>
          <div class="mini-h" style="color:#22D3EE;font-family:'JetBrains Mono',monospace;font-size:6px">// ${skl}</div>
          <div class="mini-chips" style="justify-content:center"><span class="mini-chip" style="background:rgba(6,182,212,.18);color:#67E8F9;border:1px solid #22D3EE;border-radius:3px">JS</span><span class="mini-chip" style="background:rgba(6,182,212,.18);color:#67E8F9;border:1px solid #22D3EE;border-radius:3px">SQL</span></div>
        </div>
        <div class="mini-main" style="padding:8px">
          <div style="background:#0F172A;border-radius:5px;padding:5px 7px"><div style="font-size:5px;color:#22D3EE;text-align:end">● ● ●</div><div class="mini-name" style="color:#fff;font-size:10px">${nm}</div><div class="mini-role" style="color:#34D399;margin:0">${rl}</div></div>
          <div class="mini-h" style="color:#0F172A;border-bottom:1.5px solid #06B6D4">${exp}</div>
          <div style="border-inline-start:1.5px solid #06B6D4;padding-inline-start:6px;display:flex;flex-direction:column;gap:3px"><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div>
        </div>
      </div>`;

    case 'adeline':
      return `<div class="mini" style="background:#fff">
        <div class="mini-side" style="background:radial-gradient(circle at 50% 34px,rgba(251,191,36,.28) 28px,transparent 29px),#fff;border-inline-end:1px solid #F1F5F9;color:#475569">
          <div class="mini-ava" style="width:36px;height:36px;background-image:url('${AV}');box-shadow:0 0 0 3.5px #FBBF24;margin-bottom:3px"></div>
          <div class="mini-h" style="color:#0F172A;border-bottom:2px solid #FBBF24;width:100%">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div>
        </div>
        <div class="mini-main"><div class="mini-name" style="color:#0F172A">${nm}</div><div class="mini-role" style="color:#B45309">${rl}</div><div class="mini-h" style="color:#0F172A;border-bottom:2px solid #FBBF24">${exp}</div><div style="border-inline-start:2px solid #0F172A;padding-inline-start:6px;display:flex;flex-direction:column;gap:3px"><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div></div>
      </div>`;

    case 'ackerman':
      return `<div class="mini" style="background:#FAF8F5;border:2px solid #0F172A">
        <div class="mini-side" style="background:transparent;border-inline-end:2px solid #0F172A;color:#0F172A">
          <div class="mini-ava sq" style="width:36px;height:42px;background-image:url('${AV}');border:1.5px solid #0F172A;box-shadow:3px 3px 0 #0F172A"></div>
          <div style="border:1.5px solid #0F172A;background:#fff;box-shadow:2px 2px 0 #0F172A;padding:1px 6px;font-size:6.5px;font-weight:900">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div>
        </div>
        <div class="mini-main" style="padding:8px">
          <div style="border:1.5px solid #0F172A;background:#fff;box-shadow:2px 2px 0 #0F172A;padding:2px 6px;align-self:flex-start"><div class="mini-name" style="color:#0F172A;font-size:10px">${nm}</div></div>
          <div style="border:1.5px solid #0F172A;background:#F59E0B;box-shadow:2px 2px 0 #0F172A;padding:1px 6px;align-self:flex-start"><div class="mini-role" style="color:#0F172A;margin:0">${rl}</div></div>
          <div style="border:1.5px solid #0F172A;background:#fff;box-shadow:2px 2px 0 #0F172A;padding:5px;margin-top:2px;display:flex;flex-direction:column;gap:3px"><div class="mini-h" style="color:#0F172A;margin:0">${exp}</div><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div>
        </div>
      </div>`;

    case 'yonne':
      return `<div class="mini" style="background:#F8F5EE;border-inline-start:4px solid #C85A32">
        <div class="mini-side" style="background:transparent;border-inline-end:1px solid #E5DFD5;color:#292524">
          <div class="mini-ava sq" style="width:36px;height:44px;background-image:url('${AV}');border:1.5px solid #1F2421;box-shadow:3px 3px 0 rgba(200,90,50,.35)"></div>
          <div class="mini-h" style="color:#C85A32;border-bottom:1.5px solid #C85A32;width:100%">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div>
        </div>
        <div class="mini-main" style="padding:8px">
          <div style="background:#EAE5DC;border-radius:5px;padding:6px"><div class="mini-name" style="color:#C85A32;font-family:'Playfair Display','Amiri',serif">${nm}</div><div class="mini-role" style="color:#44403C;margin:0">${rl}</div></div>
          <div class="mini-h" style="color:#C85A32;border-bottom:1.5px solid #C85A32">${exp} {2026}</div>
          <div class="mini-ln" style="color:#292524"></div><div class="mini-ln s" style="color:#292524"></div>
        </div>
      </div>`;

    case 'botanical':
      return `<div class="mini" style="background:#FCFDFB;outline:1px solid #C5A869;outline-offset:-5px">
        <div class="mini-side" style="background:#E9F0EC;border-inline-end:1px solid #C5A869;color:#1E332A">
          <div class="mini-ava arch" style="background-image:url('${AV}');border:2px solid #B08D57"></div>
          <div class="mini-h" style="color:#1E332A;border-bottom:1px solid #C5A869;width:100%">${skl}</div>
          <div class="mini-ln"></div><div class="mini-ln s"></div>
        </div>
        <div class="mini-main" style="padding:11px">
          <div class="mini-name" style="color:#1E332A;font-family:'Playfair Display','Amiri',serif;font-size:12px">${nm}</div>
          <div class="mini-role" style="color:#9A7B3E;border-bottom:1px solid #D5E0D9;padding-bottom:3px">${rl}</div>
          <div class="mini-h" style="color:#1E332A;border-bottom:1px solid #C5A869">${exp}</div>
          <div class="mini-ln" style="color:#1E332A"></div><div class="mini-ln s" style="color:#1E332A"></div>
        </div>
      </div>`;

    case 'ats':
      return `<div class="mini" style="display:block;padding:12px 15px;background:#fff">
        <div class="mini-name" style="color:#0F172A;text-align:center">${nm}</div>
        <div class="mini-role" style="color:#1E3A8A;text-align:center;border-bottom:1.5px solid #1E3A8A;padding-bottom:4px;margin-bottom:6px">${rl}</div>
        <div class="mini-h" style="color:#1E3A8A;border-bottom:1px solid #E2E8F0">${exp}</div>
        <div class="mini-ln" style="color:#0F172A;margin-top:4px"></div><div class="mini-ln m" style="color:#0F172A;margin-top:3px"></div><div class="mini-ln s" style="color:#0F172A;margin-top:3px"></div>
        <div class="mini-h" style="color:#1E3A8A;border-bottom:1px solid #E2E8F0;margin-top:7px">${edu} & ${skl}</div>
        <div class="mini-ln m" style="color:#0F172A;margin-top:4px"></div>
      </div>`;

    case 'harvard':
      return `<div class="mini" style="display:block;padding:12px 15px;background:#fff;font-family:'Playfair Display','Amiri',Georgia,serif">
        <div class="mini-name" style="color:#0F172A;text-align:center;font-size:12.5px">${nm}</div>
        <div class="mini-role" style="color:#475569;text-align:center;border-bottom:3px double #0F172A;padding-bottom:4px;margin-bottom:6px">${rl}</div>
        <div class="mini-h" style="color:#0F172A;border-bottom:1px solid #0F172A">${exp}</div>
        <div class="mini-ln" style="color:#0F172A;margin-top:4px"></div><div class="mini-ln m" style="color:#0F172A;margin-top:3px"></div><div class="mini-ln s" style="color:#0F172A;margin-top:3px"></div>
        <div class="mini-h" style="color:#0F172A;border-bottom:1px solid #0F172A;margin-top:7px">${edu}</div>
        <div class="mini-ln m" style="color:#0F172A;margin-top:4px"></div>
      </div>`;

    case 'metro':
      return `<div class="mini" style="display:block;padding:11px 14px;background:#fff;border-top:5px solid #1E3A8A">
        <div style="border-inline-start:3.5px solid #1E3A8A;padding-inline-start:7px;margin-bottom:6px"><div class="mini-name" style="color:#0F172A">${nm}</div><div class="mini-role" style="color:#1E3A8A;margin:0">${rl}</div></div>
        <div class="mini-h" style="background:#F1F5F9;border-inline-start:3px solid #1E3A8A;padding:2px 6px;color:#0F172A">${exp}</div>
        <div class="mini-ln" style="color:#0F172A;margin-top:4px"></div><div class="mini-ln s" style="color:#0F172A;margin-top:3px"></div>
        <div class="mini-h" style="background:#F1F5F9;border-inline-start:3px solid #1E3A8A;padding:2px 6px;color:#0F172A;margin-top:6px">${skl}</div>
        <div class="mini-chips" style="margin-top:4px"><span class="mini-chip" style="background:#F8FAFC;border:1px solid #CBD5E1;color:#1E293B;border-radius:3px">KPIs</span><span class="mini-chip" style="background:#F8FAFC;border:1px solid #CBD5E1;color:#1E293B;border-radius:3px">CRM</span></div>
      </div>`;

    default: // executive
      return `<div class="mini" style="background:#fff">
        <div class="mini-side" style="background:#0F172A;color:#CFD8E3"><div class="mini-ava sq" style="width:36px;height:40px;background-image:url('${AV}');border:2px solid rgba(255,255,255,.3)"></div><div class="mini-h" style="color:#93C5FD">${skl}</div><div class="mini-ln"></div><div class="mini-ln s"></div></div>
        <div class="mini-main"><div style="background:rgba(30,58,138,.07);border-inline-start:3px solid #1E3A8A;padding:5px 7px;border-radius:3px"><div class="mini-name" style="color:#0F172A">${nm}</div><div class="mini-role" style="color:#1E3A8A;margin:0">${rl}</div></div><div class="mini-h" style="color:#1E3A8A;border-bottom:1.5px solid #E2E8F0">${exp}</div><div class="mini-ln" style="color:#0F172A"></div><div class="mini-ln s" style="color:#0F172A"></div></div>
      </div>`;
  }
};

/* ===== LIVE ATS & RECRUITER QUALITY SCORE ENGINE ===== */
window.computeCvScore = function (lang) {
  const isEn = lang === 'en';
  const name = (document.querySelector('.cname')?.innerText || '').trim();
  const title = (document.querySelector('.ctit')?.innerText || '').trim();
  const contact = (document.querySelector('.ccon')?.innerText || '').trim();
  const summary = (document.getElementById('sumEl')?.innerText || '').trim();
  const skills = document.querySelectorAll('#skillsList .ei').length;
  const exps = document.querySelectorAll('#expList .ei').length;
  const edus = document.querySelectorAll('#eduList .ei').length;
  const expText = (document.getElementById('expList')?.innerText || '');
  const hasMetrics = /\d+\s*(%|\+|x|k|m|موظف|عام|سنة|years|team|clients)/i.test(expText);
  const hasEmail = /@/.test(contact);
  const hasPhone = /\d{7,}/.test(contact.replace(/[\s\-+]/g, ''));

  const checks = [
    { ok: name.length >= 4 && title.length >= 4, pts: 15, ar: 'الاسم والمسمى الوظيفي واضحان', en: 'Full name & job title present' },
    { ok: hasEmail && hasPhone, pts: 15, ar: 'البريد الإلكتروني ورقم الهاتف مكتملان', en: 'Email & phone number verified' },
    { ok: summary.length >= 60, pts: 15, ar: 'الملخص المهني قوي ووافٍ (60+ حرف)', en: 'Strong professional summary (60+ chars)' },
    { ok: skills >= 4, pts: 15, ar: `عدد المهارات ممتاز (${skills} مهارات)`, en: `Strong skill coverage (${skills} skills)` },
    { ok: exps >= 1, pts: 15, ar: `الخبرات العملية مضافة (${exps})`, en: `Work experience entries added (${exps})` },
    { ok: hasMetrics, pts: 15, ar: 'تحتوي الخبرات على أرقام وإنجازات قابلة للقياس', en: 'Quantifiable metrics (% / numbers) found' },
    { ok: edus >= 1, pts: 10, ar: 'المؤهل التعليمي مضاف بنجاح', en: 'Education qualification included' }
  ];

  const total = checks.reduce((a, c) => a + (c.ok ? c.pts : 0), 0);
  const ring = document.getElementById('atsRing');
  const valEl = document.getElementById('atsScoreVal');
  const listEl = document.getElementById('atsScoreList');
  if (ring) {
    ring.style.setProperty('--pct', total + '%');
    ring.style.background = `conic-gradient(${total >= 80 ? '#10B981' : total >= 60 ? '#F59E0B' : '#EF4444'} ${total}%, var(--surface-3) 0)`;
  }
  if (valEl) valEl.textContent = total;
  if (listEl) {
    listEl.innerHTML = checks.map(c =>
      `<div class="score-tip ${c.ok ? 'ok' : ''}"><span>${c.ok ? '✅' : '⚠️'}</span><span>${isEn ? c.en : c.ar}</span></div>`
    ).join('');
  }
};

/* ===== SMART CLIENT-SIDE QR CODE GENERATOR (ZERO SERVER CALLS) ===== */
window.updateQrWidget = function () {
  const inp = document.getElementById('qrUrlInput');
  const img = document.getElementById('cvQrImg');
  const lbl = document.getElementById('cvQrText');
  if (!inp || !img) return;
  const val = (inp.value || 'https://cv.iraqrun.com').trim();
  if (lbl) lbl.textContent = val.replace(/^https?:\/\//, '').slice(0, 34);
  if (typeof window.qrcode === 'function') {
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(val);
      qr.make();
      img.src = qr.createDataURL(4, 2);
      return;
    } catch (e) {}
  }
  // Fallback clean inline placeholder if CDN offline
  img.alt = 'QR';
};
