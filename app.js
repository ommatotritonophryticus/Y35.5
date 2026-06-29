/* ============================================================
   Y35.5 — общий движок. Тексты и ассеты берутся из window.LANG.
   Подключается в ru.html / en.html / eo.html после объявления LANG.
   ============================================================ */
(function(){
var LANG = window.LANG || {};
var U = LANG.ui || {};
var IMG = LANG.img || {main:'main_background.png',pc:'pc_background.png',paper:'paper_background.png'};
var trayDate = LANG.trayDate || '01.09.2027';

/* ---- мобильные устройства → отдельная версия (мессенджер MAX) ---- */
if (/Android|iPhone|iPod|Mobile|Windows Phone|BlackBerry|Opera Mini|IEMobile/i.test(navigator.userAgent) || window.innerWidth <= 760 || window.innerWidth <= window.innerHeight || /phone|mobile/i.test(location.search)) {
  var _ml=document.createElement('link'); _ml.rel='stylesheet'; _ml.href='mobile.css'; document.head.appendChild(_ml);
  var _ms=document.createElement('script'); _ms.src='mobile.js'; document.body.appendChild(_ms);
  return;
}

/* ---- константы (не зависят от языка) ---- */
var TR=[
 {n:'01',date:'03.08',code:'T42.3',file:'01 - T42.3.mp3',dur:'3:28'},
 {n:'02',date:'06.08',code:'T48.1',file:'02 - T48.1.mp3',dur:'3:00'},
 {n:'03',date:'09.08',code:'T50.3',file:'03 - T50.3.mp3',dur:'2:19'},
 {n:'04',date:'12.08',code:'T75.4',file:'04 - T75.4.mp3',dur:'3:04'},
 {n:'05',date:'15.08',code:'T58.9',file:'05 - T58.9.mp3',dur:'2:02'},
 {n:'06',date:'18.08',code:'T71.0',file:'06 - T71.0.mp3',dur:'2:50'},
 {n:'07',date:'19.08',code:'R56.8',file:'07 - R56.8.mp3',dur:'3:44'},
 {n:'08',date:'21.08',code:'G93.1',file:'08 - G93.1.mp3',dur:'2:34'},
 {n:'09',date:'20.08',code:'I49.0',file:'09 - I49.0.mp3',dur:'1:19'},
 {n:'10',date:'21.08',code:'T79.4',file:'10 - T79.4.mp3',dur:'2:55'}
];
(LANG.diag||[]).forEach(function(d,i){ if(TR[i]) TR[i].diag=d; });
var AUDIO_BASE="";
var AUDIO_FILES=TR.map(function(t){return t.file;});

/* ---- построение скелета DOM ---- */
function swLinks(l){return ['ru','en','eo'].map(function(c){return '<a'+(c===l?' class="on"':'')+' href="'+c+'.html">'+c.toUpperCase()+'</a>';}).join('');}
function skeleton(){
 return ''
 + '<div id="langsw">'+swLinks(LANG.lang||'ru')+'</div>'
 + '<div id="loader"><div class="ld-wrap"><div class="ld-brand">Y35.5</div><div class="ld-artist">Ledo de Ananaso</div>'
   + '<div class="ld-lines" id="ld-lines"></div><div class="ld-bar"><div id="ld-fill"></div></div><div id="ld-pct">0%</div></div></div>'
 + '<div class="scene active" id="scene-room"><div class="frame">'
   + '<img class="bg" src="'+IMG.main+'" alt="">'
   + '<div class="zone" id="z-room" data-cal="room --room-*"></div>'
   + '<div class="zone" id="z-room-paper" data-cal="leaf --rp-*"></div></div></div>'
 + '<div class="scene" id="scene-pc"><div class="frame">'
   + '<img class="bg" src="'+IMG.pc+'" alt="">'
   + '<div class="zone" id="z-pc" data-cal="pc --pc-*"><div id="screen">'
   + '<div id="wm"><b>'+LANG.wm[0]+'</b><br>'+LANG.wm[1]+'<br>'+LANG.wm[2]+'</div>'
   + '<div id="sm"><div class="smhd">'+U.smHeader+'</div>'
     + '<div class="smi" data-a="player">'+U.smPlayer+'</div>'
     + '<div class="smi" data-a="report">'+U.smReport+'</div>'
     + '<div class="smi" data-a="sd">'+U.smSD+'</div>'
     + '<div class="sep"></div>'
     + '<div class="smi" data-a="shutdown">'+U.smShutdown+'</div></div>'
   + '<div id="tb"><div id="start" class="bevel-out"><span class="flag"><i></i><i></i><i></i><i></i></span>'+U.start+'</div>'
     + '<div id="tasks"></div>'
     + '<div id="tray" class="bevel-in"><span id="clk">05:24</span><br><span id="dt">'+trayDate+'</span></div></div>'
   + '</div></div></div></div>'
 + '<div class="scene" id="scene-paper"><div class="frame">'
   + '<img class="bg" src="'+IMG.paper+'" alt="">'
   + '<div class="zone" id="z-paper" data-cal="paper --paper-*"><div id="paper-text"></div></div></div>'
   + '<div id="paper-close">'+U.paperClose+'</div></div>'
 + '<audio id="aud" preload="auto"></audio>';
}
document.body.insertAdjacentHTML('afterbegin', skeleton());

var $=function(s,r){return (r||document).querySelector(s)};
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* ============== ЗАГРУЗЧИК + ШУМ (первым) ============== */
(function(){
  var L=$('#ld-lines'),FILL=$('#ld-fill'),PCT=$('#ld-pct'),LOADER=$('#loader');
  var IMAGES=[IMG.main,IMG.pc,IMG.paper];
  var total=1+IMAGES.length+AUDIO_FILES.length, done=0;
  var st=['[..] '+U.bootVideo,'[  ] '+U.bootImages+' 0/'+IMAGES.length,'[  ] '+U.bootAudio+' 0/'+AUDIO_FILES.length];
  function render(){ L.textContent=st.join('\n'); var p=Math.round(done/total*100); FILL.style.width=p+'%'; PCT.textContent=p+'%'; }
  render();
  function initNoise(){
    try{
      var c=document.createElement('canvas');
      c.style.cssText='position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:1;pointer-events:none;opacity:0.2;image-rendering:pixelated';
      document.body.appendChild(c);
      var gl=c.getContext('webgl',{antialias:false}); if(!gl) return false;
      var vs='attribute vec2 position;void main(){gl_Position=vec4(position,0.0,1.0);}';
      var fs='precision mediump float;uniform vec2 u_resolution;uniform float u_time;float rand(vec2 co){return fract(sin(dot(co,vec2(12.9898,78.233)))*43758.5453123);}vec3 hsv2rgb(vec3 c){vec4 K=vec4(1.0,2.0/3.0,1.0/3.0,3.0);vec3 p=abs(fract(c.xxx+K.xyz)*6.0-K.www);return c.z*mix(K.xxx,clamp(p-K.xxx,0.0,1.0),c.y);}void main(){vec2 uv=gl_FragCoord.xy/u_resolution;float h=rand(uv+vec2(u_time*0.05,u_time*0.1));float s=0.85;float v=rand(uv+vec2(u_time*0.15,u_time*0.05));gl_FragColor=vec4(hsv2rgb(vec3(h,s,v)),1.0);}';
      function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null;}
      var pr=gl.createProgram(),v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs); if(!v||!f) return false;
      gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);
      if(!gl.getProgramParameter(pr,gl.LINK_STATUS)) return false; gl.useProgram(pr);
      var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      var loc=gl.getAttribLocation(pr,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      var uR=gl.getUniformLocation(pr,'u_resolution'),uT=gl.getUniformLocation(pr,'u_time');
      function rz(){c.width=Math.floor(window.innerWidth/2);c.height=Math.floor(window.innerHeight/2);gl.viewport(0,0,c.width,c.height);}
      window.addEventListener('resize',rz);rz();
      (function loop(now){var t=now*0.001;gl.uniform2f(uR,c.width,c.height);gl.uniform1f(uT,t);gl.drawArrays(gl.TRIANGLES,0,3);requestAnimationFrame(loop);})(0);
      return true;
    }catch(e){ return false; }
  }
  function loadImage(src){return new Promise(function(res){var im=new Image();im.onload=im.onerror=function(){res();};im.src=src;});}
  function loadAudio(src){return new Promise(function(res){var a=new Audio(),fin=false,to=setTimeout(d,6000);function d(){if(fin)return;fin=true;clearTimeout(to);res();}a.oncanplaythrough=d;a.onerror=d;a.preload='auto';a.src=src;a.load();});}
  function boot(){
    var ok=initNoise(); done++; st[0]=ok?'[ok] '+U.bootVideo:'[!] '+U.bootNoWebgl; render();
    var ci=0;
    (function nextImg(){
      if(ci>=IMAGES.length){ audioPhase(); return; }
      loadImage(IMAGES[ci]).then(function(){ ci++; done++; st[1]='['+(ci===IMAGES.length?'ok':'..')+'] '+U.bootImages+' '+ci+'/'+IMAGES.length; render(); nextImg(); });
    })();
    function audioPhase(){ var ld=0;
      AUDIO_FILES.forEach(function(fname){
        loadAudio(encodeURI(fname)).then(function(){ ld++; done++; st[2]='['+(ld===AUDIO_FILES.length?'ok':'..')+'] '+U.bootAudio+' '+ld+'/'+AUDIO_FILES.length; render(); if(ld===AUDIO_FILES.length) finish(); });
      });
    }
    function finish(){ st.push('[ok] '+U.bootReady); render();
      setTimeout(function(){ LOADER.classList.add('done'); setTimeout(function(){ LOADER.style.display='none'; },650); }, 400); }
  }
  boot();
})();

