const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const num=n=>n.toLocaleString('ko-KR');
const sum=(a,f)=>a.reduce((s,x)=>s+(f(x)||0),0);
const hrs=m=>`${num(Math.floor(m/60))}시간`;
const about=m=>`약 ${num(Math.round(m/600)*10)}시간`;
const won=n=>`약 ${num(Math.round(n/1e4))}만 원`;
const asset=p=>(window.ASSETS||{})[p]||p;

function coverStyle(c){
  if(!/^\d+:\d+$/.test(c))return `background-image:url('${asset(c)}')`;
  const [s,n]=c.split(':').map(Number);
  return `background-image:var(--sheet-${s});background-size:500% 500%;background-position:${n%5*25}% ${Math.floor(n/5)*25}%`;
}

/* 눈여겨본 점: 문단은 글, [소제목, 글]은 항목 */
const learned=l=>(Array.isArray(l)?l:[l]).map(x=>Array.isArray(x)?`<p class="item"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></p>`:`<p>${esc(x)}</p>`).join('');

/* 피드: 한 화면에 들어오도록 장르는 작은 버튼으로, 많은 게임은 쪽으로 나눠서 표시 */
const playtime=l=>{const m=sum(l,g=>g.minutes);return m?(l.some(g=>g.estimated)?about(m):hrs(m)+(l.some(g=>g.atLeast)?' 이상':'')):''};
const games=f=>f.parts.flatMap(p=>p.games);
const wide=matchMedia('(min-width:1001px)'),phone=matchMedia('(max-width:680px)');
let now='',sub=0,page=0,pages=1;
/* 쉼표로 나뉜 말이 중간에서 끊기지 않게 덩어리로 묶음 */
const keep=s=>esc(s).replace(/&#39;/g,"'").replace(/([,:]) /g,'$1|').split('|').map(x=>`<span class="nb">${x}</span>`).join(' ');
const card=g=>{
  const line=[g.period||'',g.minutes?(g.estimated?about(g.minutes):hrs(g.minutes)+(g.atLeast?'+':'')):'',g.paid?won(g.paid)+' 과금':'',g.genre||''].filter(Boolean).join(', ');
  return `<li><span class="cover" style="${coverStyle(g.cover)}"></span><strong>${esc(g.name)}</strong>${g.note?`<em>${keep(g.note)}</em>`:''}${line?`<small>${keep(line)}</small>`:''}</li>`};
function genreFeed(f){
  const p=f.parts[sub],n=p.games.length+(p.more?1:0),paid=sum(p.games,g=>g.paid)+(p.restPaid||0),time=p.period||(p.hideTime?'':playtime(p.games));
  const cap=phone.matches||(wide.matches&&p.learned)?9:18,size=(pages=Math.ceil(n/cap),pages>1?Math.ceil(n/pages/3)*3:n);
  const text=p.learned?learned(p.learned):'';
  return `<div class="view"><header class="feed-head"><h3>${esc(f.title)}</h3><dl>
    ${time?`<div><dt>플레이 타임</dt><dd>${esc(time)}</dd></div>`:''}
    ${paid>=1e5?`<div><dt>확인된 금액</dt><dd>${won(paid)} 과금</dd></div>`:''}</dl></header>
  ${f.parts.length>1?`<div class="chips" role="group" aria-label="세부 장르">${f.parts.map((x,i)=>`<button data-part="${i}" aria-pressed="${i===sub}">${esc(x.title)}</button>`).join('')}</div>`:''}
  <div class="part${text||p.highlight?' split-view':''}${p.rest?' has-rest':''}">
    ${text||p.highlight?`<div class="say">${p.highlight?`<p class="highlight">${p.highlight.split('\n').map(keep).join('<br>')}</p>`:''}${text?wide.matches?`<div class="learned"><h4>눈여겨본 점</h4>${text}</div>`:`<details class="learned"><summary>눈여겨본 점 읽기</summary>${text}</details>`:''}</div>`:''}
    <div class="list"><ul class="games${n<5?' few':n<9?' c4':n<11?' c5':''}">${p.games.slice(page*size,(page+1)*size).map(card).join('')}${p.more&&page===pages-1?'<li class="more"><span class="cover" role="img" aria-label="그 밖의 게임">…</span></li>':''}</ul>
      ${p.rest?`<ul class="rest">${p.rest.map(([a,t])=>`<li><b>${esc(a)}</b><span>${esc(t)}</span></li>`).join('')}</ul>`:''}
      ${pages>1?`<div class="chips pages" role="group" aria-label="쪽 번호">${Array.from({length:pages},(_,i)=>`<button data-page="${i}" aria-label="${i+1}쪽" aria-pressed="${i===page}">${i+1}</button>`).join('')}</div>`:''}</div>
  </div></div>`;
}
/* 장르 피드: 화면에 들어오면 자동으로 하나씩 넘어감.
   마우스를 올리면 바로 보이고, 누르면 고정, 한 번 더 누르면 풀림 */
const feeds=FEEDS,panel=$('#panel'),tabs=$('#tabs'),feed=$('#feed'),auto=$('#auto');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tabTime=f=>f.time||playtime(games(f)).replace(' 이상','+');
const PIN='<svg class="pin" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 1h6v2l-1 1v3l3 3v1H9v4l-1 1-1-1v-4H3v-1l3-3V4L5 3z"/></svg>';
let pin=null,playing=!calm,seen=calm,near=false,over=false; /* pin: null, 0 장르, 1 세부 장르, 2 쪽 */
tabs.innerHTML=feeds.map(f=>`<button role="tab" id="tab-${f.id}" aria-controls="feed" data-feed="${f.id}">${PIN}<b>${esc(f.title)}</b><span>${esc(tabTime(f))}</span><i class="bar"></i></button>`).join('');
const cur=()=>feeds.find(f=>f.id===now);
const hold=()=>!playing||pin!==null||!near||over||!!$(':focus-visible',panel)||!!$('details[open]',feed);
function status(){
  panel.classList.toggle('hold',hold());
  $$('button',tabs).forEach(b=>b.classList.toggle('pinned',pin!==null&&b.dataset.feed===now));
  $$('[data-part]',feed).forEach(b=>b.classList.toggle('pinned',pin>=1&&+b.dataset.part===sub));
  $$('[data-page]',feed).forEach(b=>b.classList.toggle('pinned',pin===2&&+b.dataset.page===page));
  auto.textContent=pin!==null?'고정 풀기':playing?'자동 넘김 멈추기':'자동 넘김 켜기';
}
/* 아래가 비지 않게: 한 화면에 들어오는 배치 중 그림이 가장 크게 나오는 열 수와 폭을 고름 */
function fill(){
  const g=$('.games',feed),part=$('.part',feed);if(!g)return;
  g.style.cssText=part.style.cssText='';if(!wide.matches)return;
  const n=g.children.length,split=part.classList.contains('split-view');let best=0,pick;
  const set=(c,r)=>{g.style.gridTemplateColumns=`repeat(${c},minmax(0,1fr))`;
    if(split)part.style.gridTemplateColumns=`minmax(0,1fr) minmax(0,${r}fr)`;else g.style.maxWidth=r*100+'%'};
  for(const r of split?[2,1.75,1.5,1.25,1,.85]:[1,.92,.84,.76])for(let c=1;c<=6&&c<=n;c++){
    set(c,r);if(feed.scrollHeight>feed.clientHeight+1)continue;
    const w=g.children[0].offsetWidth-(n>c&&n%c===1?60:0);if(w>best){best=w;pick=[c,r]}
  }
  if(pick)set(...pick);
}
addEventListener('resize',fill);
function draw(){
  feed.innerHTML=genreFeed(cur());feed.scrollTop=0;fill();
  feed.setAttribute('aria-labelledby','tab-'+now);
  panel.style.setProperty('--stay',cur().parts[sub].learned?'10s':'5s');
  $$('button',tabs).forEach(b=>{
    const on=b.dataset.feed===now;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;
    $('.bar',b).replaceWith(Object.assign(document.createElement('i'),{className:'bar'}));
  });
  status();
}
function go(id,s=0,p=0){if(id===now&&s===sub&&p===page)return;panel.classList.toggle('inner',id===now);now=id;sub=s;page=p;draw()}
function step(){
  if(page+1<pages)go(now,sub,page+1);
  else if(sub+1<cur().parts.length)go(now,sub+1);
  else go(feeds[(feeds.indexOf(cur())+1)%feeds.length].id);
}
tabs.addEventListener('animationend',e=>{if(e.target.className==='bar'&&!hold())step()});

/* 단추 하나를 [단계, 장르, 세부 장르, 쪽]으로 바꿈 */
const aim=t=>{const b=t.closest?.('[data-feed],[data-part],[data-page]'),d=b?.dataset;
  return !b?null:d.feed?[0,d.feed,0,0]:d.part?[1,now,+d.part,0]:[2,now,sub,+d.page]};
let wait;
panel.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse')return;
  clearTimeout(wait);const a=aim(e.target);
  if(!a||(pin!==null&&a[0]<=pin)||(a[0]===0&&a[1]===now))return;
  wait=setTimeout(()=>go(a[1],a[2],a[3]),110);
});
panel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;status()}});
panel.addEventListener('pointerleave',()=>{clearTimeout(wait);over=false;status()});
panel.addEventListener('click',e=>{
  const a=aim(e.target);if(!a)return;clearTimeout(wait);
  const [k,id,s,p]=a,same=k===0?id===now:k===1?s===sub:p===page;
  if(same&&pin!==null&&(k===0||pin===k))pin=null;
  else{pin=k;if(!(k===0&&same))go(id,s,p)}
  status();
  if(k)$(k===1?`[data-part="${sub}"]`:`[data-page="${page}"]`,feed)?.focus({preventScroll:true});
});
tabs.onkeydown=e=>{
  const d={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();
  if(pin!==null)pin=0;
  go(feeds[(feeds.indexOf(cur())+d+feeds.length)%feeds.length].id);$('#tab-'+now).focus({preventScroll:true});
};
auto.onclick=()=>{if(pin!==null)pin=null;else playing=!playing;status()};
['focusin','focusout'].forEach(t=>panel.addEventListener(t,()=>setTimeout(status)));
feed.addEventListener('toggle',status,true);

/* 좁은 화면: 넘어갈 때 아래 내용이 밀리지 않게 가장 긴 화면에 높이를 맞춤 */
function fit(){
  const keepAt=[now||feeds[0].id,sub,page];let m=0;feed.style.minHeight='';
  if(!wide.matches){
    feed.style.minHeight='0';
    for(const f of feeds)f.parts.forEach((_,i)=>{now=f.id;sub=i;page=0;do{feed.innerHTML=genreFeed(f);m=Math.max(m,feed.offsetHeight)}while(++page<pages)});
    feed.style.minHeight=m+'px';
  }
  [now,sub,page]=keepAt;if(page>=pages)page=0;draw();
}
fit();document.fonts?.ready.then(fit);
let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;page=0;fit()}});
if(seen)panel.classList.add('seen');
new IntersectionObserver(([e])=>{
  near=e.isIntersecting;if(near&&!seen){seen=true;panel.classList.add('seen');draw();$('.view',feed).style.animation='none'}status();
},{threshold:.35}).observe(panel);

