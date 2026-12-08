/* 共用：檔案圖繪製（index.html 與 admin.html 都使用）。需先載入 assets.js */
const F="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";
/* ===== card renderer (neumorphic + najeonchilgi) ===== */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function pearl(c,x0,y0,x1,y1){const g=c.createLinearGradient(x0,y0,x1,y1);[['#d5f7ee',0],['#9fe6dc',.25],['#9fc0ff',.5],['#c8b6ff',.75],['#d5f7ee',1]].forEach(([k,o])=>g.addColorStop(o,k));return g}
function raise(c,x,y,w,h,r,fill){c.save();c.fillStyle=fill;c.shadowColor='#02030c';c.shadowBlur=26;c.shadowOffsetX=-10;c.shadowOffsetY=-10;rr(c,x,y,w,h,r);c.fill();c.shadowBlur=14;c.shadowColor='#1a3836';c.shadowOffsetX=8;c.shadowOffsetY=8;rr(c,x,y,w,h,r);c.fill();c.restore()}
function well(c,x,y,w,h,r){c.save();rr(c,x,y,w,h,r);c.clip();c.fillStyle='#0a0f2b';c.fillRect(x,y,w,h);c.strokeStyle='#0a0f2b';c.lineWidth=30;c.shadowColor='#02030a';c.shadowBlur=16;c.shadowOffsetX=-7;c.shadowOffsetY=-7;rr(c,x-15,y-15,w+30,h+30,r+15);c.stroke();c.shadowColor='#1a3836';c.shadowOffsetX=6;c.shadowOffsetY=6;c.stroke();c.restore()}
function edge(c,x0,y0,x1,y1){const g=c.createLinearGradient(x0,y0,x1,y1);[['#5fa99a',0],['#3f8580',.35],['#4f8c98',.65],['#5fa99a',1]].forEach(([k,o])=>g.addColorStop(o,k));return g}
function frame(c,x,y,w,h,r,lw){c.strokeStyle=edge(c,x,y,x+w,y+h);c.lineWidth=lw;rr(c,x,y,w,h,r);c.stroke()}
let SL=false;
function groove(c,x1,x2,y){c.lineWidth=2;c.strokeStyle=SL?'#0c1b4a99':'#02030a';c.beginPath();c.moveTo(x1,y);c.lineTo(x2,y);c.stroke();c.strokeStyle=SL?'#ffffffaa':'#2d3a80';c.beginPath();c.moveTo(x1,y+2);c.lineTo(x2,y+2);c.stroke()}
function fit(c,t,maxW,size,wt='700'){let s=size;c.font=`${wt} ${s}px ${F}`;while(c.measureText(t).width>maxW&&s>10){s--;c.font=`${wt} ${s}px ${F}`}}
function fld(c,label,val,x,y,x2,size=20){c.font=`800 ${size}px ${F}`;c.fillStyle=SL?'#0c1b4a':'#c9e6ff';c.fillText(label,x,y);const w=c.measureText(label).width;groove(c,x+w+4,x2,y+8);if(val){fit(c,val,x2-x-w-14,size+2);c.fillStyle=SL?'#03102e':'#eaf8ff';c.fillText(val,x+w+10,y+2)}}
function emb(c,t,x,y,font,col){c.font=font;c.fillStyle='#ffffffcc';c.fillText(t,x-1.5,y-1.5);c.fillStyle='#02081f55';c.fillText(t,x+2,y+2);c.fillStyle=col;c.fillText(t,x,y)}
function swirl(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);c.beginPath();for(let t=0;t<15;t+=.2){const r=2+t*3.2;c.lineTo(Math.cos(t)*r,Math.sin(t)*r*.8)}c.stroke();c.restore()}
const imgCache={};const IM={};
function loadImg(src){return new Promise(r=>{if(!src)return r(null);if(imgCache[src])return r(imgCache[src]);const i=new Image();i.onload=()=>{imgCache[src]=i;r(i)};i.onerror=()=>r(null);i.src=src})}
async function drawCard(cv,d){
  await assetsReady;const im=await loadImg(d.portrait);
  const c=cv.getContext('2d');c.setTransform(cv.width/1200,0,0,cv.width/1200,0,0);c.textBaseline='alphabetic';c.textAlign='left';SL=false;
  c.drawImage(IM.cardbg,0,0,1200,900);
  /* 內容縮放放進外框內側（原版面 60..1140 × 22..860 → 外框內框 約 100..1100 × 100..800） */
  c.save();c.translate(151,102);c.scale(.835,.835);c.translate(-60,-22);
  raise(c,70,110,780,590,56,'#14112c');
  c.save();rr(c,78,118,764,574,50);c.clip();c.drawImage(IM.slab,78,118,764,574);c.restore();
  c.strokeStyle='#ffffff40';c.lineWidth=2;rr(c,81,121,758,568,47);c.stroke();frame(c,72,112,776,586,55,5);
  c.drawImage(IM.title,70,12,234,80);
  SL=true;emb(c,'雨山麻吉小檔案',130,205,`900 44px ${F}`,'#0b1a55');
  fld(c,'綽號：',d.nick,120,275,380);fld(c,'年齡：',d.age,120,325,380);fld(c,'IG：',d.ig,120,375,380);
  c.font=`800 20px ${F}`;c.fillStyle='#0c1b4a';c.fillText('11字簡介：',120,425);groove(c,120,385,470);
  if(d.bio){fit(c,d.bio,260,24,'800');c.fillStyle='#03102e';c.fillText(d.bio,124,462)}
  c.drawImage(IM.vine,392,252,28,205);
  emb(c,'我的最愛…',440,290,`900 34px ${F}`,'#0b1a55');
  fld(c,'食物：',d.food,440,340,612,19);fld(c,'科目：',d.subject,440,385,612,19);fld(c,'樂團：',d.band,440,430,612,19);
  fld(c,'顏色：',d.color,642,340,815,19);fld(c,'動物：',d.animal,642,385,815,19);fld(c,'電影：',d.movie,642,430,815,19);
  groove(c,120,810,488);
  fld(c,'我小時候想做什麼：',d.kid,120,536,815);fld(c,'我現在想做甚麼：',d.now,120,578,815);fld(c,'長大後的感覺是？：',d.grown,120,620,815);fld(c,'想對小時候的自己說：',d.say,120,662,815);
  SL=false;
  raise(c,885,110,255,285,44,'#14112c');well(c,905,130,215,215,30);
  if(im){c.save();rr(c,905,130,215,215,30);c.clip();c.drawImage(im,905,130,215,215);c.restore()}
  else{c.globalAlpha=.45;c.drawImage(IM.beast,927,185,170,120);c.globalAlpha=1}
  frame(c,905,130,215,215,30,3);c.fillStyle=pearl(c,900,350,1120,380);c.font=`800 17px ${F}`;c.textAlign='center';c.fillText('我的自畫像',1012,372);
  raise(c,890,415,250,105,34,'#14112c');frame(c,894,419,242,97,30,2);c.textAlign='left';c.fillStyle='#c9e6ff';c.font=`800 20px ${F}`;c.fillText('喜歡的聲音：'+(d.voiceId?' ▶':''),910,456);groove(c,910,1118,497);
  if(d.sound){fit(c,d.sound,205,21);c.fillStyle='#eaf8ff';c.fillText(d.sound,912,490)}
  raise(c,890,540,250,150,34,'#14112c');frame(c,894,544,242,142,30,2);c.textAlign='center';c.fillStyle=pearl(c,900,560,1130,630);c.font=`800 22px ${F}`;c.fillText('近期推薦的',1015,584);c.fillText('一首歌…',1015,616);
  if(d.song){c.font=`700 21px ${F}`;if(c.measureText('♪ '+d.song).width<=200){groove(c,915,1115,664);fit(c,'♪ '+d.song,200,21);c.fillStyle='#eaf8ff';c.fillText('♪ '+d.song,1015,658)}else{const tk=('♪ '+d.song).match(/[\x21-\x7e]+|\s|[^\x00-\x7f]/gu)||[];let sz=19,ln;for(;sz>=12;sz--){c.font=`700 ${sz}px ${F}`;ln=[''];const add=k=>{if(c.measureText(ln[ln.length-1]+k).width>204&&ln[ln.length-1].trim())ln.push('');if(!(k==' '&&!ln[ln.length-1]))ln[ln.length-1]+=k};for(const k of tk){if(c.measureText(k).width>204)Array.from(k).forEach(add);else add(k)}if(ln.length<=2)break}c.fillStyle='#eaf8ff';c.font=`700 ${sz}px ${F}`;const lh=Math.round(sz*1.28);ln.slice(0,2).forEach((t,i)=>c.fillText(t.trim(),1015,642+i*lh));groove(c,915,1115,642+lh+Math.round(sz*.42))}}else groove(c,915,1115,664);
  c.textAlign='center';c.fillStyle='#b8c6dc';c.globalAlpha=.85;c.font=`500 15px ${F}`;c.fillText('*公開閱覽提醒',600,770);c.font=`400 14px ${F}`;c.fillText('本冊開放大眾自由翻閱，內容亦可能遭拍攝並上傳網路。',600,791);c.fillText('請僅填寫您願意公開分享的資訊，避免提供個人隱私或敏感內容。',600,812);c.globalAlpha=1;c.textAlign='left';
  c.restore();
}

