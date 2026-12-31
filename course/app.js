/* শুধু চেহারা আর চলাফেরা। লেখা আর দিনের কথা data/ folder-এ। */
{
const $=i=>document.getElementById(i),C=window.COURSES,D=window.DAYS,CH=window.CHAT,TR=window.TRADES,GOAL=window.TRADE_GOAL,ST=window.STATS,DM=window.DIMS;
/* "high-এ" যেন hyphen-এ ভেঙে দুই লাইনে না যায় */
const X=s=>String(s??"").replace(/-(?=[\u0980-\u09FF])/g,"-\u2060").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MON="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "),WD=["রবি","সোম","মঙ্গল","বুধ","বৃহস্পতি","শুক্র","শনি"];
const ymd=d=>d.split("-").map(Number),day=d=>{const[,m,n]=ymd(d);return n+" "+MON[m-1]},wday=d=>{const[y,m,n]=ymd(d);return WD[new Date(y,m-1,n).getDay()]+"বার"};
const clock=t=>{const[h,m]=t.split(":").map(Number);return(h%12||12)+":"+String(m).padStart(2,"0")+(h<12?" AM":" PM")};
const RES={learn:"শেখা",noentry:"Entry হয়নি",wrong:"ধারণা ভুল",sl:"SL লাগল",tp:"Target লাগল",cost:"Cost-এ বন্ধ",mid:"ঠিকও না, ভুলও না",live:"ফল এখনও বাকি",mix:"একটায় SL, একটায় target",mixc:"একটায় SL, একটা প্রায় cost-এ"};
const course=id=>C.find(c=>c.id===id),dayOf=d=>D.find(x=>x.d===d);

/* হিসাব: R[lesson] = {done, ans, at}। browser-এ থাকে, আর claude.ai-তে খুললে database-এও, তাই phone আর Mac মিলে যায়।
   দুই জায়গায় আলাদা হলে শেষ বদলটা (at) থাকে। নিজের hosting-এ database নেই, তখন শুধু browser। */
const KEY="trading-lms-1",IDS=C.flatMap(c=>(c.lessons||[]).map((_,i)=>c.id+"-"+(i+1)));let R={},keep=true,sync="local",col=null;
const good=(id,r)=>IDS.includes(id)&&r&&typeof r.at==="number"&&typeof r.done==="boolean"&&(r.ans===null||Number.isInteger(r.ans));
try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");for(const id in s)if(good(id,s[id]))R[id]=s[id];localStorage.setItem(KEY,JSON.stringify(R))}catch{keep=false}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch{keep=false}};
const busy={},again={};
async function push(id){if(!col)return;if(busy[id]){again[id]=1;return}busy[id]=1;let bad=0;
 do{again[id]=0;try{await col.doc(id).set({...R[id]});bad=0;if(sync==="err"){sync="on";refresh()}}catch(e){if(e?.code==="unavailable"&&!bad++){again[id]=1;await new Promise(r=>setTimeout(r,800+Math.random()*800))}else{sync="err";refresh()}}}while(again[id]);busy[id]=0}
function put(id,x){R[id]={done:false,ans:null,...R[id],...x,at:Date.now()};save();push(id)}
async function connect(){const db=await window.claude?.use?.("db").catch(()=>null);if(!db)return;sync="wait";refresh();
 const late=setTimeout(()=>{if(sync==="wait"){sync="err";refresh()}},10000);let first=true;
 const c=db.collection("progress");
 c.onSnapshot(q=>{let ch=false;const srv={};for(const d of q.docs){const r=d.data();if(!good(d.id,r))continue;srv[d.id]=r;if(!R[d.id]||r.at>R[d.id].at){R[d.id]={done:r.done,ans:r.ans,at:r.at};ch=true}}
  if(ch)save();if(!q.metadata.fromCache){clearTimeout(late);if(sync!=="on"){sync="on";ch=true}if(first){first=false;col=c;for(const id in R)if(!srv[id]||R[id].at>srv[id].at)push(id)}}
  if(ch)refresh()},()=>{clearTimeout(late);col=null;sync="err";refresh()})}
