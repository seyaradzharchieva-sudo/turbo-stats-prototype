// ===== Локализация RU / AZ =====
// Термины сверены с азербайджанской версией turbo.az (меню, характеристики объявления, услуги).
const I18N = {
  ru: {
    // общие
    'nav.all':'Все объявления','nav.dealers':'Дилеры','nav.order':'На заказ','nav.catalog':'Автокаталог','nav.moto':'Мото',
    'nav.parts':'Запчасти и акссесуары','nav.partsShort':'Запчасти','nav.rent':'Аренда','nav.services':'Сервисы','nav.new':'Новое',
    'add':'Добавить','support':'Поддержка','help':'Помощь','fav':'Избранное','langSwitch':'AZ',
    // статистика
    'st.title':'Статистика платных услуг','st.sub':'Все покупки услуг за выбранный период',
    'days':'{n} дней',
    'k.views':'Просмотры','k.calls':'Звонки','k.fav':'Избранные','k.favM':'Избранное','k.spent':'Потрачено','k.count':'Куплено услуг','k.ads':'Объявлений с услугой','k.adsM':'Объявления',
    'tip.calls':['Сколько раз были совершены нажатия на кнопки "Показать номер" и "Позвонить".','Не учитываются нажатия от владельца объявления.'],
    'tip.fav':['Добавления в избранное: сколько пользователей сохранили ваш автомобиль.'],
    'st.listings':'Услуги по объявлениям','f.all':'Все','f.active':'Активные','f.inactive':'Неактивные',
    'th.listing':'Объявление','th.svc':'Услуги','th.period':'Период услуги','th.pay':'Способ оплаты','th.sum':'Итоговая сумма',
    'empty':'Нет объявлений за выбранный период','svc.active':'Услуга активна','svc.inactive':'Услуга неактивна',
    'svc.bump':'Поднятие','svc.vip':'VIP','svc.premium':'Премиум','times':'{n} раз','daysShort':'{n} дней',
    'pay.acc':'Личный счёт','pay.card':'Банковская карта',
    // объявление
    'crumb.salons':'Автосалоны','dealer':'Название автосалона','year':'год','toFav':'В избранное','report':'Пожаловаться',
    'views':'Просмотров','updated':'Обновлено','activeTill':'Активно до',
    'r.city':'Город','r.make':'Марка','r.model':'Модель','r.year':'Год выпуска','r.body':'Тип кузова','r.color':'Цвет','r.engine':'Двигатель','r.km':'Пробег',
    'r.gear':'Коробка передач','r.drive':'Привод','r.new':'Новая','r.seats':'Количество мест','r.owners':'Владельцы','r.state':'Состояние','r.market':'Версия для рынка',
    'baku':'Баку','no':'Нет','vinHint':'Проверяйте VIN перед покупкой автомобиля.','vinSearch':'Поиск в сети','readAll':'Читать полностью',
    'stat':'Статистика','statMore':'Подробная статистика','lg.no':'Платная услуга не применена:','lg.yes':'Платная услуга применена:','lg.off':'Объявление снято с продажи:',
    'adNum':'Номер объявления','edit':'Редактировать','del':'Удалить','writeSupport':'Написать в поддержку',
    'p.bump':'Поднять','p.bumpD':'Поднятие в поиске на первое место','p.vipD':'Поднятие в поиске и показ в специальном разделе','p.premD':'Поднятие в поиске и показ на главной странице',
    'p.lab1':'+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ','p.lab2':'+ ПОДНЯТИЕ КАЖДЫЙ ДЕНЬ + VIP','from':'от {n} AZN',
    'barter':'Бартер','credit':'Кредит','official':'Официальный представитель',
    'warn1':'Внимание!','warn2':'Не отправляйте аванс до осмотра автомобиля.',
    'slogan':'Надёжные автомобили с историей','sloganD':'Продажа новых и подержанных автомобилей с проверенной историей. Trade-in, кредит и лизинг на выгодных условиях.',
    'readMore':'Читать далее','nAds':'{n} объявлений','hours':'Понедельник - Суббота: 09:00 - 18:00','addr':'г. Баку, Сумгаитское шоссе, 6-ой км.',
    'since':'Продавец на Turbo.az с 20.08.2017','goSalon':'Перейти в салон','salonAds':'ОБЪЯВЛЕНИЯ САЛОНА','showAll':'Показать все',
    'today':'Баку, сегодня 12:30','salon':'Салон','month':'окт.',
    // мобильная «Ещё»
    'more':'Еще','langItem':'Azərbaycanca','contact':'Связаться с нами','ads':'Разместить рекламу','delCab':'Удалить личный кабинет','logout':'Выйти','full':'Полная версия',
    'tab.home':'Главная','tab.fav':'Избранное','tab.sell':'Продать','tab.cab':'Кабинет','tab.more':'Ещё','partsFull':'Запчасти и аксессуары','cabStats':'Статистика',
  },
  az: {
    'nav.all':'Bütün elanlar','nav.dealers':'Dilerlər','nav.order':'Sifarişlə','nav.catalog':'Avtokataloq','nav.moto':'Moto',
    'nav.parts':'Ehtiyat hissələr və aksesuarlar','nav.partsShort':'Ehtiyat hissələri','nav.rent':'İcarə','nav.services':'Xidmətlər','nav.new':'Yeni',
    'add':'Yeni elan','support':'Dəstək','help':'Yardım','fav':'Seçilmişlər','langSwitch':'RU',
    'st.title':'Ödənişli xidmətlərin statistikası','st.sub':'Seçilmiş dövr üzrə bütün xidmət alışları',
    'days':'{n} gün',
    'k.views':'Baxışlar','k.calls':'Zənglər','k.fav':'Seçilmişlər','k.favM':'Seçilmişlər','k.spent':'Xərclənib','k.count':'Alınmış xidmətlər','k.ads':'Xidmətli elanlar','k.adsM':'Elanlar',
    'tip.calls':['"Nömrəni göstər" və "Zəng et" düymələrinə neçə dəfə klik edildiyi.','Elan sahibinin klikləri nəzərə alınmır.'],
    'tip.fav':['Seçilmişlərə əlavə: avtomobilinizi neçə istifadəçinin yadda saxladığı.'],
    'st.listings':'Elanlar üzrə xidmətlər','f.all':'Hamısı','f.active':'Aktiv','f.inactive':'Qeyri-aktiv',
    'th.listing':'Elan','th.svc':'Xidmətlər','th.period':'Xidmət müddəti','th.pay':'Ödəniş üsulu','th.sum':'Yekun məbləğ',
    'empty':'Seçilmiş dövr üçün elan yoxdur','svc.active':'Xidmət aktivdir','svc.inactive':'Xidmət aktiv deyil',
    'svc.bump':'İrəli çək','svc.vip':'VIP','svc.premium':'Premium','times':'{n} dəfə','daysShort':'{n} gün',
    'pay.acc':'Şəxsi hesab','pay.card':'Bank kartı',
    'crumb.salons':'Avtosalonlar','dealer':'Avtosalonun adı','year':'il','toFav':'Seçilmişlərdə saxla','report':'Şikayət et',
    'views':'Baxışların sayı','updated':'Yeniləndi','activeTill':'Aktivdir','activeTillSuffix':' tarixinədək',
    'r.city':'Şəhər','r.make':'Marka','r.model':'Model','r.year':'Buraxılış ili','r.body':'Ban növü','r.color':'Rəng','r.engine':'Mühərrik','r.km':'Yürüş',
    'r.gear':'Sürətlər qutusu','r.drive':'Ötürücü','r.new':'Yeni','r.seats':'Yerlərin sayı','r.owners':'Sahiblər','r.state':'Vəziyyəti','r.market':'Hansı bazar üçün yığılıb',
    'baku':'Bakı','no':'Xeyr','vinHint':'Avtomobili almazdan əvvəl VIN-i yoxlayın.','vinSearch':'İnternetdə axtar','readAll':'Davamını oxu',
    'stat':'Statistika','statMore':'Ətraflı statistika','lg.no':'Ödənişli xidmət tətbiq edilməyib:','lg.yes':'Ödənişli xidmət tətbiq edilib:','lg.off':'Elan satışdan çıxarılıb:',
    'adNum':'Elanın nömrəsi','edit':'Redaktə et','del':'Sil','writeSupport':'Dəstəyə yaz',
    'p.bump':'İrəli çək','p.bumpD':'Axtarışda birinci yerə qaldırılma','p.vipD':'Axtarışda irəli çəkmə və xüsusi bölmədə göstərilmə','p.premD':'Axtarışda irəli çəkmə və ana səhifədə göstərilmə',
    'p.lab1':'+ HƏR GÜN İRƏLİ ÇƏKMƏ','p.lab2':'+ HƏR GÜN İRƏLİ ÇƏKMƏ + VIP','from':'{n} AZN-dən',
    'barter':'Barter','credit':'Kredit','official':'Rəsmi nümayəndə',
    'warn1':'Diqqət!','warn2':'Avtomobilə baxmadan beh göndərməyin.',
    'slogan':'Tarixçəsi olan etibarlı avtomobillər','sloganD':'Yoxlanılmış tarixçəli yeni və işlənmiş avtomobillərin satışı. Trade-in, kredit və lizinq sərfəli şərtlərlə.',
    'readMore':'Davamını oxu','nAds':'{n} elan','hours':'Bazar ertəsi - Şənbə: 09:00 - 18:00','addr':'Bakı ş., Sumqayıt şossesi, 6-cı km.',
    'since':'Satıcı 20.08.2017 tarixindən Turbo.az-da','goSalon':'Salona keç','salonAds':'SALONUN DİGƏR ELANLARI','showAll':'Hamısını göstər',
    'today':'Bakı, bugün 12:30','salon':'Salon','month':'okt.',
    'more':'Daha çox','langItem':'Русский','contact':'Bizimlə əlaqə','ads':'Reklam yerləşdir','delCab':'Şəxsi kabineti sil','logout':'Çıxış','full':'Tam versiya',
    'tab.home':'Əsas','tab.fav':'Seçilmişlər','tab.sell':'Sat','tab.cab':'Kabinet','tab.more':'Daha çox','partsFull':'Ehtiyat hissələr və aksesuarlar','cabStats':'Statistika',
  }
};

