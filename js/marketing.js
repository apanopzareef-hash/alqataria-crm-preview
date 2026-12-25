/* Al Qataria CRM — «مساعد الماركتنج»: an admin-only marketing dashboard.
   Sample data only until Meta/Google Ads + the CRM are wired together; every
   number on screen is labelled as such. Metric definitions and ranges come from
   marketing-metrics-spec.md (sources listed at the bottom of the screen).
   No fetch at all: the screen is pure data + paint, so it opens instantly. */
const MKT = {
  plan: { spend: 45000, leads: 200, contracts: 2, cpl: 130 },
  ceil: { cpl: 130, cq: 283, contract: 21600 },
  ch: [
    { id:'meta',  ic:'M', ar:'ميتا — فيسبوك + إنستجرام', spend:28000, imp:190000, clicks:4700, leads:112, q:49, visits:11, deals:1 },
    { id:'google',ic:'G', ar:'جوجل — بحث',                spend:9000,  imp:26000,  clicks:1150, leads:29,  q:21, visits:6,  deals:0 },
    { id:'tiktok',ic:'T', ar:'تيك توك',                    spend:3500,  imp:140000, clicks:2600, leads:21,  q:4,  visits:1,  deals:0 },
    { id:'wa',    ic:'W', ar:'واتساب — كليك تو شات',        spend:1500,  imp:9000,   clicks:78,   leads:14,  q:7,  visits:2,  deals:0 }
  ],
  sub: [
    { ch:'ميتا',    nm:'بروبكتنج — برود',              spend:18200, leads:74, q:31, visits:7, freq:3.1, v:'ok'   },
    { ch:'ميتا',    nm:'ريتارجتنج — ١٤ يوم',            spend:5600,  leads:26, q:14, visits:3, freq:5.2, v:'warn' },
    { ch:'ميتا',    nm:'فيلا الساحل — Broad',          spend:4200,  leads:12, q:4,  visits:1, freq:4.6, v:'bad'  },
    { ch:'جوجل',    nm:'كلمات المشروع',                 spend:5100,  leads:18, q:14, visits:4, freq:null,v:'ok'   },
    { ch:'جوجل',    nm:'كلمات عامة — شقق للبيع',        spend:3900,  leads:11, q:7,  visits:2, freq:null,v:'warn' },
    { ch:'تيك توك', nm:'فيديو واكثرو',                  spend:3500,  leads:21, q:4,  visits:1, freq:2.4, v:'warn' },
    { ch:'واتساب',  nm:'رسائل من صفحة المشروع',         spend:1500,  leads:14, q:7,  visits:2, freq:null,v:'ok'   }
  ],
  creative: [
    { nm:'فيديو — البلاتس من الجو',  fmt:'فيديو ١٥ث', freq:2.1, ctr:2.9, cpl:212, fat:22, st:'ok',   stt:'شغال'   },
    { nm:'صورة — واجهة المشروع',     fmt:'صورة',       freq:3.2, ctr:1.8, cpl:288, fat:58, st:'warn', stt:'بدأ يتعب' },
    { nm:'كاروسيل — التقسيط',        fmt:'كاروسيل ٥',  freq:4.6, ctr:1.1, cpl:410, fat:88, st:'bad',  stt:'متعب'   },
    { nm:'فيديو — رأي عميل',         fmt:'فيديو ٣٠ث',  freq:1.4, ctr:3.4, cpl:198, fat:12, st:'ok',   stt:'جديد'   }
  ],
  tests: [
    { nm:'فيديو مقابل صورة — ميتا',              b:2000, d:4, rule:'الفايز: CPL أقل ٢٠٪ بعد ٥٠ ليد' },
    { nm:'نموذج فوري مقابل صفحة هبوط',           b:1500, d:6, rule:'الفايز: تكلفة المؤهل أقل، مش CPL' },
    { nm:'كلمات المشروع مقابل العامة — جوجل',     b:1200, d:9, rule:'الفايز: تكلفة الزيارة أقل ٣٠٪' }
  ],
  rt: [
    { b:'أقل من ٥ دقايق', share:22, q:61, st:'ok'   },
    { b:'٥–٣٠ دقيقة',     share:18, q:54, st:'ok'   },
    { b:'٣٠–٦٠ دقيقة',    share:19, q:44, st:'warn' },
    { b:'١–٣ ساعات',      share:24, q:31, st:'warn' },
    { b:'أكثر من ٣ ساعات',share:17, q:19, st:'bad'  }
  ],
  quality: [
    { b:'جوجل — بحث', share:72, q:72, st:'ok',   extra:'٦٪ رقم غلط'  },
    { b:'واتساب',     share:50, q:50, st:'ok',   extra:'٩٪ رقم غلط'  },
    { b:'ميتا',       share:44, q:44, st:'warn', extra:'١٢٪ رقم غلط' },
    { b:'تيك توك',    share:19, q:19, st:'bad',  extra:'٣٤٪ رقم غلط' }
  ],
  decisions: [
    { t:'أوقف «فيلا الساحل — Broad» بعد ما البديل يشتغل', why:'تكلفة المؤهل <b>1,633 ج</b> — ٣ أضعاف المتوسط. Frequency <b>4.6</b>، والـ CPL زاد ٦٢٪ في ٧ أيام.', st:'bad' },
    { t:'زوّد جوجل ٣٠٪ — أرخص ليد مؤهل عندك', why:'تكلفة المؤهل <b>431 ج</b> مقابل 519 ج للمتوسط، ونسبة التأهيل <b>72٪</b> مقابل 46٪.', st:'ok' },
    { t:'المتابعة: ٤١٪ من الليدز أول تواصل بعد ساعة', why:'قاعدة: أول محاولة في ٥ دقايق، ٣ محاولات في أول ساعة، ورسالة واتساب لو مفيش رد.', st:'warn' },
    { t:'الفيديو بيجيب ليد أرخص ٣٦٪ من الصورة', why:'فيديو <b>212 ج</b> مقابل صورة <b>330 ج</b> لنفس الجمهور والعرض، على ٥٠ ليد لكل واحد.', st:'ok' }
  ]
};
const MK = {
  n: (v,d)=> Number(v||0).toLocaleString('en-US',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}),
  egp:(v,d)=> MK.n(v,d)+' ج',
  pc: (v,d)=> MK.n(v,d)+'%',
  div:(a,b)=> b ? a/b : 0,
  st:(s)=> s==='ok' ? 'mk-ok' : s==='warn' ? 'mk-warn' : 'mk-bad'
};

