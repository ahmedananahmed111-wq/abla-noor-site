const D = window.MADRASATI;
const MEDIA = D.mediaBase;
const GRADES = [
  { id:'g1', name:'الصف الأول الابتدائي', short:'الأول' },
  { id:'g2', name:'الصف الثاني الابتدائي', short:'الثاني' },
  { id:'g3', name:'الصف الثالث الابتدائي', short:'الثالث' },
  { id:'g4', name:'الصف الرابع الابتدائي', short:'الرابع' },
  { id:'g5', name:'الصف الخامس الابتدائي', short:'الخامس' },
  { id:'g6', name:'الصف السادس الابتدائي', short:'السادس' }
];
const HAS = { g2:true };
const TERM = 'الترم الأول';

/* ---------- helpers ---------- */
const partAr = p => p==='a'?'أ':p==='b'?'ب':p;
const pageLbl = it => it.page + (it.part?partAr(it.part):'');
const cover = id => 'covers/'+id+'.webp';
const srcOf = f => MEDIA+f;
const bookByKey = k => D.books.find(b=>b.key===k);
const app = () => document.getElementById('app');

function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function h(html){const d=document.createElement('div');d.innerHTML=html.trim();return d.firstElementChild;}

function header(title, sub){
  return `<div class="wrap"><div class="pagehead">
    <h1>${title}</h1><span class="rule"></span>${sub?`<div class="psub">${sub}</div>`:''}
  </div></div>`;
}
function crumbs(items){
  return `<div class="wrap"><div class="crumbs">${items.map((t,i)=>
    i===items.length-1?`<span>${t.t}</span>`:`<a href="${t.href}">${t.t}</a><span class="sep">‹</span>`
  ).join('')}</div></div>`;
}

/* ---------- continue-watching store ---------- */
const KEY='madrasati_continue';
function getContinue(){ try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){return[];} }
function pushContinue(id){ const a=getContinue().filter(x=>x.id!==id); a.unshift({id,ts:Date.now()}); localStorage.setItem(KEY,JSON.stringify(a.slice(0,12))); }