// значения характеристик
const VAL_AZ = {
  'Седан':'Sedan','Купе':'Kupe','Внедорожник':'Offroader / SUV','Кроссовер':'Krossover','Лифтбек':'Liftbek',
  'Чёрный':'Qara','Белый':'Ağ','Серый':'Boz','Серебристый':'Gümüşü','Чёрный матовый':'Qara mat','Оранжевый':'Narıncı','Тёмно-серый':'Tünd boz',
  'Задний':'Arxa','Передний':'Ön','Полный':'Tam','Автомат':'Avtomat',
  'Европа':'Avropa','Америка':'Amerika','Япония':'Yaponiya','Официальный дилер':'Rəsmi diler',
  'Не бита, не крашена':'Vuruğu yoxdur, rənglənməyib',
  'Литые диски':'Yüngül lehimli disklər','ABS':'ABS','Люк':'Lyuk','Датчик дождя':'Yağış sensoru','Центральный замок':'Mərkəzi qapanma',
  'Парктроник':'Park radarı','Кондиционер':'Kondisioner','Подогрев сидений':'Oturacaqların isidilməsi','Кожаный салон':'Dəri salon',
  'Камера заднего вида':'Arxa görüntü kamerası','Ксенон':'Ksenon lampalar','Боковые шторки':'Yan pərdələr','Вентиляция сидений':'Oturacaqların ventilyasiyası',
};

