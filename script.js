const grinds = ['beans', 'filter', 'turkish', 'espresso'];
const coffees = [
  {name:'Ethiopia',variety:'Yirgacheffe',nameRu:'Эфиопия',varietyRu:'Йиргачефф',origin:'ЭФИОПИЯ · ЙИРГАЧЕФФ',originEn:'ETHIOPIA · YIRGACHEFFE',country:'Эфиопия',description:'Солнечный лот с высоты 2 000 метров. Чистый, цветочный и удивительно сочный.',descriptionEn:'A sunlit coffee grown at 2,000 metres. Clean, floral and wonderfully juicy.',notes:['бергамот','жасмин','персик'],notesEn:['bergamot','jasmine','peach'],acidity:5,body:2,price:890,color:'#c96e43',label:'#f1d7ae',code:'01 / WASHED',shape:'ethiopia'},
  {name:'Colombia',variety:'Supremo',nameRu:'Колумбия',varietyRu:'Супремо',origin:'КОЛУМБИЯ · УИЛА',originEn:'COLOMBIA · HUILA',country:'Колумбия',description:'Сбалансированный кофе с карамельной сладостью и долгим, мягким послевкусием.',descriptionEn:'A balanced cup with caramel sweetness and a long, mellow finish.',notes:['красное яблоко','карамель','какао'],notesEn:['red apple','caramel','cocoa'],acidity:3,body:4,price:790,color:'#71836a',label:'#e6d5b4',code:'02 / HONEY',shape:'colombia'},
  {name:'Brazil',variety:'Santos',nameRu:'Бразилия',varietyRu:'Сантос',origin:'БРАЗИЛИЯ · САН-ТОС',originEn:'BRAZIL · SANTOS',country:'Бразилия',description:'Комфортная классика на каждый день: округлая текстура и сладкий ореховый профиль.',descriptionEn:'An everyday classic with a rounded texture and a sweet, nutty profile.',notes:['фундук','молочный шоколад','слива'],notesEn:['hazelnut','milk chocolate','plum'],acidity:2,body:5,price:690,color:'#b78a54',label:'#efe0bd',code:'03 / NATURAL',shape:'brazil'},
  {name:'Kenya',variety:'AA',nameRu:'Кения',varietyRu:'AA',origin:'КЕНИЯ · КИРИНИАГА',originEn:'KENYA · KIRINYAGA',country:'Кения',description:'Яркий и искристый кофе с сочностью спелых ягод и насыщенным цитрусовым ароматом.',descriptionEn:'A bright, sparkling coffee bursting with ripe berries and vivid citrus aromas.',notes:['чёрная смородина','грейпфрут','мёд'],notesEn:['blackcurrant','grapefruit','honey'],acidity:5,body:3,price:990,color:'#a85345',label:'#efcfb8',code:'04 / AA',shape:'kenya'}
];
const shopProducts = [
  {name:'Бразилия · Сантос',nameEn:'Brazil · Santos',detail:'Кофе в зёрнах · 250 г',detailEn:'Whole bean coffee · 250 g',price:690},
  {name:'Дрип-пакеты · набор',nameEn:'Drip bags · set',detail:'7 дрип-пакетов',detailEn:'7 drip bags',price:890},
  {name:'Керамическая чашка',nameEn:'Ceramic cup',detail:'Мерч · 250 мл',detailEn:'Merch · 250 ml',price:1200}
];
const cafeMenu = {
  classic:[
    {name:'Эспрессо',nameEn:'Espresso',desc:'Плотный, сладкий шот на сезонном бленде.',descEn:'A rich, sweet shot made with our seasonal blend.',price:190,detail:'30 мл',detailEn:'30 ml'},
    {name:'Флэт уайт',nameEn:'Flat white',desc:'Двойной эспрессо и бархатистое молоко.',descEn:'A double espresso topped with silky milk.',price:320,detail:'180 мл',detailEn:'180 ml'},
    {name:'Фильтр дня',nameEn:'Daily filter',desc:'Чистая чашка на зерне свежей обжарки.',descEn:'A clean cup brewed with freshly roasted beans.',price:290,detail:'250 мл',detailEn:'250 ml'}
  ],
  signature:[
    {name:'Медовый раф',nameEn:'Honey raf',desc:'Эспрессо, сливки, цветочный мёд и щепотка соли.',descEn:'Espresso, cream, floral honey and a pinch of salt.',price:390,detail:'250 мл',detailEn:'250 ml'},
    {name:'Тоник & эспрессо',nameEn:'Espresso tonic',desc:'Яркий шот, цитрусовый тоник и свежий розмарин.',descEn:'A bright espresso shot, citrus tonic and fresh rosemary.',price:370,detail:'300 мл',detailEn:'300 ml'},
    {name:'Лавандовый латте',nameEn:'Lavender latte',desc:'Нежное молоко с домашним сиропом лаванды.',descEn:'Silky milk infused with our house-made lavender syrup.',price:390,detail:'250 мл',detailEn:'250 ml'}
  ],
  desserts:[
    {name:'Баскский чизкейк',nameEn:'Basque cheesecake',desc:'Сливочный центр и карамелизированная корочка.',descEn:'A creamy centre with a beautifully caramelised top.',price:390,detail:'1 кусочек',detailEn:'1 slice'},
    {name:'Финансье',nameEn:'Financier',desc:'Миндальный французский кекс с коричневым маслом.',descEn:'A French almond cake made with brown butter.',price:220,detail:'1 шт.',detailEn:'1 pc.'},
    {name:'Тарт лимонный',nameEn:'Lemon tart',desc:'Хрустящее тесто, курд и мягкая меренга.',descEn:'A crisp pastry shell, lemon curd and soft meringue.',price:350,detail:'1 кусочек',detailEn:'1 slice'}
  ]
};
const translations = {
  ru:{navCoffee:'Кофе',navMenu:'Меню',navVisit:'Найти нас',cart:'Корзина',heroEyebrow:'СВЕЖАЯ ОБЖАРКА · МОСКВА',heroTitle:'Кофе — это<br /><em>путешествие.</em>',heroDescription:'Находим выдающиеся лоты, бережно обжариваем и делимся тем, что действительно любим.',specTemperature:'Температура',specRoast:'Обжарка',specRoastValue:'Средняя / фильтр',specLocation:'Локация',specLocationValue:'Москва',heroLink:'Выбрать сорт',heroMenuLink:'Наше меню',heroRating:'Рейтинг Q-Grader',heroRoast:'Обжарка сегодня утром',marqueeText:'СВЕЖАЯ ОБЖАРКА КАЖДОЕ УТРО · БЕСПЛАТНАЯ ДОСТАВКА ОТ 3 000 ₽ · 100% АРАБИКА · ЛОТЫ ИЗ ЭФИОПИИ, КОЛУМБИИ И БРАЗИЛИИ ·',heroNote:'ОТКРОЙТЕ СВОЙ ВКУС',collectionEyebrow:'НАША КОЛЛЕКЦИЯ',collectionTitle:'Зёрна с <em>характером</em>',collectionDescription:'Каждая пачка — отдельная история<br />о месте, людях и вкусе.',artCaption:'ROASTED WITH CARE<br />IN MOSCOW',tasteNotes:'ВО ВКУСЕ',acidity:'КИСЛОТНОСТЬ',body:'ПЛОТНОСТЬ',grindLabel:'Помол',addToCart:'В корзину',coffeeWeight:'250 г · свежеобжаренный',collectionFootLeft:'СОРТА ДЛЯ ЭСПРЕССО И ФИЛЬТРА',manifestoLabel:'МЫ ВЕРИМ В ПРОСТЫЕ ВЕЩИ',manifestoTitle:'Хороший кофе начинается<br />с <em>уважения к зерну.</em>',manifestoSign:'От фермы до вашей чашки —<br />всё имеет значение.',menuEyebrow:'ЗАХОДИТЕ НА ЧАШКУ',menuTitle:'Меню <em>кофейни</em>',menuDescription:'Знакомая классика и новые<br />вкусовые сочетания.',tabClassic:'Классика',tabSignature:'Авторские напитки',tabDesserts:'Десерты',beansEyebrow:'ЗЁРНА ДОМОЙ',allBeans:'ВСЕ СОРТА · 250 Г',menuBottomLeft:'СДЕЛАНО С ЛЮБОВЬЮ К ДЕТАЛЯМ',menuBottomRight:'МЕНЮ СЕЗОНА · 2025',visitEyebrow:'ВАШЕ МЕСТО У НАС',visitTitle:'Останьтесь<br />на <em>ещё одну.</em>',visitDescription:'Забронируйте столик или оформите предзаказ — мы подготовим всё к вашему приходу.',address:'МОСКВА, БОЛЬШАЯ НИКИТСКАЯ, 22',hours:'КАЖДЫЙ ДЕНЬ · 08:00—21:00',yourName:'Как к вам обращаться',namePlaceholder:'Ваше имя',cafeLocation:'Кофейня',chooseCafe:'Выберите кофейню',dateLabel:'Дата',timeLabel:'Время',timePlaceholder:'Время',bookingButton:'Забронировать столик',bookingCaption:'Мы свяжемся с вами для подтверждения брони.',footerTagline:'КОФЕ, КОТОРЫЙ ОСТАЁТСЯ С ВАМИ.',drawerEyebrow:'ВАШ ВЫБОР',closeCart:'Закрыть корзину',emptyCart:'Здесь пока тихо.<br />Выберите кофе по душе.',continueShopping:'К выбору кофе',total:'ИТОГО',checkout:'Оформить заказ',deliveryNote:'Доставка рассчитывается при оформлении',grinds:{beans:'В зёрнах',filter:'Под фильтр',turkish:'Под турку',espresso:'Эспрессо'},chooseGrind:'Выбрать помол',beanWeight:'250 г',inCafe:'В кофейне',remove:'Убрать',decrease:'Уменьшить количество',increase:'Увеличить количество',originLabel:'Страна и регион',coffeeAdded:'добавлен в корзину',drinkAdded:'добавлено в корзину',orderAccepted:'Заказ принят — скоро свяжемся с вами',bookingThanks:'{name}, спасибо! Скоро подтвердим бронирование.',grindAria:'Выбрать помол',previous:'Предыдущий сорт',next:'Следующий сорт',openCart:'Открыть корзину',languageTarget:'Switch language to English',sectionCount:'01 — 04'},
  en:{navCoffee:'Coffee',navMenu:'Menu',navVisit:'Visit us',cart:'Cart',heroEyebrow:'FRESHLY ROASTED · MOSCOW',heroTitle:'Coffee is a<br /><em>journey.</em>',heroDescription:'We seek out remarkable lots, roast them with care and share the coffees we truly love.',specTemperature:'Temperature',specRoast:'Roast',specRoastValue:'Medium / filter',specLocation:'Location',specLocationValue:'Moscow',heroLink:'Choose your coffee',heroMenuLink:'Our menu',heroRating:'Q-Grader score',heroRoast:'Roasted this morning',marqueeText:'FRESHLY ROASTED EVERY MORNING · FREE DELIVERY OVER $35 · 100% ARABICA · SELECT LOTS FROM ETHIOPIA, COLOMBIA & BRAZIL ·',heroNote:'FIND YOUR FLAVOUR',collectionEyebrow:'OUR COLLECTION',collectionTitle:'Beans with <em>character</em>',collectionDescription:'Every bag tells a different story<br />of place, people and flavour.',artCaption:'ROASTED WITH CARE<br />IN MOSCOW',tasteNotes:'TASTING NOTES',acidity:'ACIDITY',body:'BODY',grindLabel:'Grind',addToCart:'Add to bag',coffeeWeight:'250 g · freshly roasted',collectionFootLeft:'COFFEES FOR ESPRESSO & FILTER',manifestoLabel:'WE BELIEVE IN THE SIMPLE THINGS',manifestoTitle:'Great coffee begins<br />with <em>respect for the bean.</em>',manifestoSign:'From the farm to your cup —<br />every detail matters.',menuEyebrow:'COME IN FOR A CUP',menuTitle:'Our café <em>menu</em>',menuDescription:'Familiar favourites and new<br />flavour combinations.',tabClassic:'Classics',tabSignature:'Signature drinks',tabDesserts:'Desserts',beansEyebrow:'BEANS TO TAKE HOME',allBeans:'ALL COFFEES · 250 G',menuBottomLeft:'MADE WITH LOVE FOR THE DETAILS',menuBottomRight:'SEASONAL MENU · 2025',visitEyebrow:'YOUR PLACE WITH US',visitTitle:'Stay for<br /><em>one more.</em>',visitDescription:'Book a table or place an order ahead — we’ll have everything ready when you arrive.',address:'MOSCOW, BOLSHAYA NIKITSKAYA, 22',hours:'DAILY · 08:00—21:00',yourName:'What should we call you?',namePlaceholder:'Your name',cafeLocation:'Café',chooseCafe:'Choose a café',dateLabel:'Date',timeLabel:'Time',timePlaceholder:'Select a time',bookingButton:'Book a table',bookingCaption:'We’ll be in touch to confirm your booking.',footerTagline:'COFFEE THAT STAYS WITH YOU.',drawerEyebrow:'YOUR SELECTION',closeCart:'Close cart',emptyCart:'Nothing here just yet.<br />Find a coffee you love.',continueShopping:'Explore the coffee',total:'TOTAL',checkout:'Place your order',deliveryNote:'Delivery is calculated at checkout',grinds:{beans:'Whole bean',filter:'Filter',turkish:'Turkish',espresso:'Espresso'},chooseGrind:'Choose grind',beanWeight:'250 g',inCafe:'At the café',remove:'Remove',decrease:'Decrease quantity',increase:'Increase quantity',originLabel:'Origin',coffeeAdded:'added to your bag',drinkAdded:'added to your bag',orderAccepted:'Order received — we’ll be in touch soon',bookingThanks:'Thank you, {name}! We’ll confirm your booking soon.',grindAria:'Choose grind',previous:'Previous coffee',next:'Next coffee',openCart:'Open cart',languageTarget:'Переключить язык на русский',sectionCount:'01 — 04'}
};
let language = 'ru';
let activeCoffee = 0;
let cart = [];
let slideLocked = false;
let toastTimer;
const $ = (selector) => document.querySelector(selector);
const coffeeArt = $('#coffeeArt');
const coffeeInfo = $('#coffeeInfo');
const tr = (key) => translations[language][key];
const coffeeName = (coffee) => language === 'ru' ? `${coffee.nameRu} ${coffee.varietyRu}` : `${coffee.name} ${coffee.variety}`;
const money = (amount) => `${amount.toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US')} ₽`;

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = language === 'ru' ? 'ROAST // LAB — кофе с характером' : 'ROAST // LAB — coffee with character';
  document.querySelector('meta[name="description"]').content = language === 'ru'
    ? 'ROAST // LAB — спешелти-кофейня и обжарщик зерна. Свежая обжарка, авторские напитки и десерты.'
    : 'ROAST // LAB — specialty coffee shop and roastery. Freshly roasted coffee, signature drinks and desserts.';
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = tr(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(node => { node.innerHTML = tr(node.dataset.i18nHtml); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => { node.placeholder = tr(node.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', tr(node.dataset.i18nAria)); });
  $('#languageLabel').textContent = language.toUpperCase();
  $('#languageToggle').setAttribute('aria-label', tr('languageTarget'));
  $('#languageToggle').title = tr('languageTarget');
  $('#openCart').setAttribute('aria-label', tr('openCart'));
  $('#prevCoffee').setAttribute('aria-label', tr('previous'));
  $('#nextCoffee').setAttribute('aria-label', tr('next'));
  $('#heroGrind').innerHTML = grindOptions();
  $('#heroGrind').setAttribute('aria-label', tr('grindAria'));
  const location = $('select[name="location"]');
  location.options[1].textContent = language === 'ru' ? 'Большая Никитская, 22' : '22 Bolshaya Nikitskaya St.';
  location.options[2].textContent = language === 'ru' ? 'Хлебозавод №9, Бойлерная' : 'Bread Factory No. 9, Boiler Room';
  renderCoffee();
  renderMenu(document.querySelector('.menu-tab.active').dataset.category);
  renderBeanMenu();
  renderCart();
}
function grindOptions() {
  return grinds.map(grind => `<option value="${grind}">${tr('grinds')[grind]}</option>`).join('');
}
function bagIllustration(coffee) {
  const shapes = {
    ethiopia:'<circle cx="180" cy="235" r="48" fill="none" stroke="#c96e43" stroke-width="1.3"/><circle cx="180" cy="235" r="35" fill="none" stroke="#c96e43" stroke-width=".8"/><path d="M180 191c-15 20-15 66 0 88m0-88c15 20 15 66 0 88m-42-44h84" fill="none" stroke="#c96e43" stroke-width="1"/>',
    colombia:'<path d="M143 208c18-20 56-20 74 0m-84 20c20-23 74-23 94 0m-84 20c17-20 57-20 74 0m-65 20c14-16 42-16 56 0" fill="none" stroke="#71836a" stroke-width="2"/><circle cx="180" cy="227" r="4" fill="#71836a"/><circle cx="164" cy="248" r="3" fill="#71836a"/><circle cx="197" cy="249" r="3" fill="#71836a"/>',
    brazil:'<path d="M145 201h70v75h-70z" fill="none" stroke="#b78a54" stroke-width="1.2"/><path d="M145 215h70m-70 14h70m-70 14h70m-70 14h70" stroke="#b78a54" stroke-width="1"/><path d="M158 201v75m15-75v75m15-75v75m15-75v75" stroke="#b78a54" stroke-width=".7"/>',
    kenya:'<path d="M180 196c-30 24-30 50 0 74 30-24 30-50 0-74Z" fill="none" stroke="#a85345" stroke-width="1.4"/><path d="M180 198v70m0-52-18-12m18 27 20-14m-20 30-18-11m18 26 20-14" fill="none" stroke="#a85345" stroke-width="1.2"/><circle cx="180" cy="232" r="5" fill="#a85345"/>'
  };
  const artId = coffee.shape;
  return `<svg viewBox="0 0 360 370" role="img" aria-label="${language === 'ru' ? 'Пачка кофе ' : 'Coffee bag '}${coffeeName(coffee)}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bagTone-${artId}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#e4d9cb"/><stop offset=".5" stop-color="#f5eee5"/><stop offset="1" stop-color="#d8cbbb"/></linearGradient><filter id="bagShadow-${artId}" x="-40%" y="-30%" width="180%" height="190%"><feDropShadow dx="0" dy="18" stdDeviation="13" flood-color="#47372a" flood-opacity=".2"/></filter></defs><ellipse cx="180" cy="334" rx="91" ry="13" fill="#9e8872" opacity=".17"/><g filter="url(#bagShadow-${artId})"><path d="M111 57 125 39h110l14 18 13 35-9 218c-1 12-9 19-21 20H128c-12-1-20-8-21-20L98 92z" fill="url(#bagTone-${artId})" stroke="#c7b9a9" stroke-width="1.2"/><path d="M111 57h138l9 35H98z" fill="#d7cabb"/><path d="M124 46h112m-112 6h112" stroke="#b6a695" stroke-width="1"/><path d="M110 96h140" stroke="#c8b9a8" stroke-width=".8"/><path d="M111 290h140" stroke="#c8b9a8" stroke-width=".8"/><path d="M129 104h104v173H129z" fill="${coffee.label}"/><path d="M129 104h104v28H129z" fill="${coffee.color}"/><text x="181" y="122" text-anchor="middle" fill="#fff8ef" font-family="Arial,sans-serif" font-size="7" letter-spacing="2">ROAST // LAB</text>${shapes[coffee.shape]}<text x="181" y="299" text-anchor="middle" fill="#5d4738" font-family="Arial,sans-serif" font-size="7" letter-spacing="1.6">${coffee.code}</text><text x="181" y="317" text-anchor="middle" fill="#8b7664" font-family="Arial,sans-serif" font-size="6" letter-spacing="1.5">SPECIALTY COFFEE · 250 G</text><path d="M119 58v31m122-31v31" stroke="#eee6dc" stroke-width="1" opacity=".8"/></g></svg>`;
}
function updateProfile(id, value) {
  $(`#${id}`).innerHTML = Array.from({length:5}, (_, i) => `<i class="${i < value ? 'on' : ''}"></i>`).join('');
}
function renderCoffee() {
  const coffee = coffees[activeCoffee];
  const previous = coffees[(activeCoffee - 1 + coffees.length) % coffees.length];
  const next = coffees[(activeCoffee + 1) % coffees.length];
  coffeeArt.innerHTML = bagIllustration(coffee);
  $('#prevCoffeeArt').innerHTML = bagIllustration(previous);
  $('#nextCoffeeArt').innerHTML = bagIllustration(next);
  $('#coffeeOrigin').textContent = language === 'ru' ? coffee.origin : coffee.originEn;
  $('#coffeeIndex').textContent = `${String(activeCoffee + 1).padStart(2,'0')} / 04`;
  $('#coffeeName').innerHTML = language === 'ru' ? `${coffee.nameRu}<br /><em>${coffee.varietyRu}</em>` : `${coffee.name}<br /><em>${coffee.variety}</em>`;
  $('#coffeeDescription').textContent = language === 'ru' ? coffee.description : coffee.descriptionEn;
  $('#coffeeNotes').innerHTML = (language === 'ru' ? coffee.notes : coffee.notesEn).map(note => `<span>${note}</span>`).join('');
  $('#coffeePrice').textContent = money(coffee.price);
  $('#progressBar').style.width = `${(activeCoffee + 1) * 25}%`;
  updateProfile('acidity', coffee.acidity);
  updateProfile('body', coffee.body);
}
function changeCoffee(direction) {
  if (slideLocked) return;
  slideLocked = true;
  const moveNext = direction > 0;
  coffeeArt.classList.add('leaving', moveNext ? 'leaving-left' : 'leaving-right');
  coffeeInfo.classList.add('changing');
  window.setTimeout(() => {
    activeCoffee = (activeCoffee + direction + coffees.length) % coffees.length;
    renderCoffee();
    coffeeArt.classList.add('entering', moveNext ? 'enter-from-right' : 'enter-from-left');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      coffeeArt.classList.remove('entering','enter-from-right','enter-from-left','leaving','leaving-left','leaving-right');
      coffeeInfo.classList.remove('changing');
    }));
    window.setTimeout(() => { slideLocked = false; }, 700);
  }, 290);
}
const swipeHint = $('#swipeHint');
let swipeHintDismissed = false;
function dismissSwipeHint() {
  if (swipeHintDismissed) return;
  swipeHintDismissed = true;
  swipeHint.classList.remove('is-visible');
  swipeHint.classList.add('is-dismissed');
  swipeHint.setAttribute('aria-hidden', 'true');
}
function showSwipeHint() {
  if (swipeHintDismissed) return;
  swipeHint.classList.add('is-visible');
  swipeHint.setAttribute('aria-hidden', 'false');
  coffeeArt.classList.remove('demo-wiggle');
  void coffeeArt.offsetWidth;
  coffeeArt.classList.add('demo-wiggle');
}
coffeeArt.addEventListener('animationend', event => {
  if (event.animationName === 'coffee-wiggle') coffeeArt.classList.remove('demo-wiggle');
});
const coffeeSection = $('.coffee-section');
if ('IntersectionObserver' in window) {
  const swipeObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      showSwipeHint();
      swipeObserver.disconnect();
    }
  }, {threshold:0.25});
  swipeObserver.observe(coffeeSection);
} else {
  showSwipeHint();
}
$('#prevCoffee').addEventListener('click', () => { dismissSwipeHint(); changeCoffee(-1); });
$('#nextCoffee').addEventListener('click', () => { dismissSwipeHint(); changeCoffee(1); });

