(function(){
  var C = window.CATALOG, app = document.getElementById('app');
  var LS = 'mn-progress';
  function prog(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}'); }catch(e){ return {}; } }
  function mark(k){ var p=prog(); p[k]=Date.now(); try{localStorage.setItem(LS,JSON.stringify(p));}catch(e){} }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];}); }
  function grade(id){ return C.grades.filter(function(g){return g.id===id;})[0]; }
  function book(id){ return C.books.filter(function(b){return b.id===id;})[0]; }
  function booksOf(g){ return C.books.filter(function(b){return b.grade===g;}); }
  function pageNo(f, bk){
    var m = f.match(/p(\d{3})/); var n = m ? parseInt(m[1],10) : 0;
    if(bk && bk.numOffset) n = Math.max(1, n - bk.numOffset);
    var seg = /b$/.test(f) ? ' ب' : (/a$/.test(f) ? '' : (/b2$/.test(f) ? ' ب2' : (/b3$/.test(f) ? ' ب3' : (/b4$/.test(f) ? ' ب4' : (/b5$/.test(f) ? ' ب5' : '')))));
    return 'صفحة ' + n + seg;
  }
  function pageCount(b){
    var s={}; (b.files||[]).forEach(function(f){ var m=f.match(/p(\d{3})/); s[m?parseInt(m[1],10):f]=1; });
    return Object.keys(s).length;
  }
  function pageIds(b){
    var seen={}, out=[];
    (b.files||[]).forEach(function(f){
      var m=f.match(/p(\d{3})/); var k=m?m[1]:f;
      if(!seen[k]){ seen[k]=f; out.push(f); }
    });
    return out;
  }
  function progPct(last){
    try{
      var p=prog(); var k=Object.keys(p).length; var tot=0;
      (C.books||[]).forEach(function(b){ tot += pageIds(b).length; });
      return tot? Math.max(4, Math.min(100, Math.round(k/tot*100))) : 0;
    }catch(e){ return 0; }
  }
  function top(title, sub, back){
    return '<div class="top">'+
      (back?'<button class="ib" onclick="location.hash=\''+back+'\'">›</button>':'<div class="logo"><img src="nour.jpg" alt=""></div>')+
      '<div><div class="ttl">'+esc(title)+'</div><div class="sub">'+esc(sub||C.tagline)+'</div></div>'+
      '<div class="spacer"></div></div>';
  }
  function duaBlock(){
    return '<div class="dua"><img class="ph" src="assets/father.jpg" alt=""><p>'+esc(C.dua)+'</p>'+
      '<button class="dua-play" onclick="(function(b){var a=document.getElementById(\'duaAudio\');if(!a)return;if(a.paused){a.play();b.textContent=\'❚❚\';}else{a.pause();b.textContent=\'▶\';}})(this)" aria-label="تشغيل الدعاء">▶</button></div>'+
      '<audio id="duaAudio" src="assets/dua.mp3" preload="none"></audio>';
  }
  function bottom(active){
    var IC={
      home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.6 12 3.2l9 7.4"/><path d="M5.6 9.6V20h12.8V9.6"/></svg>',
      book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10.5a1.5 1.5 0 0 1 1.5 1.5V20H6.5A1.5 1.5 0 0 1 5 18.5z"/><path d="M9.5 4v16"/></svg>',
      star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/></svg>',
      clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/></svg>'
    };
    var items=[['#/',IC.home,'الرئيسية'],['#/curriculum',IC.book,'المنهج'],['library.html',IC.star,'المكتبة'],['age-guide.html',IC.clock,'دليل السن']];
    return duaBlock()+'<div class="bpad"></div><div class="bottom">'+items.map(function(it){
      var go = it[0].charAt(0)==='#' ? "location.hash='"+it[0]+"'" : "location.href='"+it[0]+"'";
      return '<button class="'+(active===it[0]?'on':'')+'" onclick="'+go+'"><span>'+it[1]+'</span>'+it[2]+'</button>';
    }).join('')+'</div>';
  }
  function wrap(html, active){ app.innerHTML = html + bottom(active); window.scrollTo(0,0); }

  function home(){
    var p = prog(), last = Object.keys(p).sort(function(a,b){return p[b]-p[a];})[0];
    var h = '<div class="main">';
    h += '<div class="hero"><h2>أهلاً بيك يا بطل</h2><p>'+(last?('كمّل من حيث وقفت — '+esc(pageNo(last.split('/')[1], book(last.split('/')[0])))):'اختار صفك وابدأ من أول درس')+'</p>';
    if(last) h += '<div class="bar"><i style="width:'+Math.round(progPct(last))+'%"></i></div>';
    h += '<button class="btn" onclick="location.hash=\''+(last?('#/l/'+last):'#/curriculum')+'\'">'+(last?'كمّل الدرس':'ابدأ من هنا')+'</button></div>';
    h += '<div class="sec"><h3>اختار مرحلتك</h3><span>'+C.stages.length+' مراحل</span></div><div class="grid">';
    C.stages.forEach(function(s){
      var n = C.grades.filter(function(g){return g.stage===s.id;}).length;
      var act = s.id==='kg' ? "location.href='kg.html'" : "location.hash='#/s/"+s.id+"'";
      h += '<button class="tile '+s.cls+'" onclick="'+act+'"><div class="g">'+s.icon+'</div><b>'+esc(s.name)+'</b><s>'+(s.id==='kg'?'86 كارت':n+' صفوف')+'</s></button>';
    });
    h += '</div>';
    h += '<div class="sec"><h3>مكتبة الطالب</h3><span>'+C.library.length+' مصادر</span></div>';
    h += '<button class="btn" onclick="location.hash=\'#/library\'">افتح مكتبة الطالب</button>';
    h += '</div>';
    wrap(top(C.brand)+h, '#/');
  }

  function stage(id){
    var s = C.stages.filter(function(x){return x.id===id;})[0]; if(!s){ return home(); }
    var gs = C.grades.filter(function(g){return g.stage===id;});
    var h = '<div class="main"><div class="crumb">الرئيسية ‹ '+esc(s.name)+'</div><div class="big">اختار صفك</div><div class="grid" style="margin-top:14px">';
    gs.forEach(function(g){
      var has = booksOf(g.id).length>0;
      h += '<button class="tile '+s.cls+(has?'':' soon')+'" onclick="location.hash=\'#/g/'+g.id+'\'"><div class="g">'+esc(g.short.charAt(0))+'</div><b>'+esc(g.short)+'</b><s>'+(has?booksOf(g.id).length+' مواد':'قريب')+'</s></button>';
    });
    h += '</div></div>';
    wrap(top(s.name, C.tagline, '#/')+h, '#/curriculum');
  }

  function gradePage(id){
    var g = grade(id); if(!g) return home();
    var bs = booksOf(id);
    var plan = (C.plan && C.plan[id]) || [];
    var h = '<div class="main"><div class="crumb">'+esc(g.name)+'</div><div class="big">المواد</div>';
    var live = bs.length, total = Math.max(plan.length, live);
    if(!total){ h += '<div class="empty">مواد الصف ده جاية قريب إن شاء الله.<br>اختار صف تاني فيه محتوى جاهز.</div>'; }
    else{
      h += '<div class="sec"><h3>'+live+' مادة جاهزة</h3><span>من '+total+'</span></div>';
      h += '<div class="grid2">';
      var done = {};
      bs.forEach(function(b){ done[b.title]=b; });
      plan.forEach(function(t){
        var b = done[t];
        if(b){
          delete done[t];
          h += '<button class="tile '+b.cls+'" onclick="location.hash=\'#/b/'+b.id+'\'"><div class="g">'+b.icon+'</div><b>'+esc(b.title)+'</b><s>'+pageCount(b)+' صفحة</s></button>';
        } else {
          h += '<div class="tile y soon"><div class="g">•</div><b>'+esc(t)+'</b><s>قريب</s></div>';
        }
      });
      Object.keys(done).forEach(function(t){
        var b=done[t];
        h += '<button class="tile '+b.cls+'" onclick="location.hash=\'#/b/'+b.id+'\'"><div class="g">'+b.icon+'</div><b>'+esc(b.title)+'</b><s>'+pageCount(b)+' صفحة</s></button>';
      });
      h += '</div>';
    }
    h += '</div>';
    wrap(top(g.name, g.name, '#/s/'+g.stage)+h, '#/curriculum');
  }

  function bookPage(id){
    var b = book(id); if(!b) return home();
    var p = prog();
    var h = '<div class="main"><div class="crumb">'+esc(grade(b.grade).name)+' ‹ '+esc(b.title)+'</div><div class="big">'+esc(b.term)+'</div>';
    h += '<div class="sec"><h3>الدروس</h3><span>'+pageCount(b)+' صفحة</span></div>';
    var _pv = pageIds(b);
    h += _pv.map(function(f,i){
      var done = p[b.id+'/'+f];
      return '<button class="lesson" onclick="location.hash=\'#/l/'+b.id+'/'+f+'\'"><div class="play">'+(done?'✓':'▶')+'</div>'+
             '<div style="flex:1"><b>'+esc(pageNo(f, b))+'</b><s>'+(done?'اتفرجت عليه':'لسه')+'</s></div><s>'+(i+1)+'</s></button>';
    }).join('');
    h += '</div>';
    wrap(top(b.title, grade(b.grade).name, '#/g/'+b.grade)+h, '#/curriculum');
  }

  function videoFor(b, fid){
    var m = fid.match(/p(\d{3})/); if(!m) return null;
    var n = parseInt(m[1],10), vs = b.videos || [];
    for(var i=0;i<vs.length;i++){ if(n >= vs[i].a && n <= vs[i].b) return vs[i].id; }
    return null;
  }

  function lessonPage(bid, fid){
    var b = book(bid); if(!b) return home();
    var _pl = pageIds(b); var i = _pl.indexOf(fid); if(i<0) i=0;
    var base = 'media/'+b.id+'/'+fid;
    var imgfid = fid;
    if(b.cleanB && /b\d*$/.test(fid) && (b.cleanBExcept||[]).indexOf(fid)<0){ var _a=fid.replace(/b\d*$/,'a'); if((b.files||[]).indexOf(_a)>=0) imgfid=_a; }
    var imgbase = 'media/'+b.id+'/'+imgfid;
    app.classList.add('player');
    var h = '<div class="main"><div class="crumb">'+esc(b.title)+' ‹ '+esc(pageNo(fid, b))+'</div>';
    var vid = videoFor(b, fid);
    var _muted=(b.noAudio||[]).indexOf(fid)>=0;
    if(vid){
      h += '<div class="vwrap"><iframe src="https://www.youtube-nocookie.com/embed/'+vid+'?rel=0&modestbranding=1" title="فيديو الدرس" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
      h += '<div class="vnote">الفيديو بيغطي الدرس كامل. للتكبير أو الترجمة افتحه على يوتيوب.</div>';
    } else {
    h += '<img class="stage" id="pg" src="'+imgbase+'.webp" alt="'+esc(pageNo(fid, b))+'" onerror="this.style.display=\'none\';var n=document.getElementById(\'miss\');if(n)n.style.display=\'block\';">';
    h += '<div id="miss" class="empty" style="display:none">الصفحة دي لسه بتترفع.<br>جرّب درس تاني دلوقتي.</div>';
    h += '<div class="audio"><button class="pl" id="pp">▶</button><div class="tr"><i id="tr"></i></div><div style="font-size:11px;font-weight:800;color:#8A7566" id="tm">00:00</div></div>';
    h += _muted ? '<audio id="au" preload="none"></audio>' : '<audio id="au" preload="metadata" src="'+base+'.mp3"></audio>';
    }
    h += '<div class="navrow"><button id="pv" '+(i<=0?'disabled':'')+'>› السابق</button><button id="nx" '+(i>=_pl.length-1?'disabled':'')+'>التالي ‹</button></div></div>';
    wrap(top(b.title, pageNo(fid, b), '#/b/'+b.id)+h, '#/curriculum');
    mark(b.id+'/'+fid);
    var au=document.getElementById('au'), pp=document.getElementById('pp'), tr=document.getElementById('tr'), tm=document.getElementById('tm');
    if(vid){ var _pv=document.getElementById('pv'), _nx=document.getElementById('nx');
      if(_pv) _pv.onclick=function(){ if(i>0) location.hash='#/l/'+b.id+'/'+_pl[i-1]; };
      if(_nx) _nx.onclick=function(){ if(i<_pl.length-1) location.hash='#/l/'+b.id+'/'+_pl[i+1]; };
      return; }
    function fmt(t){ t=Math.floor(t||0); return ('0'+Math.floor(t/60)).slice(-2)+':'+('0'+(t%60)).slice(-2); }
    pp.onclick=function(){ if(_muted) return; if(au.paused){ au.play(); pp.textContent='❚❚'; } else { au.pause(); pp.textContent='▶'; } };
    if(_muted){ pp.style.opacity='.35'; pp.textContent='▶'; tm.textContent='الصوت بيتحدّث'; }
    au.ontimeupdate=function(){ if(au.duration) tr.style.width=(au.currentTime/au.duration*100)+'%'; tm.textContent=fmt(au.currentTime); };
    var pg=document.getElementById('pg');
    var cues=[], curCard=null;
    (function(){
      if(b.cards===false) return;
      var m=fid.match(/p(\d{3})/); if(!m) return;
      var cc=b.cues||{};
      (b.files||[]).forEach(function(f){
        var mm=f.match(/p(\d{3})(b\d*)$/); if(!mm||mm[1]!==m[1]) return;
        var cu=cc[f]; if(!cu) return;
        cues.push({f:f, at:+cu[0], end:+cu[1]});
      });
      cues.sort(function(x,y){ return x.at-y.at; });
    })();
    function setImg(src){ if(pg && pg.getAttribute('src')!==src){ pg.style.display=''; pg.src=src; } }
    function syncCard(){
      if(!cues.length) return;
      var t=au.currentTime||0, hit=null;
      for(var k=0;k<cues.length;k++){ if(t>=cues[k].at && t<cues[k].end){ hit=cues[k].f; break; } }
      if(hit!==curCard){ curCard=hit; setImg(hit ? ('media/'+b.id+'/'+hit+'.webp') : (imgbase+'.webp')); }
    }
    au.addEventListener('timeupdate', syncCard);
    au.addEventListener('seeked', syncCard);
    au.onended=function(){ pp.textContent='▶'; if(curCard){ curCard=null; setImg(imgbase+'.webp'); } };
    var _alts=[base+'.mp3'];
    if(/[a-z]$/.test(fid)) _alts.push(base.replace(/[a-z]$/,'')+'.mp3');
    var _ai=0;
    au.onerror=function(){
      _ai++;
      if(_ai<_alts.length){ au.src=_alts[_ai]; au.load(); tm.textContent=''; }
      else { tm.textContent='الصوت مش متاح'; }
    };
    var pv=document.getElementById('pv'), nx=document.getElementById('nx');
    if(pv) pv.onclick=function(){ if(i>0) location.hash='#/l/'+b.id+'/'+_pl[i-1]; };
    if(nx) nx.onclick=function(){ if(i<_pl.length-1) location.hash='#/l/'+b.id+'/'+_pl[i+1]; };
  }

  function library(){
    var h = '<div class="main"><div class="big">مكتبة الطالب</div><div class="sec"><h3>مصادر خارجية موثوقة</h3><span>'+C.library.length+'</span></div>';
    h += C.library.map(function(r){
      return '<a class="res" href="'+r.url+'" target="_blank" rel="noopener"><div class="g '+r.cls+'">'+r.icon+'</div><div><b>'+esc(r.name)+'</b><s>'+esc(r.note)+'</s></div></a>';
    }).join('')+'</div>';
    wrap(top('مكتبة الطالب')+h, '#/library');
  }

  function curriculum(){
    var h = '<div class="main"><div class="big">المنهج</div>';
    C.books.forEach(function(b){
      h += '<button class="row" style="margin-top:10px" onclick="location.hash=\'#/b/'+b.id+'\'"><div class="g '+b.cls+'">'+b.icon+'</div>'+
           '<div style="flex:1"><b>'+esc(b.title)+'</b><s>'+esc(grade(b.grade).name)+' · '+pageCount(b)+' صفحة</s></div><div class="chev">‹</div></button>';
    });
    h += '</div>';
    wrap(top('المنهج')+h, '#/curriculum');
  }

  function progressPage(){
    var p=prog(), keys=Object.keys(p);
    var h='<div class="main"><div class="big">تقدّمي</div>';
    h += keys.length ? ('<div class="sec"><h3>دروس اتفرجت عليها</h3><span>'+keys.length+'</span></div>'+
      keys.map(function(k){ var s=k.split('/'); var b=book(s[0]); return '<div class="row"><div class="g '+(b?b.cls:'y')+'">'+(b?b.icon:'•')+'</div><div style="flex:1"><b>'+esc(b?b.title:s[0])+'</b><s>'+esc(pageNo(s[1], b))+'</s></div></div>'; }).join(''))
      : '<div class="empty">لسه مفتحتش أي درس.<br>ابدأ من المنهج.</div>';
    h+='</div>';
    wrap(top('تقدّمي')+h, '#/progress');
  }

  function route(){
    app.classList.remove('player');
    var h = location.hash.replace(/^#/,'') || '/';
    var s = h.split('/').filter(Boolean);
    if(!s.length) return home();
    if(s[0]==='s') return stage(s[1]);
    if(s[0]==='g') return gradePage(s[1]);
    if(s[0]==='b') return bookPage(s[1]);
    if(s[0]==='l') return lessonPage(s[1],s[2]);
    if(s[0]==='library') return library();
    if(s[0]==='curriculum') return curriculum();
    if(s[0]==='progress') return progressPage();
    if(s[0]==='summary') return bookPage(s[1]);
    return home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