const where=()=>!keep&&sync!=="on"?"এই browser টিক জমা রাখতে দিচ্ছে না, পাতা বন্ধ করলে মুছে যাবে।":{on:"টিক তোমার Claude account-এর সঙ্গে জমা থাকে। এই পাতা phone বা Mac, যেখানেই খোলো, একই হিসাব দেখাবে।",wait:"জমা রাখা টিক আনা হচ্ছে।",err:"এখন টিক মেলানো যাচ্ছে না। আপাতত এই browser-এ জমা থাকছে, পাতা আবার খুললে মেলাবে।",local:"এখন টিক শুধু এই browser-এ থাকে।"}[sync];
const isDone=(c,i)=>!!R[c.id+"-"+(i+1)]?.done,nDone=c=>c.lessons.filter((_,i)=>isDone(c,i)).length,nextL=c=>{const i=c.lessons.findIndex((_,i)=>!isDone(c,i));return i<0?0:i};
/* চক দিয়ে আঁকা দাগ: প্রতিবার একই রকম একটু কাঁপা */
const rnd=n=>()=>(n=(n*16807)%2147483647)/2147483647-.5;
const jit=(P,j,st,seed)=>{const r=rnd(seed),o=[];P.forEach((p,i)=>{if(!i)return;const q=P[i-1],n=Math.max(1,Math.round(Math.hypot(p[0]-q[0],p[1]-q[1])/st));for(let k=i>1?1:0;k<=n;k++)o.push((q[0]+(p[0]-q[0])*k/n+r()*j).toFixed(2)+","+(q[1]+(p[1]-q[1])*k/n+r()*j).toFixed(2))});return o.join(" ")};
const chalk=c=>{const P=c.shape.split(" ").map(p=>p.split(",").map(Number)),L=y=>`<path class="lv" d="M0 ${y}H80"/>`;return `<svg class="sh" viewBox="-2 0 84 46" aria-hidden="true">${L(c.level)}${c.level2?L(c.level2):""}<polyline points="${jit(P,.45,3,7)}"/><polyline class="dust" points="${jit(P,1.5,2.5,11)}"/></svg>`};
/* হাতে টানা চৌকো, fill হলে ভরা চক। ar = চওড়া ভাগ লম্বা */
const box=(ar,seed,fill)=>{const r=rnd(seed),o=[],J=.7;for(let i=0;i<48;i++){const s=i>>2>>2,t=(i%12)/12,e=Math.floor(i/12),j=r()*J;const[x,y]=e===0?[t*100,j]:e===1?[100+j/ar,t*100]:e===2?[100-t*100,100+j]:[j/ar,100-t*100];o.push((x*.99+.5).toFixed(2)+" "+(y*.98+1).toFixed(2))}return `<svg class="ck${fill?" fl":""}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M${o.join("L")}Z"/></svg>`};
const num=(c,i,now)=>{const ok=isDone(c,i);return `<i class="n${ok?" ok":now?" now":""}" aria-hidden="true">${ok?"✓":""}</i>`};
const said=(c,i)=>isDone(c,i)?" (শেষ)":"";

const thumb=(f,cap)=>{const d=DM[f]||[16,9];return `<button type="button" class="thumb" data-img="${X(f)}" data-cap="${X(cap)}" aria-label="${X("বড় করে দেখো: "+cap)}"><img src="images/${X(f)}" width="${d[0]}" height="${d[1]}" loading="lazy" alt="${X(cap)}"></button>`};
const vid=(v,p)=>`<video controls playsinline preload="${p||"metadata"}" src="videos/${X(v.file)}.mp4" poster="videos/${X(v.file)}.webp" aria-label="${X(v.title)}"></video>`;
/* নেওয়া trade-এর ছোট video, trades.js থেকে */
const tvid=v=>`<div class="tv">${vid(v,"none")}<h3>${X(v.title)} <span>${X(v.time)}</span></h3></div>`;
const tvids=T=>{const v=T.filter(x=>x.video);return v.length?`<div class="vids tvs">${v.map(x=>tvid(x.video)).join("")}</div><p class="small">আসল chart-এ বানানো, ফল জানার পরে। কারণগুলো Claude-এর chart পড়া।</p>`:""};
/* lesson-এর টিক-তালিকা */
const ticks=(c,at,short)=>{const k=nextL(c),all=nDone(c)===c.lessons.length;return c.lessons.map((l,i)=>`<a class="tk${(at??(all?-1:k))===i?" on":""}" href="#${c.id}-${i+1}"${at===i?' aria-current="page"':""} aria-label="${X("Lesson "+(i+1)+": "+l.title+said(c,i))}">${num(c,i,(at??(all?-1:k))===i)}<span>${X(short?l.map:l.title)}</span></a>`).join("")};

