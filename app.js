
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
  var D=JSON.parse(document.getElementById('pairData').textContent);
  var res=document.getElementById('pairRes'), err=document.getElementById('pairErr');
  var G='#C9A24B', G2='#EBD08B', EL=[0,1,3,2];
  function dots(n,y,x0,x1){
    var r=3.4, out='';
    if(n<=1){ return '<circle cx="'+((x0+x1)/2)+'" cy="'+y+'" r="'+r+'" fill="'+G2+'"/>'; }
    var step=(x1-x0)/(n-1);
    for(var i=0;i<n;i++){ out+='<circle cx="'+(x0+i*step)+'" cy="'+y+'" r="'+r+'" fill="'+G2+'"/>'; }
    return out;
  }
  var INK='#1b1004', INK2='#3a2a1a', PAP='#E4D3B2';
  function mk(seed){ var t=(seed>>>0)+0x6D2B79F5; return function(){ t+=0x6D2B79F5; var r=Math.imul(t^t>>>15,1|t); r^=r+Math.imul(r^r>>>7,61|r); return ((r^r>>>14)>>>0)/4294967296; }; }
  function rnd(r,a,b){ return a+(b-a)*r(); }
  function dpath(pts){ var d='M'; for(var i=0;i<pts.length;i++){ d+=(i?' L':'')+pts[i][0].toFixed(1)+' '+pts[i][1].toFixed(1); } return d; }
  function lp(r,x1,y1,x2,y2,amp,n){
    var dx=x2-x1, dy=y2-y1, L=Math.sqrt(dx*dx+dy*dy)||1, nx=-dy/L, ny=dx/L;
    var a1=rnd(r,0,6.28), a2=rnd(r,0,6.28), p2=rnd(r,2.1,3.4), pts=[];
    for(var i=0;i<=n;i++){ var t=i/n;
      var off=(Math.sin(t*Math.PI*1.4+a1)*0.6+Math.sin(t*Math.PI*p2+a2)*0.4)*amp+rnd(r,-0.28,0.28);
      pts.push([x1+dx*t+nx*off, y1+dy*t+ny*off]); }
    return pts;
  }
  function ink(pts,w,op){
    return '<path d="'+dpath(pts)+'" fill="none" stroke="'+INK+'" stroke-width="'+(w*2.6).toFixed(1)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+(op*0.13).toFixed(2)+'"/>'
      +'<path d="'+dpath(pts)+'" fill="none" stroke="'+INK+'" stroke-width="'+w.toFixed(1)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+op.toFixed(2)+'"/>';
  }
  function hl(r,x1,y1,x2,y2,amp,w,n,op){ return ink(lp(r,x1,y1,x2,y2,amp===undefined?1.5:amp,n||18),w===undefined?2:w,op===undefined?0.9:op); }
  function hrect(r,x,y,w,h,amp,sw,op){
    var o=rnd(r,1,4.5), g='';
    g+=hl(r,x-o,y,x+w+o,y,amp,sw,20,op);
    g+=hl(r,x+w,y-o,x+w,y+h+o,amp,sw,20,op);
    g+=hl(r,x+w+o,y+h,x-o,y+h,amp,sw,20,op);
    g+=hl(r,x,y+h+o,x,y-o,amp,sw,20,op);
    return g;
  }
  function hcirc(r,cx,cy,rad,w,op){
    var pts=[], a0=rnd(r,0,6.28), ph=rnd(r,0,6.28), st=48;
    for(var i=0;i<=st;i++){ var a=a0+6.283*1.03*i/st; var rr=rad+Math.sin(a*2+ph)*1.3+rnd(r,-0.55,0.55);
      pts.push([cx+Math.cos(a)*rr, cy+Math.sin(a)*rr]); }
    return ink(pts,w,op);
  }
  function blob(r,cx,cy,rad,color,op){
    var pts=[]; for(var i=0;i<8;i++){ var a=6.283*i/8, rr=rad*rnd(r,0.72,1.24); pts.push([cx+Math.cos(a)*rr, cy+Math.sin(a)*rr]); }
    return '<path d="'+dpath(pts)+' Z" fill="'+(color||INK2)+'" opacity="'+(op||0.85).toFixed(2)+'"/>';
  }
  function hstar(r,cx,cy,rad,w){
    var pts=[];
    for(var i=0;i<10;i++){ var a=-Math.PI/2+Math.PI*i/5; var rr=(i%2?rad*0.44:rad)*rnd(r,0.94,1.06);
      pts.push([cx+Math.cos(a)*rr+rnd(r,-0.5,0.5), cy+Math.sin(a)*rr+rnd(r,-0.5,0.5)]); }
    pts.push(pts[0]);
    return ink(pts,w,0.88);
  }
  function script(r,xa,xb,y,size){
    var n=7, g='', step=(xb-xa)/n;
    for(var i=0;i<n;i++){
      var cx=xa+step*(i+0.5)+rnd(r,-1.5,1.5), h=size*rnd(r,0.6,1.15), k=Math.floor(r()*3), pts=[], q;
      if(k===0){
        pts=[[cx-2.2,y-h/2],[cx+rnd(r,-1,1),y],[cx+rnd(r,-1.4,1.4),y+h/2]];
        g+=ink(pts,2.3,0.92);
      } else if(k===1){
        var a0=rnd(r,0,1.5);
        for(q=0;q<9;q++){ var a=a0+5.6*q/8; pts.push([cx+Math.cos(a)*h*0.3, y+Math.sin(a)*h*0.3]); }
        g+=ink(pts,2.2,0.92);
      } else {
        g+=ink([[cx-2.6,y-h/2],[cx+2.4,y-h*0.1],[cx-2.4,y+h/2]],2.2,0.92);
        g+=ink([[cx+0.4,y-h/2],[cx+0.9,y+h/2]],1.5,0.72);
      }
    }
    return g;
  }
  function paper(seed){
    var r=Math.random; var pg=mk(seed*31+7); var pts=[], st=9, i;
    for(i=0;i<st;i++){ pts.push([10+300*i/st, 9+rnd(pg,-2.2,2.2)]); }
    for(i=0;i<st;i++){ pts.push([309+rnd(pg,-2.2,2.2), 10+300*i/st]); }
    for(i=0;i<st;i++){ pts.push([310-300*i/st, 311+rnd(pg,-2.2,2.2)]); }
    for(i=0;i<st;i++){ pts.push([11+rnd(pg,-2.2,2.2), 310-300*i/st]); }
    var d=dpath(pts)+' Z', uid='p'+seed;
    var out='<path d="'+d+'" fill="'+PAP+'" stroke="#b9a481" stroke-width="1"/>';
    out+='<defs><radialGradient id="'+uid+'g" cx="38%" cy="30%" r="78%">'
      +'<stop offset="0" stop-color="#F1E4C7"/><stop offset="0.62" stop-color="#E4D3B2"/><stop offset="1" stop-color="#C9B28A"/></radialGradient>'
      +'<filter id="'+uid+'n" x="0" y="0" width="100%" height="100%">'
      +'<feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" seed="'+(seed+3)+'"/>'
      +'<feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.55 0"/></filter></defs>';
    out+='<path d="'+d+'" fill="url(#'+uid+'g)"/>';
    out+='<path d="'+d+'" fill="#8a7452" filter="url(#'+uid+'n)" opacity="0.4"/>';
    for(i=0;i<3;i++){ out+='<circle cx="'+rnd(pg,40,280).toFixed(1)+'" cy="'+rnd(pg,40,280).toFixed(1)+'" r="'+rnd(pg,14,40).toFixed(1)+'" fill="#b99a63" opacity="0.07"/>'; }
    return out;
  }
  function talSvg(seed,nm){
    seed=Math.abs(seed)%97;
    var s=seed%8, r=mk(seed), g=[paper(seed)], b=[], cx=160, cy=160, i;
    b.push(hrect(r,20,20,280,280,2.3,3.6,0.95));
    b.push(hrect(r,31,31,258,258,1.7,2.2,0.88));
    var x0=66,y0=66,x1=254,y1=254;
    b.push(hrect(r,x0,y0,x1-x0,y1-y0,1.8,2.4,0.92));
    var kind=s%5;
    if(kind===0){
      b.push(hcirc(r,cx,cy,48,2.6,0.96));
      b.push(hl(r,cx-64,cy,cx+64,cy,2.4,2.3));
      b.push(hl(r,cx,cy-64,cx,cy+64,2.4,2.3));
    } else if(kind===1){
      b.push(ink([[cx+rnd(r,-2,2),cy-66],[cx+62+rnd(r,-2,2),cy+44],[cx-62+rnd(r,-2,2),cy+44],[cx+rnd(r,-1,1),cy-64]],2.4,0.95));
      b.push(hl(r,cx-48,cy+58,cx+48,cy+58,1.2,2.4));
    } else if(kind===2){
      var hs=[86,118,86];
      for(i=0;i<3;i++){ var bx=cx-44+i*44; b.push(hl(r,bx,cy-hs[i]/2,bx,cy+hs[i]/2,2.0,3.0)); }
      b.push(hl(r,cx-74,cy,cx+74,cy,2.0,1.0,22,0.7));
    } else if(kind===3){
      for(i=0;i<5;i++){ var ly=cy-56+i*28; b.push(hl(r,cx-54,ly,cx+54,ly,1.5,2.1)); }
      b.push(hl(r,cx-54,cy-58,cx-54,cy+58,1.8,2.1));
      b.push(hl(r,cx+54,cy-58,cx+54,cy+58,1.8,2.1));
    } else {
      var cp=[];
      for(i=0;i<34;i++){ var a=-1.15+3.9*i/33; cp.push([cx+14+Math.cos(a)*58+rnd(r,-0.7,0.7), cy+Math.sin(a)*58+rnd(r,-0.7,0.7)]); }
      b.push(ink(cp,2.4,0.95));
      b.push(hstar(r,cx-34,cy-4,24,1.5));
    }
    b.push(script(r,x0+16,x1-16,101,15));
    if(nm){
      var isAr=/[\u0600-\u06FF]/.test(nm);
      var fs=Math.max(11,Math.min(26,180/(0.58*Math.max(4,nm.length))));
      b.push('<text x="160" y="'+(224).toFixed(1)+'" text-anchor="middle" fill="'+INK+'" opacity="0.93" font-family="'+(isAr?"'Amiri',serif":"'Cormorant Garamond',Georgia,serif")+'" font-style="'+(isAr?"normal":"italic")+'" font-size="'+fs.toFixed(1)+'" transform="rotate(-1.8 160 222)">'+esc(nm)+'</text>');
    } else {
      b.push(script(r,x0+16,x1-16,219,15));
    }
    var cms=[[x0+14,y0+14],[x1-14,y0+14],[x0+14,y1-14],[x1-14,y1-14]];
    for(i=0;i<4;i++){ var mx=cms[i][0], my=cms[i][1];
      b.push(hl(r,mx-6,my,mx+6,my,0.8,1.5,10,0.8));
      b.push(hl(r,mx,my-6,mx,my+6,0.8,1.5,10,0.8)); }
    var rows=[[3+(s%4),y0+18],[3+((s+2)%4),y1-18]];
    for(var q=0;q<2;q++){
      var n=rows[q][0], yy=rows[q][1], step=(x1-20-(x0+20))/Math.max(1,n-1);
      for(i=0;i<n;i++){ b.push(blob(r,x0+20+i*step+rnd(r,-1.2,1.2), yy+rnd(r,-1.2,1.2), rnd(r,2.8,4.3))); }
    }
    for(i=0;i<3;i++){ var ty=y0+60+i*46;
      b.push(hl(r,x0-9,ty,x0+7,ty,0.9,1.2,10,0.7));
      b.push(hl(r,x1-7,ty,x1+9,ty,0.9,1.2,10,0.7)); }
    b.push(blob(r,rnd(r,50,270),rnd(r,50,270),rnd(r,1.1,1.9),INK,0.45));
    b.push('<ellipse cx="'+rnd(r,60,260).toFixed(0)+'" cy="'+rnd(r,60,260).toFixed(0)+'" rx="'+rnd(r,9,18).toFixed(0)+'" ry="'+rnd(r,5,10).toFixed(0)+'" fill="#8a7452" opacity="0.06"/>');
    g.push('<g transform="rotate('+rnd(r,-1.5,1.5).toFixed(2)+' 160 160)">'+b.join('')+'</g>');
    return '<svg viewBox="0 0 320 320" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+g.join('')+'</svg>';
  }
  function paperPortrait(seed){
    var pg=mk(seed*53+11), pts=[], st=10, i;
    for(i=0;i<st;i++){ pts.push([8+324*i/st, 7+rnd(pg,-2.5,2.5)]); }
    for(i=0;i<st;i++){ pts.push([333+rnd(pg,-2.5,2.5), 8+424*i/st]); }
    for(i=0;i<st;i++){ pts.push([332-324*i/st, 433+rnd(pg,-2.5,2.5)]); }
    for(i=0;i<st;i++){ pts.push([9+rnd(pg,-2.5,2.5), 432-424*i/st]); }
    var d=dpath(pts)+' Z', uid='q'+seed;
    var out='<path d="'+d+'" fill="'+PAP+'" stroke="#b9a481" stroke-width="1"/>';
    out+='<defs><radialGradient id="'+uid+'g" cx="40%" cy="28%" r="80%">'
      +'<stop offset="0" stop-color="#F1E4C7"/><stop offset="0.62" stop-color="#E4D3B2"/><stop offset="1" stop-color="#C9B28A"/></radialGradient>'
      +'<filter id="'+uid+'n" x="0" y="0" width="100%" height="100%">'
      +'<feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" seed="'+(seed+5)+'"/>'
      +'<feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.55 0"/></filter></defs>';
    out+='<path d="'+d+'" fill="url(#'+uid+'g)"/>';
    out+='<path d="'+d+'" fill="#8a7452" filter="url(#'+uid+'n)" opacity="0.4"/>';
    for(i=0;i<4;i++){ out+='<circle cx="'+rnd(pg,50,290).toFixed(1)+'" cy="'+rnd(pg,50,400).toFixed(1)+'" r="'+rnd(pg,16,44).toFixed(1)+'" fill="#b99a63" opacity="0.07"/>'; }
    return out;
  }
  function wrapInk(text,maxW,font,mctx){
    var words=String(text).split(/\s+/), lines=[], cur='';
    for(var i=0;i<words.length;i++){
      var t=cur?cur+' '+words[i]:words[i];
      mctx.font=font;
      if(mctx.measureText(t).width>maxW && cur){ lines.push(cur); cur=words[i]; }
      else { cur=t; }
    }
    if(cur) lines.push(cur);
    return lines;
  }
  function talPage(seed,nm,items){
    seed=Math.abs(seed)%97;
    var r=mk(seed+41), g=[paperPortrait(seed)], b=[];
    b.push(hrect(r,18,18,304,404,2.2,3.4,0.95));
    b.push(hrect(r,28,28,284,384,1.6,2.0,0.88));
    var probe=(nm||'')+' '+(items.length?items[0][1]:'');
    var isAr=/[\u0600-\u06FF]/.test(probe);
    var fam=isAr?"'Amiri',serif":"'Cormorant Garamond',Georgia,serif";
    var mctx=document.createElement('canvas').getContext('2d');
    var top=nm?110:72, bottom=406, gap=2.4, maxW=250;
    var fs2=12.6, lh=fs2*1.42, all=[], total=0, pass, i, j, need=0, avail=bottom-top;
    function layOut(){
      all=[]; total=0;
      for(i=0;i<items.length;i++){
        var lines=wrapInk(items[i][0]+': '+items[i][1],maxW,fs2+'px '+fam,mctx);
        all.push(lines); total+=lines.length;
      }
      need=total*lh+items.length*gap;
    }
    layOut();
    if(need<avail*0.9){
      fs2=Math.min(15.4,fs2*(avail*0.9/need)); lh=fs2*1.42; layOut();
    }
    for(pass=0;pass<5&&need>avail;pass++){
      var k=avail/need;
      fs2=Math.max(6.4,fs2*k*0.98); lh=fs2*1.42; layOut();
    }
    if(nm){
      var nfs=Math.max(11,Math.min(23,236/(0.55*Math.max(4,nm.length))));
      b.push('<text x="170" y="74" text-anchor="middle" fill="'+INK+'" opacity="0.94" font-family="'+fam+'" font-size="'+nfs.toFixed(1)+'" transform="rotate(-1.2 170 68)">'+esc(nm)+'</text>');
      b.push(hl(r,110,86,230,86,1.0,1.4,14,0.6));
    }
    var y=top+Math.max(0,(bottom-top-need)/2)+fs2*0.85;
    for(i=0;i<all.length;i++){
      for(j=0;j<all[i].length;j++){
        if(y>bottom) break;
        b.push('<text x="'+(170+rnd(r,-1.5,1.5)).toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" fill="'+INK+'" opacity="0.9" font-family="'+fam+'" font-size="'+fs2.toFixed(1)+'" transform="rotate('+rnd(r,-0.8,0.8).toFixed(2)+' 170 '+y.toFixed(0)+')">'+esc(all[i][j])+'</text>');
        y+=lh;
      }
      y+=gap;
    }
    var cms=[[30,30],[310,30],[30,410],[310,410]];
    for(i=0;i<4;i++){ var mx=cms[i][0], my=cms[i][1];
      b.push(hl(r,mx-7,my,mx+7,my,0.8,1.4,10,0.7));
      b.push(hl(r,mx,my-7,mx,my+7,0.8,1.4,10,0.7)); }
    g.push('<g transform="rotate('+rnd(r,-1.2,1.2).toFixed(2)+' 170 220)">'+b.join('')+'</g>');
    return '<svg viewBox="0 0 340 440" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+g.join('')+'</svg>';
  }
  function num(v){ var n=parseInt(v,10); return isNaN(n)?null:n; }
  function validDate(d,m,y){
    if(!d||!m||!y) return null;
    if(y<1900||y>2100) return null;
    var dt=new Date(y,m-1,d);
    if(dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d) return null;
    return dt;
  }
  var ABJ={"ا":1,"أ":1,"إ":1,"آ":1,"ٱ":1,"ب":2,"ج":3,"د":4,"ه":5,"ة":5,"و":6,"ؤ":6,"ز":7,"ح":8,"ط":9,"ي":10,"ى":10,"ئ":10,"ك":20,"ل":30,"م":40,"ن":50,"س":60,"ع":70,"ف":80,"ص":90,"ق":100,"ر":200,"ش":300,"ت":400,"ث":500,"خ":600,"ذ":700,"ض":800,"ظ":900,"غ":1000};
  var LAT="abcdefghijklmnopqrstuvwxyz", LATV=[1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8,9,1,2,3,4,5,6,7,8];
  function lval(ch){
    if(ABJ[ch]) return ABJ[ch];
    var c=ch.toLowerCase();
    if(c==="ä") c="a"; else if(c==="ö") c="o"; else if(c==="ü") c="u";
    if(c==="ß") return 2;
    var i=LAT.indexOf(c);
    return i<0?0:LATV[i];
  }
  function nsum(str){ str=String(str||""); var t=0; for(var i=0;i<str.length;i++){ t+=lval(str.charAt(i)); } return t; }
  function nroot(n){ n=Math.abs(n); if(!n) return 0; while(n>9){ var s=0; while(n>0){ s+=n%10; n=Math.floor(n/10); } n=s; } return n; }
  var CUT=[[20,10],[19,11],[21,0],[20,1],[21,2],[21,3],[23,4],[23,5],[23,6],[23,7],[22,8],[22,9]];
  function zsign(d,m){ return d>=CUT[m-1][0] ? CUT[m-1][1] : (CUT[m-1][1]+11)%12; }
  function idx(h,div,len){ return Math.floor(h/div)%len; }
  function esc(x){ return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var f=form;
    var d1=num(f.yourdated.value), m1=num(f.yourdatem.value), y1=num(f.yourdatey.value);
    var d2=num(f.theirdated.value), m2=num(f.theirdatem.value), y2=num(f.theirdatey.value);
    var A=validDate(d1,m1,y1), B=validDate(d2,m2,y2);
    if(!A||!B){ err.hidden=false; res.hidden=true; return; }
    err.hidden=true;
    var w1=A.getDay(), w2=B.getDay();
    var z1=zsign(d1,m1), z2=zsign(d2,m2);
    var c1=D.zodiac[z1][1], c2=D.zodiac[z2][1];
    var yn=f.yourn.value.trim(), ymo=f.yourmo.value.trim(), yfa=f.yourfa.value.trim();
    var tn=f.theirn.value.trim(), tmo=f.theirmo.value.trim(), tfa=f.theirfa.value.trim();
    if(!yn||!ymo||!yfa||!tn){ err.hidden=false; res.hidden=true; return; }
    var s1=nsum(yn), s2=nsum(tn), sm1=nsum(ymo), sf1=nsum(yfa), sm2=nsum(tmo), sf2=nsum(tfa);
    var r1=nroot(s1), r2=nroot(s2), rm1=nroot(sm1), rf1=nroot(sf1), rm2=nroot(sm2), rf2=nroot(sf2);
    var daysA=Math.floor(A.getTime()/86400000), daysB=Math.floor(B.getTime()/86400000);
    var age=Math.min(90, Math.floor(Math.abs(daysB-daysA)/365.25));
    var h=(w1+1)*7+(w2+1)*13+d1*3+d2*5+m1*11+m2*17+y1*19+y2*23
          +s1*29+s2*31+sm1*37+sf1*41+sm2*43+sf2*47
          +(r1+r2+rm1+rf1+rm2+rf2)*67+z1*53+z2*59+age*61;
    var e1=EL[c1], e2=EL[c2];
    var iNat=(e1===e2)?e1:((e1+e2+1)%4);
    var iDay=(w1+w2+z1+z2+r1+r2)%7;
    var iHour=idx(h,3,D.hours.length);
    var iWater=(m1+m2+rm1+rm2)%3;
    var iVerse=idx(h,5,D.verses.length);
    var iWord=idx(h,7,D.words_pool.length);
    var iSpan=idx(h,11,D.spans.length);
    var iPaper=idx(h,13,D.papers.length);
    var seed=idx(h,17,8);
    var iA=h%D.tnames_a.length, iB=idx(h,3,D.tnames_b.length);
    var nat=D.natures[iNat], wat=D.waters[iWater];
    var vOwner=f.yourn.value.trim();
    var vName=D.tnames_a[iA]+' '+D.tnames_b[iB];
    var vSigns=D.out.you_s+': '+D.zodiac[z1][0]+' ('+D.natures[EL[c1]][0]+') — '+D.out.them_s+': '+D.zodiac[z2][0]+' ('+D.natures[EL[c2]][0]+')';
    var vNature=nat[0]+' — '+nat[1];
    var vDay=D.days[iDay]+(document.documentElement.lang==='ar'?'، ':', ')+D.hours[iHour];
    var vWater=wat[0]+' — '+wat[1];
    var vPaper=D.papers[iPaper];
    var vWords=D.words_pool[iWord];
    var vVerse=D.verses[iVerse];
    var vSpan=D.spans[iSpan];
    var rows=[
      [D.out.owner, esc(vOwner)],
      [D.out.name, esc(vName)],
      [D.out.signs, esc(vSigns)],
      [D.out.nature, esc(vNature)],
      [D.out.day, esc(vDay)],
      [D.out.water, esc(vWater)],
      [D.out.paper, esc(vPaper)],
      [D.out.words, esc(vWords)],
      [D.out.verse, esc(vVerse)],
      [D.out.span, esc(vSpan)]
    ];
    var ink=[
      [D.out.name, vName],
      [D.out.signs, vSigns],
      [D.out.nature, vNature],
      [D.out.day, vDay],
      [D.out.water, vWater],
      [D.out.paper, vPaper],
      [D.out.words, vWords],
      [D.out.verse, vVerse],
      [D.out.span, vSpan]
    ];
    var html='<p class="head">'+esc(D.out.head)+'</p>';
    html+='<figure class="talshape page">'+talPage(seed,vOwner,ink)+'<figcaption>'+esc(D.out.fig)+'</figcaption></figure>';
    html+='<ul class="meta">'+rows.map(function(r){return '<li><b>'+r[0]+'</b><span>'+r[1]+'</span></li>';}).join('')+'</ul>';
    html+='<p class="name-note">'+esc(D.out.hidden)+'</p>';
    html+='<p class="name-note">'+esc(D.out.name_note)+'</p>';
    res.innerHTML=html;
    res.hidden=false;
    res.scrollIntoView({behavior:'smooth',block:'center'});
  });
})();