const swipeArea = $('.showcase');
let gesture = null;
function startGesture(x, y, source, target) {
  if (target.closest('button, select, a, input, textarea')) return;
  gesture = {startX:x, startY:y, currentX:x, source, horizontal:source === 'mouse', cancelled:false};
  if (source === 'mouse') swipeArea.classList.add('is-dragging');
}
function moveGesture(x, y, event) {
  if (!gesture) return;
  gesture.currentX = x;
  const dx = x - gesture.startX;
  const dy = y - gesture.startY;
  if (gesture.source === 'touch' && !gesture.horizontal && !gesture.cancelled) {
    if (Math.abs(dy) > Math.abs(dx) + 4) gesture.cancelled = true;
    else if (Math.abs(dx) > 5) gesture.horizontal = true;
  }
  if (gesture.horizontal && !gesture.cancelled && Math.abs(dx) > 3) {
    dismissSwipeHint();
    if (event.cancelable) event.preventDefault();
    coffeeArt.classList.add('dragging');
    coffeeArt.style.transform = `translateX(${Math.max(-70, Math.min(70, dx * 0.35))}px)`;
  }
}
function finishGesture(x) {
  if (!gesture) return;
  const dx = x - gesture.startX;
  const shouldChange = gesture.horizontal && !gesture.cancelled && Math.abs(dx) >= 40;
  coffeeArt.classList.remove('dragging');
  coffeeArt.style.transform = '';
  swipeArea.classList.remove('is-dragging');
  gesture = null;
  if (shouldChange) changeCoffee(dx < 0 ? 1 : -1);
}
swipeArea.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  if (touch) startGesture(touch.clientX, touch.clientY, 'touch', event.target);
}, {passive:true});
swipeArea.addEventListener('touchmove', event => {
  const touch = event.touches[0];
  if (touch) moveGesture(touch.clientX, touch.clientY, event);
}, {passive:false});
swipeArea.addEventListener('touchend', event => {
  const touch = event.changedTouches[0];
  finishGesture(touch ? touch.clientX : gesture?.currentX);
});
swipeArea.addEventListener('touchcancel', () => finishGesture(gesture?.currentX));
swipeArea.addEventListener('mousedown', event => {
  if (event.button !== 0) return;
  startGesture(event.clientX, event.clientY, 'mouse', event.target);
});
document.addEventListener('mousemove', event => {
  if (gesture?.source === 'mouse') moveGesture(event.clientX, event.clientY, event);
});
document.addEventListener('mouseup', event => {
  if (gesture?.source === 'mouse') finishGesture(event.clientX);
});
$('#addCoffee').addEventListener('click', () => addToCart({type:'coffee',coffeeIndex:activeCoffee,grind:$('#heroGrind').value,price:coffees[activeCoffee].price}));