/* ============== СЦЕНЫ ============== */
function showScene(id){ $$('.scene').forEach(function(s){s.classList.toggle('active',s.id===id);}); }
document.addEventListener('keydown',function(e){ if(e.key==='c'||e.key==='C'||e.key==='с'||e.key==='С'){document.body.classList.toggle('calib');} });

var roomPrimed=false;
$('#z-room').onclick=function(){
  if(!roomPrimed){ try{var a=$('#aud');a.play().then(function(){a.pause();}).catch(function(){});}catch(e){} roomPrimed=true; }
  showScene('scene-pc');
  setTimeout(function(){ openPlayer(); },500);
};
$('#z-room-paper').onclick=function(e){ e.stopPropagation(); showScene('scene-paper'); };
$('#paper-close').onclick=function(){ showScene('scene-room'); };

/* ============== РАБОЧИЙ СТОЛ ============== */
var SCREEN=$('#screen');
var reportTxt=LANG.report||'';
var storyTxt=LANG.storyInline||'';
if(LANG.storyFile){ (function(){ fetch(LANG.storyFile).then(function(r){return r.text();}).then(function(t){storyTxt=t;}).catch(function(){}); })(); }

var GL={
 doc:'<svg class="gl" viewBox="0 0 40 40"><rect x="8" y="3" width="22" height="34" fill="#fff" stroke="#5b7fb5"/><path d="M24 3l6 6h-6z" fill="#cfe0ff" stroke="#5b7fb5"/><rect x="12" y="14" width="14" height="2" fill="#3a5a90"/><rect x="12" y="19" width="14" height="2" fill="#3a5a90"/><rect x="12" y="24" width="9" height="2" fill="#3a5a90"/></svg>',
 folder:'<svg class="gl" viewBox="0 0 40 40"><path d="M4 11h11l3 3h18v20H4z" fill="#f4d06a" stroke="#b58a1e"/><path d="M4 14h32v20H4z" fill="#ffe49a" stroke="#b58a1e"/></svg>',
 drive:'<svg class="gl" viewBox="0 0 40 40"><rect x="5" y="9" width="30" height="22" rx="2" fill="#cfd3da" stroke="#7a8089"/><rect x="9" y="13" width="22" height="9" fill="#9aa0aa"/><circle cx="13" cy="26" r="1.6" fill="#3b9c4e"/></svg>',
 bin:'<svg class="gl" viewBox="0 0 40 40"><path d="M11 12h18l-2 24H13z" fill="#cfd3da" stroke="#7a8089"/><rect x="9" y="9" width="22" height="4" fill="#aeb4be" stroke="#7a8089"/></svg>',
 mp3:'<svg class="gl" viewBox="0 0 40 40"><rect x="8" y="3" width="22" height="34" fill="#fff" stroke="#7a8089"/><circle cx="19" cy="22" r="8" fill="#1b1d1c"/><circle cx="19" cy="22" r="2" fill="#4fe07a"/><rect x="12" y="7" width="14" height="6" fill="#2f8a52"/></svg>',
 note:'<svg class="gl" viewBox="0 0 40 40"><path d="M9 3h17l5 5v29H9z" fill="#fffbe6" stroke="#b5a85e"/><path d="M26 3l5 5h-5z" fill="#efe3a8" stroke="#b5a85e"/><rect x="13" y="14" width="14" height="2" fill="#9a8f3a"/><rect x="13" y="19" width="14" height="2" fill="#9a8f3a"/><rect x="13" y="24" width="10" height="2" fill="#9a8f3a"/></svg>',
 power:'<svg class="gl" viewBox="0 0 40 40"><circle cx="20" cy="21" r="13" fill="#d24b3a" stroke="#7a2418"/><path d="M13.5 14.5a10 10 0 1 0 13 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20 9.5v11" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>'
};
function deskIcon(x,y,glyph,label,onopen){
 var d=document.createElement('div');d.className='ico';d.style.left=x+'px';d.style.top=y+'px';
 d.innerHTML=glyph+'<span>'+label+'</span>';var t=0;
 d.onclick=function(e){e.stopPropagation();$$('.ico.sel').forEach(function(i){i.classList.remove('sel')});d.classList.add('sel');
   var n=Date.now(); if(n-t<450){onopen();} t=n;};
 SCREEN.appendChild(d);
}
SCREEN.addEventListener('click',function(){$$('.ico.sel').forEach(function(i){i.classList.remove('sel')});hideStart();});