function slots(c){const t=TR.filter(x=>x.course===c.id),g=GOAL[c.id];return `<div class="slots" role="img" aria-label="${g}টার মধ্যে ${t.length}টা হয়েছে">${Array.from({length:g},(_,i)=>t[i]?`<i class="${X(t[i].res)}">${{tp:"✓",sl:"✕",cost:"=",mid:"=",open:"…"}[t[i].res]||""}</i>`:"<i></i>").join("")}</div>`}
const OPEN=C.filter(c=>c.status==="open"),left=()=>OPEN.find(c=>nDone(c)<c.lessons.length);
const cards=a=>`<ul class="cards n${a.length}">${a.map((x,i)=>{const n=nDone(x),L=x.lessons.length;return `<li><a class="card" data-c="${x.id}" href="#${x.id}">${box(.9,31+i*17)}<div class="cd">${chalk(x)}<div><h3>${X(x.name)}</h3><p>${X(x.line)}</p><p class="cn">${n===L?"শেষ":n+" / "+L+" lesson"}</p></div></div></a></li>`}).join("")}</ul>`;
const list=()=>`<section class="top"><div class="wrap"><h1 tabindex="-1">সব course</h1><p class="lead">${OPEN.length}টা strategy, ${OPEN.length}টা course। Paper trade এখন Sweep আর Retest-এ, তাই ওই দুটো আগে শেষ করো।</p>${cards(C)}</div></section><div class="sec"></div>`;
function home(){const c=left()||OPEN[0],n=nDone(c),L=c.lessons.length,k=nextL(c),v=c.lessons[k].videos[0],tt=OPEN.filter(x=>GOAL[x.id]).map(x=>[x,TR.filter(y=>y.course===x.id).length]),N=OPEN.reduce((a,x)=>a+nDone(x),0),T=OPEN.reduce((a,x)=>a+x.lessons.length,0);
 return `<section class="hero" data-c="${c.id}"><div class="wrap"><div class="hv">${vid(v)}<div class="cap"><a class="btn" href="#${n===L?c.id:c.id+"-"+(k+1)}">${n===L?"Course আবার দেখো":n?"Lesson "+(k+1)+" চালিয়ে যাও":"Lesson 1 শুরু করো"}</a><p>${X(v.title)} <span>${X(v.time)}</span></p></div></div>
 <div class="hl"><a class="plate" href="#${c.id}">${box(2.9,5,1)}<div class="pl"><div><h1 tabindex="-1">${X(c.name)}</h1><p>${X(c.line)}</p></div>${chalk(c)}</div></a><div class="tks">${ticks(c)}</div><p class="cnt">Lesson শেষ <b>${N} / ${T}</b> ${tt.map(([x,n])=>`<span>${X(x.short||x.name)} trade <b>${n} / ${GOAL[x.id]}</b></span>`).join(" ")}</p></div></div></section>
 <section class="sec"><div class="wrap"><h2>বাকি ${OPEN.length-1}টা strategy</h2>${cards(OPEN.filter(x=>x!==c))}</div></section>
 <section class="sec dark"><div class="wrap"><h2>আমার হিসাব</h2><div class="acct"><div><p class="big">${N} <small>/ ${T} lesson শেষ</small></p><div class="slots" aria-hidden="true">${OPEN.flatMap(x=>x.lessons.map((_,i)=>isDone(x,i)?`<i class="done" data-c="${x.id}">✓</i>`:`<i data-c="${x.id}"></i>`)).join("")}</div>
 <p class="small" style="margin-top:12px">${where()}</p>${N?'<div id="rs"><button type="button" class="reset" data-reset="1">সব টিক মুছে আবার শুরু করো</button></div>':""}</div>
 <div>${tt.map(([x,n],i)=>`<p class="big"${i?' style="margin-top:22px"':""}>${n} <small>/ ${GOAL[x.id]} paper trade, ${X(x.short||x.name)}</small></p>${slots(x)}`).join("")}<p class="small" style="margin-top:12px">গোনা শুরু 28 Dec থেকে। Sahadev যে trade-ই নেয়, সেটা গোনায় থাকে, জিতুক বা হারুক। নিয়ম বদলালেও গোনা চলতে থাকে।</p></div></div></div></section>
 <section class="sec"><div class="wrap"><h2>শেষ তিন দিনের কথা</h2><ul class="dl">${[...D].reverse().slice(0,3).map(x=>dayRow(x)).join("")}</ul><p style="margin-top:20px"><a class="btn alt" href="#days">সব দিন দেখো</a></p></div></section>`}

const tagsOf=d=>C.filter(c=>CH[d].some(m=>(m.c||[]).includes(c.id)));
const dayRow=(x,f)=>`<li><a href="#day-${x.d}${f?"-"+f:""}"><div class="when"><b>${day(x.d)}</b><span>${wday(x.d)}</span></div><strong>${X(f&&x.courses?.[f]?.line||x.title)}</strong><span class="tags">${f?"":tagsOf(x.d).map(c=>`<span class="tag" data-c="${c.id}">${X(c.name)}</span>`).join("")}</span></a></li>`;
const tally=s=>[[s.right,"টা ঠিক"],[s.wrong,"টা ভুল"],[s.neither,"টা ঠিকও না ভুলও না"],[s.unknown,"টার ফল জানা নেই"],[s.open,"টা শেষ দেখায় খোলা"]].filter(x=>x[0]).map(x=>x.join("")).join(", ");

