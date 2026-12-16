// ===== Прототип: Статистика платных услуг Turbo.az =====
const TODAY = d('22.10');
function d(s){const [dd,mm]=s.split('.').map(Number);return new Date(2026,mm-1,dd);}
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const ICON = {bump:'assets/bump.svg',vip:'assets/vip.svg',premium:'assets/premium.svg'};
const ORDER=['bump','vip','premium'];
const CARD='Банковская карта', ACC='Личный счёт';
const pay = s => s===ACC?t('pay.acc'):t('pay.card');
const isMobile = () => window.matchMedia('(max-width: 767px)').matches;

// purchase: [service, label, from, to, method, price]
const LISTINGS = [
  {id:2912839,name:'BMW 318',make:'BMW',model:'318',photos:['bmw318-1'],
   car:{year:2017,body:'Седан',color:'Чёрный',engine:'1.5 л / 136 л.с. / Бензин',km:98000,gear:'Автомат',drive:'Задний',seats:5,owners:2,state:'Не бита, не крашена',market:'Европа',price:32500,vin:'WBA8A3C51HK694218',
   desc:'BMW 3 серии (F30) в отличном состоянии. Обслуживалась у официального дилера, вся история сервиса. Один комплект резины в подарок. Торг у машины.',
   opts:['Литые диски','ABS','Датчик дождя','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Кожаный салон','Ксенон']},
   buys:[
    ['bump','Поднятие · 1 раз','08.10','22.10',ACC,1],
    ['bump','Поднятие · 5 раз','28.09','22.10',CARD,4],
    ['bump','Поднятие · 5 раз','22.09','22.10',ACC,4],
    ['vip','VIP · 30 дней','22.09','22.10',ACC,10],
    ['premium','Премиум · 30 дней','15.09','22.09',CARD,10],
    ['vip','VIP · 7 дней','15.09','22.09',ACC,4],
    ['vip','VIP · 30 дней','10.08','09.09',ACC,10],
  ]},
  {id:2918452,name:'BMW M4',make:'BMW',model:'M4',photos:['m4-2','m4-1'],
   car:{year:2022,body:'Купе',color:'Чёрный матовый',engine:'3.0 л / 510 л.с. / Бензин',km:18000,gear:'Автомат',drive:'Полный',seats:4,owners:1,state:'Не бита, не крашена',market:'Европа',price:189000,vin:'WBS33AZ09NCH41672',
   desc:'BMW M4 Competition xDrive (G82). Матовая плёнка Frozen Black, карбоновый пакет, M-ковши. На гарантии официального дилера.',
   opts:['Литые диски','ABS','Люк','Датчик дождя','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Кожаный салон','Камера заднего вида','Вентиляция сидений']},
   buys:[
    ['bump','Поднятие · 5 раз','14.10','24.10',ACC,4],
    ['vip','VIP · 30 дней','01.10','31.10',ACC,10],
    ['premium','Премиум · 30 дней','01.10','31.10',ACC,10],
  ]},
  {id:2899472,name:'Toyota Camry',make:'Toyota',model:'Camry',photos:['camry-1','camry-2'],
   car:{year:2020,body:'Седан',color:'Серый',engine:'2.5 л / 181 л.с. / Бензин',km:64000,gear:'Автомат',drive:'Передний',seats:5,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:46900,vin:'4T1B11HK5LU861234',
   desc:'Toyota Camry XV70 в комплектации SE. Один владелец, обслуживание только у дилера. Салон без следов эксплуатации.',
   opts:['Литые диски','ABS','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Камера заднего вида']},
   buys:[
    ['premium','Премиум · 30 дней','25.08','24.09',CARD,10],
    ['bump','Поднятие · 5 раз','01.08','10.08',CARD,4],
  ]},
  {id:2887105,name:'Ford Expedition',make:'Ford',model:'Expedition',photos:['exp-1','exp-2'],
   car:{year:2021,body:'Внедорожник',color:'Белый',engine:'3.5 л / 400 л.с. / Бензин',km:41000,gear:'Автомат',drive:'Полный',seats:8,owners:1,state:'Не бита, не крашена',market:'Америка',price:98000,vin:'1FMJK1KT6MEA12857',
   desc:'Ford Expedition MAX Limited. Восемь мест, панорамная крыша, адаптивный круиз-контроль. Идеальный семейный автомобиль.',
   opts:['Литые диски','ABS','Люк','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Кожаный салон','Камера заднего вида','Боковые шторки']},
   buys:[
    ['premium','Премиум · 30 дней','25.08','24.09',ACC,10],
    ['vip','VIP · 30 дней','28.07','27.08',ACC,10],
  ]},
  {id:2908114,name:'Mercedes-Benz E 300',make:'Mercedes',model:'E 300',photos:['e300-1'],
   car:{year:2021,body:'Седан',color:'Белый',engine:'2.0 л / 258 л.с. / Бензин',km:37000,gear:'Автомат',drive:'Задний',seats:5,owners:1,state:'Не бита, не крашена',market:'Европа',price:112000,vin:'W1KZF8DB4MA912305',
   desc:'Mercedes-Benz E 300 (W213, рестайлинг). Пакет AMG Line, подсветка Ambient Light, аудиосистема Burmester, Head-up Display.',
   opts:['Литые диски','ABS','Люк','Датчик дождя','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Кожаный салон','Камера заднего вида','Вентиляция сидений']},
   buys:[
    ['bump','Поднятие · 5 раз','16.10','26.10',ACC,4],
    ['vip','VIP · 7 дней','16.10','23.10',ACC,4],
  ]},
  {id:2911640,name:'BMW 320i',make:'BMW',model:'320i',photos:['bmw320-1','bmw320-2'],
   car:{year:2016,body:'Седан',color:'Чёрный',engine:'2.0 л / 184 л.с. / Бензин',km:112000,gear:'Автомат',drive:'Задний',seats:5,owners:2,state:'Не бита, не крашена',market:'Европа',price:33000,vin:'WBA8E1C54GK478213',
   desc:'BMW 320i (F30) в пакете Sport Line. Свежее ТО, новые тормозные диски и колодки. Без вложений.',
   opts:['Литые диски','ABS','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Ксенон']},
   buys:[
    ['bump','Поднятие · 5 раз','10.10','25.10',CARD,4],
    ['vip','VIP · 7 дней','18.10','25.10',CARD,4],
  ]},
  {id:2915003,name:'Hyundai Tucson',make:'Hyundai',model:'Tucson',photos:['tucson-1'],
   car:{year:2023,body:'Кроссовер',color:'Серый',engine:'1.6 л / 180 л.с. / Бензин',km:22000,gear:'Автомат',drive:'Полный',seats:5,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:57500,vin:'KMHJC81BBPU154872',
   desc:'Hyundai Tucson N Line. Цифровая приборная панель, бесключевой доступ, полный привод HTRAC. На гарантии.',
   opts:['Литые диски','ABS','Датчик дождя','Центральный замок','Парктроник','Кондиционер','Подогрев сидений','Камера заднего вида']},
   buys:[
    ['bump','Поднятие · 1 раз','27.09','28.09',ACC,1],
  ]},
  {id:2894721,name:'Nissan GT-R',make:'Nissan',model:'GT-R',photos:['gtr-2','gtr-1'],
   car:{year:2017,body:'Купе',color:'Оранжевый',engine:'3.8 л / 570 л.с. / Бензин',km:29000,gear:'Автомат',drive:'Полный',seats:4,owners:2,state:'Не бита, не крашена',market:'Япония',price:215000,vin:'JN1AR5EF8HM820145',
   desc:'Nissan GT-R (R35) в цвете Katsura Orange. Выхлоп титан, без трековой эксплуатации. Полная сервисная история.',
   opts:['Литые диски','ABS','Центральный замок','Кондиционер','Подогрев сидений','Кожаный салон','Камера заднего вида']},
   buys:[
    ['bump','Поднятие · 1 раз','24.09','25.09',CARD,1],
  ]},
  {id:2921047,name:'Toyota Land Cruiser Prado',make:'Toyota',model:'Land Cruiser Prado',photos:['prado-1'],
   car:{year:2019,body:'Внедорожник',color:'Чёрный',engine:'2.8 л / 177 л.с. / Дизель',km:86000,gear:'Автомат',drive:'Полный',seats:7,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:78000,vin:'JTEBR3FJ80K152847',
   desc:'Toyota Land Cruiser Prado 150, рестайлинг. Дизель, полный привод, блокировка дифференциала, 7 мест.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 7 дней','17.10','24.10',ACC,4],
    ['bump','Поднятие · 5 раз','14.10','24.10',ACC,4],
    ['premium','Премиум · 30 дней','10.08','09.09',CARD,10],
  ]},
  {id:2922318,name:'Kia Sportage',make:'Kia',model:'Sportage',photos:['sportage-1', 'sportage-2'],
   car:{year:2022,body:'Кроссовер',color:'Серый',engine:'1.6 л / 180 л.с. / Бензин',km:25000,gear:'Автомат',drive:'Полный',seats:5,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:49500,vin:'U5YPX81BBNL128463',
   desc:'Kia Sportage нового поколения (NQ5). Изогнутый двойной дисплей, панорамная крыша, полный привод.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['premium','Премиум · 7 дней','13.10','20.10',CARD,5],
    ['bump','Поднятие · 1 раз','19.10','20.10',CARD,1],
  ]},
  {id:2919733,name:'Range Rover Sport',make:'Land Rover',model:'Range Rover Sport',photos:['rrsport-1'],
   car:{year:2012,body:'Внедорожник',color:'Белый',engine:'5.0 л / 510 л.с. / Бензин',km:142000,gear:'Автомат',drive:'Полный',seats:5,owners:3,state:'Не бита, не крашена',market:'Европа',price:46000,vin:'SALLSAAE5CA742105',
   desc:'Range Rover Sport Supercharged. Пневмоподвеска, Harman/Kardon, свежее обслуживание.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 30 дней','05.09','05.10',ACC,10],
    ['bump','Поднятие · 5 раз','20.09','30.09',ACC,4],
  ]},
  {id:2923905,name:'Mercedes-AMG G 63',make:'Mercedes',model:'G 63 AMG',photos:['g63b-1'],
   car:{year:2021,body:'Внедорожник',color:'Чёрный',engine:'4.0 л / 585 л.с. / Бензин',km:21000,gear:'Автомат',drive:'Полный',seats:5,owners:1,state:'Не бита, не крашена',market:'Европа',price:395000,vin:'W1NYC7HJ2MX401532',
   desc:'Mercedes-AMG G 63 в комплектации Edition 1. Карбоновый пакет, Burmester, массаж сидений.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['premium','Премиум · 30 дней','01.10','31.10',ACC,10],
    ['vip','VIP · 30 дней','01.10','31.10',ACC,10],
    ['bump','Поднятие · 5 раз','15.10','25.10',ACC,4],
  ]},
  {id:2917260,name:'Mercedes-AMG G 63',make:'Mercedes',model:'G 63 AMG',photos:['g63s-1'],
   car:{year:2020,body:'Внедорожник',color:'Серебристый',engine:'4.0 л / 585 л.с. / Бензин',km:34000,gear:'Автомат',drive:'Полный',seats:5,owners:1,state:'Не бита, не крашена',market:'Европа',price:355000,vin:'W1NYC7HJ7LX365210',
   desc:'Mercedes-AMG G 63 в цвете серебристый металлик. Ночной пакет, 22-дюймовые диски AMG.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 30 дней','01.09','01.10',CARD,10],
    ['premium','Премиум · 30 дней','28.07','27.08',CARD,10],
  ]},
  {id:2924411,name:'Lexus LX 570',make:'Lexus',model:'LX 570',photos:['lx570-1'],
   car:{year:2019,body:'Внедорожник',color:'Белый',engine:'5.7 л / 367 л.с. / Бензин',km:58000,gear:'Автомат',drive:'Полный',seats:8,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:165000,vin:'JTJHY00W9K4295306',
   desc:'Lexus LX 570 Black Vision. 8 мест, Mark Levinson, четырёхзонный климат-контроль.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['premium','Премиум · 30 дней','28.09','28.10',ACC,10],
    ['bump','Поднятие · 1 раз','18.10','19.10',ACC,1],
  ]},
  {id:2913584,name:'BMW M4',make:'BMW',model:'M4',photos:['m4w-1'],
   car:{year:2018,body:'Купе',color:'Белый',engine:'3.0 л / 431 л.с. / Бензин',km:47000,gear:'Автомат',drive:'Задний',seats:4,owners:2,state:'Не бита, не крашена',market:'Америка',price:98000,vin:'WBS4Y9C51JAA85427',
   desc:'BMW M4 (F82) с пакетом Competition. Карбоновая крыша, M-сиденья, выхлоп M Performance.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 30 дней','30.08','30.09',CARD,10],
    ['bump','Поднятие · 5 раз','25.09','30.09',CARD,4],
  ]},
  {id:2904472,name:'Nissan GT-R',make:'Nissan',model:'GT-R',photos:['gtrb-1'],
   car:{year:2015,body:'Купе',color:'Чёрный',engine:'3.8 л / 550 л.с. / Бензин',km:41000,gear:'Автомат',drive:'Полный',seats:4,owners:2,state:'Не бита, не крашена',market:'Япония',price:165000,vin:'JN1AR5EF5FM280913',
   desc:'Nissan GT-R (R35) Black Edition. Сиденья Recaro, диски Rays, полная история обслуживания.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['premium','Премиум · 7 дней','26.07','02.08',ACC,5],
  ]},
  {id:2901196,name:'Hyundai Tucson',make:'Hyundai',model:'Tucson',photos:['tucson19-1'],
   car:{year:2019,body:'Кроссовер',color:'Тёмно-серый',engine:'2.0 л / 150 л.с. / Бензин',km:74000,gear:'Автомат',drive:'Передний',seats:5,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:33500,vin:'KM8J33A46KU921570',
   desc:'Hyundai Tucson (TL, рестайлинг). Один владелец, обслуживание у официального дилера.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['bump','Поднятие · 5 раз','22.08','01.09',CARD,4],
    ['vip','VIP · 7 дней','25.08','01.09',CARD,4],
  ]},
  {id:2925063,name:'Mercedes-Benz E 200',make:'Mercedes',model:'E 200',photos:['e200-1'],
   car:{year:2022,body:'Седан',color:'Серебристый',engine:'2.0 л / 197 л.с. / Бензин',km:19000,gear:'Автомат',drive:'Задний',seats:5,owners:1,state:'Не бита, не крашена',market:'Официальный дилер',price:98000,vin:'W1KZF4KB6NA403218',
   desc:'Mercedes-Benz E 200 (W213, рестайлинг). Пакет Avantgarde, цифровая приборная панель, мультируль.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['bump','Поднятие · 5 раз','11.10','21.10',ACC,4],
    ['premium','Премиум · 7 дней','13.10','20.10',ACC,5],
  ]},
  {id:2920578,name:'Mercedes-AMG GT 63 S',make:'Mercedes',model:'AMG GT 63 S',photos:['amggt-1'],
   car:{year:2020,body:'Лифтбек',color:'Чёрный матовый',engine:'4.0 л / 639 л.с. / Бензин',km:28000,gear:'Автомат',drive:'Полный',seats:5,owners:1,state:'Не бита, не крашена',market:'Европа',price:285000,vin:'WDD7X8KB1LA011247',
   desc:'Mercedes-AMG GT 63 S 4-Door Coupé. Матовая плёнка, керамические тормоза, аэропакет AMG.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 30 дней','20.10','19.11',CARD,10],
    ['premium','Премиум · 30 дней','20.10','19.11',CARD,10],
    ['bump','Поднятие · 5 раз','20.10','30.10',CARD,4],
  ]},
  {id:2898821,name:'BMW 420i Gran Coupe',make:'BMW',model:'420i',photos:['b420-1'],
   car:{year:2018,body:'Лифтбек',color:'Серый',engine:'2.0 л / 184 л.с. / Бензин',km:69000,gear:'Автомат',drive:'Задний',seats:5,owners:2,state:'Не бита, не крашена',market:'Европа',price:42000,vin:'WBA4H51080BH42361',
   desc:'BMW 420i Gran Coupe (F36) в пакете M Sport. Адаптивные LED-фары, электропривод багажника.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['bump','Поднятие · 5 раз','30.07','09.08',ACC,4],
    ['vip','VIP · 7 дней','30.07','06.08',ACC,4],
  ]},
  {id:2926137,name:'BMW 330i',make:'BMW',model:'330i',photos:['b330-1'],
   car:{year:2020,body:'Седан',color:'Чёрный',engine:'2.0 л / 258 л.с. / Бензин',km:52000,gear:'Автомат',drive:'Задний',seats:5,owners:1,state:'Не бита, не крашена',market:'Европа',price:58000,vin:'WBA5R11070FH53804',
   desc:'BMW 330i (G20) M Sport. Live Cockpit Professional, Harman/Kardon, адаптивная подвеска.',
   opts:['Литые диски', 'ABS', 'Датчик дождя', 'Центральный замок', 'Парктроник', 'Кондиционер', 'Подогрев сидений', 'Кожаный салон', 'Камера заднего вида']},
   buys:[
    ['vip','VIP · 7 дней','15.10','22.10',CARD,4],
    ['bump','Поднятие · 1 раз','21.10','22.10',CARD,1],
  ]},
];