var Z=20,wins={};
function focusWin(w){Z++;w.style.zIndex=Z;$$('.win',SCREEN).forEach(function(x){x.classList.add('blur')});w.classList.remove('blur');
  $$('.taskbtn').forEach(function(b){b.classList.toggle('act',b.dataset.k===w.dataset.k)});}
function makeWin(key,title,bodyHTML,opt){
 opt=opt||{};
 if(wins[key]){focusWin(wins[key]);return wins[key];}
 var host=SCREEN, hw=host.clientWidth, hh=host.clientHeight;
 var w=document.createElement('div');w.className='win'+(opt.aimp?' aimp':'');w.dataset.k=key;
 var ww=Math.min(opt.w||300, hw-10); w.style.width=ww+'px';
 w.style.left=Math.max(4,Math.min((opt.x!=null?opt.x:(hw-ww)/2),hw-ww-4))+'px';
 w.style.top=Math.max(4,(opt.y!=null?opt.y:Math.max(6,(hh-300)/2+Object.keys(wins).length*12)))+'px';
 w.innerHTML='<div class="tit"><span class="nm">'+esc(title)+'</span><div class="tbtn bevel-out" data-min>_</div><div class="tbtn bevel-out" data-cl>✕</div></div><div class="wbody">'+bodyHTML+'</div><div class="resz"></div>';
 host.appendChild(w);wins[key]=w;
 (function(){var TASK=28,availH=hh-TASK-8;
   if(w.offsetHeight>availH){w.style.height=availH+'px';}
   var tp=parseFloat(w.style.top)||4;
   w.style.top=Math.max(4,Math.min(tp,hh-TASK-w.offsetHeight-4))+'px';})();
 w.addEventListener('mousedown',function(){focusWin(w)});
 var tit=$('.tit',w),drag=false,ox,oy;
 tit.addEventListener('mousedown',function(e){if(e.target.classList.contains('tbtn'))return;
   drag=true;ox=e.clientX-w.offsetLeft;oy=e.clientY-w.offsetTop;e.preventDefault();});
 document.addEventListener('mousemove',function(e){if(!drag)return;
   w.style.left=Math.max(0,Math.min(e.clientX-ox,host.clientWidth-30))+'px';
   w.style.top=Math.max(0,Math.min(e.clientY-oy,host.clientHeight-36))+'px';});
 document.addEventListener('mouseup',function(){drag=false;});
 var rz=$('.resz',w),rzon=false,sx,sy,sw,sh;
 rz.addEventListener('mousedown',function(e){rzon=true;sx=e.clientX;sy=e.clientY;sw=w.offsetWidth;sh=w.offsetHeight;e.preventDefault();e.stopPropagation();});
 document.addEventListener('mousemove',function(e){if(!rzon)return;
   w.style.width=Math.max(180,Math.min(sw+(e.clientX-sx),host.clientWidth-6))+'px';
   w.style.height=Math.max(90,Math.min(sh+(e.clientY-sy),host.clientHeight*0.95))+'px';});
 document.addEventListener('mouseup',function(){rzon=false;});
 $('[data-cl]',w).onclick=function(e){e.stopPropagation();closeWin(key);};
 $('[data-min]',w).onclick=function(e){e.stopPropagation();w.style.display='none';};
 var b=document.createElement('div');b.className='taskbtn bevel-out';b.dataset.k=key;b.textContent=title;
 b.onclick=function(){if(w.style.display==='none'){w.style.display='';focusWin(w);}else if(!w.classList.contains('blur')){w.style.display='none';}else{focusWin(w);}};
 $('#tasks').appendChild(b);focusWin(w);return w;
}
function closeWin(key){if(!wins[key])return;wins[key].remove();var b=document.querySelector('.taskbtn[data-k="'+key+'"]');if(b)b.remove();delete wins[key];}
function menubar(){return '<div class="menubar">'+U.menu.map(function(m){return '<span>'+m+'</span>';}).join('')+'</div>';}

