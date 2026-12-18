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
      <div class="hero2-s">من الصف الأول لحد السادس — فيديو لكل درس من الكتاب</div>
    </div></div>`;

  s += `<div class="wrap"><section class="row"><div class="hd"><h2>الصفوف</h2><span class="sub">ست صفوف</span></div>
    <div class="gwrap">${GRADES.map(g=>`
      <a class="gcard${HAS[g.id]?'':' off'}" href="${HAS[g.id]?'#/grade/'+g.id:'#/grade/'+g.id}">
        <div class="gn">الصف ${g.short}</div>
        <div class="gs">${HAS[g.id]?'محتوى متاح':'قيد الإعداد'}</div>
      </a>`).join('')}</div></section></div>`;

  s += `<div class="wrap"><section class="row"><div class="hd"><h2>كتب الصف الثاني — الترم الأول</h2><span class="sub">الكتب + المقدمة</span></div>
    <div class="scroll">${bookCards('g2')}</div></section></div>`;

  const cont = getContinue();
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>كمّل من حيث وقفت</h2><span class="sub">${cont.length?'آخر ما شغّلت':'مفيش مشاهدة لسه'}</span></div>`;
  if(cont.length){ s += `<div class="scroll">${cont.map(c=>itemCard(c.id)).join('')}</div>`; }
  else { s += `<div class="empty"><div class="h">لسه مفتحتش أي فيديو</div><div class="p">أول ما تشغّل درس، هيرجع لك هنا عشان تكمّل من نفس المكان.</div></div>`; }
  s += `</section></div>`;

  app().innerHTML = s;
}

function bookCards(grade){
  const intro = `<a class="bcard" href="#/video/intro">
      <div class="ph"><img loading="lazy" src="covers/intro.webp" alt="المقدمة"></div>
      <div class="bt">المقدمة</div><div class="bs">11:24 — مقدمة الكتاب</div></a>`;
  return intro + shownBooks().map(b=>{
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

/* ---------- curriculum (وزارة التربية) ---------- */
const CUR = (window.CURRICULUM||{});
const chaptersOf = key => ((CUR.g2&&CUR.g2.t1&&CUR.g2.t1.book===key) ? CUR.g2.t1.chapters : null);
const chapterById = (key,cid)=>{const cs=chaptersOf(key);return cs?cs.find(c=>c.id===cid):null;};
const lessonById = (key,cid,lid)=>{const c=chapterById(key,cid);return c?(c.lessons.find(l=>l.id===lid)||null):null;};
const HIDDEN_BOOKS = ['isl'];           /* مواد دينية — ممنوعة بقرار المالك */
const shownBooks = ()=> D.books.filter(b=>HIDDEN_BOOKS.indexOf(b.key)<0);
const readyCount = c => c.lessons.filter(l=>l.video).length;
const pageId = (key,n)=> key+'-p'+String(n).padStart(3,'0')+'a';
const badge = (txt,on)=> `<span class="badge${on?' on':''}">${txt}</span>`;

function itemCard(id){
  if(id && id.indexOf('lesson:')===0){
    const p = id.split(':')[1].split('/');
    const key=p[0], cid=p[1], lid=p[2];
    const b=bookByKey(key), c=chapterById(key,cid), l=lessonById(key,cid,lid);
    if(!b||!c||!l) return '';
    return `<a class="card" href="#/lesson/${key}/${cid}/${lid}">
      <div class="ph"><img loading="lazy" src="${cover(pageId(key,l.from))}" alt=""></div>
      <div class="lb">${l.num} ${l.title}</div><div class="sm">${b.name}</div></a>`;
  }
  return card(findItem(id));
}

function viewGrade(id){
  const g = GRADES.find(x=>x.id===id) || GRADES[1];
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:g.name}]);
  s += header(g.name,'اختر الترم');
  s += `<div class="wrap"><div class="terms">
    <a class="chip on" href="#/term/${g.id}/t1">${TERM}</a>
    <span class="chip off">الترم الثاني — قيد الإعداد</span></div></div>`;
  if(!HAS[id]){
    s += `<div class="wrap"><div class="empty"><div class="h">محتوى ${g.name} قيد الإعداد</div>
      <div class="p">الفيديوهات هتتفل هنا أول ما توصل. مفيش محتوى وهمي في المنصة.</div></div></div>`;
    app().innerHTML=s; return;
  }
  s += booksSection();
  app().innerHTML=s;
}

function viewTerm(gid,tid){
  const g = GRADES.find(x=>x.id===gid) || GRADES[1];
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:g.name,href:'#/grade/'+g.id},{t:TERM}]);
  s += header(g.name+' — '+TERM,'اختر الكتاب');
  s += booksSection();
  app().innerHTML=s;
}