const assetsReady=Promise.all(Object.entries(A).map(([k,v])=>loadImg(v).then(i=>IM[k]=i)));

/* IG 限時動態版（1080×1920，直式）。上方 y<250 與下方 y>1670 會被 IG 介面遮住，重要內容放在中間。
   綠色底板分成兩塊：上塊為 L 形（往左上延伸放名字與簡介、我的最愛），下塊為長方形（時光信箋四題）；右上自畫像沒有底板。 */
function lShape(ins,r,yb=1650){const x0=40+ins,y0=250+ins,xn=735-ins,yn=600+ins,x1=1040-ins,y1=yb-ins,p=new Path2D();
  p.moveTo(x0+r,y0);p.lineTo(xn-r,y0);p.arcTo(xn,y0,xn,y0+r,r);p.lineTo(xn,yn-r);p.arcTo(xn,yn,xn+r,yn,r);p.lineTo(x1-r,yn);p.arcTo(x1,yn,x1,yn+r,r);
  p.lineTo(x1,y1-r);p.arcTo(x1,y1,x1-r,y1,r);p.lineTo(x0+r,y1);p.arcTo(x0,y1,x0,y1-r,r);p.lineTo(x0,y0+r);p.arcTo(x0,y0,x0+r,y0,r);p.closePath();return p}