/* ---------- views ---------- */
function viewHome(){
  let s = `<div class="wrap"><div class="hero2">
      <div class="hero2-t">المرحلة الابتدائية</div>
      <div class="hero2-s">من الصف الأول لحد السادس — فيديو لكل صفحة من الكتاب</div>
    </div></div>`;

  s += `<div class="wrap"><section class="row"><div class="hd"><h2>الصفوف</h2><span class="sub">ست صفوف</span></div>
    <div class="gwrap">${GRADES.map(g=>`
      <a class="gcard${HAS[g.id]?'':' off'}" href="${HAS[g.id]?'#/grade/'+g.id:'#/grade/'+g.id}">
        <div class="gn">الصف ${g.short}</div>
        <div class="gs">${HAS[g.id]?'محتوى متاح':'قيد الإعداد'}</div>
      </a>`).join('')}</div></section></div>`;

  s += `<div class="wrap"><section class="row"><div class="hd"><h2>كتب الصف الثاني — الترم الأول</h2><span class="sub">5 كتب + المقدمة</span></div>
    <div class="scroll">${bookCards('g2')}</div></section></div>`;

  const cont = getContinue();
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>كمّل من حيث وقفت</h2><span class="sub">${cont.length?'آخر ما شغّلت':'مفيش مشاهدة لسه'}</span></div>`;
  if(cont.length){ s += `<div class="scroll">${cont.map(c=>{const it=findItem(c.id);return it?card(it):'';}).join('')}</div>`; }
  else { s += `<div class="empty"><div class="h">لسه مفتحتش أي فيديو</div><div class="p">أول ما تشغّل درس، هيرجع لك هنا عشان تكمّل من نفس المكان.</div></div>`; }
  s += `</section></div>`;

  app().innerHTML = s;
}

function bookCards(grade){
  const intro = `<a class="bcard" href="#/video/intro">
      <div class="ph"><img loading="lazy" src="covers/intro.webp" alt="المقدمة"></div>
      <div class="bt">المقدمة</div><div class="bs">11:24 — مقدمة الكتاب</div></a>`;
  return intro + D.books.map(b=>{
    const first=b.items[0];
    return `<a class="bcard" href="#/book/${b.key}">
      <div class="ph"><img loading="lazy" src="${cover(first.id)}" alt="${b.name}"></div>
      <div class="bt">${b.name}</div><div class="bs">${b.term} — ${b.items.length} صفحة</div></a>`;
  }).join('');
}

function findItem(id){
  if(id==='intro') return {id:'intro', page:null, part:'', book:D.intro.title};
  for(const b of D.books){ const i=b.items.find(x=>x.id===id); if(i) return {...i, book:b.name, key:b.key}; }
  return null;
}
function card(it){
  if(!it) return '';
  const href = it.id==='intro' ? '#/video/intro' : '#/video/'+it.id;
  const t = it.id==='intro' ? 'المقدمة' : 'صفحة '+pageLbl(it);
  const sub = it.id==='intro' ? 'مقدمة الكتاب' : (it.book||'');
  return `<a class="card" href="${href}">
    <div class="ph"><img loading="lazy" src="${cover(it.id)}" alt="${t}"></div>
    <div class="lb">${t}</div><div class="sm">${sub}</div></a>`;
}

function viewGrade(id){
  const g = GRADES.find(x=>x.id===id) || GRADES[1];
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:g.name}]);
  s += header(g.name, 'اختر الترم');
  s += `<div class="wrap"><div class="terms"><span class="chip on">${TERM}</span><span class="chip">الترم الثاني</span></div></div>`;

  if(!HAS[id]){
    s += `<div class="wrap"><div class="empty"><div class="h">محتوى ${g.name} قيد الإعداد</div>
      <div class="p">الفيديوهات هتتفل هنا أول ما توصل. مفيش محتوى وهمي في المنصة.</div></div></div>`;
    app().innerHTML=s; return;
  }

  s += `<div class="wrap"><section class="row"><div class="hd"><h2>قائمة ${TERM}</h2><span class="sub">المقدمة + 5 كتب</span></div>
    <div class="list">${listRows('g2')}</div></section></div>`;
  app().innerHTML=s;
}

function listRows(){
  const intro = `<a class="lrow" href="#/video/intro">
    <div class="lph"><img loading="lazy" src="covers/intro.webp" alt=""></div>
    <div class="lt"><div class="t">المقدمة</div><div class="s">مقدمة الكتاب — 11:24</div></div>
    <div class="la">‹</div></a>`;
  return intro + D.books.map(b=>{
    const first=b.items[0];
    return `<a class="lrow" href="#/book/${b.key}">
      <div class="lph"><img loading="lazy" src="${cover(first.id)}" alt=""></div>
      <div class="lt"><div class="t">${b.name}</div><div class="s">${b.term} — ${b.items.length} صفحة</div></div>
      <div class="la">‹</div></a>`;
  }).join('');
}

function viewBook(key){
  const b = bookByKey(key); if(!b){ app().innerHTML=header('الكتاب مش موجود'); return; }
  const pages = {};
  b.items.forEach(it=>{ (pages[it.page]=pages[it.page]||[]).push(it); });
  const nums = Object.keys(pages).map(Number).sort((a,b)=>a-b);
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:b.name}]);
  s += header(b.name, b.term+' — '+nums.length+' درس');
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>الدروس</h2><span class="sub">${nums.length} درس</span></div>
    <div class="list">${nums.map(n=>{
      const items=pages[n];
      return `<a class="lrow" href="#/lesson/${b.key}/${n}">
        <div class="lph"><img loading="lazy" src="${cover(items[0].id)}" alt=""></div>
        <div class="lt"><div class="t">درس صفحة ${n}</div><div class="s">${items.length} فيديو — ${b.term}</div></div>
        <div class="la">‹</div></a>`;
    }).join('')}</div></section></div>`;
  app().innerHTML=s;
}

