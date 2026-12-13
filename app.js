function render(V){
const W=['일','월','화','수','목','금','토'];
const won=v=>Math.round(v).toLocaleString('ko-KR');
const man=v=>(v<0?'-':'')+Math.abs(Math.round(v)).toLocaleString('ko-KR')+'원';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I={
  ref:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 16V9M12 16V5M17 16v-3"/>',
  won:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  tick:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'
};
const G={
 '술':{bg:'#FDE3E0',c:'#E0473C',ic:'<path d="M8 22h8M12 15v7M5 3h14l-1 7a6 6 0 0 1-12 0z"/>'},
 '유흥':{bg:'#FDEBDD',c:'#C9661C',ic:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>'},
 '식비':{bg:'#E1EAFC',c:'#2F5FD0',ic:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>'},
 '쇼핑':{bg:'#ECE8F8',c:'#6E5BB0',ic:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'},
 '미분류':{bg:'#FDE8DA',c:'#B2643F',ic:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'},
 '필수':{bg:'#E3F3EC',c:'#2E8A62',ic:'<path d="M3 9.5 12 3l9 6.5V21H3z"/><path d="M9 21v-7h6v7"/>'},
 'AI구독':{bg:'#ECE8F8',c:'#6E5BB0',ic:'<path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4z"/>'},
 '기타구독':{bg:'#ECE8F8',c:'#6E5BB0',ic:I.ref},
 '구독':{bg:'#ECE8F8',c:'#6E5BB0',ic:I.ref},
 '고정비':{bg:'#E3F3EC',c:'#2E8A62',ic:'<path d="M3 9.5 12 3l9 6.5V21H3z"/><path d="M9 21v-7h6v7"/>'},
 '카페':{bg:'#F3EBDF',c:'#8A5A2B',ic:'<path d="M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>'},
 '교통비':{bg:'#E3F3EC',c:'#2E8A62',ic:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21l-2-3M16 21l2-3M8 15h.01M16 15h.01"/>'},
 '의료비':{bg:'#FDE3E0',c:'#E0473C',ic:'<path d="M12 5v14M5 12h14"/><rect x="3" y="3" width="18" height="18" rx="4"/>'},
 '생활비':{bg:'#E1EAFC',c:'#2F5FD0',ic:'<path d="M3 9.5 12 3l9 6.5V21H3z"/><path d="M9 21v-7h6v7"/>'},
 '문화/생활':{bg:'#FDEBDD',c:'#C9661C',ic:'<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>'}
};
const gOf=g=>G[g]||G['미분류'];
const svg=(p,st)=>`<svg class="i" viewBox="0 0 24 24"${st?` style="${st}"`:''}>${p}</svg>`;
const CVS=/^(CU|GS25|씨유|세븐일레븐|이마트24|미니스톱)/i;
const subLabel=(g,sub,memo)=>(g==='술'||g==='유흥')&&CVS.test(String(memo||'').trim())?'편의점':(sub||'');
const cleanMemo=s=>String(s||'').replace(/\((문자 잘림[^)]*|해외 원화결제)\)/g,'').trim();
const isoD0=(y,m,d)=>new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10);
const isoD=(y,m,d)=>{const t=new Date(Date.UTC(y,m-1,1));const yy=t.getUTCFullYear(),mm=t.getUTCMonth()+1,last=new Date(Date.UTC(yy,mm,0)).getUTCDate();return isoD0(yy,mm,Math.min(d,last));};
const addD=(s,n)=>{const t=new Date(s+'T00:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10);};
const mdOf=s=>Number(s.slice(5,7))+'/'+Number(s.slice(8));

const T=V.d, perDay=V.per_day||0, todayLeft=perDay-V.today_spent;
const billsAll=(V.bills||(V.cards||[]).map(c=>({name:c.name,md:c.due,dday:c.dday,amount:c.amount,due:''})));
const bills=billsAll.filter(b=>b.amount>0);
const ym0=V.today.slice(0,7);
const ymAdd=(ym,n)=>{const a=ym.split('-').map(Number);const d=new Date(Date.UTC(a[0],a[1]-1+n,1));return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0');};

/* ───── 홈 ───── */
let h=`<div class="hd2 o1"><div>
  <button type="button" class="today sync" onclick="window.gSync&&gSync(this)">${svg(I.ref)}<span>${V.m}월 ${V.d}일 ${W[V.dow]}요일 · ${esc(V.at)} 기준</span><em>동기화</em></button>
  <h1><span>${V.m}월</span> 가계부</h1></div>
</div>`;
const bud=V.budget||0, bm=Math.round(bud/1e4), F=V.free;
const payIso=V.end?addD(V.end,1):'';
let dueTxt='';
if(bills.length){const first=bills.slice().sort((a,b)=>a.dday-b.dday)[0];const same=bills.filter(b=>b.md===first.md);
  dueTxt=`<div class="cl ov"><span>${esc(first.md)} 낼 카드값<small>${same.map(b=>esc(b.name.replace('카드',''))+' '+won(b.amount)+'원').join(' · ')}</small></span><b class="num">${man(same.reduce((s,b)=>s+b.amount,0))}</b></div>`;}
h+=`<div class="wallet o2"><div class="card${bud<0?' ov':''}"><div class="k">${bud<0?'이미 넘은 돈':`${payIso?mdOf(payIso)+' ':''}월급날까지 쓸 돈`}</div><div class="v num">${won(Math.abs(bud))}<small>원</small></div>
  <div class="ft"><b class="num">${bud<0?'통장 돈이 모자라':`하루 ${won(perDay)}원 · ${V.days_left}일`}</b></div></div>${dueTxt}
  ${F?`<div class="src num">${esc(F.acct)} ${man(F.bal)} − 낼 카드값 ${man(F.bills)}${F.fixed?` − 통장 예정 ${man(F.fixed)}`:''}</div>`:''}</div>`;
if(V.next.length){
  h+=`<div class="sec o6"><div class="glass gcard"><h2>다음 나갈 돈</h2><div class="tix">`+V.next.map(n=>{const dw=W[new Date(n.date+'T00:00:00Z').getUTCDay()];
    return `<div><div class="top2"><div class="d">${esc(n.md)} ${dw}</div><span class="dd">${n.dday===0?'오늘':n.dday===1?'내일':'D-'+n.dday}</span></div><div class="n">${esc(n.name)}</div><div class="a num">${won(n.amount)}</div></div>`;}).join('')+`</div></div></div>`;
}

/* 오늘 쓴 내역 */
const tl=(V.items[T]||[]).map((r,i)=>[r,i]).sort((a,b)=>{const x=a[0][5]||'',y=b[0][5]||'';return x&&y?(x<y?1:x>y?-1:0):x?-1:y?1:b[1]-a[1];}).map(e=>e[0]);
const tTot=tl.reduce((s,r)=>s+r[4],0),tLeft=perDay-tTot,tPct=perDay>0?Math.min(tTot/perDay*100,100):0;
const R=`<div class="sec o4"><div class="glass gcard"><div class="th"><h2>오늘 쓴 내역</h2><b class="num">${tl.length?won(tTot)+'원':''}</b></div>
  ${perDay>0?`<div class="tbar"><i style="width:${tPct}%" class="${tLeft<0?'ov':''}"></i></div><div class="tsub num">${tLeft>=0?`하루 ${won(perDay)}원 중 ${won(tLeft)}원 남음`:`하루 ${won(perDay)}원보다 ${won(-tLeft)}원 더 씀`}</div>`:''}
  ${tl.length?`<ul class="tdl">${tl.map(r=>{const g=gOf(r[1]);return `<li><div class="ic">${svg(g.ic)}</div><div class="t"><b>${esc(cleanMemo(r[0])||'(이름 없음)')}</b><small>${r[5]?`<em class="num">${esc(r[5])}</em> · `:''}${esc(r[1])}${r[3]?' · '+esc(r[3]):''}</small></div><div class="a num">${won(r[4])}</div></li>`;}).join('')}</ul>`:`<div class="calmsg">오늘은 아직 쓴 돈이 없어요</div>`}</div></div>`;

/* ───── 달력 (달 넘기기) ───── */
const M0={ym:ym0,y:V.y,m:V.m,nDays:V.nDays,lead:V.lead,daily:V.daily,items:V.items,plans:V.plans,month_spent:V.month_spent,income:V.income||0,payday:V.payday,cur:true};
const MC={};MC[ym0]=M0;let CM=M0;
const vc=`<div class="sec o1"><div class="calnav glass"><button type="button" id="cprev" aria-label="이전 달"><svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M15 5l-7 7 7 7"/></svg></button><span id="ctitle"></span><button type="button" id="cnext" aria-label="다음 달"><svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px"><path d="M9 5l7 7-7 7"/></svg></button></div>
  <div class="tot2"><div><small>수입</small><b class="in num" id="cin"></b></div><div><small>지출</small><b class="num" id="cout"></b></div></div>
  <div class="calw"><div class="cal big" id="cal"></div></div><div class="calmsg" id="cmsg"></div></div>`;

/* ───── 통계 ───── */
const vs=`<div class="sec o1" id="sttv"></div>`;

/* ───── 자산 ───── */
const BK=V.book&&!V.book.err?V.book:null;
const EXB=(BK&&BK.ex&&!BK.ex.err)?BK.ex.bs||[]:[];
const have=(BK?BK.accts:[]).map(a=>[a.name,a.bal,'문자로 자동']);
if(V.shin)have.push(['신한 월급통장',V.shin.bal,`직접 입력 · ${md2(V.shin.at)}`]);else have.push(['신한 월급통장',null,'아직 입력 안 함']);
EXB.filter(r=>r[0]==='자산').forEach(r=>have.push([r[1],r[2],'']));
function md2(s){return String(s||'').slice(5,10).replace('-','/').replace(/^0/,'');}
const hv=have.reduce((s,r)=>s+(r[1]||0),0),known=have.some(r=>r[1]!=null);
const billSum=bills.reduce((s,b)=>s+b.amount,0);
const byCard={};bills.forEach(b=>{const k=b.name.replace('카드','');byCard[k]=(byCard[k]||0)+b.amount;});
const owe=Object.keys(byCard).map(k=>[k,byCard[k],'']).concat(EXB.filter(r=>r[0]==='부채').map(r=>[r[1],r[2],'']));
const ow=owe.reduce((s,r)=>s+(r[1]||0),0);
const net=hv-ow;
const big=v=>`${v<0?'-':''}${won(Math.abs(v))}<i>원</i>`;
/* 자산 변화: 이 폰에 달마다 하나씩 기록해 둠 (지난달 기록은 오늘부터 쌓임) */
let SN={};try{SN=JSON.parse(localStorage.getItem('gb_net')||'{}')||{};}catch(e){SN={};}
if(have.some(r=>r[1]!=null)){SN[ym0]=net;try{localStorage.setItem('gb_net',JSON.stringify(SN));}catch(e){}}
function chartSvg(n){
  if(Object.keys(SN).filter(k=>SN[k]!=null).length<2)return '<div class="calmsg" style="padding:44px 12px">기록을 쌓는 중이에요. 달마다 한 번씩 쌓여서 두 달째부터 그래프가 보여요</div>';
  if(!n){const ks=Object.keys(SN).sort();const first=ks.length?ks[0]:ym0;let c=1;while(ymAdd(first,c-1)<ym0&&c<24)c++;n=Math.max(6,c);}
  const mons=[];for(let i=n-1;i>=0;i--)mons.push(ymAdd(ym0,-i));
  const have2=mons.map(m=>SN[m]).filter(v=>v!=null);
  const lo=Math.min(...have2,0),hi=Math.max(...have2,1),sy=v=>100-((v-lo)/((hi-lo)||1))*60;
  const px=i=>26+i*(248/Math.max(n-1,1));
  let pts=[],g='';
  mons.forEach((m,i)=>{const v=SN[m];if(v==null)g+=`<circle cx="${px(i)}" cy="92" r="4" fill="none" stroke="rgba(255,255,255,.4)"/>`;else pts.push(`${px(i)},${sy(v)}`);});
  if(pts.length>1)g+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#4c8bff" stroke-width="2.5"/>`;
  mons.forEach((m,i)=>{const v=SN[m];if(v!=null)g+=`<circle cx="${px(i)}" cy="${sy(v)}" r="${i===n-1?7:4}" fill="#4c8bff"/>`;});
  const lastY=sy(net),tx0=Math.min(px(n-1)-64,172),ty=Math.max(lastY-44,2);
  const tip=`<line x1="${px(n-1)}" y1="${ty+26}" x2="${px(n-1)}" y2="${lastY-7}" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 3"/><rect x="${tx0}" y="${ty}" width="128" height="26" rx="13" fill="rgba(255,255,255,.92)"/><text x="${tx0+64}" y="${ty+18}" text-anchor="middle" font-size="12" font-weight="700" fill="#111">${Number(ym0.slice(5))}월 · ${man(net)}</text>`;
  const step=n>12?Math.ceil(n/6):1;
  const labs=mons.map((m,i)=>(i%step===0||i===n-1)?`<text x="${px(i)}" y="118" text-anchor="middle" font-size="11" fill="#9b9ba5">${Number(m.slice(5))}월</text>`:'').join('');
  return `<svg viewBox="0 0 300 124" width="100%" role="img" aria-label="자산 변화 그래프">${g}${tip}${labs}</svg>`;
}
const rec=V.recur||[];
const va=`<div class="as"><small>순자산 (가진 것 − 갚을 것)</small><b class="num${known?'':' unk'}">${known?big(net):'알 수 없어요'}</b>${known?'':'<span class="asn">통장 잔액을 아직 몰라서 계산하지 않아요. iM 문자가 한 통 오면 채워져요</span>'}</div>
  <div class="two2"><div class="glass pos"><small>가진 것</small><b class="num">${known?man(hv):'—'}</b>${have.map(r=>`<em>${esc(r[0].replace(' 월급통장','').replace('생활비통장','생활비').replace('통장',''))} ${r[1]==null?'—':man(r[1])}${/^문자/.test(r[2])?' (자동)':/^직접/.test(r[2])?' (직접)':''}</em>`).join('')}</div>
  <div class="glass neg"><small>갚을 것</small><b class="num">${man(ow)}</b>${owe.map(r=>`<em>${esc(r[0])} ${man(r[1])}</em>`).join('')}</div></div>
  <div class="chh"><h3>자산 변화</h3><div class="seg" id="rseg"><button type="button" data-r="6" class="on">6개월</button><button type="button" data-r="12">1년</button><button type="button" data-r="0">전체</button></div></div>
  <div class="glass chart2"><div id="chartbox"></div></div>
  <details class="glass rep"><summary><div class="ri">반복</div><div><b>반복 이체</b><small>진행 중 ${rec.length}건${rec.length?' · '+rec.slice(0,3).map(r=>esc(r.name)).join(', '):''}</small></div></summary>
    <div class="reclist">${rec.map(r=>`<div class="fld"><span>${esc(r.name)}<div class="mini">${esc(r.freq)} ${r.day}일${r.card?' · '+esc(r.card):''} · ${esc(r.kind)}</div></span><b class="num">${won(r.amount)}원</b></div>`).join('')||'<div class="calmsg">등록된 게 없어요</div>'}</div></details>
  <section class="bl7" id="bl7"></section>
  <button type="button" class="btn g" id="shin-add">신한통장 입출금 추가</button><button type="button" class="btn" id="shin-fix">신한통장 잔액 고치기</button>`;

/* ───── 화면 조립 ───── */
const VIEWS=[['main','홈'],['cal','달력'],['stat','통계'],['asset','자산']];
let VW='main';try{VW=localStorage.getItem('gagyebu_view')||'main';}catch(e){}
if(!VIEWS.some(x=>x[0]===VW))VW='main';
const vw=id=>`view v${id}${VW===id?'':' off'}`;
document.getElementById('app').innerHTML=`<div class="${vw('main')}"><div class="colL">${h}</div><div class="colR">${R}</div></div>`
  +`<div class="${vw('cal')}"><div class="colL">${vc}</div></div>`
  +`<div class="${vw('stat')}"><div class="colL">${vs}</div></div>`
  +`<div class="${vw('asset')}"><div class="colL">${va}</div></div>`;
let nav=document.getElementById('vnav');if(nav)nav.remove();
nav=document.createElement('nav');nav.id='vnav';nav.className='vnav';
nav.innerHTML=VIEWS.map(x=>`<button type="button" data-v="${x[0]}"${VW===x[0]?' class="on"':''}>${x[1]}</button>`).join('');
document.body.appendChild(nav);
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;
  nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  VIEWS.forEach(x=>document.querySelector('.v'+x[0]).classList.toggle('off',x[0]!==v));
  try{localStorage.setItem('gagyebu_view',v);}catch(e){}
  window.scrollTo(0,0);fitL();});
function fitL(){document.querySelectorAll('.colL').forEach(c=>{c.style.top=innerWidth<960?'':Math.min(12,innerHeight-c.offsetHeight-12)+'px';});}
fitL();window.onresize=fitL;
if(!window.__gsc){window.__gsc=1;let ly=0;addEventListener('scroll',()=>{const n=document.getElementById('vnav');if(!n)return;const y=scrollY;if(Math.abs(y-ly)<8)return;n.classList.toggle('hid',y>ly&&y>80);ly=y;},{passive:true});}

/* ───── 달력 그리기 ───── */
const fmt=v=>v>=10000?(Math.round(v/1000)/10)+'만':won(v);
const lv=v=>!v?'':v<30000?'l1':v<100000?'l2':v<200000?'l3':'l4';
function drawCal(M){
  CM=M;
  document.getElementById('ctitle').textContent=`${M.y}년 ${M.m}월`;
  document.getElementById('cin').textContent=won(M.income||0)+'원';
  document.getElementById('cout').textContent=won(M.month_spent||0)+'원';
  let ch=W.map((w,i)=>`<div class="w${i==0?' su':i==6?' sa':''}">${w}</div>`).join('');
  for(let i=0;i<M.lead;i++)ch+='<div class="c x"></div>';
  for(let d=1;d<=M.nDays;d++){const v=M.daily[d-1]||0;const c=['c',lv(v)];let lab=v?won(v):'';
    const pl=(M.plans&&M.plans[d])||[];
    if((M.cur&&d>T)||M.ym>ym0)c.push('f');
    if(M.cur&&!v&&d<T)c.push('past0');
    if(M.cur&&d===T)c.push('today');
    if(!v&&pl.length){c.push('sub');lab=won(pl.reduce((s,p)=>s+p[1],0));}
    if(d===M.payday){c.push('pay');if(!v&&!pl.length)lab='월급';}
    ch+=`<button type="button" class="${c.join(' ')}" data-d="${d}" aria-label="${M.m}월 ${d}일 상세"><b>${d}</b><span class="num">${lab}</span></button>`;}
  document.getElementById('cal').innerHTML=ch;
  document.getElementById('cmsg').textContent=(M.month_spent||0)?'':'이 달은 기록이 없어요';
  drawStats(M);
}
function goMonth(n){const ym=ymAdd(CM.ym,n);if(MC[ym]){drawCal(MC[ym]);return;}
  const msg=document.getElementById('cmsg');msg.textContent='불러오는 중';
  (window.gMonth||function(y,cb){cb(null);})(ym,function(D){
    if(!D||D.err){msg.textContent='이 달 숫자를 못 받았어요';return;}
    D.cur=false;MC[ym]=D;drawCal(D);});}
document.getElementById('cprev').onclick=()=>goMonth(-1);
document.getElementById('cnext').onclick=()=>goMonth(1);

/* ───── 통계 그리기 (달력에서 보는 달 기준) ───── */
function drawStats(M){
  const rows=[];Object.keys(M.items||{}).forEach(d=>(M.items[d]||[]).forEach(r=>rows.push(r)));
  const tot=rows.reduce((s,r)=>s+r[4],0);
  const by=f=>{const o={};rows.forEach(r=>{const k=f(r);o[k]=(o[k]||0)+r[4];});return Object.keys(o).map(k=>[k,o[k]]).sort((a,b)=>b[1]-a[1]);};
  const bar=list=>{const mx=list.length?list[0][1]:1;return list.map(x=>`<div class="rowb"><span class="l">${esc(x[0])}</span><span class="bg"><i style="width:${Math.max(x[1]/mx*100,3)}%"></i></span><span class="v num">${man(x[1])}</span></div>`).join('')||'<div class="calmsg">기록이 없어요</div>';};
  document.getElementById('sttv').innerHTML=`<div class="stt"><small>${M.m}월 지출</small><b class="num">${won(tot)}원</b></div>
    <div class="glass gl"><h3>카드별</h3>${bar(by(r=>r[3]||'카드 모름'))}</div>
    <div class="glass gl"><h3>분류별</h3>${bar(by(r=>r[1]||'미분류'))}</div>`;
}
drawCal(M0);
const cbox=document.getElementById('chartbox');cbox.innerHTML=chartSvg(6);
document.getElementById('rseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  document.querySelectorAll('#rseg button').forEach(x=>x.classList.toggle('on',x===b));cbox.innerHTML=chartSvg(+b.dataset.r);});

/* ───── 날짜 상세 ───── */
const body=document.body,cal=document.getElementById('cal');
function close(){body.classList.remove('open');cal.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));}
function open(btn,d){
  const M=CM,isCur=!!M.cur;
  cal.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));btn.classList.add('sel');
  const dw=W[(M.lead+d-1)%7];
  const tx=(M.items[d]||[]).map((r,i)=>[r,i]).sort((a,b)=>{const x=a[0][5]||'',y=b[0][5]||'';return x&&y?(x<y?-1:x>y?1:a[1]-b[1]):x?-1:y?1:a[1]-b[1];}).map(e=>e[0]),pl=((M.plans&&M.plans[d])||[]),tot=tx.reduce((a,r)=>a+r[4],0);
  document.getElementById('sdt').textContent=`${M.m}월 ${d}일 ${dw}요일${isCur&&d===T?' · 오늘':''}`;
  const totEl=document.getElementById('stot'),vs=document.getElementById('svs'),mix=document.getElementById('smix');
  if(tx.length){totEl.innerHTML=`${won(tot)}<small>원</small>`;
    const df=tot-perDay;
    vs.innerHTML=isCur&&d<=T&&perDay>0?(df>0?`<span class="vs ov num">하루 ${won(perDay)}원보다 ${won(df)}원 더 씀</span>`:`<span class="vs ok num">하루 ${won(perDay)}원 안에서 ${won(-df)}원 남음</span>`):'';
    const by={};tx.forEach(r=>by[r[1]]=(by[r[1]]||0)+r[4]);const ks=Object.keys(by).sort((a,b)=>by[b]-by[a]);
    mix.innerHTML=`<div class="mix">${ks.map(k=>`<i style="flex:${by[k]};background:${gOf(k).c}"></i>`).join('')}</div><div class="mixk">${ks.map(k=>`<span class="num"><i style="background:${gOf(k).c}"></i>${esc(k)} ${won(by[k])}</span>`).join('')}</div>`;
  }else{totEl.innerHTML=pl.length?'<span style="font-size:22px">예정</span>':`0<small>원</small>`;vs.innerHTML='';mix.innerHTML='';}
  const row=r=>{const g=gOf(r[1]),sub=subLabel(r[1],r[2],r[0]);return `<li><div class="ic" style="background:${g.bg};color:${g.c}">${svg(g.ic)}</div><div class="t"><b>${esc(cleanMemo(r[0])||'(이름 없음)')}</b><small>${r[5]?`<em class="tm num">${esc(r[5])}</em> · `:''}${esc(r[1])}${sub&&sub!==r[1]?' · '+esc(sub):''}${r[3]?' · '+esc(r[3]):''}</small></div><div class="a num">${won(r[4])}</div></li>`;};
  const prow=p=>{const k=p[3]||'구독',g=G[k]||G['구독'];return `<li class="plan"><div class="ic" style="background:${g.bg};color:${g.c}">${svg(g.ic)}</div><div class="t"><b>${esc(p[0])}<span class="tagp">예정</span></b><small>${esc(k)}${p[2]?' · '+esc(p[2]):''}</small></div><div class="a num">${won(p[1])}</div></li>`;};
  let s='';
  if(tx.length)s+=`<ul>${tx.map(row).join('')}</ul>`;
  if(pl.length)s+=`<ul>${pl.slice().sort((a,b)=>((a[3]==='고정비')?0:1)-((b[3]==='고정비')?0:1)).map(prow).join('')}</ul>`;
  /* 그날 돈 이동(월급·이체·카드값·이자): 원장에서 */
  const ds=`${M.ym}-${String(d).padStart(2,'0')}`,MV=['수입','이동','카드대금','정산','이자','대출','대출상환','환불'];
  const fr=((V.book&&V.book.flow)||[]).filter(r=>r[0]&&r[0].slice(0,10)===ds&&r[1]&&MV.includes(r[5])).sort((a,b)=>a[0]<b[0]?-1:1);
  const mv=[],usd=new Set(),tm=x=>Date.parse(x.replace(' ','T')+':00'),sh=n=>String(n||'').replace(/^신한 /,'');
  fr.forEach((r,i)=>{if(usd.has(i))return;
    if(r[5]==='이동'){const j=fr.findIndex((q,k)=>k!==i&&!usd.has(k)&&q[5]==='이동'&&q[3]===r[3]&&q[2]!==r[2]&&q[1]!==r[1]&&Math.abs(tm(q[0])-tm(r[0]))<=180000);
      if(j>=0){usd.add(j);const o=r[2]==='출'?r:fr[j],n=r[2]==='출'?fr[j]:r;mv.push([o[0],sh(o[1])+' → '+sh(n[1]),'이체',o[3],'']);return;}}
    const inn=r[2]==='입',other=String(r[4]||'').replace(/^(이희진|본인)$/,'내 다른 통장').replace(/^머니박스.*/,'머니박스');
    mv.push([r[0],r[5]==='카드대금'?sh(r[1])+' → '+other:inn?(r[5]==='수입'?(/월급/.test(r[6]||'')?'월급 ('+r[4]+')':other):other+' → '+sh(r[1])):sh(r[1])+' → '+other,r[5]==='수입'?'입금':r[5],r[3],inn&&r[5]!=='이동'?'+':'',r[7]||'']);});
  if(mv.length)s+=`<div class="mvh">돈 이동</div><ul class="mvl">${mv.map(m=>`<li><div class="t"><b>${esc(m[1])}</b><small><em class="tm num">${esc(m[0].slice(11,16))}</em> · ${esc(m[2])}${m[5]?' · '+esc(m[5]):''}</small></div><div class="a num${m[4]?' pl':''}">${m[4]}${won(m[3])}</div></li>`).join('')}</ul>`;
  if(!tx.length&&!pl.length&&!mv.length)s=`<div class="empty">${isCur&&d>T?'아직 나갈 돈 없음':(M.ym>ym0?'아직 나갈 돈 없음':'이날은 쓴 돈이 없어')}</div>`;
  if(d===M.payday)s+=`<div class="note">월급날</div>`;
  document.getElementById('sbody').innerHTML=s;
  body.classList.add('open');
}
cal.addEventListener('click',e=>{const b=e.target.closest('button.c');if(b)open(b,+b.dataset.d);});
document.getElementById('dim').addEventListener('click',()=>{close();closeForm();});
document.getElementById('sx').addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();closeForm();}});