function openReportText(){ makeWin('reporttxt',U.titReport,
  menubar()+'<div class="body"><pre class="npmono">'+esc(reportTxt)+'</pre></div>',{w:Math.min(720,SCREEN.clientWidth-16)}); }
function openStory(){ makeWin('story',U.titStory,
  menubar()+'<div class="body"><div class="story">'+esc(storyTxt)+'</div></div>',{w:Math.min(560,SCREEN.clientWidth-24)}); }
function openAdminNote(){ makeWin('admin',U.titAdmin,
  menubar()+'<div class="body"><div class="story">'+esc(LANG.admin||'')+'</div></div>',{w:Math.min(540,SCREEN.clientWidth-12)}); }
function dlgError(title,msg,wd){var k='err_'+Math.random().toString(36).slice(2);
 var w=makeWin(k,title,'<div class="body" style="background:var(--face);padding:0"><div style="display:flex;gap:10px;padding:13px;align-items:flex-start"><div style="font-size:24px">⚠️</div><div style="font-size:11.5px;line-height:1.5">'+msg+'</div></div><div style="text-align:right;padding:0 13px 11px"><span class="okbtn bevel-out" data-ok>'+U.ok+'</span></div></div>',{w:wd||320});
 $('[data-ok]',w).onclick=function(){closeWin(k);};}