function viewLesson(key,num){
  const b=bookByKey(key); if(!b){ app().innerHTML=header('الدرس مش موجود'); return; }
  const items=b.items.filter(x=>String(x.page)===String(num));
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:b.name,href:'#/book/'+b.key},{t:'درس صفحة '+num}]);
  s += header('درس صفحة '+num, b.name+' — '+b.term);
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>فيديوهات الدرس</h2><span class="sub">${items.length} فيديو</span></div>
    <div class="scroll">${items.map(it=>card({...it,book:b.name})).join('')}</div></section></div>`;
  app().innerHTML=s;
}

function viewVideo(id){
  if(id==='intro'){
    let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:'المقدمة'}]);
    s += `<div class="wrap vp"><h1>المقدمة</h1><span class="rule" style="display:block;margin-top:10px"></span>
      <div class="player"><video id="v" preload="none" playsinline controls poster="covers/intro.webp" src="${srcOf(D.intro.file)}"></video></div>
      <div class="meta">
        <div class="r"><span class="k">العنوان</span><span class="v">المقدمة</span></div>
        <div class="r"><span class="k">الصف</span><span class="v">الصف الثاني الابتدائي</span></div>
        <div class="r"><span class="k">الترم</span><span class="v">${TERM}</span></div>
        <div class="r"><span class="k">المدة</span><span class="v">11:24</span></div>
      </div>
      <a class="next" href="#/book/mar"><span><span class="l">أول كتاب في القائمة</span><div class="n">رياضيات — عربي</div></span><span class="a">‹</span></a>
      </div>`;
    app().innerHTML=s;
    document.getElementById('v').addEventListener('play',()=>pushContinue('intro'));
    return;
  }
  const it=findItem(id);
  if(!it){ app().innerHTML=header('الفيديو مش موجود'); return; }
  const b=bookByKey(it.key);
  const idx=b.items.findIndex(x=>x.id===it.id);
  const nx=b.items[idx+1];
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:b.name,href:'#/book/'+b.key},{t:'صفحة '+pageLbl(it)}]);
  s += `<div class="wrap vp"><h1>${b.name} — صفحة ${pageLbl(it)}</h1>
    <span class="rule" style="display:block;margin-top:10px"></span>
    <div class="player"><video id="v" preload="none" playsinline controls poster="${cover(it.id)}" src="${srcOf(it.id+'.mp4')}"></video></div>
    <div class="meta">
      <div class="r"><span class="k">الكتاب</span><span class="v">${b.name}</span></div>
      <div class="r"><span class="k">الصف</span><span class="v">الصف الثاني الابتدائي</span></div>
      <div class="r"><span class="k">الترم</span><span class="v">${b.term}</span></div>
      <div class="r"><span class="k">الصفحة</span><span class="v">${pageLbl(it)}</span></div>
    </div>
    ${nx?`<a class="next" href="#/video/${nx.id}"><span><span class="l">الصفحة التالية</span><div class="n">صفحة ${pageLbl(nx)}</div></span><span class="a">‹</span></a>`:''}
    </div>`;
  app().innerHTML=s;
  document.getElementById('v').addEventListener('play',()=>pushContinue(it.id));
}

function viewSearch(q){
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'البحث'}]);
  s += header('البحث');
  s += `<div class="wrap"><div class="sbox"><input id="q" type="search" placeholder="اكتب اسم الكتاب أو رقم الصفحة" value="${q||''}"></div></div>`;
  let out='';
  if(q){
    const t=q.trim();
    const rows=[];
    if(t==='المقدمة'||'مقدمة'.includes(t)) rows.push(card({id:'intro'}));
    D.books.forEach(b=>{
      if(b.name.includes(t)){ b.items.slice(0,6).forEach(it=>rows.push(card({...it,book:b.name}))); }
      b.items.forEach(it=>{ if(String(it.page)===t) rows.push(card({...it,book:b.name})); });
    });
    out = rows.length? `<div class="wrap"><section class="row"><div class="hd"><h2>النتايج</h2><span class="sub">${rows.length}</span></div>
      <div class="scroll">${rows.join('')}</div></section></div>`
      : `<div class="wrap"><div class="empty"><div class="h">مفيش نتايج</div><div class="p">جرّب اسم كتاب أو رقم صفحة.</div></div></div>`;
  } else {
    out = `<div class="wrap"><section class="row"><div class="hd"><h2>الكتب</h2><span class="sub">5 كتب</span></div>
      <div class="list">${listRows()}</div></section></div>`;
  }
  app().innerHTML = s+out;
  const inp=document.getElementById('q');
  inp.addEventListener('input',()=>{ location.hash='#/search/'+encodeURIComponent(inp.value); });
  if(q) inp.focus();
}

function viewContinue(){
  const list=getContinue();
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'كمّل من حيث وقفت'}]);
  s += header('كمّل من حيث وقفت', list.length? list.length+' فيديو' : '');
  if(list.length){
    s += `<div class="wrap"><section class="row"><div class="scroll">${list.map(c=>card(findItem(c.id))).join('')}</div></section></div>`;
  } else {
    s += `<div class="wrap"><div class="empty"><div class="h">مفيش مشاهدة لسه</div><div class="p">أول ما تشغّل فيديو، هيظهر هنا عشان تكمّل من نفس المكان.</div></div></div>`;
  }
  app().innerHTML=s;
}

/* ---------- router ---------- */
function route(){
  const hash=location.hash.replace(/^#\/?/,'');
  const [p1,p2,p3]=hash.split('/');
  window.scrollTo(0,0);
  if(!p1||p1==='home') return viewHome();
  if(p1==='grade') return viewGrade(p2||'g2');
  if(p1==='book') return viewBook(p2);
  if(p1==='lesson') return viewLesson(p2,p3);
  if(p1==='video') return viewVideo(p2);
  if(p1==='search') return viewSearch(p2?decodeURIComponent(p2):'');
  if(p1==='continue') return viewContinue();
  viewHome();
}
window.addEventListener('hashchange',route);
route();
