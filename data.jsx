// data.jsx — контент лендинга «Деулино» (эко-отель, нац. парк «Мещёрский»)
// Источник цен и фактов: реальная страница базы. Фото — иллюстративные.

const PHONE = "8 (910) 613-72-60";
const PHONE_HREF = "tel:+79106137260";
const WA_HREF = "https://wa.me/79106137260";

const HERO = {
  kicker: "Эко-отель · нац. парк «Мещёрский» · Рязанская обл.",
  title: ["Загородный отдых", "в сосновом бору"],
  sub: "Тёплые домики, баня на дровах и река Пра в двух шагах. Для семьи, компании друзей или большого торжества — места хватит всем, хоть на двоих, хоть на двадцать.",
  cover: "assets/houses/lesovik/dvor/03-borzoi-sunset.png",
};

const STATS = [
  { n: "9.5/10", l: "оценка гостей" },
  { n: "7", l: "домов и номеров" },
  { n: "200 м", l: "до реки Пра" },
  { n: "55 км", l: "от Рязани" },
];

const USP = [
  {
    t: "Домики в Мещёрском парке",
    d: "Отдельные тёплые дома среди сосен национального парка «Мещёрский». Свой вход, своя территория, лес за окном.",
    img: "assets/houses/lesovik/spalnya-1/02-beige-polaroids.png",
  },
  {
    t: "Река Пра в двух шагах",
    d: "Песчаный пляж и река Пра примерно в 200 метрах: купание летом, рыбалка и тишина круглый год.",
    img: "assets/locations/rechka/01-cullinan-wash.png",
  },
  {
    t: "Банкеты и свадьбы",
    d: "Банкетный зал, беседки и фотозоны для свадеб, юбилеев и корпоративов под ключ.",
    img: "assets/locations/skazochnaya-usadba/01-wedding-sculptures.png",
  },
  {
    t: "С питомцами — бесплатно",
    d: "Приезжайте с собакой или кошкой: во всех домах размещение с питомцем бесплатное.",
    img: "assets/houses/lesovik/dvor/03-borzoi-sunset.png",
  },
];

// placeholder:true — фото пока нет, карточка-заглушка
const HOUSES = [
  {
    id: "krasniy-domik",
    name: "Красный домик",
    tag: "С баней на первом этаже",
    price: "2 223",
    cover: "assets/houses/krasniy-dom/kryltso/01-lv-tracksuit-porch.png",
    desc: "Уютный двухэтажный домик с собственной баней на первом этаже и жилой комнатой наверху. Двуспальная кровать, резное крыльцо и беседка с мангалом рядом. Для пары, которая приехала именно париться.",
    specs: ["2 гостя", "+1 доп. место", "баня на 1 этаже", "беседка и мангал"],
    gallery: [
      "assets/houses/krasniy-dom/spalnya/03-deer-tapestry-bed.png",
      "assets/houses/krasniy-dom/spalnya/02-cozy-sofa-coffee.png",
      "assets/houses/krasniy-dom/banya/02-banya-hats-gucci-suit.png",
      "assets/houses/krasniy-dom/kryltso/01-lv-tracksuit-porch.png",
    ],
  },
  {
    id: "dalnyaya-izbushka",
    name: "Дальняя избушка",
    tag: "Просторная, сдаётся по половинам",
    price: "4 723",
    cover: "assets/locations/dalniy-dom/01-gucci-tracksuit-shashlik.png",
    desc: "Большой дом 70 м² с гостиной и кухней на краю базы. Сдаётся целиком на пятерых или по половинам — для семьи или двух компаний.",
    specs: ["до 5 гостей", "70 м²", "гостиная и кухня", "по половинам — от 2 834 ₽"],
    gallery: ["assets/locations/dalniy-dom/02-hookah-oysters-interior.png"],
  },
  {
    id: "izbushka",
    name: "Избушка",
    tag: "Дом с мансардой",
    price: "5 667",
    cover: "assets/locations/obitaemiy-dom/01-rose-dome-dior.png",
    desc: "Вместительный дом с мансардой для дней рождения, встреч и праздников. Работает круглый год, рядом беседка и большой двор.",
    specs: ["до 8 гостей", "мансарда", "всесезонно", "беседка во дворе"],
    gallery: [
      "assets/locations/obitaemiy-dom/05-oksana-birthday-kids-gucci.png",
      "assets/locations/obitaemiy-dom/03-winter-snowman-borzoi.png",
      "assets/locations/obitaemiy-dom/02-wedding-guys-vests.png",
    ],
  },
  {
    id: "lesovik",
    name: "Лесовик",
    tag: "Большой дом для компании",
    price: "6 612",
    cover: "assets/houses/lesovik/dvor/03-borzoi-sunset.png",
    desc: "Просторный дом на большую компанию: спальни, кухня-гостиная, бильярд в беседке и большой двор среди сосен.",
    specs: ["до 7 гостей", "несколько спален", "бильярд", "большой двор"],
    gallery: [
      "assets/houses/lesovik/besedka/01-billiard.png",
      "assets/houses/lesovik/spalnya-1/01-plaid-birkin.png",
      "assets/houses/lesovik/kuhnya/03-poker.png",
      "assets/houses/lesovik/dvor/01-staff-smoking.png",
    ],
  },
  {
    id: "belveder",
    name: "Бельведер",
    tag: "Для больших групп и банкетов",
    price: "6 612",
    placeholder: true,
    desc: "Самый большой дом базы. Сдаётся крылом на компанию или целиком — на двадцать гостей. Идеален для корпоратива, свадьбы или большого семейного съезда.",
    specs: ["крыло — до 7", "целиком — до 20", "от 12 278 ₽ за крыло", "целиком — от 18 889 ₽"],
  },
];