/* 사진 크게 보기: 같은 묶음 안에서 이전, 다음으로 넘길 수 있음 */
const dlg=$('#dlg'),prev=$('#dlg-prev'),next=$('#dlg-next');let shots=[],at=0;
function view(i){
  at=(i+shots.length)%shots.length;const s=$('img',shots[at]),b=new Image();
  b.src=s.src;b.alt=s.alt;$('#dlg-body').replaceChildren(b);
  $('#dlg-label').textContent=shots.length>1?`${at+1} / ${shots.length}`:'';
  prev.hidden=next.hidden=shots.length<2;
}
document.addEventListener('click',e=>{
  const z=e.target.closest('[data-zoom]');
  if(z){const g=z.closest('[data-gallery]');shots=g?$$('[data-zoom]',g):[z];view(shots.indexOf(z));dlg.showModal()}
  else if(e.target===dlg||e.target.closest('#dlg-close'))dlg.close();
});
prev.onclick=()=>view(at-1);next.onclick=()=>view(at+1);
dlg.addEventListener('keydown',e=>{if(shots.length>1&&e.key==='ArrowLeft')view(at-1);if(shots.length>1&&e.key==='ArrowRight')view(at+1)});

/* 플레이 영상: 화면에 보일 때만 재생하고, 누르면 멈춤. 움직임 줄이기 설정이면 눌러야 재생 */
$$('.playclip').forEach(b=>{
  const v=$('video',b);let stop=calm;
  b.onclick=()=>{stop=!v.paused;stop?v.pause():v.play().catch(()=>{})};
  new IntersectionObserver(([e])=>e.isIntersecting&&!stop?v.play().catch(()=>{}):v.pause(),{threshold:.3}).observe(b);
});