const KPI = {
  7:{views:1184,calls:412,fav:3870},
  30:{views:4971,calls:1890,fav:14930},
  60:{views:8640,calls:3214,fav:24100},
  90:{views:12412,calls:4605,fav:33870},
};
const state = {period:30, filter:'all', open:new Set()};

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
const chip = s => `<span class="svc"><img src="${ICON[s]}" alt="">${t('svc.'+s)}</span>`;
const tipHtml = k => `<div class="tip">${t('tip.'+k).map(x=>`<p>${x}</p>`).join('')}</div>`;
function filtered(list){return list.filter(l=>state.filter==='all'||(state.filter==='active')===l.active);}
function chipsHtml(list){
  const a=list.filter(l=>l.active).length;
  return [['all',`${t('f.all')} (${list.length})`],['active',`${t('f.active')} (${a})`],['inactive',`${t('f.inactive')} (${list.length-a})`]]
    .map(([k,x])=>`<button data-f="${k}" class="${state.filter===k?'on':''}">${x}</button>`).join('');
}
function totals(list){return {spent:list.reduce((a,l)=>a+l.sum,0),count:list.reduce((a,l)=>a+l.buys.length,0),ads:list.length};}
function periodHtml(){return [7,30,60,90].map(n=>`<button data-d="${n}" class="${state.period===n?'on':''}">${t('days',{n})}</button>`).join('');}