function mkTotals(){
  const t = { spend:0, imp:0, clicks:0, leads:0, q:0, visits:0, deals:0 };
  MKT.ch.forEach(c=>{ t.spend+=c.spend; t.imp+=c.imp; t.clicks+=c.clicks; t.leads+=c.leads; t.q+=c.q; t.visits+=c.visits; t.deals+=c.deals; });
  t.cpl = MK.div(t.spend,t.leads); t.cq = MK.div(t.spend,t.q); t.cpv = MK.div(t.spend,t.visits);
  t.cpde = MK.div(t.spend,t.deals); t.qual = MK.div(t.q,t.leads)*100; t.cvr = MK.div(t.leads,t.clicks)*100;
  t.ctr = MK.div(t.clicks,t.imp)*100; t.cpm = MK.div(t.spend,t.imp)*1000;
  return t;
}
function mkBar(rows, color){
  const max = Math.max(1, ...rows.map(r=>r.v));
  return rows.map(r=>`<div class="bar-row"><div>${r.l}</div>
    <div class="bar-track"><div class="bar-fill" style="width:${Math.round(r.v/max*100)}%;background:${color||'var(--accent)'}"></div></div>
    <div class="bar-num">${r.n}</div></div>`).join('');
}
function viewMarketing(){
  if(!['admin','superadmin'].includes(state.me && state.me.role)){
    app().innerHTML = shell(`<div class="page"><div class="card empty"><b>مش مسموح</b>شاشة التسويق للأدمن بس.</div></div>`, 'home'); return;
  }
  const t = mkTotals(), p = MKT.plan;
  const spendPct = Math.round(t.spend/p.spend*100), leadPct = Math.round(t.leads/p.leads*100);
  const kpi = (l,v,f,cls)=>`<div class="kpi ${cls||''}"><div class="k-label">${l}</div><div class="k-value">${v}</div><div class="k-foot">${f}</div></div>`;

  const decisionHtml = MKT.decisions.map(d=>`
    <div class="mk-dec ${MK.st(d.st)}">
      <div class="mk-dec-t">${d.t}</div>
      <div class="mk-dec-w">${d.why}</div>
    </div>`).join('');

  const money = MKT.ch.map(c=>({ l:c.ar, v:c.spend, n:MK.pc(MK.div(c.spend,t.spend)*100)+' · '+MK.egp(c.spend) }));
  const funnel = [
    { l:'ليد',      v:t.leads,  cost:t.cpl,  note:'الصرف ÷ الليدز' },
    { l:'مؤهل',     v:t.q,      cost:t.cq,   note:'التأهيل '+MK.pc(t.qual) },
    { l:'زيارة',    v:t.visits, cost:t.cpv,  note:'من الليد '+MK.pc(MK.div(t.visits,t.leads)*100,1) },
    { l:'تعاقد',    v:t.deals,  cost:t.cpde, note:'من الليد '+MK.pc(MK.div(t.deals,t.leads)*100,1) }
  ];
  const funnelMax = Math.max(...funnel.map(f=>f.v));

  const html = `
  <div class="page mk-page">
    <div class="page-head">
      <div><div class="eyebrow">أدمن</div><h1>مساعد الماركتنج</h1>
        <p>آخر ٣٠ يوم · ${MK.egp(t.spend)} صرف · ${MK.n(t.leads)} ليد · ${MK.n(t.deals)} تعاقد</p></div>
      <button class="btn btn-sm" onclick="CRM.mktExport()">تصدير الأرقام</button>
    </div>

    <div class="mk-demo">
      <b>بيانات تجريبية</b>
      <span>كل الأرقام دي sample لحد ما نوصّل ميتا/جوجل والـCRM ببعض. النطاقات من مصادر منشورة (تحت).</span>
    </div>

    <div class="section">
      <h2>إنت واقف فين دلوقتي</h2>
      <div class="kpis k6">
        ${kpi('الصرف', MK.egp(t.spend), MK.pc(spendPct)+' من الخطة', 'accent')}
        ${kpi('الليدز', MK.n(t.leads), MK.pc(leadPct)+' من الخطة')}
        ${kpi('CPL', MK.egp(t.cpl), 'السقف '+MK.egp(MKT.ceil.cpl))}
        ${kpi('تكلفة المؤهل', MK.egp(t.cq), 'CPL ÷ نسبة التأهيل')}
        ${kpi('تكلفة الزيارة', MK.egp(t.cpv), MK.n(t.visits)+' زيارة')}
        ${kpi('تكلفة التعاقد', MK.egp(t.cpde), 'الحد '+MK.egp(MKT.ceil.contract))}
      </div>
      <div class="mk-note">الصرف ماشي أسرع من الليدز: ${MK.pc(spendPct)} من الميزانية قابلها ${MK.pc(leadPct)} من الليدز. الفرق الحقيقي مش في السرعة — في جودة الليد اللي بتدخل.</div>
    </div>

    <div class="section">
      <h2>قرارات الأسبوع</h2>
      <div class="mk-decs">${decisionHtml}</div>
    </div>

    <div class="section">
      <h2>الفلوس رايحة فين</h2>
      <div class="card card-pad">
        <div class="bars">${mkBar(money)}</div>
        <div class="mk-note">ميتا ${MK.pc(MK.div(MKT.ch[0].spend,t.spend)*100)} من الصرف. القاعدة: مفيش قناة واحدة تعدّي ٧٠٪.</div>
      </div>
    </div>

    <div class="section">
      <h2>الفانل من الصرف للتعاقد</h2>
      <div class="card card-pad">
        <div class="mk-funnel">
          ${funnel.map(f=>`<div class="mk-fn">
            <div class="mk-fn-bar"><span style="height:${Math.max(8,Math.round(f.v/funnelMax*100))}%"></span></div>
            <div class="mk-fn-v">${MK.n(f.v)}</div>
            <div class="mk-fn-l">${f.l}</div>
            <div class="mk-fn-c">${MK.egp(f.cost)}</div>
            <div class="mk-fn-n">${f.note}</div>
          </div>`).join('')}
        </div>
        <div class="mk-note">أقرب رقم للفلوس الحقيقية هو تكلفة الزيارة — ليد رخيص وزيارة غالية يعني المشكلة في التأهيل مش في الإعلان.</div>
      </div>
    </div>

    <div class="section">
      <h2>القنوات والحملات</h2>
      <div class="card"><div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>القناة</th><th>صرف</th><th>CPL</th><th>تأهيل</th><th>تكلفة المؤهل</th><th>زيارات</th><th>تعاقدات</th><th>الحكم</th></tr></thead>
        <tbody>${MKT.ch.map(c=>{
          const cq = MK.div(c.spend,c.q), qp = MK.div(c.q,c.leads)*100;
          const v = cq < 450 ? ['ok','كمّل'] : cq < 900 ? ['warn','راقب'] : ['bad','اقفل'];
          return `<tr>
            <td data-th="القناة"><b>${c.ar}</b></td>
            <td class="num" data-th="صرف">${MK.egp(c.spend)}</td>
            <td class="num" data-th="CPL">${MK.egp(MK.div(c.spend,c.leads))}</td>
            <td class="num" data-th="تأهيل">${MK.pc(qp)}</td>
            <td class="num" data-th="تكلفة المؤهل">${MK.egp(cq)}</td>
            <td class="num" data-th="زيارات">${MK.n(c.visits)}</td>
            <td class="num" data-th="تعاقدات">${MK.n(c.deals)}</td>
            <td data-th="الحكم"><span class="mk-pill ${MK.st(v[0])}">${v[1]}</span></td>
          </tr>`;}).join('')}</tbody>
      </table></div></div>
      <div class="card" style="margin-top:12px"><div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>الحملة</th><th>صرف</th><th>ليدز</th><th>مؤهل</th><th>زيارات</th><th>Freq</th><th>الحكم</th></tr></thead>
        <tbody>${MKT.sub.map(s=>`<tr>
          <td data-th="الحملة"><b>${s.nm}</b><div class="mk-sub">${s.ch}</div></td>
          <td class="num" data-th="صرف">${MK.egp(s.spend)}</td>
          <td class="num" data-th="ليدز">${MK.n(s.leads)}</td>
          <td class="num" data-th="مؤهل">${MK.n(s.q)}</td>
          <td class="num" data-th="زيارات">${MK.n(s.visits)}</td>
          <td class="num" data-th="Freq">${s.freq===null?'—':MK.n(s.freq,1)}</td>
          <td data-th="الحكم"><span class="mk-pill ${MK.st(s.v)}">${s.v==='ok'?'كمّل':s.v==='warn'?'راقب':'اقفل'}</span></td>
        </tr>`).join('')}</tbody>
      </table></div></div>
    </div>

    <div class="section">
      <h2>الكرييتيف والتستات</h2>
      <div class="card"><div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>الكرييتيف</th><th>الشكل</th><th>Freq</th><th>CTR</th><th>CPL</th><th>تعب</th><th>الحالة</th></tr></thead>
        <tbody>${MKT.creative.map(c=>`<tr>
          <td data-th="الكرييتيف"><b>${c.nm}</b></td>
          <td data-th="الشكل">${c.fmt}</td>
          <td class="num" data-th="Freq">${MK.n(c.freq,1)}</td>
          <td class="num" data-th="CTR">${MK.pc(c.ctr,1)}</td>
          <td class="num" data-th="CPL">${MK.egp(c.cpl)}</td>
          <td data-th="تعب"><div class="mk-fat"><i class="${MK.st(c.st)}" style="width:${c.fat}%"></i></div></td>
          <td data-th="الحالة"><span class="mk-pill ${MK.st(c.st)}">${c.stt}</span></td>
        </tr>`).join('')}</tbody>
      </table></div></div>
      <div class="mk-tests">${MKT.tests.map(x=>`<div class="mk-test"><div class="mk-test-t">${x.nm}</div>
        <div class="mk-test-m">${MK.egp(x.b)} · ${x.d} أيام</div><div class="mk-test-r">${x.rule}</div></div>`).join('')}</div>
    </div>

    <div class="section">
      <h2>جودة الليد والمتابعة</h2>
      <div class="mk-two">
        <div class="card card-pad"><h3 class="mk-h3">سرعة أول تواصل</h3>
          <div class="bars">${MKT.rt.map(r=>({l:r.b, v:r.q, n:MK.pc(r.q)+' تأهيل · '+MK.pc(r.share)+' من الليدز'}))&&MKT.rt.map(r=>
            `<div class="bar-row"><div>${r.b}</div><div class="bar-track"><div class="bar-fill ${MK.st(r.st)}" style="width:${r.q}%"></div></div><div class="bar-num">${MK.pc(r.q)}</div></div>`).join('')}</div>
          <div class="mk-note">٤١٪ من ليدز الشهر ده أول تواصل معاهم بعد ساعة. القاعدة: ٥ دقايق، ٣ محاولات في أول ساعة، واتساب لو مفيش رد.</div>
        </div>
        <div class="card card-pad"><h3 class="mk-h3">جودة الليد لكل قناة</h3>
          <div class="bars">${MKT.quality.map(r=>
            `<div class="bar-row"><div>${r.b}<div class="mk-sub">${r.extra}</div></div><div class="bar-track"><div class="bar-fill ${MK.st(r.st)}" style="width:${r.q}%"></div></div><div class="bar-num">${MK.pc(r.q)}</div></div>`).join('')}</div>
          <div class="mk-note">نفس CPL بـ١٩٪ تأهيل و٧٢٪ مش نفس الليد. القرار على تكلفة المؤهل.</div>
        </div>
      </div>
    </div>

    <div class="section">
      <h2>سقف التكلفة بتاعك</h2>
      <div class="card card-pad">
        <div class="mk-calc">
          <label class="field"><span>ربح الصفقة (ج)</span><input class="input" id="mk-profit" type="number" inputmode="numeric" value="180000" oninput="CRM.mktCalc()"></label>
          <label class="field"><span>حصة الماركتنج من الربح %</span><input class="input" id="mk-share" type="number" inputmode="numeric" value="12" oninput="CRM.mktCalc()"></label>
          <label class="field"><span>تعاقد ÷ ليد %</span><input class="input" id="mk-rate" type="number" inputmode="decimal" step="0.1" value="0.6" oninput="CRM.mktCalc()"></label>
        </div>
        <div class="mk-out">
          <div><div class="mk-out-l">أقصى CPL</div><div class="mk-out-v" id="mk-maxcpl">—</div></div>
          <div><div class="mk-out-l">أقصى تكلفة للتعاقد</div><div class="mk-out-v" id="mk-maxdeal">—</div></div>
        </div>
        <div class="mk-note">فوق السقف؟ المشكلة في الفانل أو السعر، مش في «قلة الميزانية». تحت السقف؟ زوّد ٢٠–٣٠٪ وراقب تكلفة الزيارة.</div>
      </div>
    </div>

    <div class="section">
      <h2>كل رقم معناه إيه وبيقرر إيه</h2>
      <div class="card card-pad mk-gloss">
        ${[
          ['CPM','الصرف ÷ الظهور × 1000','مصر عقاري ≈ ١٢٠–٢٤٠ ج للألف ظهور','زاد ٢٠٪+ من غير موسم؟ وسّع الجمهور أو بدّل الكرييتيف قبل ما تزوّد ميزانية'],
          ['CPC','الصرف ÷ النقرات','مصر ≈ ٠.٢٥$ عام · ميتا عقاري ٠.٩١$ · جوجل عقاري ٣.٢٢$','مش قرار لوحده — اقيسه مع نسبة تحويل الصفحة'],
          ['CTR','النقرات ÷ الظهور × 100','ميتا عقاري ١.٦٨٪ · جوجل بحث عقاري ٧.٦١٪','نازل ٢٠–٢٥٪ لمدة ٣ أيام؟ غيّر أول ٣ ثواني، مش الجمهور'],
          ['CPL','الصرف ÷ الليدز','شقة ٣٠٠–٥٠٠ ج · فيلا ٧٠٠–١٥٠٠ ج · تيك توك ٢٠٠–٥٠٠ ج','قارنه بسقفك، مش بأرخص رقم في السوق'],
          ['CQRL','الصرف ÷ الليدز المؤهلة','مفيش نطاق منشور — CPL ÷ نسبة التأهيل','ده الرقم اللي تقارن بيه القنوات وتقرر تزوّد أو تقفل'],
          ['CPV','الصرف ÷ الزيارات','الزيارات ١٠–٢٠٪ من الليدز','أقرب رقم للفلوس الحقيقية'],
          ['CPCᵈ','الصرف ÷ التعاقدات','لازم أقل من ١٢–١٥٪ من ربح الصفقة','فوق السقف؟ زيادة الميزانية بتزوّد الخسارة'],
          ['CVR','الليدز ÷ النقرات × 100','صفحة عادية ١–٣٪ · صفحة تحويل ٨–١٢٪','أقل من ٢٪؟ اشتغل على الصفحة قبل أي جنيه إعلانات'],
          ['Qual %','المؤهلين ÷ الليدز × 100','٥٠٪ قوي · أقل من ٢٠٪ فورم أو استهداف غلط','قارنها بين القنوات — نفس CPL مش نفس الليد'],
          ['Freq','الظهور ÷ الوصول','خطر من ٢–٢.٥ في ٧ أيام · ريتارجتنج بيتحمل ٥–٨','فوق ٢.٥ وCTR نازل؟ جهّز البديل واستبدل بالتدريج'],
          ['Speed','أول محاولة − وقت إنشاء الليد','٥ دقايق · الرد في ساعة بيأهّل ~٧ أضعاف','ليد مستني أكتر من ساعة = فلوس مدفوعة بتتبخر'],
          ['Max CPL','ربح الصفقة × حصة الماركتنج × نسبة التعاقد','يتحسب لكل شركة — مفيش نطاق سوقي','تحت السقف؟ زوّد ٢٠–٣٠٪ وراقب تكلفة الزيارة']
        ].map(([n,f,r,d])=>`<details class="mk-g">
          <summary><b>${n}</b><span>${r}</span></summary>
          <div class="mk-g-b"><div><b>المعادلة:</b> ${f}</div><div><b>القرار:</b> ${d}</div></div>
        </details>`).join('')}
      </div>
    </div>

    <div class="section">
      <h2>النطاقات دي جاية منين</h2>
      <div class="card card-pad">
        <div class="mk-note" style="margin-top:0">النطاقات مراجع مش وعود. بعد ٦٠ يوم صرف، تاريخ حسابك نفسه يغلب أي نطاق. الأرقام «العالمية» من تقارير أمريكية (تتقرا كاتجاه مش كسعر مصري)، والمصرية من حسابات وكالات — مش جهة رسمية.</div>
        <ul class="mk-srcs">
          <li>WordStream — Google Ads Benchmarks 2026</li>
          <li>LocaliQ / WordStream — Facebook Ads Benchmarks 2025 (real estate)</li>
          <li>Plan Axis — Real estate marketing cost in Egypt 2025</li>
          <li>Leads Estate — Egypt real-estate CPL 2026</li>
          <li>M.R.A — Summer case study (Al Ahly Sabbour 2025): 2068 ليد بمتوسط 229.56 ج</li>
          <li>EKO Innovations — MENA benchmarks 2025 · CoreX — Egypt &amp; GCC 2026</li>
          <li>Mo'men Hajaj — Meta ads cost in Egypt 2026</li>
          <li>Ampa / HBR 2011 (7×) · Lead Response Management Study 2007 (21×)</li>
          <li>Property Leads — key metrics · KDS Development — conversion benchmarks · AdSights — creative fatigue 2026</li>
        </ul>
      </div>
    </div>
  </div>`;
  app().innerHTML = shell(html, 'marketing');
  translateDom(app());
  mktCalc();
}
function mktCalc(){
  const g = id => { const el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; };
  const profit = g('mk-profit'), share = g('mk-share'), rate = g('mk-rate');
  const maxCpl = profit * (share/100) * (rate/100);
  const maxDeal = profit * (share/100);
  const a = document.getElementById('mk-maxcpl'), b = document.getElementById('mk-maxdeal');
  if(a) a.textContent = MK.egp(Math.round(maxCpl));
  if(b) b.textContent = MK.egp(Math.round(maxDeal));
}
Object.assign(window.CRM, {
  mktCalc,
  mktExport(){
    const t = mkTotals();
    const rows = [['channel','spend','leads','qualified','visits','deals','cpl','cost_per_qualified']]
      .concat(MKT.ch.map(c=>[c.id, c.spend, c.leads, c.q, c.visits, c.deals, Math.round(c.spend/c.leads), Math.round(c.spend/c.q)]));
    rows.push(['TOTAL', t.spend, t.leads, t.q, t.visits, t.deals, Math.round(t.cpl), Math.round(t.cq)]);
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob(['\ufeff'+csv], { type:'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'marketing-sample.csv';
    document.body.appendChild(a); a.click(); a.remove();
    toast('اتصدّر — بيانات تجريبية');
  }
});