function head(c,tab){const s=ST[c.id],n=D.filter(x=>x.courses?.[c.id]).length;
 return `<section class="top"><div class="wrap"><a class="back" href="#courses">সব course</a><div class="plate wide">${box(9,9,1)}<div class="pl"><div><h1 tabindex="-1">${X(c.name)}</h1><p>${X(c.line)}</p></div>${chalk(c)}</div></div>
 <p class="warn">${c.paused?`<b>${X(c.paused)}</b> `:""}এখনও প্রমাণিত না। আগে বলা বা নেওয়া ${s.before}টার মধ্যে ${s.noentry}টায় entry-ই হয়নি, ${tally(s)}। ${X(c.statNote)}</p>
 <div class="tabs" role="navigation" aria-label="Course-এর ভাগ">${[["","Lesson"],["-rules","নিয়ম"],["-days","দিন ধরে ("+n+")"]].map(([k,t])=>`<a href="#${c.id+k}"${k===tab?' aria-current="page"':""}>${t}</a>`).join("")}</div></div></section>`}
function lessons(c){const k=nextL(c),all=nDone(c)===c.lessons.length;
 return head(c,"")+`<section><div class="wrap"><ul class="les">${c.lessons.map((l,i)=>`<li><a class="lrow" href="#${c.id}-${i+1}">${num(c,i,!all&&i===k)}<img src="videos/${l.videos[0].file}.webp" width="1280" height="720" alt="" loading="lazy"><div class="t"><h3>${i+1}. ${X(l.title)}</h3><p>${X(l.goal)}</p><p class="small">${l.videos.length}টা video, ${l.slides.length}টা slide, 1টা প্রশ্ন</p></div>${isDone(c,i)?'<span class="tag on">শেষ</span>':""}</a></li>`).join("")}</ul></div></section>
 ${(T=>T?`<section class="sec dark"><div class="wrap"><h2>নেওয়া trade-এর video</h2>${T}</div></section>`:"")(tvids(TR.filter(x=>x.course===c.id)))}
 <section class="sec"><div class="wrap"><h2>${X(c.full.title)}</h2><p class="lead">${X(c.full.time)} মিনিটের। Lesson-এ এটারই ছোট ছোট অংশ আছে।</p><div class="full">${vid(c.full)}</div><p class="small" style="margin-top:10px">${X(c.videoNote)}</p></div></section>`}
const Rs=r=>(r>0?"+":r<0?"−":"")+Math.abs(Math.round(r*10)/10)+"R";
/* নেওয়া trade-এর খাতা, trades.js থেকে */
const ledger=c=>{const t=TR.filter(x=>x.course===c.id);if(!t.length)return "";return `<section class="sec dark"><div class="wrap"><h2>নেওয়া trade: ${t.length} / ${GOAL[c.id]}</h2><p class="lead">সব মিলিয়ে প্রায় ${Rs(t.reduce((a,x)=>a+(x.r||0),0))}। 1R মানে entry থেকে প্রথম SL পর্যন্ত ঝুঁকি। এত কম trade-এ কিছু প্রমাণ হয় না।</p><ol class="rules">${t.map((x,i)=>`<li><b>${i+1}. ${dayOf(x.d)?`<a href="#day-${x.d}-${c.id}">${day(x.d)}</a>`:day(x.d)}, ${X(x.side)}</b><span>${x.res==="mid"&&x.r>0?"লাভে বন্ধ, ":""}${X(RES[x.res]||"এখনও খোলা")}${x.r==null?"":", "+(x.est?"আন্দাজে ":"")+Rs(x.r)}। ${X(x.rules)}।<br><span class="small">${X(x.told)}</span>${x.video?tvid(x.video):""}</span></li>`).join("")}</ol></div></section>`};
const rules=c=>head(c,"-rules")+ledger(c)+`<section class="sec"><div class="wrap"><h2>${c.rules.length}টা ${c.rulesOk?"":"প্রস্তাবিত "}নিয়ম</h2><p class="lead">${X(c.rulesNote)}</p><ol class="rules">${c.rules.map(([h,t],i)=>`<li><b>${i+1}. ${X(h)}</b><span>${X(t)}</span></li>`).join("")}</ol>
 <div class="pair"><div><h3>${X(c.oldRule.title)}</h3>${c.oldRule.text.map(t=>`<p>${X(t)}</p>`).join("")}</div><div><h3>এখনও খোলা</h3><ul>${c.open.map(t=>`<li>${X(t)}</li>`).join("")}</ul></div></div></div></section>`;

