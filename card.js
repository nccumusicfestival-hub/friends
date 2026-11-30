/* 共用：檔案圖繪製（index.html 與 admin.html 都使用）。需先載入 assets.js */
const F="'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";
/* ===== card renderer (neumorphic + najeonchilgi) ===== */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function pearl(c,x0,y0,x1,y1){const g=c.createLinearGradient(x0,y0,x1,y1);[['#d5f7ee',0],['#9fe6dc',.25],['#9fc0ff',.5],['#c8b6ff',.75],['#d5f7ee',1]].forEach(([k,o])=>g.addColorStop(o,k));return g}
function raise(c,x,y,w,h,r,fill){c.save();c.fillStyle=fill;c.shadowColor='#02030c';c.shadowBlur=26;c.shadowOffsetX=10;c.shadowOffsetY=10;rr(c,x,y,w,h,r);c.fill();c.shadowColor='#27337a';c.shadowOffsetX=-8;c.shadowOffsetY=-8;rr(c,x,y,w,h,r);c.fill();c.restore()}
function well(c,x,y,w,h,r){c.save();rr(c,x,y,w,h,r);c.clip();c.fillStyle='#0a0f2b';c.fillRect(x,y,w,h);c.strokeStyle='#0a0f2b';c.lineWidth=30;c.shadowColor='#02030a';c.shadowBlur=16;c.shadowOffsetX=7;c.shadowOffsetY=7;rr(c,x-15,y-15,w+30,h+30,r+15);c.stroke();c.shadowColor='#27337a';c.shadowOffsetX=-6;c.shadowOffsetY=-6;c.stroke();c.restore()}
function frame(c,x,y,w,h,r,lw){c.strokeStyle=pearl(c,x,y,x+w,y+h);c.lineWidth=lw;rr(c,x,y,w,h,r);c.stroke()}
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
  const bg=c.createRadialGradient(420,300,40,600,450,950);bg.addColorStop(0,'#1a2566');bg.addColorStop(1,'#050818');c.fillStyle=bg;c.fillRect(0,0,1200,900);
  const gl=c.createRadialGradient(600,900,10,600,900,560);gl.addColorStop(0,'#3fb7a666');gl.addColorStop(1,'#0000');c.fillStyle=gl;c.fillRect(0,340,1200,560);
  c.strokeStyle=pearl(c,0,0,1200,900);c.globalAlpha=.28;c.lineWidth=3;for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=1200;x+=12)c.lineTo(x,745+k*16+Math.sin(x/70+k)*10);c.stroke()}
  c.globalAlpha=.35;let s=11;for(let i=0;i<60;i++){s=(s*9301+49297)%233280;const x=s/233280*1200;s=(s*9301+49297)%233280;const y=s/233280*900,r=4+i%4*2;c.fillStyle=pearl(c,x-r,y-r,x+r,y+r);c.save();c.translate(x,y);c.rotate(i);c.beginPath();c.moveTo(0,-r*1.4);c.lineTo(r,0);c.lineTo(0,r*1.4);c.lineTo(-r*.7,0);c.fill();c.restore()}
  c.globalAlpha=1;
  raise(c,70,110,780,590,56,'#10163a');
  c.save();rr(c,78,118,764,574,50);c.clip();c.drawImage(IM.slab,78,118,764,574);c.globalAlpha=.4;c.fillStyle='#e6faf5';c.fillRect(78,118,764,574);c.restore();
  c.strokeStyle='#ffffff99';c.lineWidth=2;rr(c,81,121,758,568,47);c.stroke();frame(c,72,112,776,586,55,5);
  c.drawImage(IM.sign,80,22,200,75);
  SL=true;emb(c,'雨山麻吉小檔案',130,205,`900 44px ${F}`,'#0b1a55');
  fld(c,'綽號：',d.nick,120,275,380);fld(c,'年齡：',d.age,120,325,380);fld(c,'IG：',d.ig,120,375,380);
  c.font=`800 20px ${F}`;c.fillStyle='#0c1b4a';c.fillText('11字簡介：',120,425);groove(c,120,385,470);
  if(d.bio){fit(c,d.bio,260,24,'800');c.fillStyle='#03102e';c.fillText(d.bio,124,462)}
  c.drawImage(IM.vine,388,250,37,205);
  emb(c,'我的最愛…',440,290,`900 34px ${F}`,'#0b1a55');
  fld(c,'食物：',d.food,440,340,612,19);fld(c,'科目：',d.subject,440,385,612,19);fld(c,'樂團：',d.band,440,430,612,19);
  fld(c,'顏色：',d.color,642,340,815,19);fld(c,'動物：',d.animal,642,385,815,19);fld(c,'電影：',d.movie,642,430,815,19);
  groove(c,120,810,488);
  fld(c,'我小時候想做什麼：',d.kid,120,536,815);fld(c,'我現在想做甚麼：',d.now,120,578,815);fld(c,'長大後的感覺是？：',d.grown,120,620,815);fld(c,'想對小時候的自己說：',d.say,120,662,815);
  SL=false;
  raise(c,885,110,255,285,44,'#10163a');well(c,905,130,215,215,30);
  if(im){c.save();rr(c,905,130,215,215,30);c.clip();c.drawImage(im,905,130,215,215);c.restore()}
  else{c.globalAlpha=.45;c.drawImage(IM.beast,927,185,170,120);c.globalAlpha=1}
  frame(c,905,130,215,215,30,3);c.fillStyle=pearl(c,900,350,1120,380);c.font=`800 17px ${F}`;c.textAlign='center';c.fillText('我的自畫像',1012,372);
  raise(c,890,415,250,105,34,'#10163a');frame(c,894,419,242,97,30,2);c.textAlign='left';c.fillStyle='#c9e6ff';c.font=`800 20px ${F}`;c.fillText('喜歡的聲音：'+(d.voiceId?' ▶':''),910,456);groove(c,910,1118,497);
  if(d.sound){fit(c,d.sound,205,21);c.fillStyle='#eaf8ff';c.fillText(d.sound,912,490)}
  raise(c,890,540,250,150,34,'#10163a');frame(c,894,544,242,142,30,2);c.textAlign='center';c.fillStyle=pearl(c,900,560,1130,630);c.font=`800 22px ${F}`;c.fillText('近期推薦的',1015,584);c.fillText('一首歌…',1015,616);
  groove(c,915,1115,664);if(d.song){fit(c,d.song,200,21);c.fillStyle='#eaf8ff';c.fillText('♪ '+d.song,1015,658)}
  c.textAlign='left';raise(c,60,790,1080,70,35,'#10163a');frame(c,62,792,1076,66,33,3);
  c.fillStyle='#bff3e8';c.font=`900 22px ${F}`;c.fillText('⚠ 公開閱覽提醒',95,833);c.fillStyle='#c9e6ff';c.font=`500 15px ${F}`;c.fillText('本冊開放大眾翻閱，內容可能被拍攝並上傳網路。請只填寫願意公開的資訊。',300,832);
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
  const bg=c.createRadialGradient(540,560,60,540,980,1300);bg.addColorStop(0,'#212e80');bg.addColorStop(1,'#050818');c.fillStyle=bg;c.fillRect(0,0,1080,1920);
  const gl=c.createRadialGradient(540,1920,10,540,1920,900);gl.addColorStop(0,'#3fb7a688');gl.addColorStop(1,'#0000');c.fillStyle=gl;c.fillRect(0,1000,1080,920);
  c.strokeStyle=pearl(c,0,0,1080,1920);c.globalAlpha=.28;c.lineWidth=3;for(let k=0;k<4;k++){c.beginPath();for(let x=0;x<=1080;x+=12)c.lineTo(x,1745+k*18+Math.sin(x/80+k)*12);c.stroke()}
  c.globalAlpha=.35;let s=23;for(let i=0;i<90;i++){s=(s*9301+49297)%233280;const x=s/233280*1080;s=(s*9301+49297)%233280;const y=s/233280*1920,r=4+i%4*2;c.fillStyle=pearl(c,x-r,y-r,x+r,y+r);c.save();c.translate(x,y);c.rotate(i);c.beginPath();c.moveTo(0,-r*1.4);c.lineTo(r,0);c.lineTo(0,r*1.4);c.lineTo(-r*.7,0);c.fill();c.restore()}
  c.globalAlpha=1;
  /* 右上：自畫像（沒有綠底板） */
  raise(c,748,256,292,292,48,'#10163a');well(c,762,270,264,264,36);
  if(im){c.save();rr(c,762,270,264,264,36);c.clip();c.drawImage(im,762,270,264,264);c.restore()}
  else{c.globalAlpha=.45;c.drawImage(IM.beast,800,330,190,134);c.globalAlpha=1}
  frame(c,762,270,264,264,36,4);
  /* 兩塊綠底板：A（L 形，y250–1150）、B（長方形，y1190–1650） */
  const AB=1150,BY0=1190,BY1=1650;
  const panel=(shape,ins0,sx,sy,sw,sh,x0,y0,w,h)=>{
    c.save();c.fillStyle='#10163a';c.shadowColor='#02030c';c.shadowBlur=28;c.shadowOffsetX=10;c.shadowOffsetY=10;c.fill(shape(0,62));c.shadowColor='#27337a';c.shadowOffsetX=-8;c.shadowOffsetY=-8;c.fill(shape(0,62));c.restore();
    c.save();c.clip(shape(8,54));c.drawImage(IM.slab,sx,sy,sw,sh,x0,y0,w,h);c.globalAlpha=.4;c.fillStyle='#e6faf5';c.fillRect(x0,y0,w,h);c.restore();
    c.strokeStyle='#ffffff99';c.lineWidth=2;c.stroke(shape(11,51));c.strokeStyle=pearl(c,x0,y0,x0+w,y0+h);c.lineWidth=6;c.stroke(shape(2,60))};
  panel((i,r)=>lShape(i,r,AB),0,120,20,567,510,40,250,1000,900);
  panel((i,r)=>boxShape(i,r,BY0,BY1),0,100,300,700,333,40,BY0,1000,BY1-BY0);
  SL=true;
  /* A：標誌、名字、年齡/IG、11字簡介（兩行底線） */
  c.drawImage(IM.sign,92,282,240,90);
  const nick=d.nick||'（未填綽號）',ageT=d.age?'年齡 '+d.age:'';let aw=0;if(ageT){c.font=`700 34px ${F}`;aw=c.measureText(ageT).width}
  fit(c,nick,ageT?Math.max(160,690-92-26-aw):600,66,'700');emb(c,nick,92,466,c.font,'#0b1a55');
  if(ageT){const nw=c.measureText(nick).width;c.font=`700 34px ${F}`;c.fillStyle='#14327a';c.fillText(ageT,92+nw+26,466)}
  fld(c,'11字簡介：',d.bio,92,578,705,32);groove(c,92,705,626);
  /* A：我的最愛…（聲音與歌接在電影後面，歌只有 1 行） */
  emb(c,'我的最愛…',90,708,`900 54px ${F}`,'#0b1a55');
  /* IG 版版面有限，只保留：食物、樂團、電影、推薦的歌 */
  fld(c,'食物：',d.food,90,806,990,38);fld(c,'樂團：',d.band,90,894,990,38);fld(c,'電影：',d.movie,90,982,990,38);fld(c,'推薦的歌：',d.song,90,1070,990,38);
  /* B：時光信箋 */
  emb(c,'時光信箋…',90,BY0+78,`900 46px ${F}`,'#0b1a55');
  /* 輪到你了貼圖位置標示（半透明框）：跨在兩塊板塊中間（A 底 1150／B 頂 1190），x724–988、y1096–1248，不會蓋到任何欄位 */
  c.save();c.fillStyle='#ffffff2e';rr(c,724,1096,264,152,26);c.fill();c.shadowColor='#bfe9ffcc';c.shadowBlur=14;c.lineWidth=6;c.strokeStyle=pearl(c,724,1096,988,1248);rr(c,724,1096,264,152,26);c.stroke();c.shadowBlur=0;c.lineWidth=2;c.strokeStyle='#ffffffcc';rr(c,730,1102,252,140,21);c.stroke();c.textAlign='center';c.lineJoin='round';c.lineWidth=6;c.strokeStyle='#0b1a55';c.fillStyle='#ffffff';c.font=`800 24px ${F}`;c.strokeText('輪到你了貼圖',856,1164);c.fillText('輪到你了貼圖',856,1164);c.font=`700 20px ${F}`;c.strokeText('（最小尺寸）',856,1196);c.fillText('（最小尺寸）',856,1196);c.restore();
  fld(c,'我小時候想做什麼：',d.kid,90,BY0+160,990,34);fld(c,'我現在想做甚麼：',d.now,90,BY0+245,990,34);
  fld(c,'長大後的感覺是？：',d.grown,90,BY0+330,990,34);fld(c,'想對小時候的自己說：',d.say,90,BY0+415,990,34);
  SL=false;
  c.textAlign='center';
  c.fillStyle=pearl(c,200,1690,880,1730);c.font=`800 32px ${F}`;c.fillText('#雨山祭2027　#雨山麻吉小檔案',540,1712);
  c.fillStyle='#9aa6c4';c.font=`500 19px ${F}`;c.fillText('⚠ 公開閱覽提醒：本冊開放大眾翻閱，內容可能被拍攝並上傳網路，請只填寫願意公開的資訊。',540,1764,1000);
  c.textAlign='left';
}
