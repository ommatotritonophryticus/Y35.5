/* ============================================================
   Y35.5 — мобильная версия. Тёмная тема MAX (VK).
   Предзагрузка ресурсов + шум-шейдер, чаты, плеер, просмотрщик.
   ============================================================ */
(function(){
var LANG = window.LANG || {};
var lang = LANG.lang || 'ru';

var TR=[
 {n:'01',code:'T42.3',file:'01 - T42.3.mp3',dur:'3:28'},{n:'02',code:'T48.1',file:'02 - T48.1.mp3',dur:'3:00'},
 {n:'03',code:'T50.3',file:'03 - T50.3.mp3',dur:'2:19'},{n:'04',code:'T75.4',file:'04 - T75.4.mp3',dur:'3:04'},
 {n:'05',code:'T58.9',file:'05 - T58.9.mp3',dur:'2:02'},{n:'06',code:'T71.0',file:'06 - T71.0.mp3',dur:'2:50'},
 {n:'07',code:'R56.8',file:'07 - R56.8.mp3',dur:'3:44'},{n:'08',code:'G93.1',file:'08 - G93.1.mp3',dur:'2:34'},
 {n:'09',code:'I49.0',file:'09 - I49.0.mp3',dur:'1:19'},{n:'10',code:'T79.4',file:'10 - T79.4.mp3',dur:'2:55'}
];
(LANG.diag||[]).forEach(function(d,i){ if(TR[i]) TR[i].diag=d; });

var STR={
 ru:{offline:'Соединение потеряно', netErr:'Ошибка сети. Проверьте подключение.',
   older:'Загрузить более ранние', input:'Сообщение', online:'был(а) в сети давно', channel:'канал · только чтение',
   tabs:['Все','Личное','Рабочее'], nav:['Контакты','Звонки','Чаты','Настройки'],
   reportsName:'Отчёты', reportsLast:'Вы: фото', bossName:'Начальство', bossLast:'…копию LMMS мы удалили.',
   savedName:'Избранное', savedLast:'10 аудиозаписей',
   locked:['Госуслуги','Дежурная часть','Семья','Отдел кадров'],
   lockedLast:['Уведомление о начислении','смена 22.08 — подтверди','…','график на сентябрь'],
   reportDoc:'Сводный_отчёт_август_2027.txt', reportDesc:'документ · сводка за период',
   caseDoc:'21.08.2027.txt', caseDesc:'дело №08/10 · изъятый носитель',
   photoCap:'Свидетельство о смерти — оформлено. Печать врача.', photoName:'свидетельство_печать.jpg',
   bossMsgs:['Ledo, оформи объекты за смену до конца дня — журнал не закрыт.','И ещё. Айтишники прислали служебку — пересылаю. Сам понимаешь.'],
   adminFrom:'ИТ-отдел', bossFrom:'Нач. бюро', today:'СЕГОДНЯ',
   appT:'Приложение «Max» остановлено', appM:'Приложение «Max» (процесс ru.vk.max) неожиданно остановилось.', appB1:'Сведения о приложении', appB2:'Закрыть приложение'},
 en:{offline:'Connection lost', netErr:'Network error. Check your connection.',
   older:'Load earlier messages', input:'Message', online:'last seen long ago', channel:'channel · read-only',
   tabs:['All','Personal','Work'], nav:['Contacts','Calls','Chats','Settings'],
   reportsName:'Reports', reportsLast:'You: photo', bossName:'Management', bossLast:'…the LMMS copy has been removed.',
   savedName:'Saved', savedLast:'10 audio files',
   locked:['Gosuslugi','Duty Desk','Family','HR Dept.'],
   lockedLast:['Payment notification','shift 22.08 — confirm','…','September schedule'],
   reportDoc:'Summary_report_august_2027.txt', reportDesc:'document · period summary',
   caseDoc:'21.08.2027.txt', caseDesc:'case No.08/10 · seized medium',
   photoCap:"Death certificate — filed. Doctor's seal.", photoName:'certificate_seal.jpg',
   bossMsgs:['Ledo, file the objects from your shift by end of day — the log is open.','Also. IT sent a memo — forwarding it. You understand.'],
   adminFrom:'IT Dept.', bossFrom:'Head of Bureau', today:'TODAY',
   appT:'Max keeps stopping', appM:'The app “Max” (process ru.vk.max) has stopped unexpectedly.', appB1:'App info', appB2:'Close app'},
 eo:{offline:'Konekto perdita', netErr:'Reta eraro. Kontrolu vian konekton.',
   older:'Ŝargi pli fruajn mesaĝojn', input:'Mesaĝo', online:'laste vidita antaŭ longe', channel:'kanalo · nurlega',
   tabs:['Ĉiuj','Persona','Laboro'], nav:['Kontaktoj','Vokoj','Babiloj','Agordoj'],
   reportsName:'Raportoj', reportsLast:'Vi: foto', bossName:'Estraro', bossLast:'…la kopio de LMMS estas forigita.',
   savedName:'Konservitaj', savedLast:'10 sondosieroj',
   locked:['Ŝtatservoj','Deĵora fako','Familio','Kadra fako'],
   lockedLast:['Sciigo pri pago','deĵoro 22.08 — konfirmu','…','horaro por septembro'],
   reportDoc:'Resuma_raporto_aŭgusto_2027.txt', reportDesc:'dokumento · periodresumo',
   caseDoc:'21.08.2027.txt', caseDesc:'kazo N-ro 08/10 · konfiskita portilo',
   photoCap:'Atestilo pri morto — registrita. Sigelo de la kuracisto.', photoName:'atestilo_sigelo.jpg',
   bossMsgs:['Ledo, registru la objektojn de via deĵoro ĝis la tagfino — la ĵurnalo estas malfermita.','Kaj plue. La IT-fako sendis noton — mi plusendas. Vi komprenas.'],
   adminFrom:'IT-fako', bossFrom:'Ĉefo de buroo', today:'HODIAŬ',
   appT:'Max plu haltas', appM:'La aplikaĵo «Max» (procezo ru.vk.max) neatendite haltis.', appB1:'Pri la aplikaĵo', appB2:'Fermi aplikaĵon'}
};
var S = STR[lang] || STR.ru;
var SVGLOGO='<svg class="mx-logo" viewBox="0 0 48 48"><defs><linearGradient id="mxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d80f9"/><stop offset="1" stop-color="#9163f1"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="url(#mxg)"/><path d="M24 11c-7.7 0-14 4.9-14 11 0 3.4 2 6.5 5 8.5-.2 1.7-.9 3.4-2 4.7 2.6-.2 4.9-1.1 6.8-2.5 1.3.3 2.7.3 4.2.3 7.7 0 14-4.9 14-11s-6.3-11-14-11z" fill="#fff"/><circle cx="19" cy="22" r="1.9" fill="#6a40e6"/><circle cx="24" cy="22" r="1.9" fill="#6a40e6"/><circle cx="29" cy="22" r="1.9" fill="#6a40e6"/></svg>';

function swLinks(){return ['ru','en','eo'].map(function(c){return '<a'+(c===lang?' class="on"':'')+' href="'+c+'.html">'+c.toUpperCase()+'</a>';}).join('');}
document.body.insertAdjacentHTML('beforeend',
 '<div id="mx-frame"><div id="screen"><img class="mx-bgimg" src="hand_phone_bg.png" alt=""><div id="mx">'
 + '<div class="mx-status"><span>5:24</span><span class="r"><span>✕</span><span>38%</span></span></div>'
 + '<div class="mx-app">'
   + '<div class="mx-view" id="mx-list">'
     + '<div class="mx-top"><span id="mx-logobox"></span><div class="mx-h1">Max</div><div class="mx-cbtn" data-app>···</div><div class="mx-pbtn" data-app>+</div></div>'
     + '<div class="mx-tabs" id="mx-tabs"></div>'
     + '<div class="mx-offline">⚠ '+S.offline+'</div>'
     + '<div class="mx-chats" id="mx-chats"></div>'
     + '<div class="mx-nav" id="mx-nav"></div>'
   + '</div>'
   + '<div class="mx-view hidden" id="mx-chat">'
     + '<div class="mx-chhead"><span class="mx-back" id="mx-back">←</span><div class="mx-ch-ava" id="mx-cava"></div>'
       + '<div><div class="mx-cn" id="mx-cname"></div><div class="mx-cs" id="mx-cstat"></div></div>'
       + '<span class="sp"></span><span class="hi" data-app>📞</span><span class="hi" data-app>⋮</span></div>'
     + '<div class="mx-msgs" id="mx-msgs"></div>'
     + '<div class="mx-input"><span class="ic" data-app>☺</span><span class="pl">'+S.input+'</span><span class="ic" data-app>📎</span><span class="ic" data-app>🎤</span></div>'
   + '</div>'
   + '<div class="mx-overlay" id="mx-ov"><div class="mx-ov-bar"><span class="mx-ov-title" id="mx-ovtitle"></span><span class="mx-ov-x" id="mx-ovx">✕</span></div><div class="mx-ov-body" id="mx-ovbody"></div></div>'
   + '<div class="mx-toast" id="mx-toast"></div>'
   + '<div class="mx-appdlg" id="mx-appdlg"><div class="card"><div class="t">'+S.appT+'</div><div class="m">'+S.appM+'</div><div class="btns"><span class="b" id="mx-ab1">'+S.appB1+'</span><span class="b" id="mx-ab2">'+S.appB2+'</span></div></div></div>'
   + '<div class="mx-load" id="mx-load"><span id="mx-loadlogo"></span><div class="nm">Max</div><div class="bw"><div class="bf" id="mx-bf"></div></div><div class="pc" id="mx-pc">0%</div></div>'
 + '</div></div></div></div>');

var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
var toastT;
function toast(m){var t=$('#mx-toast');t.textContent=m||S.netErr;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show');},2200);}
function appError(){ $('#mx-appdlg').classList.add('open'); }
$('#mx-ab1').onclick=$('#mx-ab2').onclick=function(){ $('#mx-appdlg').classList.remove('open'); };
Array.prototype.forEach.call(document.querySelectorAll('#mx [data-app]'),function(el){el.onclick=function(e){e.stopPropagation();appError();};});

/* ---- логотип: PNG из папки, иначе вектор ---- */
(function(){var im=new Image();
 im.onload=function(){ $('#mx-logobox').innerHTML='<img class="mx-logo" src="max_logo.png" alt="">'; $('#mx-loadlogo').innerHTML='<img class="lg" src="max_logo.png" alt="">'; };
 im.onerror=function(){ $('#mx-logobox').innerHTML=SVGLOGO; $('#mx-loadlogo').innerHTML=SVGLOGO.replace('class="mx-logo"','class="lg"'); };
 im.src='max_logo.png';
})();

/* ---- шум-шейдер (с экрана загрузки) ---- */
(function(){try{
 var c=document.createElement('canvas');
 c.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:90;pointer-events:none;opacity:0.12;image-rendering:pixelated';
 $('#mx-frame').appendChild(c);
 var gl=c.getContext('webgl',{antialias:false}); if(!gl) return;
 var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 var fs='precision mediump float;uniform vec2 u_r;uniform float u_t;float rand(vec2 co){return fract(sin(dot(co,vec2(12.9898,78.233)))*43758.5453);}vec3 hsv2rgb(vec3 c){vec4 K=vec4(1.,2./3.,1./3.,3.);vec3 p=abs(fract(c.xxx+K.xyz)*6.-K.www);return c.z*mix(K.xxx,clamp(p-K.xxx,0.,1.),c.y);}void main(){vec2 uv=gl_FragCoord.xy/u_r;float h=rand(uv+vec2(u_t*0.05,u_t*0.1));float s=0.85;float v=rand(uv+vec2(u_t*0.15,u_t*0.05));gl_FragColor=vec4(hsv2rgb(vec3(h,s,v)),1.);}';
 function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s;}
 var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
 var uR=gl.getUniformLocation(pr,'u_r'),uT=gl.getUniformLocation(pr,'u_t');
 function rz(){c.width=Math.floor(c.clientWidth/16)||20;c.height=Math.floor(c.clientHeight/16)||40;gl.viewport(0,0,c.width,c.height);}
 window.addEventListener('resize',rz);rz();
 (function loop(t){gl.uniform2f(uR,c.width,c.height);gl.uniform1f(uT,t*0.001);gl.drawArrays(gl.TRIANGLES,0,3);requestAnimationFrame(loop);})(0);
}catch(e){}})();

/* ---- предзагрузка ресурсов ---- */
(function(){
 var assets=['max_logo.png','report_photo.jpg'].concat(TR.map(function(t){return encodeURI(t.file);}));
 var total=assets.length, done=0; var BF=$('#mx-bf'), PC=$('#mx-pc');
 function tick(){done++;var p=Math.round(done/total*100);BF.style.width=p+'%';PC.textContent=p+'%';
   if(done>=total){ setTimeout(function(){var L=$('#mx-load');L.classList.add('done');setTimeout(function(){L.style.display='none';},550);},250); } }
 function img(src){var i=new Image();i.onload=i.onerror=tick;i.src=src;}
 function snd(src){var a=new Audio(),f=false,to=setTimeout(d,6000);function d(){if(f)return;f=true;clearTimeout(to);tick();}a.oncanplaythrough=d;a.onerror=d;a.preload='auto';a.src=src;a.load();}
 assets.forEach(function(a){ /\.mp3$/i.test(a)?snd(a):img(a); });
})();

/* ---- вкладки / навбар ---- */
$('#mx-tabs').innerHTML=S.tabs.map(function(t,i){return '<div class="mx-tab'+(i===0?' on':'')+'">'+t+(i>0?' <span class="tb">!</span>':'')+'</div>';}).join('');
Array.prototype.forEach.call($('#mx-tabs').children,function(el,i){ if(i>0) el.onclick=function(){toast();}; });
$('#mx-nav').innerHTML=S.nav.map(function(n,i){var ic=['👥','📞','💬','⚙'][i];return '<div class="'+(i===2?'on':'')+'"><span class="ic">'+ic+'</span>'+n+'</div>';}).join('');
Array.prototype.forEach.call($('#mx-nav').children,function(el,i){ if(i!==2) el.onclick=function(){toast();}; });

var CHATS=[
 {id:'reports', av:'📋', col:'#1d9e75', name:S.reportsName, last:S.reportsLast, time:'18:31', pin:true},
 {id:'boss',    av:'👤', col:'#534ab7', name:S.bossName,    last:S.bossLast,    time:'14:05'},
 {id:'saved',   av:'★',  col:'#e0a020', name:S.savedName,   last:S.savedLast,   time:'5:24',  badge:'10'}
];
S.locked.forEach(function(nm,i){CHATS.push({id:'lock'+i,av:nm[0],col:'#4a4a55',name:nm,last:S.lockedLast[i]||'',time:'',locked:true});});
var chatsEl=$('#mx-chats');
CHATS.forEach(function(c){
 var d=document.createElement('div');d.className='mx-chat'+(c.locked?' locked':'');
 d.innerHTML='<div class="mx-ava" style="background:'+c.col+'">'+c.av+'</div>'
   +'<div class="mx-c-main"><div class="mx-c-top"><span class="mx-c-name">'+esc(c.name)+'</span>'
   +'<span class="mx-c-time">'+(c.pin?'<span class="mx-pin">📌</span>':'')+c.time+'</span></div>'
   +'<div class="mx-c-bottom"><span class="mx-c-last">'+esc(c.last)+'</span>'+(c.badge?'<span class="mx-badge">'+c.badge+'</span>':'')+'</div></div>';
 d.onclick=function(){ if(c.locked){toast();return;} openChat(c); };
 chatsEl.appendChild(d);
});

function showView(id){ $('#mx-list').classList.toggle('hidden',id!=='list'); $('#mx-chat').classList.toggle('hidden',id!=='chat'); }
$('#mx-back').onclick=function(){ aud.pause(); showView('list'); };

function olderBtn(){var b=document.createElement('button');b.className='mx-older';b.textContent=S.older;b.onclick=function(){toast();};return b;}
function divEl(t){var d=document.createElement('div');d.className='mx-div';d.textContent=t;return d;}
var NAMECOL=['#56b27a','#5a9bf0','#d98abf','#e0a85a','#6fb0d8'];
function ncol(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%NAMECOL.length;return NAMECOL[h];}
function rowIn(av,col,from,inner){var r=document.createElement('div');r.className='mx-row in';
 r.innerHTML='<div class="mx-mava" style="background:'+col+'">'+av+'</div>'
   +'<div class="mx-bub in">'+(from?'<div class="mx-from" style="color:'+ncol(from)+'">'+esc(from)+'</div>':'')+inner+'</div>';return r;}
function rowOut(inner,cls){var r=document.createElement('div');r.className='mx-row out';
 r.innerHTML='<div class="mx-bub out'+(cls?' '+cls:'')+'">'+inner+'</div>';return r;}

function openChat(c){
 var av=$('#mx-cava');av.style.background=c.col;av.textContent=c.av;
 $('#mx-cname').textContent=c.name;
 $('#mx-cstat').textContent = c.id==='reports'? S.channel : S.online;
 var box=$('#mx-msgs');box.innerHTML='';
 box.appendChild(olderBtn()); box.appendChild(divEl(S.today));
 if(c.id==='reports') buildReports(box);
 else if(c.id==='boss') buildBoss(box);
 else if(c.id==='saved') buildSaved(box);
 showView('chat'); box.scrollTop=box.scrollHeight;
}

function docHTML(name,desc){return '<div class="mx-doc"><div class="ic">📄</div><div><div class="mx-dn">'+esc(name)+'</div><div class="mx-ds">'+esc(desc)+'</div></div></div><div class="mx-mt">18:30</div>';}
function buildReports(box){
 var d1=rowIn('📋','#1d9e75','',docHTML(S.reportDoc,S.reportDesc));
 d1.querySelector('.mx-bub').onclick=function(){openView(S.reportDoc,'<pre>'+esc(LANG.report||'')+'</pre>',false);};
 box.appendChild(d1);
 var d2=rowIn('📋','#1d9e75','',docHTML(S.caseDoc,S.caseDesc));
 d2.querySelector('.mx-bub').onclick=function(){openView(S.caseDoc,'<div class="txt" id="mx-story">…</div>',false);loadStory();};
 box.appendChild(d2);
 /* фото — от имени текущего пользователя (исходящее) */
 var ph=rowOut('<div class="ph-wrap"><img src="report_photo.jpg" alt="" onerror="this.parentNode.innerHTML=&quot;<div class=ph-fallback>[фото отчёта · добавьте report_photo.jpg]</div>&quot;"></div><div class="cap">'+esc(S.photoCap)+'</div><div class="mx-mt">18:31 ✓✓</div>','photo');
 ph.querySelector('.mx-bub').onclick=function(){ openView(S.photoName,'<img src="report_photo.jpg" alt="">',true); };
 box.appendChild(ph);
}
function buildBoss(box){
 box.appendChild(rowIn('👤','#534ab7',S.bossFrom,esc(S.bossMsgs[0])+'<div class="mx-mt">14:02</div>'));
 box.appendChild(rowIn('👤','#534ab7',S.bossFrom,esc(S.bossMsgs[1])+'<div class="mx-mt">14:03</div>'));
 box.appendChild(rowIn('🖥','#3a6ea5',S.adminFrom,esc(LANG.admin||'')+'<div class="mx-react"><span>👍 1</span></div><div class="mx-mt">14:05</div>'));
}

/* ---- аудио (Избранное) ---- */
var aud=new Audio(); aud.preload='auto'; var curI=-1; var pendSeek=null;
var WAVE=[30,55,80,45,95,60,35,70,50,85,40,65,90,55,30,75,50,95,45,70,60,35,80,55,40,85,50,65,75,45];
function fmt(s){if(!isFinite(s))return'0:00';s=Math.floor(s);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function bars(){return WAVE.map(function(h){return '<span class="mx-bar" style="height:'+h+'%"></span>';}).join('');}
function buildSaved(box){
 TR.forEach(function(t,i){
  var r=rowOut('<div class="mx-acap"><b>'+t.code+'</b> · '+esc(t.diag||'')+'</div>'
   +'<div class="mx-vc"><button class="mx-play">▶</button><div class="mx-wave">'+bars()+'</div></div>'
   +'<div class="mx-vmeta"><span class="cur">'+t.dur+'</span><span>5:2'+(i%9)+' ✓✓</span></div>','voice');
  r.dataset.i=i;
  r.querySelector('.mx-play').onclick=function(){ togglePlay(i); };
  r.querySelector('.mx-wave').onclick=function(e){var rc=this.getBoundingClientRect(),ratio=Math.max(0,Math.min((e.clientX-rc.left)/rc.width,1));
    if(curI!==i){play(i);pendSeek=ratio;}else if(aud.duration){aud.currentTime=ratio*aud.duration;}};
  box.appendChild(r);
 });
}
function rowEl(i){return document.querySelector('.mx-row[data-i="'+i+'"]');}
function togglePlay(i){ if(curI===i){ aud.paused?aud.play().catch(function(){}):aud.pause(); } else play(i); }
function play(i){curI=i;var t=TR[i];pendSeek=null;
 document.querySelectorAll('.mx-play').forEach(function(p){p.textContent='▶';});
 aud.src=encodeURI(t.file); aud.play().catch(function(){}); }
aud.onplay=function(){var r=rowEl(curI);if(r)r.querySelector('.mx-play').textContent='❚❚';};
aud.onpause=function(){var r=rowEl(curI);if(r)r.querySelector('.mx-play').textContent='▶';};
aud.onended=function(){var r=rowEl(curI);if(r)r.querySelector('.mx-play').textContent='▶';if(curI<TR.length-1)play(curI+1);};
aud.onloadedmetadata=function(){ if(pendSeek!=null&&aud.duration){aud.currentTime=pendSeek*aud.duration;pendSeek=null;} };
aud.ontimeupdate=function(){var r=rowEl(curI);if(!r||!aud.duration)return;var ratio=aud.currentTime/aud.duration;
 var bs=r.querySelectorAll('.mx-bar');bs.forEach(function(b,k){b.classList.toggle('on',k/bs.length<ratio);});
 r.querySelector('.cur').textContent=fmt(aud.currentTime);};

/* ---- просмотрщик файла (имя + крестик) ---- */
function openView(title,html,isImg){ var ov=$('#mx-ov');
 $('#mx-ovtitle').textContent=title; var b=$('#mx-ovbody'); b.className='mx-ov-body'+(isImg?' img':''); b.innerHTML=html;
 ov.classList.add('open'); ov.style.display='flex'; }
$('#mx-ovx').onclick=function(){ var ov=$('#mx-ov'); ov.classList.remove('open'); ov.style.display='none'; };
var storyCache=null;
function loadStory(){ var el=$('#mx-story'); if(!el)return;
 if(storyCache){el.textContent=storyCache;return;}
 if(LANG.storyFile){ fetch(LANG.storyFile).then(function(r){return r.text();}).then(function(t){storyCache=t;var e=$('#mx-story');if(e)e.textContent=t;}).catch(function(){var e=$('#mx-story');if(e)e.textContent=LANG.storyInline||S.netErr;}); }
 else { el.textContent=LANG.storyInline||S.netErr; }
}

document.addEventListener('keydown',function(e){ if(e.key==='c'||e.key==='C'||e.key==='с'||e.key==='С'){document.body.classList.toggle('calib');} });
})();