function booksSection(){
  const rows = shownBooks().map(b=>{
    const cs = chaptersOf(b.key);
    const lessons = cs ? cs.reduce((a,c)=>a+c.lessons.length,0) : 0;
    const ready = cs ? cs.reduce((a,c)=>a+readyCount(c),0) : 0;
    const sub = cs ? `${cs.length} وحدات — ${lessons} درس` : `${b.items.length} صفحة — التقسيم لسه مش جاهز`;
    const tag = cs ? (ready? badge(ready+' فيديو',true) : badge('قيد الإعداد',false)) : badge('قيد الإعداد',false);
    return `<a class="lrow" href="#/book/${b.key}">
      <div class="lph"><img loading="lazy" src="${cover(b.items[0].id)}" alt=""></div>
      <div class="lt"><div class="t">${b.name}</div><div class="s">${sub}</div></div>
      <div class="la">${tag}</div></a>`;
  }).join('');
  return `<div class="wrap"><section class="row"><div class="hd"><h2>الكتب</h2><span class="sub">${shownBooks().length} كتب + المقدمة</span></div>
    <div class="list"><a class="lrow" href="#/video/intro">
      <div class="lph"><img loading="lazy" src="covers/intro.webp" alt=""></div>
      <div class="lt"><div class="t">المقدمة</div><div class="s">مقدمة الكتاب — 11:24</div></div>
      <div class="la">${badge('شاهد',true)}</div></a>${rows}</div></section></div>`;
}