/* 연혁: 한 자리에서 내용만 바뀜. 자동으로 넘어가고, 올리면 바로 보이고, 누르면 고정, 다시 누르면 풀림 */
{
  const road=$('.road'),btns=$$('button',road),pages=$$('.chapter'),story=$('.story');
  let at=-1,pin=false,near=false,over=false,wait;
  btns.forEach(b=>b.insertAdjacentHTML('beforeend',PIN+'<i class="bar"></i>'));
  const status=()=>{
    road.classList.toggle('run',!calm&&near);
    road.classList.toggle('hold',pin||over||!near||!!$(':focus-visible',story)||$('#dlg').open);
    btns.forEach((b,i)=>b.classList.toggle('pinned',pin&&i===at));
  };
  const show=i=>{
    if(i!==at){
      at=i;
      btns.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;$('.bar',b).replaceWith(Object.assign(document.createElement('i'),{className:'bar'}))});
      pages.forEach((p,j)=>p.classList.toggle('show',j===i));
    }
    status();
  };
  road.addEventListener('animationend',e=>{if(e.target.className==='bar'&&!road.classList.contains('hold'))show((at+1)%btns.length)});
  btns.forEach((b,i)=>{
    b.addEventListener('pointerenter',e=>{clearTimeout(wait);if(e.pointerType==='mouse'&&!pin)wait=setTimeout(()=>show(i),110)});
    b.onclick=()=>{clearTimeout(wait);pin=!(pin&&i===at);show(i)};
  });
  road.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();show((at+d+btns.length)%btns.length);btns[at].focus({preventScroll:true})};
  story.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;status()}});
  story.addEventListener('pointerleave',()=>{clearTimeout(wait);over=false;status()});
  ['focusin','focusout'].forEach(t=>story.addEventListener(t,()=>setTimeout(status)));
  $('#dlg').addEventListener('close',()=>setTimeout(status));
  new IntersectionObserver(([e])=>{near=e.isIntersecting;status()},{threshold:.3}).observe(story);
  show(0);
}