let LANG = (()=>{try{return localStorage.getItem('lang')||'ru'}catch(e){return 'ru'}})();
function t(k,vars){let s=(I18N[LANG][k]??I18N.ru[k]??k);if(vars&&typeof s==='string')for(const v in vars)s=s.replace('{'+v+'}',vars[v]);return s;}
function v(s){return LANG==='az'?(VAL_AZ[s]||s):s;}
function eng(s){return LANG==='az'?s.replace(' л.с.',' a.g.').replace(/(\d) л(?![а-яё])/,'$1 L').replace('Бензин','Benzin').replace('Дизель','Dizel'):s;}
function engShort(s){return eng(s.split(' / ')[0]);}
function km(n){return fmt(n)+(LANG==='az'?' km':' км');}
function lab(s){return LANG==='az'?s.replace('Поднятие','İrəli çək').replace('Премиум','Premium').replace(/(\d+) раз/,'$1 dəfə').replace(/(\d+) дней/,'$1 gün'):s;}
function setLang(l){LANG=l;try{localStorage.setItem('lang',l)}catch(e){}document.documentElement.lang=l;applyStatic();route(true);}
function applyStatic(){
  document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=t(el.dataset.i,el.dataset.n?{n:el.dataset.n}:null);});
  document.querySelectorAll('[data-i-html]').forEach(el=>{el.innerHTML=t(el.dataset.iHtml);});
  document.body.classList.toggle('lang-az',LANG==='az');
}