let newest=false;
function timeline(c){const L=D.filter(x=>x.courses?.[c.id]);if(newest)L.reverse();
 const end=`<li class="next"><div class="when"><b>পরের দিন</b></div><p>পরের আলোচনা এখানে, আগেরটার ঠিক ${newest?"উপরে":"নিচে"} বসবে।</p></li>`;
 return head(c,"-days")+`<section class="sec"><div class="wrap"><h2>${L.length} দিনে কী কী হলো</h2><p class="lead">প্রতিটা দিনে এক লাইন, chart আর ফল। "পুরো কথা" চাপলে সেদিনের ${X(c.name)}-এর আলোচনা খুলবে।</p><button type="button" class="ord" data-ord="1">${newest?"পুরনো দিন আগে দেখাও":"নতুন দিন আগে দেখাও"}</button>
 <ol class="tl">${newest?end:""}${L.map(x=>{const e=x.courses[c.id],n=CH[x.d].filter(m=>(m.c||[]).includes(c.id)).length;return `<li><div class="when"><b>${day(x.d)}</b><span>${wday(x.d)}</span><br><span class="st ${e.res}" style="color:inherit">${RES[e.res]}</span></div>
 <div><h3>${X(e.line)}</h3><dl><div><dt>ভেবেছিলাম</dt><dd>${X(e.thought)}</dd></div><div><dt>হলো</dt><dd>${X(e.result)}</dd></div><div><dt>শেখা</dt><dd>${X(e.learn)}</dd></div></dl><a class="open" href="#day-${x.d}-${c.id}">পুরো কথা দেখো (${n}টা message)</a></div>
 <figure class="shotc">${thumb(...e.imgs[0])}<figcaption>${X(e.imgs[0][1])}</figcaption></figure></li>`}).join("")}${newest?"":end}</ol></div></section>`}

function days(f){const by={};D.forEach(x=>(by[x.d.slice(0,7)]??=[]).push(x));const has=x=>!f||!!x.courses?.[f],c=course(f);
 return `<section class="top"><div class="wrap"><h1 tabindex="-1">দিন ধরে</h1><p class="lead">তারিখ চাপলে সেদিনের ${c?X(c.name)+"-এর আলোচনা":"সব আলোচনা"} খুলবে।</p>
 <div class="filt" role="navigation" aria-label="কোন strategy-র দিন দেখব"><a href="#days"${f?"":' aria-current="page"'}>সব</a>${OPEN.map(o=>`<a data-c="${o.id}" href="#days-${o.id}"${o.id===f?' aria-current="page"':""}>${X(o.name)}</a>`).join("")}</div>
 ${Object.keys(by).sort().reverse().map(k=>{const[y,m]=k.split("-").map(Number),w=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();
 return `<div class="month"><h2>${MON[m-1]} ${y}</h2><ul style="margin-top:10px">${WD.map(w=>`<li>${w}</li>`).join("")}${"<li></li>".repeat(w)}${Array.from({length:n},(_,i)=>{const d=k+"-"+String(i+1).padStart(2,"0"),x=dayOf(d);return `<li>${x?`<a href="#day-${d}${f&&has(x)?"-"+f:""}"${has(x)?' class="s"':""} aria-label="${X(day(d)+": "+x.title)}">${i+1}</a>`:`<span>${i+1}</span>`}</li>`}).join("")}</ul>${f?`<p class="key small"><span class="s">${X(c.name)} নিয়ে কথা হয়েছে</span><span>অন্য কথা হয়েছে</span></p>`:""}</div>`}).join("")}
 <ul class="dl">${[...D].reverse().filter(has).map(x=>dayRow(x,f)).join("")}</ul></div></section><div class="sec"></div>`}