const AMENITIES = [
  {
    t: "Баня на дровах",
    d: "Настоящая баня на дровах: парная, купель и зона отдыха. По записи, от 1000 ₽/час.",
    img: "assets/locations/banya-krasnaya-ploshchad/02-men-sauna.png",
  },
  {
    t: "Беседки и мангал",
    d: "Беседка и мангал у домов — включены в стоимость. Шашлык в любую погоду и время года.",
    img: "assets/locations/dalniy-dom/01-gucci-tracksuit-shashlik.png",
  },
  {
    t: "Река Пра и пляж",
    d: "До реки Пра около 200 метров: купание, песчаный пляж и рыбалка. Машину мыть не обязательно.",
    img: "assets/locations/rechka/01-cullinan-wash.png",
  },
  {
    t: "Бильярд и игры",
    d: "Бильярд, настольный теннис и волейбол — есть чем занять компанию между баней и мангалом.",
    img: "assets/houses/lesovik/besedka/01-billiard.png",
  },
  {
    t: "Зимний отдых",
    d: "Зимой — снег, лыжи и коньки напрокат, тихие заснеженные сосны и тёплая баня после прогулки.",
    img: "assets/locations/obitaemiy-dom/03-winter-snowman-borzoi.png",
  },
  {
    t: "Музей зодчества рядом",
    d: "По соседству — музей деревянного зодчества: резные скульптуры и деревянные идолы среди сосен.",
    img: "assets/locations/skazochnaya-usadba/01-wedding-sculptures.png",
  },
];

const EVENTS = {
  title: ["Свадьбы, юбилеи", "и большие даты"],
  sub: "Проведём свадьбу, юбилей или корпоратив под ключ: банкетный зал, выездные фотозоны среди сосен, живая музыка, тимбилдинг и кейтеринг. От тихого семейного торжества до шумного праздника на всю базу.",
  imgs: [
    "assets/locations/skazochnaya-usadba/01-wedding-sculptures.png",
    "assets/locations/krasnaya-ploshchad/01-banner-rolls-royce.png",
    "assets/locations/besedka-2/01-piano-yellow-suit.png",
  ],
};

const INFO = [
  { k: "Адрес", v: "д. Деулино, Рязанский р-н, Рязанская обл." },
  { k: "Природа", v: "Нац. парк «Мещёрский», сосновый бор" },
  { k: "Река Пра", v: "около 200 м, песчаный пляж и рыбалка" },
  { k: "Как добраться", v: "55 км от Рязани · 250 км от МКАД" },
  { k: "Заезд / выезд", v: "14:00 / 12:00" },
  { k: "Баня", v: "на дровах, от 1000 ₽/час по записи" },
  { k: "Мангал и беседка", v: "включены в стоимость" },
  { k: "С питомцами", v: "бесплатно, во всех домах" },
];

const GALLERY = [
  "assets/locations/rechka/01-cullinan-wash.png",
  "assets/locations/krasnaya-ploshchad/05-cigars-red-steps.png",
  "assets/locations/krasnaya-ploshchad/06-robe-shotgun-stairs.png",
  "assets/locations/krasnaya-ploshchad/04-maybach-gwagon.png",
  "assets/houses/lesovik/dvor/02-beer-fence.png",
  "assets/houses/krasniy-dom/dvor/02-rolls-range-kids.png",
  "assets/locations/bochka-mangal/01-leopard-shirt-grill.png",
  "assets/locations/banya-krasnaya-ploshchad/01-beer-sign.png",
  "assets/locations/vhod-ulitsa/01-aurus-row-side.png",
  "assets/houses/krasniy-dom/banya/01-oysters-gucci-robe.png",
  "assets/locations/obitaemiy-dom/03-winter-snowman-borzoi.png",
  "assets/houses/lesovik/spalnya-1/01-plaid-birkin.png",
  "assets/locations/dalniy-dom/01-gucci-tracksuit-shashlik.png",
];

Object.assign(window, { PHONE, PHONE_HREF, WA_HREF, HERO, STATS, USP, HOUSES, AMENITIES, EVENTS, INFO, GALLERY });
