// ===== Mock data =====
const TODAY = d('22.10');
function d(s){const [dd,mm]=s.split('.').map(Number);return new Date(2026,mm-1,dd);}
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

const SVC = {
  bump:{name:'Поднятие',icon:'assets/bump.svg'},
  vip:{name:'VIP',icon:'assets/vip.svg'},
  premium:{name:'Премиум',icon:'assets/premium.svg'},
  repaint:{name:'Перекраска',icon:null}, // новая услуга — пример
};
const ORDER=['bump','vip','premium','repaint'];
const CARD='Банковская карта', ACC='Личный счёт';

// purchase: [service, label, from, to, method, price]
const LISTINGS = [
  {id:2912839,name:'BMW 318',year:2022,thumb:0,buys:[
    ['repaint','Перекраска · 7 дней','12.10','22.10',ACC,3],
    ['bump','Поднятие · 1 раз','08.10','22.10',ACC,1],
    ['bump','Поднятие · 5 раз','28.09','22.10',CARD,4],
    ['bump','Поднятие · 5 раз','22.09','22.10',ACC,4],
    ['vip','VIP · 30 дней','22.09','22.10',ACC,10],
    ['premium','Премиум · 30 дней','15.09','22.09',CARD,10],
    ['vip','VIP · 7 дней','15.09','22.09',ACC,4],
  ]},
  {id:2918452,name:'BMW M4',year:2022,thumb:1,buys:[
    ['bump','Поднятие · 5 раз','14.10','24.10',ACC,4],
    ['vip','VIP · 30 дней','01.10','31.10',ACC,10],
    ['premium','Премиум · 30 дней','01.10','31.10',ACC,10],
  ]},
  {id:2899472,name:'Toyota Camry',year:2020,thumb:2,buys:[
    ['premium','Премиум · 30 дней','25.08','24.09',CARD,10],
  ]},
  {id:2887105,name:'Ford Expedition',year:2021,thumb:3,buys:[
    ['premium','Премиум · 30 дней','25.08','24.09',ACC,10],
  ]},
  {id:2908114,name:'Mercedes-Benz C 200',year:2020,thumb:4,buys:[
    ['bump','Поднятие · 5 раз','16.10','26.10',ACC,4],
    ['vip','VIP · 7 дней','16.10','23.10',ACC,4],
  ]},
  {id:2911640,name:'BMW 320i',year:2023,thumb:5,buys:[
    ['bump','Поднятие · 5 раз','10.10','25.10',CARD,4],
    ['vip','VIP · 7 дней','18.10','25.10',CARD,4],
  ]},
  {id:2915003,name:'Hyundai Tucson',year:2021,thumb:6,buys:[
    ['bump','Поднятие · 1 раз','27.09','28.09',ACC,1],
  ]},
  {id:2894721,name:'Nissan GT-R',year:2020,thumb:7,buys:[
    ['bump','Поднятие · 1 раз','24.09','25.09',CARD,1],
  ]},
  {id:2871150,name:'Toyota Prado',year:2019,thumb:2,buys:[
    ['vip','VIP · 30 дней','05.08','04.09',ACC,10],
    ['bump','Поднятие · 5 раз','05.08','15.08',ACC,4],
  ]},
  {id:2860042,name:'Kia Sportage',year:2021,thumb:6,buys:[
    ['premium','Премиум · 30 дней','28.07','27.08',CARD,10],
  ]},
];

// KPI per period (30 дней = значения из макета)
const KPI = {
  7:{views:812,calls:341,fav:3120},
  30:{views:2971,calls:1290,fav:12930},
  60:{views:5480,calls:2214,fav:21400},
  90:{views:7912,calls:3105,fav:29870},
};
const TIPS = {
  calls:['Сколько раз были совершены нажатия на кнопки "Показать номер" и "Позвонить".','Не учитываются нажатия от владельца объявления.'],
  fav:['Добавления в избранное: сколько пользователей сохранили ваш автомобиль.'],
};

const state = {period:30, filter:'all', open:new Set([2912839])};