// ===== десктоп: статистика =====
function renderStats(){
  const list=view(), k=KPI[state.period], T=totals(list);
  document.getElementById('period').innerHTML=periodHtml();
  const stat=(val,l,tip)=>`<div class="stat"><div><div class="v">${val}</div><div class="l">${l}</div></div>${tip?`<div class="info">${INFO_SVG}${tipHtml(tip)}</div>`:''}</div>`;
  document.getElementById('kpi').innerHTML=stat(fmt(k.views),t('k.views'))+stat(fmt(k.calls),t('k.calls'),'calls')+stat(fmt(k.fav),t('k.fav'),'fav')+
    stat(fmt(T.spent)+' ₼',t('k.spent'))+stat(T.count,t('k.count'))+stat(T.ads,t('k.ads'));
  document.getElementById('chips').innerHTML=chipsHtml(list);
  const rows=filtered(list), el=document.getElementById('rows');
  if(!rows.length){el.innerHTML=`<div class="empty">${t('empty')}</div>`;}
  else el.innerHTML=rows.map(l=>`
    <div class="item ${state.open.has(l.id)?'open':''}" data-id="${l.id}">
      <div class="grid row">
        <div class="lst">
          <div class="chev"><img src="assets/chev-right.svg" width="8" height="13.6" alt=""></div>
          <img class="thumb" src="assets/cars/${l.photos[0]}-s.jpg" alt="">
          <div class="txt"><a class="name" href="#listing/${l.id}">${l.name}</a><span>№ ${l.id}</span></div>
        </div>
        <div class="svcs" data-svcs="${l.svcs.join(',')}">${l.svcs.map(chip).join('')}</div>
        <div class="cell">${l.active?t('svc.active'):t('svc.inactive')}</div>
        <div class="cell">${l.methods.map(pay).join(', ')}</div>
        <div class="cell sum">${l.sum} ₼</div>
      </div>
      <div class="hist">${l.buys.map(b=>`
        <div class="grid p"><div></div>
          <div><span class="svc">${lab(b[1])}</span></div>
          <div class="cell">${b[2]} – ${b[3]}</div>
          <div class="cell">${pay(b[4])}</div>
          <div class="cell sum">${b[5]} ₼</div>
        </div>`).join('')}</div>
    </div>`).join('');
  fitChips(); stickyOffsets();
}
function fitChips(){
  document.querySelectorAll('#rows .svcs').forEach(box=>{
    const all=box.dataset.svcs.split(',');let n=all.length;
    while(box.scrollWidth>box.clientWidth&&n>1){n--;box.innerHTML=all.slice(0,n).map(chip).join('')+`<span class="svc">+${all.length-n}</span>`;}
  });
}
function stickyOffsets(){const ph=document.getElementById('page-head');document.getElementById('thead').style.top=(74+ph.offsetHeight)+'px';}