/* 스크롤 등장: 파트가 화면에 들어오면 그 파트가 한 번에 나타나고, 다시 올려도 그대로 남음.
   움직임은 style.css의 [data-fx]에서 정하고, 움직임 줄이기 설정이면 전부 끔 */
const root=document.documentElement,clamp=x=>Math.min(1,Math.max(0,x));
/* 모든 목차가 같은 방식(아래에서 살짝 올라오며 나타남)으로 등장 */
const FX='.story h2,.skills h2,.flag h2,.projects h2,.play h2,.trips h2,.case-head,.me,.hero>div,.profile>*,.lead-game,.tiles>*,.road button,.chapters,.abilities section,.values li,.chain,.clips figure,.systems>div,.towers li,.design>div,.case-body>*,.shots button,.defair-top>*,.crisis,.pair>div,.trip-list li,.goods-text,.goods-pic,.panel,.docs h2,.doc-list>li';
/* 하단 메뉴와 같은 다섯 묶음. 묶음마다 한 번에 나타남 */
const PARTS='#intro,#projects,#play,#events,#docs';
let parts=calm?[]:$$(PARTS).map(el=>({el,items:[]}));
if(!calm)$$(FX).forEach(el=>{
  if(el.parentElement.closest('[data-fx]'))return; /* 겹치면 바깥 것만 움직임 */
  parts.filter(p=>p.el===el||p.el.compareDocumentPosition(el)&4).pop().items.push(el);el.dataset.fx='';
});
if(!calm)root.classList.add('fx');
const topOf=el=>{let y=0;while(el){y+=el.offsetTop;el=el.offsetParent}return y};
function appear(p){
  p.items.forEach(el=>el.classList.add('on'));
  setTimeout(()=>p.items.forEach(el=>{delete el.dataset.fx;el.classList.remove('on')}),1400);
}

/* 하단 메뉴: 노란 표시가 스크롤을 따라 다음 항목으로 미끄러짐 */
const dock=$$('.dock a'),secs=dock.map(a=>$(a.getAttribute('href')));
const pill=$('.dock').insertBefore(Object.assign(document.createElement('i'),{className:'pill'}),dock[0]);
let marks=[],vh=innerHeight,raf=0;
function measure(){
  vh=innerHeight;parts.forEach(p=>p.y=topOf(p.el));
  marks=dock.map((a,i)=>({y:topOf(secs[i]),x:a.offsetLeft,w:a.offsetWidth}));
}
function frame(){
  raf=0;const y=scrollY,end=y+vh>=root.scrollHeight-4;
  parts=parts.filter(p=>{if(p.y>y+vh*.74&&!end)return true;appear(p)});
  const at=y+vh*.4;let k=0;marks.forEach((m,i)=>{if(m.y<=at)k=i});
  const a=marks[k],b=marks[k+1],t=b?clamp((at-b.y)/(vh*.3)+1):0,e=t*t*(3-2*t),x=b?a.x+(b.x-a.x)*e:a.x,w=b?a.w+(b.w-a.w)*e:a.w;
  pill.style.width=w+'px';pill.style.transform=`translateX(${x}px)`;
  dock.forEach((d,i)=>i===k+(e>.5?1:0)?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));
}
function tick(){if(!raf)raf=requestAnimationFrame(frame)}
const again=()=>{measure();tick()};
addEventListener('scroll',tick,{passive:true});addEventListener('resize',again);
new ResizeObserver(again).observe(document.body);
again();