// ===== helpers =====
const INFO_SVG = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" stroke="currentColor" stroke-width="1.3"/><path d="M9.375 9.375a.625.625 0 0 1 .625.625v3.125a.625.625 0 0 0 .625.625" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.6875" cy="6.5625" r=".9375" fill="currentColor"/></svg>`;

function inPeriod(b){const from=new Date(TODAY);from.setDate(from.getDate()-state.period);return d(b[3])>=from;}
function view(){
  return LISTINGS.map(l=>{
    const buys=l.buys.filter(inPeriod);
    if(!buys.length) return null;
    const active=buys.some(b=>d(b[3])>=TODAY);
    const svcs=ORDER.filter(s=>buys.some(b=>b[0]===s));
    const methods=[...new Set(buys.map(b=>b[4]))];
    return {...l,buys,active,svcs,methods,sum:buys.reduce((a,b)=>a+b[5],0)};
  }).filter(Boolean);
}
function chip(s){const v=SVC[s];return `<span class="svc">${v.icon?`<img src="${v.icon}" alt="">`:''}${v.name}</span>`;}

// ===== render stats =====
function renderKPI(list){
  const k=KPI[state.period];
  const spent=list.reduce((a,l)=>a+l.sum,0), count=list.reduce((a,l)=>a+l.buys.length,0);
  const stat=(v,l,tip)=>`<div class="stat"><div><div class="v">${v}</div><div class="l">${l}</div></div>${tip?`<div class="info">${INFO_SVG}<div class="tip">${TIPS[tip].map(t=>`<p>${t}</p>`).join('')}</div></div>`:''}</div>`;
  document.getElementById('kpi').innerHTML=
    stat(fmt(k.views),'Просмотры')+stat(fmt(k.calls),'Звонки','calls')+stat(fmt(k.fav),'Избранные','fav')+
    stat(fmt(spent)+' ₼','Потрачено')+stat(count,'Куплено услуг')+stat(list.length,'Объявлений с услугой');
}
function renderChips(list){
  const a=list.filter(l=>l.active).length;
  const items=[['all',`Все (${list.length})`],['active',`Активные (${a})`],['inactive',`Неактивные (${list.length-a})`]];
  document.getElementById('chips').innerHTML=items.map(([k,t])=>`<button data-f="${k}" class="${state.filter===k?'on':''}">${t}</button>`).join('');
}
function renderRows(list){
  const rows=list.filter(l=>state.filter==='all'||(state.filter==='active')===l.active);
  const el=document.getElementById('rows');
  if(!rows.length){el.innerHTML='<div class="empty">Нет объявлений за выбранный период</div>';return;}
  el.innerHTML=rows.map(l=>`
    <div class="item ${state.open.has(l.id)?'open':''}" data-id="${l.id}">
      <div class="grid row">
        <div class="lst">
          <div class="chev"><img src="assets/chev-right.svg" width="8" height="13.6" alt=""></div>
          <img class="thumb" src="assets/thumb${l.thumb}.jpg" alt="">
          <div class="txt"><a class="name" href="#listing/${l.id}">${l.name}</a><span>№ ${l.id}</span></div>
        </div>
        <div class="svcs" data-svcs="${l.svcs.join(',')}">${l.svcs.map(chip).join('')}</div>
        <div class="cell">${l.active?'Услуга активна':'Услуга неактивна'}</div>
        <div class="cell" title="${l.methods.join(', ')}">${l.methods.join(', ')}</div>
        <div class="cell sum">${l.sum} ₼</div>
      </div>
      <div class="hist">${l.buys.map(b=>`
        <div class="grid p"><div></div>
          <div><span class="svc">${b[1]}</span></div>
          <div class="cell">${b[2]} – ${b[3]}</div>
          <div class="cell">${b[4]}</div>
          <div class="cell sum">${b[5]} ₼</div>
        </div>`).join('')}</div>
    </div>`).join('');
  fitChips();
}
// Сценарий «новая услуга»: если чипсы не помещаются — сворачиваем последние в «+N»
function fitChips(){
  document.querySelectorAll('.svcs').forEach(box=>{
    const all=box.dataset.svcs.split(',');
    let n=all.length;
    while(box.scrollWidth>box.clientWidth && n>1){
      n--;
      box.innerHTML=all.slice(0,n).map(chip).join('')+`<span class="svc">+${all.length-n}</span>`;
    }
  });
}
function renderStats(){const list=view();renderKPI(list);renderChips(list);renderRows(list);stickyOffsets();}
function stickyOffsets(){
  const ph=document.getElementById('page-head');
  document.getElementById('thead').style.top=(74+ph.offsetHeight)+'px';
}

// ===== events =====
document.getElementById('period').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  state.period=+b.dataset.d;
  document.querySelectorAll('#period button').forEach(x=>x.classList.toggle('on',x===b));
  renderStats();
});
document.getElementById('chips').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  state.filter=b.dataset.f;renderStats();
});
document.getElementById('rows').addEventListener('click',e=>{
  if(e.target.closest('.name')) return; // клик по марке/модели — переход, строка не раскрывается
  const row=e.target.closest('.row');if(!row)return;
  const item=row.parentElement, id=+item.dataset.id;
  state.open.has(id)?state.open.delete(id):state.open.add(id);
  item.classList.toggle('open');
});

// ===== cabinet operations table =====
(function(){
  const ops=[['22.09.2026, 10:58','38,00','10720224','VIP 30 дней'],['22.09.2026, 10:46','38,00','10720200','VIP 30 дней'],['16.09.2026, 21:24','38,00','10706521','VIP 30 дней'],['16.09.2026, 21:24','57,00','10005775','Премиум 30 дней'],['16.09.2026, 19:36','38,00','10706260','VIP 30 дней'],['16.09.2026, 19:35','57,00','10603182','Премиум 30 дней'],['16.09.2026, 13:01','57,00','10705097','Премиум 30 дней'],['16.09.2026, 09:58','57,00','10411657','Премиум 30 дней']];
  document.getElementById('ops').innerHTML=`<div class="r h"><span>Дата</span><span>Сумма</span><span>Объявление</span><span>Услуга</span><span></span></div>`+
    ops.map(o=>`<div class="r"><span>${o[0]}</span><span>↑ ${o[1]} AZN</span><a class="id">#${o[2]}</a><span>${o[3]}</span><span class="more">Подробнее</span></div>`).join('');
})();

// ===== listing stub =====
function renderListing(id){
  const l=LISTINGS.find(x=>x.id===id)||LISTINGS[0];
  document.getElementById('stub').innerHTML=`
    <a class="back" href="#stats">← Назад к статистике</a>
    <div class="stub-card"><img src="assets/thumb${l.thumb}.jpg" alt="">
      <div><h1>${l.name}, ${l.year}</h1><p>Объявление № ${l.id}</p>
      <div class="note">Это заглушка страницы объявления. В прототипе здесь проверяется только переход по клику на марку и модель.</div></div>
    </div>`;
}

// ===== router =====
function route(){
  const h=location.hash.replace('#','')||'cabinet';
  const [page,arg]=h.split('/');
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  if(page==='stats'){document.getElementById('v-stats').classList.add('active');renderStats();}
  else if(page==='listing'){document.getElementById('v-listing').classList.add('active');renderListing(+arg);}
  else document.getElementById('v-cabinet').classList.add('active');
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
window.addEventListener('resize',()=>{if(location.hash.startsWith('#stats'))stickyOffsets();});
route();