function renderMenu(category='classic') {
  const grid = $('#menuGrid');
  grid.classList.add('fade-out');
  window.setTimeout(() => {
    grid.innerHTML = cafeMenu[category].map((item,index) => `<article class="menu-card"><div class="menu-card-top"><div><h3>${language === 'ru' ? item.name : item.nameEn}</h3><p>${language === 'ru' ? item.desc : item.descEn}</p></div><strong class="menu-card-price">${money(item.price)}</strong></div><div class="menu-card-bottom"><small>${(language === 'ru' ? item.detail : item.detailEn).toUpperCase()}</small><button class="menu-add" type="button" aria-label="${language === 'ru' ? `Добавить ${item.name} в корзину` : `Add ${item.nameEn} to cart`}" data-menu-item="${index}" data-category="${category}">+</button></div></article>`).join('');
    grid.classList.remove('fade-out');
  }, 160);
}
function markMenuInteracted() {
  menuGrid.classList.add('interacted');
  dismissMenuSwipeHint();
}
function selectMenuCategory(category) {
  document.querySelectorAll('.menu-tab').forEach(tab => {
    const selected = tab.dataset.category === category;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', selected ? 'true' : 'false');
  });
  markMenuInteracted();
  renderMenu(category);
}
document.querySelectorAll('.menu-tab').forEach(tab => tab.addEventListener('click', () => {
  selectMenuCategory(tab.dataset.category);
}));
$('#menuGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-menu-item]');
  if (!button) return;
  const item = cafeMenu[button.dataset.category][Number(button.dataset.menuItem)];
  addToCart({type:'drink',category:button.dataset.category,itemIndex:Number(button.dataset.menuItem),grind:'inCafe',price:item.price});
});