/* ───── 직접 입력 창 (신한 입출금, 신한 잔액, 카드 청구액) ───── */
let ms=document.getElementById('msheet');if(ms)ms.remove();
ms=document.createElement('div');ms.id='msheet';ms.className='sheet msheet';ms.setAttribute('role','dialog');ms.setAttribute('aria-modal','true');document.body.appendChild(ms);
function closeForm(){body.classList.remove('mopen');}
const todayIso=V.today;
function form(o){
  ms.innerHTML=`<div class="grab"></div><div class="sh"><div><div class="dt">${esc(o.title)}</div></div><button class="x" type="button" id="mx" aria-label="닫기"><svg class="i" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
    ${o.html}<div class="ferr" id="ferr" aria-live="polite"></div><button type="button" class="btn" id="fsave">저장</button>`;
  body.classList.add('mopen');
  document.getElementById('mx').onclick=closeForm;
  const amt=document.getElementById('famt');
  if(amt){amt.addEventListener('input',()=>{amt.value=amt.value.replace(/[^0-9]/g,'');if(o.after)o.after();});setTimeout(()=>amt.focus(),50);}
  document.getElementById('fsave').onclick=()=>{
    const a=amt?Number(amt.value):0;if(amt&&!(a>=0&&amt.value!=='')){document.getElementById('ferr').textContent='금액을 숫자로 넣어 주세요';return;}
    const p=o.params(a);const btn=document.getElementById('fsave');btn.disabled=true;btn.textContent='저장 중';
    (window.gManual||function(q,cb){cb({ok:false,msg:'예시 화면이라 저장은 안 돼요'});})(p,function(r){
      btn.disabled=false;btn.textContent='저장';
      if(!r||!r.ok){document.getElementById('ferr').textContent=(r&&r.msg)||'저장이 안 됐어요. 다시 눌러 주세요';return;}
      closeForm();if(window.gToast)gToast('저장했어요');if(window.gReload)gReload();});};
}
const shinBal=V.shin?V.shin.bal:0;
const fmtN=n=>Math.round(n).toLocaleString('ko-KR');
document.getElementById('shin-add').onclick=()=>{
  let typ='입금';
  form({title:'신한 월급통장 입출금',html:`<div class="fld"><span>날짜</span><input type="date" id="fdate" value="${todayIso}"></div>
    <div class="fld"><span>종류</span><div class="seg" id="fseg"><button type="button" data-t="입금" class="on">입금</button><button type="button" data-t="출금">출금</button></div></div>
    <div class="fld"><span>금액</span><input id="famt" inputmode="numeric" placeholder="0"></div>
    <div class="fld"><span>메모</span><input id="fmemo" placeholder="12월 월급 등" maxlength="40"></div>
    <div class="fld"><span>입력 뒤 잔액</span><b class="num" id="fafter">${fmtN(shinBal)}원</b></div>`,
    after:()=>{const a=Number(document.getElementById('famt').value||0);document.getElementById('fafter').textContent=fmtN(typ==='입금'?shinBal+a:shinBal-a)+'원';},
    params:a=>({kind:'shin',type:typ,amount:a,date:document.getElementById('fdate').value||todayIso,memo:document.getElementById('fmemo').value})});
  document.getElementById('fseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;typ=b.dataset.t;
    document.querySelectorAll('#fseg button').forEach(x=>x.classList.toggle('on',x===b));
    const a=Number(document.getElementById('famt').value||0);document.getElementById('fafter').textContent=fmtN(typ==='입금'?shinBal+a:shinBal-a)+'원';});
};
document.getElementById('shin-fix').onclick=()=>{
  form({title:'신한 월급통장 잔액 고치기',html:`<div class="fld"><span>지금 잔액</span><input id="famt" inputmode="numeric" placeholder="${fmtN(shinBal)}"></div><div class="calmsg">신한 앱에 보이는 잔액을 그대로 넣어 주세요</div>`,
    params:a=>({kind:'shin',type:'잔액',amount:a,date:todayIso,memo:'잔액 맞춤'})});
};
function openBill(i){
  const bl=billsAll[i];if(!bl||!bl.due)return;
  form({title:`${bl.name} ${bl.md} 결제 예정액`,html:`<div class="fld"><span>지금 계산된 금액</span><b class="num">${fmtN(bl.amount)}원</b></div>
    <div class="fld"><span>카드앱에 보이는 금액</span><input id="famt" inputmode="numeric" placeholder="${fmtN(bl.amount)}"></div><div class="calmsg">할부가 있으면 계산값과 달라요. 카드앱의 이번 결제 예정 금액을 넣어 주세요</div>`,
    params:a=>({kind:'bill',card:bl.name,due:bl.due,amount:a,date:todayIso})});
}
/* 카드값 예정: 출금일 탭 + 큰 합계 + 카드별 줄 (페이북 명세서 모양) */
function drawBills(){
  const box=document.getElementById('bl7');if(!box)return;
  const W2=['일','월','화','수','목','금','토'];
  const gs=[];billsAll.forEach((b,i)=>{const k=b.due||b.md;let g=gs.find(x=>x.k===k);if(!g){g={k:k,due:b.due,md:b.md,rows:[]};gs.push(g);}g.rows.push([b,i]);});
  gs.sort((x,y)=>String(x.due||x.md)<String(y.due||y.md)?-1:1);
  if(!gs.length){box.innerHTML='<div class="bl7h">카드값 예정</div><div class="calmsg">예정된 카드값이 없어요</div>';return;}
  const nx=Math.max(0,gs.findIndex(g=>g.rows.some(r=>r[0].amount>0)));
  let sel=(typeof window.__bl7==='number'&&window.__bl7<gs.length)?window.__bl7:nx;
  const mon=g=>Number(String(g.md).split('/')[0]);
  const tab=(g,i)=>{const dup=gs.filter(x=>mon(x)===mon(g)).length>1;return `<button type="button" class="bl7t${i===sel?' on':''}" data-g="${i}">${dup?esc(g.md):mon(g)+'월'} 출금</button>`;};
  const g=gs[sel],tot=g.rows.reduce((s,r)=>s+r[0].amount,0);
  const wd=g.due?W2[new Date(g.due+'T00:00:00Z').getUTCDay()]+'요일':'';
  const dl=g.due?g.due.slice(2).replace(/-/g,'.'):esc(g.md);
  const logo=n=>/삼성/.test(n)?['s','삼성']:/iM|아이엠/i.test(n)?['m','iM']:['x',String(n).slice(0,2)];
  const rows=g.rows.slice().sort((x,y)=>y[0].amount-x[0].amount).map(([b,i])=>{
    const lg=logo(b.name),ok=!!b.manual,chip=ok?(b.amount===0?'미리 냄':'확정'):'추정';
    return `<button type="button" class="bl7r" data-bill="${i}"${b.due?'':' disabled'}><span class="bl7l ${lg[0]}">${esc(lg[1])}</span><span class="bl7n">${esc(b.name)}<span class="bl7c${ok?' ok':''}">${chip}</span></span><b class="bl7a num">${won(b.amount)}원</b><span class="bl7v">›</span></button>`;}).join('');
  box.innerHTML=`<div class="bl7h">카드값 예정</div>
    <div class="bl7ts">${gs.map(tab).join('')}</div>
    <div class="bl7big num">${won(tot)}<small>원</small></div>
    <div class="bl7st">${esc(g.md)}${wd?' '+wd:''} 출금${sel===nx?' · 다음 출금':''}</div>
    <div class="bl7d">${esc(dl)}</div>${rows}
    <div class="bl7hint">줄을 누르면 카드앱 금액으로 고칠 수 있어요</div>`;
  box.querySelectorAll('.bl7t').forEach(t=>t.onclick=()=>{window.__bl7=+t.dataset.g;drawBills();});
  box.querySelectorAll('[data-bill]').forEach(b=>b.onclick=()=>openBill(+b.dataset.bill));
}
drawBills();
}