// ===== мобильная: статистика =====
function renderMStats(){
  const list=view(), k=KPI[state.period], T=totals(list);
  const cell=(val,l,tip)=>`<div class="mk"><div><b>${val}</b><span>${l}</span></div>${tip?`<div class="info" data-tip="${tip}">${INFO_SVG}${tipHtml(tip)}</div>`:''}</div>`;
  const rows=filtered(list);
  document.getElementById('mstats').innerHTML=`
    <div class="m-head"><h1>${t('st.title')}</h1><div class="period m-period">${periodHtml()}</div></div>
    <div class="m-kpi">${cell(fmt(k.views),t('k.views'))}${cell(fmt(k.calls),t('k.calls'),'calls')}${cell(fmt(k.fav),t('k.favM'),'fav')}${cell(fmt(T.spent)+' ₼',t('k.spent'))}${cell(T.count,t('k.count'))}${cell(T.ads,t('k.adsM'))}</div>
    <div class="m-list"><div class="m-h2">${t('st.listings')}</div><div class="chips m-chips">${chipsHtml(list)}</div>
    ${rows.length?rows.map(l=>`
      <div class="m-item ${state.open.has(l.id)?'open':''}" data-id="${l.id}">
        <div class="m-row">
          <div class="m-top"><span class="chev"><img src="assets/chev-right.svg" alt=""></span><img class="m-thumb" src="assets/cars/${l.photos[0]}-s.jpg" alt="">
            <div class="m-l"><a class="name" href="#listing/${l.id}">${l.name}</a><span>${l.active?t('svc.active'):t('svc.inactive')}</span></div>
            <div class="m-r"><b>${l.sum} ₼</b><span>№ ${l.id}</span></div></div>
          <div class="m-svcs">${l.svcs.map(chip).join('')}</div>
        </div>
        <div class="m-hist"><div class="m-hbox">${l.buys.map(b=>`<div class="m-p"><div><span>${lab(b[1])}</span><span class="pr">${b[5]} ₼</span></div><div class="s"><span>${pay(b[4])}</span><span>${b[2]} – ${b[3]}</span></div></div>`).join('')}</div></div>
      </div>`).join(''):`<div class="empty">${t('empty')}</div>`}
    </div>`;
}