function boxShape(ins,r,y0,y1){const p=new Path2D();p.roundRect(40+ins,y0+ins,1000-2*ins,y1-y0-2*ins,r);return p}
async function drawStory(cv,d){
  await assetsReady;const im=await loadImg(d.portrait);
  const c=cv.getContext('2d');c.setTransform(cv.width/1080,0,0,cv.width/1080,0,0);c.textBaseline='alphabetic';c.textAlign='left';SL=false;
  c.drawImage(IM.storybg,0,0,1080,1920);
  const INK='#0a3040';
  /* 自畫像：底圖黑框內（約 665..945 × 298..588） */
  const px=668,py=301,pw=274,ph=284;
  if(im){c.save();rr(c,px,py,pw,ph,28);c.clip();c.drawImage(im,px,py,pw,ph);c.restore()}
  else{c.globalAlpha=.4;c.drawImage(IM.beast,px+52,py+82,170,120);c.globalAlpha=1}
  /* A：綽號＋年齡（標誌下方）、IG、11字簡介 */
  const nick=d.nick||'（未填綽號）',ageT=d.age?'年齡 '+d.age:'';let aw=0;if(ageT){c.font=`700 30px ${F}`;aw=c.measureText(ageT).width}
  fit(c,nick,ageT?Math.max(150,455-aw-20):455,58,'800');c.fillStyle=INK;c.fillText(nick,168,452);
  if(ageT){const nw=c.measureText(nick).width;c.font=`700 30px ${F}`;c.fillStyle='#14586a';c.fillText(ageT,168+nw+20,452)}
  if(d.ig){fit(c,'IG　'+d.ig,400,30,'700');c.fillStyle='#14586a';c.fillText('IG　'+d.ig,168,494)}
  if(d.bio){fit(c,d.bio,395,36,'800');c.fillStyle=INK;c.fillText(d.bio,172,636)}
  /* 我的最愛（底圖只有 4 項：食物／樂團／電影／推薦的歌） */
  const val=(t,x,y,w,sz)=>{if(!t)return;fit(c,t,w,sz,'800');c.fillStyle=INK;c.fillText(t,x,y)};
  val(d.food,262,806,640,38);val(d.band,262,882,640,38);val(d.movie,262,956,640,38);val(d.song,340,1034,560,38);
  /* 時光信箋 */
  val(d.kid,470,1318,440,34);val(d.now,430,1392,480,34);val(d.grown,455,1466,455,34);val(d.say,505,1544,405,34);
  /* 輪到你了貼圖位置標示（半透明框）：x692–942、y1086–1226，位於我的最愛底部空白處與時光信箋標題右側 */
  c.save();c.fillStyle='#d9fff8aa';rr(c,692,1086,250,140,24);c.fill();c.setLineDash([14,10]);c.lineWidth=4;c.strokeStyle='#0a3040aa';rr(c,692,1086,250,140,24);c.stroke();c.setLineDash([]);c.textAlign='center';c.fillStyle='#0a3040';c.font=`800 24px ${F}`;c.fillText('輪到你了貼圖',817,1148);c.font=`700 18px ${F}`;c.fillText('（最小尺寸）',817,1180);c.restore();
  c.textAlign='left';
}