function viewBook(key){
  const b = bookByKey(key); if(!b){ app().innerHTML=header('الكتاب مش موجود'); return; }
  const cs = chaptersOf(key);
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:TERM,href:'#/term/g2/t1'},{t:b.name}]);
  if(!cs){
    s += header(b.name,'قيد الإعداد');
    s += `<div class="wrap"><div class="empty"><div class="h">تقسيم ${b.name} لسه مش جاهز</div>
      <div class="p">عندنا ${b.items.length} صفحة من الكتاب، بس تقسيم الوزارة (وحدات ودروس) لسه ما اتقراش. أول ما يتقرأ الدروس هتظهر هنا. مفيش دروس وهمية.</div></div></div>`;
    app().innerHTML=s; return;
  }
  const lessons = cs.reduce((a,c)=>a+c.lessons.length,0);
  const ready = cs.reduce((a,c)=>a+readyCount(c),0);
  s += header(b.name, `${TERM} — ${cs.length} وحدات، ${lessons} درس`);
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>الوحدات</h2><span class="sub">${ready} فيديو جاهز من ${lessons} درس</span></div>
    <div class="list">${cs.map(c=>`
      <a class="lrow" href="#/chapter/${key}/${c.id}">
        <div class="lph"><img loading="lazy" src="${cover(pageId(key,c.from))}" alt=""></div>
        <div class="lt"><div class="t">الفصل ${c.num}: ${c.title}</div><div class="s">ص ${c.from}–${c.to} — ${c.lessons.length} دروس</div></div>
        <div class="la">${badge(readyCount(c)? readyCount(c)+' فيديو' : 'قيد الإعداد', !!readyCount(c))}</div>
      </a>`).join('')}</div></section></div>`;
  app().innerHTML=s;
}

function viewChapter(key,cid){
  const b = bookByKey(key), c = chapterById(key,cid);
  if(!b||!c){ app().innerHTML=header('الوحدة مش موجودة'); return; }
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:'الصف الثاني الابتدائي',href:'#/grade/g2'},{t:b.name,href:'#/book/'+key},{t:'الفصل '+c.num}]);
  s += header(`الفصل ${c.num}: ${c.title}`, `ص ${c.from}–${c.to} — ${c.lessons.length} دروس`);
  const rows = [];
  if(c.preface) rows.push(`<a class="lrow" href="#/lesson/${key}/${c.id}/preface">
      <div class="lph"><img loading="lazy" src="${cover(pageId(key,c.preface.from))}" alt=""></div>
      <div class="lt"><div class="t">${c.preface.title}</div><div class="s">ص ${c.preface.from}–${c.preface.to} — مقدمة وتمهيد</div></div>
      <div class="la">${badge('قيد الإعداد',false)}</div></a>`);
  c.lessons.forEach(l=>{
    rows.push(`<a class="lrow" href="#/lesson/${key}/${c.id}/${l.id}">
      <div class="lph"><img loading="lazy" src="${cover(pageId(key,l.from))}" alt=""></div>
      <div class="lt"><div class="t">${l.num} ${l.title}</div><div class="s">ص ${l.from}–${l.to} — ${l.to-l.from+1} صفحات</div></div>
      <div class="la">${badge(l.video?'شاهد':'قيد الإعداد', !!l.video)}</div></a>`);
  });
  s += `<div class="wrap"><section class="row"><div class="hd"><h2>الدروس</h2><span class="sub">${c.lessons.length} دروس</span></div>
    <div class="list">${rows.join('')}</div></section></div>`;
  app().innerHTML=s;
}

function viewLessonView(key,cid,lid){
  const b = bookByKey(key), c = chapterById(key,cid);
  if(!b||!c){ app().innerHTML=header('الدرس مش موجود'); return; }
  const isPref = lid==='preface';
  const l = isPref? c.preface : lessonById(key,cid,lid);
  if(!l){ app().innerHTML=header('الدرس مش موجود'); return; }
  const title = isPref? l.title : `${l.num} ${l.title}`;
  let s = crumbs([{t:'الرئيسية',href:'#/home'},{t:b.name,href:'#/book/'+key},{t:'الفصل '+c.num,href:'#/chapter/'+key+'/'+cid},{t:title}]);
  if(l.video){
    s += `<div class="wrap vp"><h1>${title}</h1><span class="rule" style="display:block;margin-top:10px"></span>
      <div class="player"><video id="v" preload="none" playsinline controls poster="${cover(pageId(key,l.from))}" src="${srcOf(l.video)}"></video></div>
      <div class="meta">
        <div class="r"><span class="k">الكتاب</span><span class="v">${b.name}</span></div>
        <div class="r"><span class="k">الوحدة</span><span class="v">الفصل ${c.num}: ${c.title}</span></div>
        <div class="r"><span class="k">الصفحات</span><span class="v">ص ${l.from}–${l.to}</span></div>
      </div></div>`;
    app().innerHTML=s;
    document.getElementById('v').addEventListener('play',()=>pushContinue('lesson:'+key+'/'+cid+'/'+lid));
    return;
  }
  s += header(title, `ص ${l.from}–${l.to} — ${b.name}`);
  s += `<div class="wrap"><div class="empty"><div class="h">الدرس ده قيد الإعداد</div>
    <div class="p">صفحاته ${l.from}–${l.to} متسجلة عندنا، والفيديو هيتعمل بنفس شكل باقي الدروس. مش بنعرض شرح من غير فيديو عشان مفيش محتوى مخترع.</div></div></div>`;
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
    shownBooks().forEach(b=>{
      const cs=chaptersOf(b.key);
      if(cs) cs.forEach(c=>c.lessons.forEach(l=>{
        if(l.title.includes(t)||l.num.includes(t)) rows.push(`<a class="card" href="#/lesson/${b.key}/${c.id}/${l.id}">
          <div class="ph"><img loading="lazy" src="${cover(pageId(b.key,l.from))}" alt=""></div>
          <div class="lb">${l.num} ${l.title}</div><div class="sm">${b.name} — ص ${l.from}–${l.to}</div></a>`);
      }));
    });
    shownBooks().forEach(b=>{
      if(b.name.includes(t)){ b.items.slice(0,6).forEach(it=>rows.push(card({...it,book:b.name}))); }
      b.items.forEach(it=>{ if(String(it.page)===t) rows.push(card({...it,book:b.name})); });
    });
    out = rows.length? `<div class="wrap"><section class="row"><div class="hd"><h2>النتايج</h2><span class="sub">${rows.length}</span></div>
      <div class="scroll">${rows.join('')}</div></section></div>`
      : `<div class="wrap"><div class="empty"><div class="h">مفيش نتايج</div><div class="p">جرّب اسم كتاب أو رقم صفحة.</div></div></div>`;
  } else {
    out = booksSection();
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
    s += `<div class="wrap"><section class="row"><div class="scroll">${list.map(c=>itemCard(c.id)).join('')}</div></section></div>`;
  } else {
    s += `<div class="wrap"><div class="empty"><div class="h">مفيش مشاهدة لسه</div><div class="p">أول ما تشغّل فيديو، هيظهر هنا عشان تكمّل من نفس المكان.</div></div></div>`;
  }
  app().innerHTML=s;
}

/* ---------- router ---------- */
function route(){
  const hash=location.hash.replace(/^#\/?/,'');
  const p=hash.split('/');
  window.scrollTo(0,0);
  if(!p[0]||p[0]==='home') return viewHome();
  if(p[0]==='grade') return viewGrade(p[1]||'g2');
  if(p[0]==='term') return viewTerm(p[1]||'g2',p[2]||'t1');
  if(p[0]==='book') return viewBook(p[1]);
  if(p[0]==='chapter') return viewChapter(p[1],p[2]);
  if(p[0]==='lesson') return viewLessonView(p[1],p[2],p[3]);
  if(p[0]==='video') return viewVideo(p[1]);
  if(p[0]==='search') return viewSearch(p[1]?decodeURIComponent(p[1]):'');
  if(p[0]==='continue') return viewContinue();
  viewHome();
}
window.addEventListener('hashchange',route);
route();