const inl=s=>X(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1");
function md(t){let h="",l="";const end=()=>{if(l)h+=`</${l}>`;l=""};
 for(const s of t.split("\n")){const u=/^\s*[-*] (.*)/.exec(s),o=/^\s*(\d+)\. (.*)/.exec(s);
  if(u){if(l!=="ul"){end();h+="<ul>";l="ul"}h+=`<li>${inl(u[1])}</li>`}else if(o){if(l!=="ol"){end();h+="<ol>";l="ol"}h+=`<li value="${o[1]}">${inl(o[2])}</li>`}else if(s.trim()){end();h+=`<p>${inl(s)}</p>`}}
 end();return h}
function oneDay(d,f){const x=dayOf(d),i=D.indexOf(x),T=tagsOf(d),M=CH[d].filter(m=>!f||(m.c||[]).includes(f)),e=f&&x.courses?.[f];
 const near=n=>{for(let j=i+n;D[j];j+=n)if(!f||tagsOf(D[j].d).some(c=>c.id===f))return D[j]},p=near(-1),q=near(1),to=y=>`#day-${y.d}${f?"-"+f:""}`;
 return `<section class="top"><div class="wrap"><a class="back" href="#${f&&course(f).status==="open"?f+"-days":"days"}">${f&&course(f).status==="open"?X(course(f).name)+"-এর সব দিন":"সব দিন"}</a><h1 tabindex="-1">${day(d)}, ${wday(d)}</h1><p class="lead">${X(e?e.line:x.title)}</p>
 ${!f&&x.note?`<p class="warn">${X(x.note)}</p>`:""}
 ${T.length?`<div class="filt" role="navigation" aria-label="কোন কথা দেখব"><a href="#day-${d}"${f?"":' aria-current="page"'}>সেদিনের সব (${CH[d].length})</a>${T.map(c=>`<a data-c="${c.id}" href="#day-${d}-${c.id}"${f===c.id?' aria-current="page"':""}>${X(c.name)} (${CH[d].filter(m=>(m.c||[]).includes(c.id)).length})</a>`).join("")}</div>`:""}
 <p class="small" style="margin-top:14px">${d==="2026-12-25"?"রাতের call-এর লেখা রূপ, ইংরেজি অংশ যেমন ছিল তেমন। কিছু শব্দ শুনতে ভুল হতে পারে।":"তখন যেমন লেখা হয়েছিল তেমনই। টাকার অঙ্ক আর trading-এর বাইরের কথা বাদ।"}</p>
 ${tvids(TR.filter(y=>y.d===d&&(!f||y.course===f)))}
 <div class="chat">${M.map(m=>`<article class="m ${m.w==="n"?"nt":m.w}"><h3>${{u:"Sahadev",c:"Claude",n:"টীকা"}[m.w]}, ${clock(m.t)}</h3>${m.x?md(m.x):"<p>(শুধু chart পাঠিয়েছে)</p>"}${(m.i||[]).map(g=>thumb(g,(m.w==="u"?"Sahadev-এর পাঠানো chart, ":"Claude-এর দাগ দেওয়া chart, ")+day(d))).join("")}</article>`).join("")}</div>
 <div class="pn"><span>${p?`<a href="${to(p)}">আগের দিন: ${day(p.d)}</a>`:""}</span><span>${q?`<a href="${to(q)}">পরের দিন: ${day(q.d)}</a>`:""}</span></div></div></section><div class="sec"></div>`}

/* slide-এর আঁকা ছবি। Candle আঁকা হয় না, সেগুলো সব আসল chart। */
const FIG={
 stops:(c,g)=>{const b=`<div>${`<b>${X(g.who)}</b>`.repeat(5)}</div>`,n=`<span>${X(g.note)}</span>`,l=`<span>${X(g.level)}</span>`;return `<div class="fstop">${g.above?b+n+"<hr>"+l:l+"<hr>"+n+b}</div>`},
 rows:(c,g)=>`<div class="fcl${g.rows.some(r=>!/^\d/.test(r[0]))?" sm":""}">${g.rows.map(([a,b],i)=>`<div><b${i===(g.hot??0)?' class="y"':""}>${X(a)}</b><span>${X(b)}</span></div>`).join("")}</div>`,
 dist:(c,g)=>`<div class="fdist">${[g.far,g.near].map(([a,b,w],i)=>`<div${i?' class="y"':""}>${X(a)}<b> ${X(b)}</b><i style="width:${w}%"></i></div>`).join("")}<small>${X(g.note)}</small></div>`,
 ratio:(c,g)=>{const k=a=>a[0].startsWith("SL")?"":' class="t"';return `<div class="frat" style="grid-template-rows:${g.up[2]}fr ${g.down[2]}fr"><i${k(g.up)}></i><div><b>${X(g.up[0])}</b>${X(g.up[1])}</div><i${k(g.down)}></i><div><span>${X(g.mid)}</span><b>${X(g.down[0])}</b>${X(g.down[1])}</div></div>`},
 box:(c,g)=>`<div class="fbox"><b>${X(g.top)}</b><span>${X(g.mid)}</span><b>${X(g.low)}</b></div>`,
 ten:()=>`<div class="ften"><div>${"<i>-1</i>".repeat(6)}</div><span>6টা ভুল: 6 ভাগ গেল</span><div>${'<i class="w">+2</i>'.repeat(4)}</div><span>4টা ঠিক: 8 ভাগ এল</span><b>মোট +2 ভাগ</b></div>`,
 say:(c,g)=>`<p class="fskip">${X(g.a)} <span>${X(g.b)}</span></p>`,
 stats:c=>{const s=ST[c.id],n=TR.filter(x=>x.course===c.id).length;return `<div class="fst"><div><b>${s.right} / ${s.before}</b><span>আগে বলা বা নেওয়া plan আর trade-এ ঠিক। ${s.noentry}টায় entry হয়নি${tally({...s,right:0})?", "+tally({...s,right:0}):""}।</span></div><div><b>${n}${GOAL[c.id]?" / "+GOAL[c.id]:""}</b><span>paper trade নেওয়া হয়েছে${GOAL[c.id]?"":"। এখন গোনা শুধু Sweep আর Retest-এ।"}</span></div></div>`}};
const fig=(c,g)=>FIG[g.f||g](c,g);

function lesson(c,i){const l=c.lessons[i];
 return `<section class="top"><div class="wrap"><a class="back" href="#${c.id}">${X(c.name)} course</a><div class="plate wide">${box(9,9,1)}<div class="pl"><div><h1 tabindex="-1">${X(l.title)}</h1><p>${X(l.goal)}</p></div>${chalk(c)}</div></div>
 <nav class="tks row" id="side" aria-label="এই course-এর lesson"></nav>
 <div class="two"><div class="vids"><h2 class="vh">Video</h2>${l.videos.map(v=>`<div>${vid(v)}<h3>${X(v.title)} <span>${X(v.time)}</span></h3></div>`).join("")}<p class="small">${X(c.videoNote)}</p></div>
 <div class="dk"><h2 class="vh">Slide</h2><div class="deck" id="deck" tabindex="0" role="region" aria-label="Slide">${l.slides.map(s=>`<div class="slide">${s.img?`<div class="pic"><button type="button" data-img="${X(s.img)}" data-cap="${X(s.cap)}" aria-label="${X("বড় করে দেখো: "+s.cap)}"><img src="images/${X(s.img)}" alt="${X(s.cap)}" width="${DM[s.img][0]}" height="${DM[s.img][1]}"></button></div>`:`<div class="fig">${fig(c,s.fig)}</div>`}<div class="stxt"><h3>${X(s.h)}</h3><p>${X(s.p)}</p>${s.cap?`<p class="small">${X(s.cap)}</p>`:""}</div></div>`).join("")}</div>
 <div class="dctl"><button type="button" id="sp">আগেরটা</button><span id="sn" aria-live="polite"></span><button type="button" id="sx">পরেরটা</button><span class="small">ছবিতে চাপলে বড় হয়</span></div></div></div></div></section>
 <section class="sec dark"><div class="wrap"><div class="ask${l.ask.img?" pic2":""}"><div><h2 class="vh">প্রশ্ন</h2><p class="q">${X(l.ask.q)}</p>${l.ask.note?`<p class="small">${X(l.ask.note)}</p>`:""}
 <div class="opts" id="opts">${l.ask.options.map((o,k)=>`<button type="button" data-o="${k}"><i aria-hidden="true">${k+1}</i><span>${X(o.t)}</span></button>`).join("")}</div><div id="why" aria-live="polite"></div></div>
 ${l.ask.img?`<figure class="shot"><button type="button" data-img="${X(l.ask.img)}" data-cap="${X(l.ask.cap)}" aria-label="${X("বড় করে দেখো: "+l.ask.cap)}"><img src="images/${X(l.ask.img)}" alt="${X(l.ask.cap)}" width="${DM[l.ask.img][0]}" height="${DM[l.ask.img][1]}"></button><figcaption>${X(l.ask.cap)}</figcaption></figure>`:""}</div>
 <div class="move" id="move"></div></div></section>`}
function lessonState(c,i){const l=c.lessons[i],a=R[c.id+"-"+(i+1)]?.ans,o=l.ask.options[a],N=c.lessons.length,ok=isDone(c,i),after=OPEN[OPEN.indexOf(c)+1];
 $("opts").querySelectorAll("button").forEach((b,k)=>{const on=k===a;b.className=on?(o.ok?"yes":"no"):"";b.setAttribute("aria-pressed",on);b.firstChild.textContent=on?(o.ok?"✓":"✕"):k+1});
 $("why").innerHTML=o?`<div class="why ${o.ok?"g":"r"}"><b>${o.ok?"ঠিক উত্তর, lesson শেষ":"এটা না, আবার ভাবো"}</b>${X(o.why)}${o.ok&&l.ask.after?`<figure class="shot">${thumb(l.ask.after,l.ask.afterCap)}<figcaption>${X(l.ask.afterCap)}</figcaption></figure>`:""}</div>`:"";
 $("move").innerHTML=(i<N-1?`<a class="btn${ok?"":" alt"}" href="#${c.id}-${i+2}">পরের lesson: ${X(c.lessons[i+1].title)}</a>`:`<a class="btn${ok?"":" alt"}" href="#${c.id}-days">দিন ধরে দেখো</a>${ok&&after?`<a class="btn alt" href="#${after.id}">পরের course: ${X(after.name)}</a>`:""}`)+(ok?"":'<span class="small">ঠিক উত্তর দিলে lesson-এ টিক পড়বে।</span>');
 $("side").innerHTML=ticks(c,i,true)}
function wire(c,i){const k=$("deck"),n=k.children.length;let at=0;
 const show=()=>{$("sn").textContent=(at+1)+" / "+n;$("sp").disabled=at===0;$("sx").disabled=at===n-1;[...k.children].forEach((s,j)=>s.inert=j!==at)};
 const go=j=>{at=Math.max(0,Math.min(n-1,j));k.scrollTo({left:at*k.clientWidth});show()};
 $("sp").onclick=()=>go(at-1);$("sx").onclick=()=>go(at+1);
 k.onkeydown=e=>{if(e.key==="ArrowRight"){e.preventDefault();go(at+1)}if(e.key==="ArrowLeft"){e.preventDefault();go(at-1)}};
 let t;k.onscroll=()=>{clearTimeout(t);t=setTimeout(()=>{const j=Math.round(k.scrollLeft/(k.clientWidth||1));if(j!==at){at=j;show()}},120)};
 show();lessonState(c,i);
 $("opts").onclick=e=>{const b=e.target.closest("[data-o]");if(!b)return;const id=c.id+"-"+(i+1),v=+b.dataset.o;put(id,{ans:v,...(c.lessons[i].ask.options[v].ok?{done:true}:{})});lessonState(c,i)};
 $("main").querySelectorAll("video").forEach((v,_,all)=>v.addEventListener("play",()=>all.forEach(o=>o!==v&&o.pause())))}

let cur=null,now=null;
function refresh(){if(!now)return;if(now==="plain"){const h=location.hash.slice(1);if($("box").open||(h&&h!=="home"&&h!=="courses"&&!C.some(c=>c.id===h))||[...document.querySelectorAll("video")].some(v=>!v.paused))return;const y=scrollY;route(true);scrollTo(0,y)}else now()}
function route(first){const h=location.hash.slice(1),m=/^day-(\d{4}-\d\d-\d\d)(?:-(.+))?$/.exec(h),q=/^days(?:-(.+))?$/.exec(h);let html,then,nav="",t="",cc="";
 if(m&&dayOf(m[1])){const f=course(m[2])?.id;html=oneDay(m[1],f);cc=f;nav=f?"courses":"days";t=day(m[1])}
 else if(q){html=days(OPEN.find(c=>c.id===q[1])?.id);nav="days";t="দিন ধরে";cc=OPEN.find(c=>c.id===q[1])?.id}
 else if(h==="courses"){html=list();nav="courses";t="সব course"}
 else{const p=/^(.*?)(-rules|-days|-(\d+))?$/.exec(h),c=C.find(x=>x.id===h&&x.status==="open")||C.find(x=>x.id===p[1]&&x.status==="open");
  if(c){nav="courses";t=c.name;cc=c.id;const i=+p[3]-1;if(p[2]==="-rules")html=rules(c);else if(p[2]==="-days")html=timeline(c);else if(c.lessons[i]){html=lesson(c,i);t=c.lessons[i].title;cur=[c,i];then=()=>wire(c,i)}else html=lessons(c)}
  else html=home()}
 $("main").innerHTML=html;$("main").dataset.c=cc||"sweep";document.title=t?t+" | Trading শেখা":"Trading শেখা";
 document.querySelectorAll("[data-nav]").forEach(a=>a.dataset.nav===nav?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 now=then?null:"plain";if(then){then();now=()=>lessonState(...cur)}if(!first){scrollTo(0,0);$("main").querySelector("h1")?.focus({preventScroll:true})}}
addEventListener("hashchange",()=>{if(location.hash==="#main")return;$("box").close();route()});
$("main").addEventListener("click",e=>{
 const g=e.target.closest("[data-img]");if(g){$("big").src="images/"+g.dataset.img;$("big").alt=$("cap").textContent=g.dataset.cap;zoom(false);$("box").showModal();return}
 if(e.target.closest("[data-ord]")){newest=!newest;const y=scrollY;route(true);scrollTo(0,y);$("main").querySelector("[data-ord]").focus({preventScroll:true});return}
 const r=e.target.closest("[data-reset]");if(r){if(r.dataset.reset==="1"){$("rs").innerHTML='<button type="button" class="reset" data-reset="2">হ্যাঁ, টিক মুছে দাও</button><button type="button" class="reset" data-reset="0">থাক</button>';$("rs").firstChild.focus();return}
  if(r.dataset.reset==="2"){for(const id in R)put(id,{done:false,ans:null})}const y=scrollY;route(true);scrollTo(0,y)}});
const zoom=on=>{$("view").classList.toggle("big1",on);$("zoom").textContent=on?"পুরো ছবি":"আরও বড়"};
$("zoom").onclick=$("big").onclick=()=>zoom(!$("view").classList.contains("big1"));$("shut").onclick=()=>$("box").close();
route(true);connect();
}