const DESC_AZ = {
  2912839:'BMW 3 seriya (F30) əla vəziyyətdə. Rəsmi dilerdə xidmət olunub, bütün servis tarixçəsi var. Bir dəst təkər hədiyyə. Maşının yanında razılaşma.',
  2918452:'BMW M4 Competition xDrive (G82). Frozen Black mat örtük, karbon paket, M oturacaqları. Rəsmi diler zəmanətindədir.',
  2899472:'Toyota Camry XV70, SE komplektasiyası. Bir sahib, xidmət yalnız dilerdə. Salonda istismar izi yoxdur.',
  2887105:'Ford Expedition MAX Limited. Səkkiz yer, panorama lyuku, adaptiv kruiz-kontrol. İdeal ailə avtomobili.',
  2908114:'Mercedes-Benz E 300 (W213, restaylinq). AMG Line paketi, Ambient Light işıqlandırması, Burmester audiosistemi, Head-up Display.',
  2911640:'BMW 320i (F30), Sport Line paketi. Təzə texniki xidmət, yeni əyləc diskləri və bəndləri. Əlavə xərc tələb etmir.',
  2915003:'Hyundai Tucson N Line. Rəqəmsal cihazlar paneli, açarsız giriş, HTRAC tam ötürücü. Zəmanətdədir.',
  2894721:'Nissan GT-R (R35), Katsura Orange rəngində. Titan işlənmiş qaz sistemi, trekdə istismar olunmayıb. Tam servis tarixçəsi.',
  2921047:'Toyota Land Cruiser Prado 150, restaylinq. Dizel, tam ötürücü, diferensial bloklanması, 7 yer.',
  2922318:'Yeni nəsil Kia Sportage (NQ5). Əyri ikiqat displey, panorama lyuku, tam ötürücü.',
  2919733:'Range Rover Sport Supercharged. Pnevmatik asqı, Harman/Kardon, təzə xidmət.',
  2923905:'Mercedes-AMG G 63, Edition 1 komplektasiyası. Karbon paket, Burmester, oturacaqların masajı.',
  2917260:'Mercedes-AMG G 63, gümüşü metallik rəngdə. Gecə paketi, 22 düymlük AMG diskləri.',
  2924411:'Lexus LX 570 Black Vision. 8 yer, Mark Levinson, dörd zonalı iqlim-kontrol.',
  2913584:'BMW M4 (F82), Competition paketi. Karbon dam, M oturacaqları, M Performance işlənmiş qaz sistemi.',
  2904472:'Nissan GT-R (R35) Black Edition. Recaro oturacaqları, Rays diskləri, tam xidmət tarixçəsi.',
  2901196:'Hyundai Tucson (TL, restaylinq). Bir sahib, rəsmi dilerdə xidmət olunub.',
  2925063:'Mercedes-Benz E 200 (W213, restaylinq). Avantgarde paketi, rəqəmsal cihazlar paneli, multisükan.',
  2920578:'Mercedes-AMG GT 63 S 4-Door Coupé. Mat örtük, keramik əyləclər, AMG aeropaketi.',
  2898821:'BMW 420i Gran Coupe (F36), M Sport paketi. Adaptiv LED faralar, baqajın elektrik ötürücüsü.',
  2926137:'BMW 330i (G20) M Sport. Live Cockpit Professional, Harman/Kardon, adaptiv asqı.',
};