// ===== мобильная: «Ещё» =====
function renderMore(){
  const it=(txt,extra='',href='')=>`<a class="mr" ${href?`href="${href}"`:''}>${txt}${extra}</a>`;
  document.getElementById('more').innerHTML=`
    <div class="m-simple">${t('more')}</div>
    <div class="mgrp">${it(t('langItem'),'','#lang')}</div>
    <div class="mgrp">${it(t('help'))}</div><div class="mgrp">${it(t('nav.catalog'))}</div><div class="mgrp">${it(t('nav.moto'))}</div>
    <div class="mgrp">${it(t('nav.all'))}${it(t('nav.dealers'))}${it(t('st.title'),`<em>${t('nav.new')}</em>`,'#stats')}${it(t('nav.order'))}${it(t('partsFull'))}${it(t('nav.rent'))}${it(t('contact'))}${it(t('ads'))}</div>
    <div class="mgrp">${it(t('delCab'))}</div><div class="mgrp">${it(t('logout'))}</div>
    <div class="mfull">${t('full')}</div>`;
}

// ===== кабинет: AZ-надписи поверх экспорта =====
let CAB_PATCHES=[];
fetch('cab_patches.json?v=1797425676').then(r=>r.json()).then(p=>{CAB_PATCHES=p;renderCab();}).catch(()=>{});
function renderCab(){
  const box=document.getElementById('cab-az'); if(!box) return;
  if(LANG!=='az'){box.innerHTML='';return;}
  box.innerHTML=`<div class="cz-top"><div class="w"><span>Tap.az</span><span>Bina.az</span><span>Boss.az</span><i></i><b>${t('support')}: (012) 526-47-47</b><span>${t('help')}</span><a href="#lang" class="lang">RU</a><span>Mesajlar</span><span>${t('fav')}</span><a class="acc" href="#cabinet">(055) 555-55-55</a></div></div>
  <div class="cz-red"><div class="w"><b>TURBO.AZ</b><span>${t('nav.all')}</span><span>${t('nav.dealers')}</span><span class="nw">${t('nav.order')}<em>${t('nav.new').toLowerCase()}</em></span><span>${t('nav.catalog')}</span><span>${t('nav.moto')}</span><span>${t('partsFull')}</span><span>${t('nav.rent')}</span><span class="add"><img src="assets/add.svg" alt="">${t('add')}</span></div></div>`+
  CAB_PATCHES.map(p=>`<span class="cz${p.c?' c':''}${p.b?' b':''}${p.ops?' ops':''}${p.wrap?' wrap':''}" style="left:${p.x}px;top:${p.y}px;min-width:${p.w}px;height:${p.h}px;background:${p.bg};color:${p.fg};font-size:${p.fs}px">${p.t}</span>`).join('');
}