const menuGrid = $('#menuGrid');
const menuSwipeHint = $('#menuSwipeHint');
let menuHintDismissed = false;
function dismissMenuSwipeHint() {
  if (menuHintDismissed) return;
  menuHintDismissed = true;
  menuSwipeHint.classList.remove('is-visible');
  menuSwipeHint.setAttribute('aria-hidden', 'true');
}
function showMenuSwipeHint() {
  if (menuHintDismissed) return;
  menuSwipeHint.classList.add('is-visible');
  menuSwipeHint.setAttribute('aria-hidden', 'false');
  menuGrid.classList.remove('interacted');
  menuGrid.classList.add('is-demo-shift');
}
if ('IntersectionObserver' in window) {
  const menuObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      showMenuSwipeHint();
      menuObserver.disconnect();
    }
  }, {threshold:0.15});
  menuObserver.observe($('.menu-section'));
} else {
  showMenuSwipeHint();
}

let menuGesture = null;
function startMenuGesture(x, y, source, target) {
  if (target.closest('button, a, input, select, textarea')) return;
  menuGesture = {startX:x,startY:y,currentX:x,source,horizontal:source === 'mouse',cancelled:false};
  if (source === 'mouse') menuGrid.classList.add('is-dragging');
}
function moveMenuGesture(x, y, event) {
  if (!menuGesture) return;
  menuGesture.currentX = x;
  const dx = x - menuGesture.startX;
  const dy = y - menuGesture.startY;
  if (menuGesture.source === 'touch' && !menuGesture.horizontal && !menuGesture.cancelled) {
    if (Math.abs(dy) > Math.abs(dx) + 4) menuGesture.cancelled = true;
    else if (Math.abs(dx) > 5) menuGesture.horizontal = true;
  }
  if (menuGesture.horizontal && !menuGesture.cancelled && Math.abs(dx) > 5) {
    markMenuInteracted();
    if (event.cancelable) event.preventDefault();
  }
}
function finishMenuGesture(x) {
  if (!menuGesture) return;
  const dx = x - menuGesture.startX;
  const shouldChange = menuGesture.horizontal && !menuGesture.cancelled && Math.abs(dx) >= 45;
  menuGrid.classList.remove('is-dragging');
  menuGesture = null;
  if (!shouldChange) return;
  const categories = Object.keys(cafeMenu);
  const activeCategory = document.querySelector('.menu-tab.active').dataset.category;
  const activeIndex = categories.indexOf(activeCategory);
  const nextIndex = Math.max(0, Math.min(categories.length - 1, activeIndex + (dx < 0 ? 1 : -1)));
  if (nextIndex !== activeIndex) selectMenuCategory(categories[nextIndex]);
}
menuGrid.addEventListener('touchstart', event => {
  const touch = event.touches[0];
  if (touch) startMenuGesture(touch.clientX,touch.clientY,'touch',event.target);
}, {passive:true});
menuGrid.addEventListener('touchmove', event => {
  const touch = event.touches[0];
  if (touch) moveMenuGesture(touch.clientX,touch.clientY,event);
}, {passive:false});
menuGrid.addEventListener('touchend', event => {
  const touch = event.changedTouches[0];
  finishMenuGesture(touch ? touch.clientX : menuGesture?.currentX);
});
menuGrid.addEventListener('touchcancel', () => finishMenuGesture(menuGesture?.currentX));
menuGrid.addEventListener('mousedown', event => {
  if (event.button === 0) startMenuGesture(event.clientX,event.clientY,'mouse',event.target);
});
document.addEventListener('mousemove', event => {
  if (menuGesture?.source === 'mouse') moveMenuGesture(event.clientX,event.clientY,event);
});
document.addEventListener('mouseup', event => {
  if (menuGesture?.source === 'mouse') finishMenuGesture(event.clientX);
});
function renderBeanMenu() {
  $('#beanGrid').innerHTML = coffees.map((coffee,index) => `<article class="bean-card"><div class="bean-card-copy"><span>${language === 'ru' ? coffee.origin : coffee.originEn}</span><h3>${language === 'ru' ? `${coffee.nameRu} <em>${coffee.varietyRu}</em>` : `${coffee.name} <em>${coffee.variety}</em>`}</h3><p>${(language === 'ru' ? coffee.notes : coffee.notesEn).join(' · ')}</p></div><div class="bean-card-buy"><label class="sr-only" for="beanGrind${index}">${tr('chooseGrind')} ${coffeeName(coffee)}</label><select id="beanGrind${index}" aria-label="${tr('chooseGrind')} ${coffeeName(coffee)}">${grindOptions()}</select><button class="button button-dark" type="button" data-bean-index="${index}"><span>${tr('addToCart')} · ${money(coffee.price)}</span></button></div></article>`).join('');
}
$('#shop').addEventListener('click', event => {
  const button = event.target.closest('[data-shop-product]');
  if (!button) return;
  const productIndex = Number(button.dataset.shopProduct);
  addToCart({type:'product',productIndex,price:shopProducts[productIndex].price});
});
$('#beanGrid').addEventListener('click', event => {
  const button = event.target.closest('[data-bean-index]');
  if (!button) return;
  const index = Number(button.dataset.beanIndex);
  addToCart({type:'coffee',coffeeIndex:index,grind:$('#beanGrind'+index).value,price:coffees[index].price});
});
function itemName(item) {
  if (item.type === 'coffee') return coffeeName(coffees[item.coffeeIndex]);
  if (item.type === 'product') return language === 'ru' ? shopProducts[item.productIndex].name : shopProducts[item.productIndex].nameEn;
  const drink = cafeMenu[item.category][item.itemIndex];
  return language === 'ru' ? drink.name : drink.nameEn;
}
function addToCart(item) {
  const match = cart.find(entry => entry.type === item.type && entry.coffeeIndex === item.coffeeIndex && entry.productIndex === item.productIndex && entry.category === item.category && entry.itemIndex === item.itemIndex && entry.grind === item.grind);
  if (match) match.quantity += 1;
  else cart.push({...item,quantity:1,id:`${Date.now()}-${Math.random()}`});
  renderCart();
  dismissCoffeeCartHint();
  showToast(`${itemName(item)} ${item.type === 'drink' && language === 'ru' ? tr('drinkAdded') : tr('coffeeAdded')}`);
}
function dismissCoffeeCartHint() {
  const hint = $('#coffeeCartHint');
  hint.classList.add('is-dismissed');
  hint.setAttribute('aria-hidden', 'true');
  $('#addCoffee').classList.remove('cart-demo-pulse');
}
function updateFloatingCartButton() {
  const button = $('#floatingCheckout');
  const quantity = cart.reduce((sum,item) => sum + item.quantity,0);
  const visible = quantity > 0 && !drawer.classList.contains('open') && checkoutModal.hidden;
  button.classList.toggle('is-visible', visible);
  button.setAttribute('aria-hidden', visible ? 'false' : 'true');
  button.tabIndex = visible ? 0 : -1;
  $('#floatingCheckoutLabel').textContent = language === 'ru' ? 'Перейти к оформлению заказа' : 'Go to checkout';
  $('#floatingCheckoutCount').textContent = `(${quantity})`;
  button.setAttribute('aria-label', `${language === 'ru' ? 'Перейти к оформлению заказа' : 'Go to checkout'} (${quantity})`);
}
function renderCart() {
  const quantity = cart.reduce((sum,item) => sum + item.quantity,0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  $('#cartCount').textContent = quantity;
  $('#drawerCount').textContent = `(${quantity})`;
  $('#cartTotal').textContent = money(total);
  $('#cartEmpty').hidden = cart.length > 0;
  $('#cartFooter').hidden = cart.length === 0;
  $('#cartItems').innerHTML = cart.map(item => `<article class="cart-item"><div><h3>${itemName(item)}</h3><p>${item.type === 'coffee' ? `${tr('beanWeight')} · ${tr('grinds')[item.grind]}` : item.type === 'product' ? (language === 'ru' ? shopProducts[item.productIndex].detail : shopProducts[item.productIndex].detailEn) : tr('inCafe')}</p></div><strong class="cart-item-price">${money(item.price * item.quantity)}</strong><div class="cart-item-controls"><div class="quantity-control"><button type="button" data-action="decrease" data-id="${item.id}" aria-label="${tr('decrease')}">−</button><span>${item.quantity}</span><button type="button" data-action="increase" data-id="${item.id}" aria-label="${tr('increase')}">+</button></div><button class="remove-item" type="button" data-action="remove" data-id="${item.id}">${tr('remove')}</button></div></article>`).join('');
  updateFloatingCartButton();
}
$('#cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const item = cart.find(entry => entry.id === button.dataset.id);
  if (!item) return;
  if (button.dataset.action === 'increase') item.quantity += 1;
  if (button.dataset.action === 'decrease') item.quantity -= 1;
  if (button.dataset.action === 'remove' || item.quantity <= 0) cart = cart.filter(entry => entry.id !== item.id);
  renderCart();
});
const drawer = $('#cartDrawer');
const checkoutModal = $('#checkoutModal');
function setCartOpen(open) {
  drawer.classList.toggle('open',open);
  $('#drawerOverlay').classList.toggle('open',open);
  drawer.setAttribute('aria-hidden',open ? 'false' : 'true');
  document.body.classList.toggle('drawer-open',open);
  updateFloatingCartButton();
  if (open) $('#closeCart').focus();
}
let checkoutReturnFocus = null;
function setCheckoutModalOpen(open) {
  if (open) {
    checkoutReturnFocus = drawer.contains(document.activeElement) ? $('#openCart') : document.activeElement;
    setCartOpen(false);
    checkoutModal.hidden = false;
    checkoutModal.setAttribute('aria-hidden','false');
    document.body.classList.add('checkout-modal-open');
    updateFloatingCartButton();
    requestAnimationFrame(() => checkoutModal.classList.add('is-open'));
    $('#closeCheckoutModal').focus();
  } else {
    checkoutModal.classList.remove('is-open');
    checkoutModal.setAttribute('aria-hidden','true');
    document.body.classList.remove('checkout-modal-open');
    window.setTimeout(() => {
      checkoutModal.hidden = true;
      updateFloatingCartButton();
      if (checkoutReturnFocus && checkoutReturnFocus.isConnected) checkoutReturnFocus.focus();
      checkoutReturnFocus = null;
    }, 260);
  }
}
$('#openCart').addEventListener('click', () => setCartOpen(true));
$('#closeCart').addEventListener('click', () => setCartOpen(false));
$('#drawerOverlay').addEventListener('click', () => setCartOpen(false));
$('#continueShopping').addEventListener('click', () => setCartOpen(false));
document.addEventListener('keydown', event => {
  if (!checkoutModal.hidden && event.key === 'Tab') {
    const focusable = Array.from(checkoutModal.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
    return;
  }
  if (event.key !== 'Escape') return;
  if (!checkoutModal.hidden) setCheckoutModalOpen(false);
  else setCartOpen(false);
});
$('#checkoutButton').addEventListener('click', () => setCheckoutModalOpen(true));
$('#floatingCheckout').addEventListener('click', () => setCartOpen(true));
$('#closeCheckoutModal').addEventListener('click', () => setCheckoutModalOpen(false));
$('#continueCheckoutBrowsing').addEventListener('click', () => setCheckoutModalOpen(false));
checkoutModal.addEventListener('click', event => {
  if (event.target === checkoutModal) setCheckoutModalOpen(false);
});
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'),2600);
}
$('#bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const name = new FormData(event.currentTarget).get('name').trim();
  showToast(tr('bookingThanks').replace('{name}',name));
  event.currentTarget.reset();
});
const themeHint = $('#themeHint');
const themeHintTimer = window.setTimeout(() => {
  themeHint.classList.add('is-visible');
  themeHint.setAttribute('aria-hidden', 'false');
}, 1500);
document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => {
  const theme = button.dataset.themeChoice;
  document.body.dataset.theme = theme;
  document.querySelectorAll('[data-theme-choice]').forEach(option => {
    const selected = option === button;
    option.classList.toggle('active', selected);
    option.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
  if (theme !== 'paper') {
    clearTimeout(themeHintTimer);
    themeHint.classList.remove('is-visible');
    themeHint.setAttribute('aria-hidden', 'true');
  }
}));
$('#languageToggle').addEventListener('click', () => {
  language = language === 'ru' ? 'en' : 'ru';
  applyLanguage();
});

const initialTranslations = translations.ru;
$('#heroGrind').innerHTML = grindOptions();
applyLanguage();
