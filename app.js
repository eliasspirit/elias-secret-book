
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in')}); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  },{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  els.forEach(function(e){ io.observe(e); });
})();

(function(){
  var form=document.getElementById('pairForm');
  if(!form) return;
  var dataEl=document.getElementById('pairData');
  var D=JSON.parse(dataEl.textContent);
  var res=document.getElementById('pairRes'), err=document.getElementById('pairErr');
  var G='#C9A24B', G2='#EBD08B';
  function dots(n,y,x0,x1){
    var r=3.4, out='';
    if(n<=1){ return '<circle cx="'+((x0+x1)/2)+'" cy="'+y+'" r="'+r+'" fill="'+G2+'"/>'; }
    var step=(x1-x0)/(n-1);
    for(var i=0;i<n;i++){ out+='<circle cx="'+(x0+i*step)+'" cy="'+y+'" r="'+r+'" fill="'+G2+'"/>'; }
    return out;
  }
  function talSvg(seed){
    var s=Math.abs(seed)%8, g=[], x0=60,y0=60,x1=260,y1=260,cx=160,cy=160,k=s%5;
    g.push('<rect x="14" y="14" width="292" height="292" fill="none" stroke="'+G+'" stroke-width="2.2"/>');
    g.push('<rect x="24" y="24" width="272" height="272" fill="none" stroke="'+G+'" stroke-width="1"/>');
    [[24,24,1,1],[296,24,-1,1],[24,296,1,-1],[296,296,-1,-1]].forEach(function(c){
      g.push('<path d="M'+c[0]+' '+(c[1]+c[3]*16)+' L'+c[0]+' '+c[1]+' L'+(c[0]+c[2]*16)+' '+c[1]+'" fill="none" stroke="'+G+'" stroke-width="2.4"/>');
    });
    g.push('<rect x="'+x0+'" y="'+y0+'" width="'+(x1-x0)+'" height="'+(y1-y0)+'" fill="none" stroke="'+G+'" stroke-width="1.4"/>');
    if(k===0){
      g.push('<circle cx="'+cx+'" cy="'+cy+'" r="62" fill="none" stroke="'+G2+'" stroke-width="1.8"/>');
      g.push('<path d="M'+(cx-78)+' '+cy+' H'+(cx+78)+' M'+cx+' '+(cy-78)+' V'+(cy+78)+'" stroke="'+G+'" stroke-width="1.4"/>');
    } else if(k===1){
      g.push('<path d="M'+cx+' '+(cy-66)+' L'+(cx+62)+' '+(cy+44)+' L'+(cx-62)+' '+(cy+44)+' Z" fill="none" stroke="'+G2+'" stroke-width="1.8"/>');
      g.push('<path d="M'+(cx-46)+' '+(cy+58)+' H'+(cx+46)+'" stroke="'+G+'" stroke-width="2"/>');
    } else if(k===2){
      [86,118,86].forEach(function(h,i){
        var bx=cx-44+i*44;
        g.push('<path d="M'+bx+' '+(cy-h/2)+' V'+(cy+h/2)+'" stroke="'+G2+'" stroke-width="2.2"/>');
      });
      g.push('<path d="M'+(cx-72)+' '+cy+' H'+(cx+72)+'" stroke="'+G+'" stroke-width="1"/>');
    } else if(k===3){
      for(var i=0;i<5;i++){ var ly=cy-56+i*28; g.push('<path d="M'+(cx-54)+' '+ly+' H'+(cx+54)+'" stroke="'+G2+'" stroke-width="1.6"/>'); }
      g.push('<path d="M'+(cx-54)+' '+(cy-56)+' V'+(cy+56)+' M'+(cx+54)+' '+(cy-56)+' V'+(cy+56)+'" stroke="'+G+'" stroke-width="1.6"/>');
    } else {
      g.push('<path d="M'+(cx+26)+' '+(cy-58)+' A62 62 0 1 0 '+(cx+26)+' '+(cy+58)+' A48 48 0 1 1 '+(cx+26)+' '+(cy-58)+' Z" fill="none" stroke="'+G2+'" stroke-width="1.8"/>');
      g.push('<circle cx="'+(cx-34)+'" cy="'+(cy-2)+'" r="7" fill="none" stroke="'+G+'" stroke-width="1.2"/>');
    }
    g.push(dots(3+(s%4), y0+18, x0+20, x1-20));
    g.push(dots(3+((s+2)%4), y1-18, x0+20, x1-20));
    for(var j=0;j<3;j++){ var ty=y0+60+j*46; g.push('<path d="M'+(x0-8)+' '+ty+' h16 M'+(x1-8)+' '+ty+' h16" stroke="'+G+'" stroke-width="1.2" opacity=".85"/>'); }
    return '<svg viewBox="0 0 320 320" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+g.join('')+'</svg>';
  }
  function num(v){ var n=parseInt(v,10); return isNaN(n)?null:n; }
  function validDate(d,m,y){
    if(!d||!m||!y) return null;
    if(y<1900||y>2100) return null;
    var dt=new Date(y,m-1,d);
    if(dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d) return null;
    return dt;
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var f=form;
    var d1=num(f.yourdated.value), m1=num(f.yourdatem.value), y1=num(f.yourdatey.value);
    var d2=num(f.theirdated.value), m2=num(f.theirdatem.value), y2=num(f.theirdatey.value);
    var A=validDate(d1,m1,y1), B=validDate(d2,m2,y2);
    if(!A||!B){ err.hidden=false; res.hidden=true; return; }
    err.hidden=true;
    var w1=A.getDay(), w2=B.getDay();
    var daysA=Math.floor(A.getTime()/86400000), daysB=Math.floor(B.getTime()/86400000);
    var age=Math.min(90, Math.floor(Math.abs(daysB-daysA)/365.25));
    var s=w1*3+w2*5+m1*2+m2*7+(y1%9)+(y2%9)+age;
    var iNat=s%4;
    var iDay=(w1+w2+m1+d1)%7;
    var iHour=(w1+m2+d2)%5;
    var iWater=(m1+m2+w2)%3;
    var iVerse=(s+d2)%8;
    var iSpan=(age+w1+d1)%4;
    var iWord=iNat%D.words_list.length;
    var iPaper=(s*3+d1+d2)%8;
    var seed=(s+d1*2+d2*3)%8;
    var nat=D.natures[iNat], wat=D.waters[iWater];
    var rows=[
      [D.out.nature, esc(nat[0])+' — '+esc(nat[1])],
      [D.out.day, esc(D.days[iDay])+', '+esc(D.hours[iHour])],
      [D.out.water, esc(wat[0])+' — '+esc(wat[1])],
      [D.out.paper, esc(D.papers[iPaper])],
      [D.out.words, esc(D.words_list[iWord])],
      [D.out.verse, esc(D.verses[iVerse])],
      [D.out.span, esc(D.spans[iSpan])]
    ];
    var html='<p class="head">'+esc(D.out.head)+'</p>';
    html+='<figure class="talshape">'+talSvg(seed)+'<figcaption>'+esc(D.out.fig)+'</figcaption></figure>';
    html+='<ul class="meta">'+rows.map(function(r){return '<li><b>'+r[0]+'</b><span>'+r[1]+'</span></li>';}).join('')+'</ul>';
    html+='<p class="name-note">'+esc(D.out.name_note)+'</p>';
    res.innerHTML=html;
    res.hidden=false;
    res.scrollIntoView({behavior:'smooth',block:'center'});
  });
})();