// ===== страница объявления =====
function card(l){
  const svc=l.buys.some(b=>d(b[3])>=TODAY);
  return `<a class="lcard" href="#listing/${l.id}">
    <div class="lcard-ph"><img class="ph" src="assets/cars/${l.photos[0]}-s.jpg" alt="">
      <span class="lc-top"><img src="assets/icons/card-label1.svg" alt=""><img src="assets/icons/card-label2.svg" alt=""></span>
      <img class="lc-fav" src="assets/icons/card-fav.svg" alt="">
      <span class="lc-salon">${t('salon')}</span>
      ${svc?`<span class="lc-svc"><img src="assets/icons/svcm-premium.svg" alt=""><img src="assets/icons/svcm-vip.svg" alt=""></span>`:''}
    </div>
    <div class="lcard-d"><b>${fmt(l.car.price)} ₼</b><span class="m">${l.name}</span>
      <span class="s">${l.car.year}, ${engShort(l.car.engine)}, ${km(l.car.km)}</span><span class="c">${t('today')}</span></div>
  </a>`;
}
const row=(k,val,link)=>`<div class="tr"><span class="k">${t(k)}</span><span class="v${link?' u':''}">${val}</span></div>`;
function renderListing(id){
  const l=LISTINGS.find(x=>x.id===id)||LISTINGS[0], c=l.car, ph=l.photos;
  const desc=LANG==='az'?(DESC_AZ[l.id]||c.desc):c.desc;
  const till=LANG==='az'?`${t('activeTill')}: 15.11.2026${t('activeTillSuffix')}`:`${t('activeTill')}: 15.11.2026`;
  document.getElementById('lp').innerHTML=`
  <div class="crumbs"><div class="w"><a>${t('crumb.salons')}</a><i></i><a>${t('dealer')}</a><i></i><a>${l.make}</a><i></i><a>${l.model}</a></div></div>
  <div class="ad-title"><div class="w">
    <h1>${l.name}, ${engShort(c.engine)}, ${c.year} ${t('year')}, ${km(c.km)}</h1>
    <div class="acts"><span><img src="assets/icons/fav-title.svg" alt="">${t('toFav')}</span><span><img src="assets/icons/ban.svg" alt="">${t('report')}</span></div>
  </div></div>
  <div class="w lp-body">
    <div class="lp-left">
      <div class="gallery">
        <div class="main-ph" id="main-ph" style="--bg:url('assets/cars/${ph[0]}.jpg')"><img id="main-img" src="assets/cars/${ph[0]}.jpg" alt="${l.name}"></div>
        <div class="thumbs">${ph.map((p,i)=>`<button class="th${i?'':' on'}" data-p="${p}"><img src="assets/cars/${p}-s.jpg" alt=""></button>`).join('')}</div>
      </div>
      <div class="ad-stats"><span>№ ${l.id}</span><i></i><span>${t('views')}: ${fmt(1200+l.id%3000)}</span><i></i><span>${t('updated')}: 16.10.2026</span><i></i><span>${till}</span></div>
      <div class="rows">
        <div class="col">${row('r.city',t('baku'))}${row('r.make',l.make,1)}${row('r.model',l.model,1)}${row('r.year',c.year,1)}${row('r.body',v(c.body))}${row('r.color',v(c.color))}${row('r.engine',eng(c.engine))}${row('r.km',km(c.km))}</div>
        <div class="col">${row('r.gear',v(c.gear))}${row('r.drive',v(c.drive))}${row('r.new',t('no'))}${row('r.seats',c.seats)}${row('r.owners',c.owners)}${row('r.state',v(c.state))}${row('r.market',v(c.market))}</div>
      </div>
      <div class="vin-wrap"><div class="vin"><div><div class="vt">VIN: <b>${c.vin}</b><img src="assets/icons/copy.svg" alt=""></div><div class="vs">${t('vinHint')}</div></div><span class="btn-o">${t('vinSearch')}</span></div></div>
      <div class="desc"><p>${desc}</p><a>${t('readAll')}</a></div>
      <div class="opts">${c.opts.map(o=>`<span>${v(o)}</span>`).join('')}</div>
    </div>
    <div class="lp-right">
      <div class="st-head"><b>${t('stat')}</b><a href="#stats">${t('statMore')}</a></div>
      <div class="st-tabs"><span class="on"><img src="assets/icons/eye.svg" alt=""></span><span><img src="assets/icons/phone-tab.svg" alt=""></span></div>
      <div class="chart"><span class="y y20">20</span><span class="y y10">10</span>
        <div class="bars">${[[61,0],[31,0],[84,1],[84,1],[84,1],[75,0],[27,0]].map(([h,r])=>`<i style="height:${h}px" class="${r?'r':''}"></i>`).join('')}</div>
        <div class="xa"><span>1<br>${t('month')}</span><span></span><span></span><span>4<br>${t('month')}</span><span></span><span></span><span>7<br>${t('month')}</span></div>
      </div>
      <div class="legend"><div>${t('lg.no')}<i class="g"></i></div><div>${t('lg.yes')}<i class="r"></i></div><div>${t('lg.off')}<i class="l"></i></div></div>
      <div class="hr"></div>
      <div class="adnum"><span>${t('adNum')}</span><b>${l.id}</b></div>
      <div class="ed"><span class="btn-o">${t('edit')}</span><span class="btn-o red">${t('del')}</span></div>
      <div class="support"><img src="assets/icons/support.svg" alt="">${t('writeSupport')}</div>
      <div class="promo"><div><b>${t('p.bump')} <img src="assets/bump.svg" alt=""></b><small>${t('p.bumpD')}</small></div><span class="pbtn">${t('from',{n:3})}</span></div>
      <div class="promo lab"><div><div class="pd"><b>VIP <img src="assets/vip.svg" alt=""></b><small>${t('p.vipD')}</small></div><span class="plab vip">${t('p.lab1')}</span></div><span class="pbtn">${t('from',{n:5})}</span></div>
      <div class="promo lab"><div><div class="pd"><b>${t('svc.premium')} <img src="assets/premium.svg" alt=""></b><small>${t('p.premD')}</small></div><span class="plab prem">${t('p.lab2')}</span></div><span class="pbtn">${t('from',{n:7})}</span></div>
      <div class="fixed">
        <div class="price">${fmt(c.price)} ₼</div>
        <div class="bc"><span><img src="assets/icons/barter.svg" alt="">${t('barter')}</span><span><img src="assets/icons/credit.svg" alt="">${t('credit')}</span></div>
        <div class="dealer"><span class="av"><img src="assets/profile.svg" alt=""></span><div><b>${t('dealer')}</b><span>${t('official')}</span></div></div>
        <div class="phones"><div><img src="assets/icons/phone-dark.svg" alt=""><b>(050) 550-50-55</b></div><div><span></span><b>(050) 550-50-55</b></div></div>
        <div class="warn"><img src="assets/icons/warning.svg" alt=""><p><span>${t('warn1')}</span> ${t('warn2')}</p></div>
        <div class="slogan"><b>${t('slogan')}</b><p>${t('sloganD')}</p><span>${t('readMore')}</span></div>
        <a class="u cnt">${t('nAds',{n:LISTINGS.length})}</a>
        <div class="contacts"><div><img src="assets/icons/hours.svg" alt="">${t('hours')}</div><div><img src="assets/icons/location.svg" alt=""><span class="u">${t('addr')}</span></div><div><img src="assets/icons/user-add.svg" alt="">${t('since')}</div></div>
        <span class="btn-b">${t('goSalon')}</span>
      </div>
    </div>
  </div>
  <div class="similar"><div class="w"><div class="sh"><b>${t('salonAds')}</b><a class="u">${t('showAll')}</a></div>
    <div class="cards">${LISTINGS.filter(x=>x.id!==l.id).map(card).join('')}</div></div></div>`;
}