function fileErr(name){dlgError(U.errTitle,U.errFileMsg.replace('{name}',esc(name)),300);}
function openLmms(){dlgError(U.errLmmsTitle,U.errLmmsMsg,360);}
function folderWin(key,title,items){
 var html='<div class="folder">';items.forEach(function(it,i){html+='<div class="fitem" data-i="'+i+'">'+it.gl+it.name+'</div>';});
 html+='</div><div class="statusbar">'+U.objectsCount+' '+items.length+'</div>';
 var w=makeWin(key,title,html,{w:Math.min(400,SCREEN.clientWidth-12)});
 $$('.fitem',w).forEach(function(el){var it=items[el.dataset.i];var t=0;
   el.onclick=function(e){e.stopPropagation();var n=Date.now();if(n-t<450)it.open();t=n;};});
}
function openObjects(){folderWin('objects',U.titObjects,TR.map(function(t,i){return {gl:GL.mp3,name:t.file,open:function(){openPlayer(i);}};}));}
function openSD(){folderWin('sd',U.titSD,[
  {gl:GL.doc,name:'21.08.2027.txt',open:openStory},
  {gl:GL.doc,name:'DCIM_0427.jpg',open:function(){fileErr('DCIM_0427.jpg');}},
  {gl:GL.doc,name:'DCIM_0431.jpg',open:function(){fileErr('DCIM_0431.jpg');}},
  {gl:GL.mp3,name:'rec_0512.amr',open:function(){fileErr('rec_0512.amr');}}
]);}
function openBin(){makeWin('bin',U.titBin,'<div class="body" style="background:#fff;padding:26px;text-align:center;color:#666">'+U.binEmpty+'</div>',{w:280});}

