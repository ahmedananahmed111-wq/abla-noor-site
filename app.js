(function(){
  var C = window.CATALOG, app = document.getElementById('app');
  var LS = 'mn-progress';
  function prog(){ try{ return JSON.parse(localStorage.getItem(LS)||'{}'); }catch(e){ return {}; } }
  function mark(k){ var p=prog(); p[k]=Date.now(); try{localStorage.setItem(LS,JSON.stringify(p));}catch(e){} }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];}); }
  function grade(id){ return C.grades.filter(function(g){return g.id===id;})[0]; }
  function book(id){ return C.books.filter(function(b){return b.id===id;})[0]; }
  function booksOf(g){ return C.books.filter(function(b){return b.grade===g;}); }
  function pageNo(f){
    var m = f.match(/p(\d{3})/); var n = m ? parseInt(m[1],10) : 0;
    var seg = /b$/.test(f) ? ' ب' : (/a$/.test(f) ? ' أ' : (/b2$/.test(f) ? ' ب2' : (/b3$/.test(f) ? ' ب3' : (/b4$/.test(f) ? ' ب4' : (/b5$/.test(f) ? ' ب5' : '')))));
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
  function bottom(active){
    var items=[['#/','⌂','الرئيسية'],['#/curriculum','▤','المنهج'],['library.html','★','المكتبة'],['age-guide.html','◷','دليل السن']];
    return '<div class="bottom">'+items.map(function(it){
      var go = it[0].charAt(0)==='#' ? "location.hash='"+it[0]+"'" : "location.href='"+it[0]+"'";
      return '<button class="'+(active===it[0]?'on':'')+'" onclick="'+go+'"><span>'+it[1]+'</span>'+it[2]+'</button>';
    }).join('')+'</div>';
  }
  function wrap(html, active){ app.innerHTML = html + bottom(active); window.scrollTo(0,0); }

  function home(){
    var p = prog(), last = Object.keys(p).sort(function(a,b){return p[b]-p[a];})[0];
    var h = '<div class="main">';
    h += '<div class="hero"><h2>أهلاً بيك يا بطل</h2><p>'+(last?('كمّل من حيث وقفت — '+esc(pageNo(last.split('/')[1]))):'اختار صفك وابدأ من أول درس')+'</p>';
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
    h += C.library.slice(0,2).map(function(r){
      return '<a class="res" href="'+r.url+'" target="_blank" rel="noopener"><div class="g '+r.cls+'">'+r.icon+'</div><div><b>'+esc(r.name)+'</b><s>'+esc(r.note)+'</s></div></a>';
    }).join('');
    h += '<div class="dua"><div class="ph">۞</div><p>'+esc(C.dua)+'</p></div></div>';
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
             '<div style="flex:1"><b>'+esc(pageNo(f))+'</b><s>'+(done?'اتفرجت عليه':'لسه')+'</s></div><s>'+(i+1)+'</s></button>';
    }).join('');
    h += '<div class="navrow" style="margin-top:14px"><button onclick="location.hash=\'#/summary/'+b.id+'\'">الملخصات</button></div></div>';
    wrap(top(b.title, grade(b.grade).name, '#/g/'+b.grade)+h, '#/curriculum');
  }

  function lessonPage(bid, fid){
    var b = book(bid); if(!b) return home();
    var _pl = pageIds(b); var i = _pl.indexOf(fid); if(i<0) i=0;
    var base = 'media/'+b.id+'/'+fid;
    app.classList.add('player');
    var h = '<div class="main"><div class="crumb">'+esc(b.title)+' ‹ '+esc(pageNo(fid))+'</div>';
    h += '<img class="stage" id="pg" src="'+base+'.webp" alt="'+esc(pageNo(fid))+'" onerror="this.style.display=\'none\';var n=document.getElementById(\'miss\');if(n)n.style.display=\'block\';">';
    h += '<div id="miss" class="empty" style="display:none">الصفحة دي لسه بتترفع.<br>جرّب درس تاني دلوقتي.</div>';
    h += '<div class="audio"><button class="pl" id="pp">▶</button><div class="tr"><i id="tr"></i></div><div style="font-size:11px;font-weight:800;color:#8A7566" id="tm">00:00</div></div>';
    h += '<audio id="au" preload="metadata" src="'+base+'.mp3"></audio>';
    h += '<div class="navrow"><button id="pv" '+(i<=0?'disabled':'')+'>› السابق</button><button id="nx" '+(i>=_pl.length-1?'disabled':'')+'>التالي ‹</button></div></div>';
    wrap(top(b.title, pageNo(fid), '#/b/'+b.id)+h, '#/curriculum');
    mark(b.id+'/'+fid);
    var au=document.getElementById('au'), pp=document.getElementById('pp'), tr=document.getElementById('tr'), tm=document.getElementById('tm');
    function fmt(t){ t=Math.floor(t||0); return ('0'+Math.floor(t/60)).slice(-2)+':'+('0'+(t%60)).slice(-2); }
    pp.onclick=function(){ if(au.paused){ au.play(); pp.textContent='❚❚'; } else { au.pause(); pp.textContent='▶'; } };
    au.ontimeupdate=function(){ if(au.duration) tr.style.width=(au.currentTime/au.duration*100)+'%'; tm.textContent=fmt(au.currentTime); };
    var pg=document.getElementById('pg');
    var cards=[], cardIdx=0, onCard=false, cardTimer=null;
    (function(){
      var m=fid.match(/p(\d{3})/); if(!m) return;
      if(b.cards===false){ cards=[]; return; }
      (b.files||[]).forEach(function(f){
        var mm=f.match(/p(\d{3})(b\d*)$/); if(!mm||mm[1]!==m[1]) return;
        cards.push(f);
      });
      cards.sort(function(x,y){ var g=function(s){var t=s.match(/b(\d*)$/); return t&&t[1]?parseInt(t[1],10):1;}; return g(x)-g(y); });
    })();
    function showBase(){
      onCard=false; if(cardTimer){ clearTimeout(cardTimer); cardTimer=null; }
      if(pg){ pg.style.display=''; pg.src=base+'.webp'; }
      au.src=base+'.mp3'; au.load(); tr.style.width='0%'; tm.textContent='00:00';
    }
    function showCard(f){
      onCard=true; if(cardTimer){ clearTimeout(cardTimer); cardTimer=null; }
      if(pg){ pg.style.display=''; pg.src='media/'+b.id+'/'+f+'.webp'; }
      tr.style.width='0%';
      au.src='media/'+b.id+'/'+f+'.mp3'; au.load();
      var pr=au.play(); if(pr&&pr.catch) pr.catch(function(){});
      cardTimer=setTimeout(function(){ if(onCard) showBase(); }, 8000);
    }
    au.onended=function(){
      pp.textContent='▶';
      if(!onCard && cards.length){
        var f=cards[cardIdx % cards.length]; cardIdx++;
        showCard(f); return;
      }
      if(onCard){ showBase(); }
    };
    au.ontimeupdate=function(){
      if(au.duration) tr.style.width=(au.currentTime/au.duration*100)+'%';
      tm.textContent=fmt(au.currentTime);
      if(!onCard && cards.length && au.duration && au.paused && au.currentTime>=au.duration-0.4){
        var f=cards[cardIdx % cards.length]; cardIdx++; showCard(f);
      }
    };
    var _alts=[base+'.mp3'];
    if(/[a-z]$/.test(fid)) _alts.push(base.replace(/[a-z]$/,'')+'.mp3');
    var _ai=0;
    au.onerror=function(){
      if(onCard){ if(cardTimer){ clearTimeout(cardTimer); cardTimer=null; } cardTimer=setTimeout(function(){ if(onCard) showBase(); }, 8000); return; }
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
      keys.map(function(k){ var s=k.split('/'); var b=book(s[0]); return '<div class="row"><div class="g '+(b?b.cls:'y')+'">'+(b?b.icon:'•')+'</div><div style="flex:1"><b>'+esc(b?b.title:s[0])+'</b><s>'+esc(pageNo(s[1]))+'</s></div></div>'; }).join(''))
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
