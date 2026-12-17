(function () {
  "use strict";
  var C = window.CATALOG, AR = "٠١٢٣٤٥٦٧٨٩";
  var P = new URLSearchParams(location.search);
  function ar(v){ return String(v).replace(/[0-9]/g,function(d){return AR[+d];}); }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c];}); }
  var ICON = {
    star:'<svg viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z"/></svg>',
    globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.3-3.6-8.5S9.6 5.9 12 3.5z"/></svg>',
    calc:'<svg viewBox="0 0 24 24"><rect x="4.5" y="3" width="15" height="18" rx="3"/><path d="M8 7.5h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
    book:'<svg viewBox="0 0 24 24"><path d="M3 5.5c3-1.7 6-1.7 9 0v13c-3-1.7-6-1.7-9 0z"/><path d="M21 5.5c-3-1.7-6-1.7-9 0v13c3-1.7 6-1.7 9 0z"/></svg>',
    play:'<svg viewBox="0 0 11 12"><path d="M0 0l11 6-11 6z"/></svg>',
    home:'<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    grid:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    chart:'<svg viewBox="0 0 24 24"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
    user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/></svg>',
    bot:'<svg viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="13" rx="4"/><path d="M9 3v3M15 3v3"/></svg>'
  };
  var TONE = {green:'gr', sky:'b', yellow:'y', red:'rd'};
  var page = document.body.getAttribute('data-page');
  var root = document.getElementById('app');

  function bookById(id){ return C.books.filter(function(b){return b.id===id;})[0]; }
  function gradeById(id){ return C.grades.filter(function(g){return g.id===id;})[0]; }
  function booksOf(gid){ return C.books.filter(function(b){return b.grade===gid;}); }
  function stageOf(g){ return C.stages.filter(function(s){return s.id===g.stage;})[0]; }

  function progress(){ try { return JSON.parse(localStorage.getItem('mn-progress')||'{}'); } catch(e){ return {}; } }
  function markDone(bookId, lessonId){
    var p=progress(); (p[bookId]=p[bookId]||{})[lessonId]=1;
    try{ localStorage.setItem('mn-progress',JSON.stringify(p)); }catch(e){}
  }
  function doneCount(b){ var p=progress()[b.id]||{}; return b.lessons.filter(function(l){return p[l.id];}).length; }
  function lastLesson(){ try{ return JSON.parse(localStorage.getItem('mn-last')||'null'); }catch(e){ return null; } }

  function header(){
    return '<header class="top"><div class="top-in">'+
      '<a class="logo" href="index.html"><img src="nour.jpg" alt="Miss Nour"></a>'+
      '<div><div class="ttl">Miss Nour</div><div class="sub">المنصة الأولى لكل طالب</div></div>'+
      '<div class="spacer"></div>'+
      '<a class="ibtn" href="index.html#search" aria-label="بحث">'+ICON.grid+'</a>'+
      '</div></header>';
  }
  function bottom(active){
    function a(href,icon,label,key){ return '<a class="'+(active===key?'on':'')+'" href="'+href+'">'+ICON[icon]+label+'</a>'; }
    return '<nav class="bottom">'+a('index.html','home','الرئيسية','home')+
      a('index.html','grid','المنهج','grid')+a('index.html','bot','المساعد','bot')+
      a('index.html','chart','تقاريري','chart')+a('index.html','user','حسابي','user')+'</nav>'+
      '<a class="fab" href="index.html" aria-label="المساعد"><span class="eye"></span><span class="eye"></span></a>';
  }
  function dua(){
    return '<div class="dua"><img src="nour.jpg" alt=""><p>'+esc(C.dua)+'</p></div>';
  }
  function shell(inner, active){
    root.innerHTML = '<div class="wrap pad">'+inner+dua()+'</div>'+bottom(active);
  }

  /* ---------- index ---------- */
  function renderIndex(){
    var last=lastLesson(), heroHtml='';
    if(last){
      var lb=bookById(last.book);
      if(lb){
        var li=lb.lessons.map(function(l){return l.id;}).indexOf(last.lesson);
        var pct=Math.round((li+1)/lb.lessons.length*100);
        heroHtml='<div class="hero"><h2>أهلاً بيك يا بطل</h2><p>كمّل من حيث وقفت — '+esc(lb.title)+' · صفحة '+ar(lb.lessons[li].page)+'</p>'+
          '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
          '<a class="btn" href="lesson.html?b='+lb.id+'&l='+lb.lessons[li].id+'">كمّل الدرس</a></div>';
      }
    } else {
      heroHtml='<div class="hero"><h2>أهلاً بيك يا بطل</h2><p>اختار صفك وابدأ أول درس</p>'+
        '<a class="btn" href="#grades">اختار صفك</a></div>';
    }
    var stageTiles = C.stages.map(function(s){
      var gs=C.grades.filter(function(g){return g.stage===s.id;});
      var has=C.books.some(function(b){ var g=gradeById(b.grade); return g && g.stage===s.id; });
      return '<a class="tile '+TONE[has?'green':'sky']+(has?'':' off')+'" href="#'+s.id+'"><span class="g">'+ICON.book+'</span>'+
        '<b>'+esc(s.name)+'</b><s>'+ar(gs.length)+' صفوف</s></a>';
    }).join('');

    var gradeRows = C.grades.map(function(g){
      var bs=booksOf(g.id), n=bs.reduce(function(a,b){return a+b.lessons.length;},0);
      if(!bs.length) return '';
      return '<a class="row" href="grade.html?g='+g.id+'"><span class="g b">'+ICON.book+'</span>'+
        '<span style="flex:1"><b>'+esc(g.name)+'</b><s>'+ar(bs.length)+' مواد · '+ar(n)+' صفحة</s></span><span class="chev">‹</span></a>';
    }).join('');

    var search = '<input class="search" id="q" placeholder="دوّر على مادة أو صفحة" aria-label="بحث">';
    shell('<h1>اختار صفك</h1><p class="lead">'+ar(C.grades.length)+' صف · '+ar(C.books.length)+' مواد فيها محتوى</p>'+
      heroHtml+'<div class="sec"><h3>المراحل</h3><span>'+ar(C.stages.length)+' مراحل</span></div><div class="grid">'+stageTiles+'</div>'+
      '<div class="sec" id="grades"><h3>الصفوف اللي فيها محتوى</h3><span>'+ar(C.books.length)+' مادة</span></div>'+
      (gradeRows||'<div class="empty">المحتوى بيتجمّع. أول ما ينزل هتلاقيه هنا.</div>')+
      '<div class="sec"><h3>بحث</h3></div>'+search+'<div id="sr"></div>','home');

    var q=document.getElementById('q');
    q.addEventListener('input',function(){
      var v=q.value.trim(); var out=document.getElementById('sr');
      if(!v){ out.innerHTML=''; return; }
      var hits=[];
      C.books.forEach(function(b){ b.lessons.forEach(function(l){
        if(String(l.page)===v || ('صفحة '+l.page)===v || b.title.indexOf(v)>=0) hits.push({b:b,l:l});
      });});
      out.innerHTML = hits.slice(0,20).map(function(h){
        return '<a class="row" href="lesson.html?b='+h.b.id+'&l='+h.l.id+'"><span class="g y">'+ICON.play+'</span>'+
          '<span style="flex:1"><b>'+esc(h.b.title)+' — صفحة '+ar(h.l.page)+(h.l.part?' '+h.l.part:'')+'</b></span><span class="chev">‹</span></a>';
      }).join('') || '<div class="empty">مفيش نتيجة.</div>';
    });
  }

  /* ---------- grade ---------- */
  function renderGrade(){
    var gid=P.get('g'), g=gradeById(gid);
    if(!g){ location.replace('index.html'); return; }
    var bs=booksOf(gid);
    var tiles=bs.map(function(b){
      return '<a class="tile '+TONE[b.tone]+'" href="book.html?b='+b.id+'"><span class="g">'+(ICON[b.icon]||ICON.book)+'</span>'+
        '<b>'+esc(b.title)+'</b><s>'+ar(b.lessons.length)+' صفحة</s></a>';
    }).join('');
    var rows=bs.map(function(b){
      var d=doneCount(b), pct=Math.round(d/b.lessons.length*100);
      return '<a class="row" href="book.html?b='+b.id+'"><span class="g '+TONE[b.tone]+'">'+(ICON[b.icon]||ICON.book)+'</span>'+
        '<span style="flex:1"><b>'+esc(b.title)+'</b><s>'+ar(d)+' من '+ar(b.lessons.length)+' · '+esc(b.term)+'</s>'+
        '<span class="pbar"><i style="width:'+pct+'%"></i></span></span><span class="chev">‹</span></a>';
    }).join('');
    shell('<div class="crumb"><a href="index.html">الرئيسية</a> / '+esc(g.name)+'</div>'+
      '<h1>'+esc(g.name)+'</h1><p class="lead">'+ar(bs.length)+' مواد فيها محتوى</p>'+
      '<div class="sec"><h3>المواد</h3></div><div class="grid">'+tiles+'</div>'+
      '<div class="sec"><h3>الكتب</h3></div>'+(rows||'<div class="empty">لسه مفيش مواد للصف ده.</div>'),'grid');
  }

  /* ---------- book ---------- */
  function renderBook(){
    var b=bookById(P.get('b'));
    if(!b){ location.replace('index.html'); return; }
    var g=gradeById(b.grade), d=doneCount(b), pct=Math.round(d/b.lessons.length*100);
    var list=b.lessons.map(function(l,i){
      var done=(progress()[b.id]||{})[l.id];
      return '<a class="lesson" href="lesson.html?b='+b.id+'&l='+l.id+'">'+
        '<span class="play">'+ICON.play+'</span>'+
        '<b>صفحة '+ar(l.page)+(l.part?' — جزء '+l.part:'')+'</b>'+
        (done?'<span class="done"></span>':'')+
        '<s>'+ar(i+1)+' / '+ar(b.lessons.length)+'</s></a>';
    }).join('');
    shell('<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="grade.html?g='+g.id+'">'+esc(g.name)+'</a> / '+esc(b.title)+'</div>'+
      '<h1>'+esc(b.title)+'</h1><p class="lead">'+esc(g.name)+' · '+esc(b.term)+' · '+ar(b.lessons.length)+' صفحة</p>'+
      '<div class="card"><div class="pbar"><i style="width:'+pct+'%"></i></div>'+
      '<p class="lead" style="margin:8px 0 0">'+ar(d)+' من '+ar(b.lessons.length)+' اتفتحت</p></div>'+
      '<div class="card">'+list+'</div>','grid');
  }

  /* ---------- lesson ---------- */
  function renderLesson(){
    var b=bookById(P.get('b')), lid=P.get('l');
    if(!b){ location.replace('index.html'); return; }
    var idx=b.lessons.map(function(l){return l.id;}).indexOf(lid);
    if(idx<0){ location.replace('book.html?b='+b.id); return; }
    var l=b.lessons[idx], prev=b.lessons[idx-1], next=b.lessons[idx+1];
    try{ localStorage.setItem('mn-last',JSON.stringify({book:b.id,lesson:l.id})); }catch(e){}
    var g=gradeById(b.grade);
    shell('<div class="crumb"><a href="index.html">الرئيسية</a> / <a href="grade.html?g='+g.id+'">'+esc(g.name)+'</a> / <a href="book.html?b='+b.id+'">'+esc(b.title)+'</a></div>'+
      '<h1>صفحة '+ar(l.page)+(l.part?' — جزء '+l.part:'')+'</h1><p class="lead">'+esc(b.title)+' · '+esc(b.term)+'</p>'+
      '<div class="stage"><img src="'+l.img+'" alt="صفحة '+l.page+'" id="pimg"></div>'+
      '<div class="audiobar"><audio id="au" controls preload="metadata" src="'+l.audio+'"></audio></div>'+
      '<div class="nav2">'+
        '<a class="'+(prev?'':'dis')+'" href="'+(prev?'lesson.html?b='+b.id+'&l='+prev.id:'#')+'">‹ السابق</a>'+
        '<a class="'+(next?'':'dis')+'" href="'+(next?'lesson.html?b='+b.id+'&l='+next.id:'#')+'">التالي ›</a></div>','grid');
    var au=document.getElementById('au');
    au.addEventListener('play',function(){ markDone(b.id,l.id); });
    au.addEventListener('ended',function(){ if(next) location.href='lesson.html?b='+b.id+'&l='+next.id; });
    // preload next page image
    if(next){ var im=new Image(); im.src=next.img; }
  }

  var head=header();
  document.body.insertAdjacentHTML('afterbegin', head);
  if(page==='index') renderIndex();
  else if(page==='grade') renderGrade();
  else if(page==='book') renderBook();
  else if(page==='lesson') renderLesson();
})();