/* ---- плеер ---- */
var aud=$('#aud'),cur=-1;
function fmt(s){if(!isFinite(s))return'0:00';s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function openPlayer(i){
 if(!wins.player){
  var pl='';TR.forEach(function(t,k){pl+='<div class="plrow" data-i="'+k+'"><span class="pn">'+t.n+'</span><span class="pc">'+t.code+'</span><span class="pd">'+t.diag+'</span><span class="pt">'+t.dur+'</span></div>';});
  makeWin('player',U.titPlayer,'<div class="pbody"><div class="nowp" id="pnow">'+U.playerNow+'<small>'+U.playerPick+'</small></div>'+
   '<div class="pctrl"><span class="pbtn" id="pprev">⏮</span><span class="pbtn" id="pplay">▶</span><span class="pbtn" id="pnext">⏭</span><div class="seekwrap" id="pseek"><div class="seekfill" id="pfill"></div></div><span class="ptime" id="pt">0:00 / 0:00</span></div>'+
   '<div class="pl">'+pl+'</div></div>',{aimp:true,w:Math.min(400,SCREEN.clientWidth-12)});
  $$('.plrow',wins.player).forEach(function(r){r.onclick=function(){play(+r.dataset.i);};});
  $('#pplay',wins.player).onclick=function(){if(cur<0){play(0);return;}aud.paused?aud.play().catch(function(){}):aud.pause();};
  $('#pprev',wins.player).onclick=function(){play(cur<=0?TR.length-1:cur-1);};
  $('#pnext',wins.player).onclick=function(){play((cur+1)%TR.length);};
  var seek=$('#pseek',wins.player),scrubbing=false;
  function scrub(e){if(!aud.duration)return;var rc=seek.getBoundingClientRect();var x=Math.max(0,Math.min(e.clientX-rc.left,rc.width));aud.currentTime=x/rc.width*aud.duration;}
  seek.addEventListener('mousedown',function(e){scrubbing=true;scrub(e);e.preventDefault();});
  document.addEventListener('mousemove',function(e){if(scrubbing)scrub(e);});
  document.addEventListener('mouseup',function(){scrubbing=false;});
 }else focusWin(wins.player);
 if(i!=null)play(i);
}
var blobURLs={};
function srcFor(t,cb){ if(blobURLs[t.file]){cb(blobURLs[t.file]);return;}
 var url=AUDIO_BASE+encodeURI(t.file);
 fetch(url).then(function(r){return r.blob();}).then(function(b){var u=URL.createObjectURL(b);blobURLs[t.file]=u;cb(u);}).catch(function(){cb(url);}); }
function play(i){cur=i;var t=TR[i];
 var p=wins.player;if(p){$('#pnow',p).innerHTML=t.code+' — '+t.diag+'<small>'+U.playerObjPrefix+t.file.replace('.mp3','')+'</small>';
  $$('.plrow',p).forEach(function(r,k){r.classList.toggle('on',k===i);});}
 srcFor(t,function(u){ if(cur!==i)return; aud.src=u; aud.play().catch(function(){}); }); }
aud.onplay=function(){if(wins.player)$('#pplay',wins.player).textContent='❚❚';};
aud.onpause=function(){if(wins.player)$('#pplay',wins.player).textContent='▶';};
aud.onended=function(){play((cur+1)%TR.length);};
aud.ontimeupdate=function(){var p=wins.player;if(!p||!aud.duration)return;$('#pfill',p).style.width=(aud.currentTime/aud.duration*100)+'%';$('#pt',p).textContent=fmt(aud.currentTime)+' / '+fmt(aud.duration);};

/* ---- иконки ---- */
deskIcon(14,12,GL.doc,U.icoReport,openReportText);
deskIcon(14,86,GL.folder,U.icoObjects,openObjects);
deskIcon(14,160,GL.drive,U.icoSD,openSD);
deskIcon(14,234,GL.bin,U.icoBin,openBin);
deskIcon(96,12,'<img class="gl" src="lmms.png" alt="">',U.icoLmms,openLmms);
deskIcon(96,86,GL.note,U.icoAdmin,openAdminNote);
deskIcon(96,160,GL.power,U.smShutdown,function(){showScene('scene-room');});

/* ---- Пуск ---- */
function hideStart(){$('#sm').classList.remove('open');}
$('#start').onclick=function(e){e.stopPropagation();$('#sm').classList.toggle('open');};
$$('#sm .smi').forEach(function(el){el.onclick=function(){hideStart();var a=el.dataset.a;
 if(a==='player')openPlayer();else if(a==='report')openReportText();else if(a==='sd')openSD();
 else if(a==='shutdown')showScene('scene-room');};});

/* ---- часы ---- */
(function(){var t=$('#clk');var base=new Date(2027,9,1,5,24,0);
 setInterval(function(){base=new Date(base.getTime()+60000);t.textContent=String(base.getHours()).padStart(2,'0')+':'+String(base.getMinutes()).padStart(2,'0');},6000);})();

$('#paper-text').innerHTML='<pre style="margin:0;white-space:pre">'+esc(reportTxt)+'</pre>';
})();