/* 열쇠 주소: 저장소에 넣지 않는다. 주소 # 뒤나 이 기기 저장소에서만 읽는다 */
(function(){
var KEY='gagyebu_url';
function ok(u){return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec\?k=[\w-]+$/.test(u);}
function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function put(u){try{localStorage.setItem(KEY,u);}catch(e){}}
var st=document.getElementById('state');
function show(msg,retry){st.innerHTML=msg+(retry?'<br><button type="button" id="retry">다시 불러오기</button> <button type="button" id="reask" class="sec2">주소 다시 넣기</button>':'');st.classList.add('on');if(retry){document.getElementById('retry').onclick=load;document.getElementById('reask').onclick=openAsk;}}
if(location.hash==='#demo'){ /* 예시 숫자로 화면만 보기 */
  window.gSync=function(){var t=document.getElementById('toast')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'toast',className:'toast'}));t.textContent='예시 화면이라 동기화는 안 돼';t.classList.add('on');setTimeout(function(){t.classList.remove('on');},2500);};
  window.gMonth=function(ym,cb){var a=ym.split('-').map(Number);var n=new Date(Date.UTC(a[0],a[1],0)).getUTCDate();var z=[];for(var i=0;i<n;i++)z.push(0);cb({ym:ym,y:a[0],m:a[1],nDays:n,lead:new Date(Date.UTC(a[0],a[1]-1,1)).getUTCDay(),daily:z,items:{},plans:{},month_spent:0,income:0,payday:0});};
  fetch('demo.json').then(function(r){return r.json();}).then(function(V){render(V);});
  return;
}
/* 붙여 넣은 글 어디에 있든 열쇠 주소만 뽑아냄 */
function pick(v){v=String(v||'').trim();for(var i=0;i<4;i++){var m=v.match(/https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec\?k=[\w-]+/);if(m)return m[0];try{var d=decodeURIComponent(v);if(d===v)break;v=d;}catch(e){break;}}return '';}
var fromHash=pick(location.hash);
if(ok(fromHash))put(fromHash);
var u=ok(fromHash)?fromHash:get();
var last=0;
function load(){
  var cached=null;try{cached=JSON.parse(localStorage.getItem('gagyebu_last')||'null');}catch(e){}
  var hasC=!!(cached&&cached.today&&cached.d);
  if(hasC){try{document.getElementById('app').innerHTML='';render(cached);st.classList.remove('on');st.innerHTML='';}catch(e){hasC=false;show('불러오는 중',false);}}else show('불러오는 중',false);
  fetch(u+'&mode=data&_='+Date.now(),{}).then(function(r){return r.json();}).then(function(V){
    if(V&&V.today)try{localStorage.setItem('gagyebu_last',JSON.stringify(V));}catch(e){}
    st.classList.remove('on');st.innerHTML='';document.getElementById('app').innerHTML='';
    render(V);last=Date.now();
  }).catch(function(e){var bad=e instanceof SyntaxError;if(hasC&&!bad){toast('최신 숫자를 못 받았어. 저장된 화면이야');return;}var m=(u||'').match(/macros\/s\/([\w-]+)\/exec\?k=([\w-]+)/);show('숫자를 못 받았어<br><small>'+(bad?'주소나 열쇠가 바뀌었을 수 있어요. 아래 "주소 다시 넣기"를 눌러 주세요':String(e&&e.message||e).slice(0,120))+'<br>'+(m?'주소 '+m[1].slice(0,8)+'… 열쇠 '+m[2].length+'자':'주소 모양 이상')+(navigator.onLine?'':' · 오프라인')+'</small>',true);});
}
function toast(msg){var t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t);}t.textContent=msg;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('on');},3500);}
var busy=false;
window.gSync=function(btn){
  if(busy||!u)return;busy=true;btn.classList.add('busy');btn.querySelector('em').textContent='정리 중';
  var res;
  fetch(u+'&mode=sync',{}).then(function(r){return r.json();}).then(function(j){res=j;return fetch(u+'&mode=data&_='+Date.now(),{});})
  .then(function(r){return r.json();}).then(function(V){
    document.getElementById('app').innerHTML='';render(V);last=Date.now();busy=false;
    if(!res.ok){toast(res.msg||'정리하다 막혔어');return;}
    var m=res.added?res.added+'건 적었어':'새로 적을 문자 없음';
    if(res.unknown)m+=' · '+res.unknown+'건은 분류 모름';
    if(res.left)m+=' · '+res.left+'건은 아침에 정리';
    toast(m);
  }).catch(function(){busy=false;btn.classList.remove('busy');btn.querySelector('em').textContent='동기화';toast('연결이 안 돼. 잠시 뒤 다시 눌러 줘');});
};
window.gReload=load;window.gToast=toast;
window.gMonth=function(ym,cb){fetch(u+'&mode=month&ym='+encodeURIComponent(ym),{}).then(function(r){return r.json();}).then(cb).catch(function(){cb(null);});};
window.gManual=function(p,cb){var q=Object.keys(p).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(p[k]==null?'':p[k]);}).join('&');
  fetch(u+'&mode=manual&'+q,{}).then(function(r){return r.json();}).then(cb).catch(function(){cb({ok:false,msg:'연결이 안 돼요. 잠시 뒤 다시 눌러 주세요'});});};
if(u&&ok(u)){load();
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&Date.now()-last>5*60*1000)load();});
}else{openAsk();}
function openAsk(){
  st.classList.remove('on');
  var ask=document.getElementById('ask');ask.hidden=false;
  document.getElementById('save').onclick=function(){
    var v=pick(document.getElementById('url').value);
    if(!ok(v)){document.getElementById('err').textContent='가계부 주소가 아니에요. /exec?k= 로 끝나는 주소를 넣어 주세요.';return;}
    put(v);location.hash=encodeURIComponent(v);location.reload();
  };
}
})();