// ===== события =====
document.addEventListener('click',e=>{
  const per=e.target.closest('[data-d]'); if(per){state.period=+per.dataset.d;refresh();return;}
  const f=e.target.closest('[data-f]'); if(f){state.filter=f.dataset.f;refresh();return;}
  const lang=e.target.closest('a[href="#lang"]'); if(lang){e.preventDefault();setLang(LANG==='ru'?'az':'ru');return;}
  const th=e.target.closest('.th'); if(th){const p=th.dataset.p;document.getElementById('main-img').src=`assets/cars/${p}.jpg`;document.getElementById('main-ph').style.setProperty('--bg',`url('assets/cars/${p}.jpg')`);document.querySelectorAll('.th').forEach(x=>x.classList.toggle('on',x===th));return;}
  // мобильные подсказки (i): тап открывает, тап в любом месте закрывает
  const info=e.target.closest('#mstats .info');
  document.querySelectorAll('#mstats .info.show').forEach(x=>{if(x!==info)x.classList.remove('show');});
  if(info){info.classList.toggle('show');return;}
  if(e.target.closest('.name')) return; // марка/модель — переход, строка не раскрывается
  const it=e.target.closest('.item .row, .m-item .m-row'); if(it){const item=it.parentElement,id=+item.dataset.id;state.open.has(id)?state.open.delete(id):state.open.add(id);item.classList.toggle('open');}
});
function refresh(){ if(isMobile()) renderMStats(); else renderStats(); }

// ===== роутер =====
function route(keep){
  const h=location.hash.replace('#','')||'cabinet';
  const [page,arg]=h.split('/');
  const m=isMobile();
  document.querySelectorAll('.view').forEach(x=>x.classList.remove('active'));
  const show=id=>document.getElementById(id).classList.add('active');
  if(page==='stats'){ if(m){show('v-mstats');renderMStats();} else {show('v-stats');renderStats();} }
  else if(page==='listing'){show('v-listing');renderListing(+arg);}
  else if(m){show('v-more');renderMore();}
  else {show('v-cabinet');renderCab();}
  if(keep!==true) window.scrollTo(0,0);
}
let wasMobile=isMobile();
window.addEventListener('hashchange',()=>route());
window.addEventListener('resize',()=>{const m=isMobile();if(m!==wasMobile){wasMobile=m;route(true);}else if(!m&&location.hash.startsWith('#stats'))stickyOffsets();});
applyStatic(); route();
