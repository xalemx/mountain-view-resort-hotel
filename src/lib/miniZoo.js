const FILES =
  "https://base44.app/api/apps/6add6db1a4366797590573f0/files/mp/public/6add6db1a4366797590573f0/";

export const MINI_ZOO_PATH = "/mini-zoo";

// The photographs of the animals we keep, in the order they are worth looking
// at. Captions live with the copy below, keyed by the photo key.
export const MINI_ZOO_PHOTOS = [
  { key: "herd", src: `${FILES}598051a70cab16571316b55c2c9885be_6098fa36a18c47b7c6c4b59a7d9b260a_WhatsAppImage2026-12-23at121154.jpeg` },
  { key: "alpaca", src: `${FILES}6ab9d7316ecb785b66392934e0699b4c_9a7dd5a9b512f4c34a3b4d6a704a17a2_WhatsAppImage2026-12-23at120927.jpeg` },
  { key: "alpaca_deer", src: `${FILES}f57326ecc73c651c9e8a91cc4937e04a_5d811fbe9ae4acc55a0d9aa634b953d2_WhatsAppImage2026-12-23at121012.jpeg` },
  { key: "deer", src: `${FILES}150e7c7f176181c705622d5177810ab3_fd52c147ab4e2f69a841fdafd21e5baf_WhatsAppImage2026-12-23at120940.jpeg` },
  { key: "stag", src: `${FILES}861804c1f666cb754370998f4b96cd42_f00febc352728929a47f2596e489cf1c_WhatsAppImage2026-12-23at121023.jpeg` },
  { key: "birds", src: `${FILES}ea25a273b3fc0a642876078dca63b9a9_3a1fb16566d5b61c2bddff9c4f000be8_WhatsAppImage2026-12-23at120902.jpeg` },
];

export const MINI_ZOO_CREDIT = "Photographs of our animals are our own.";

// The page and the animals it introduces, written in each of the four
// languages. The animals are listed in the order the family names them.
export const MINI_ZOO_COPY = {
  en: {
    eyebrow: "At Mountain View Resort",
    title: "The mini zoo",
    intro:
      "A short walk from the bungalows, a small collection of animals lives on the resort grounds: kangaroos, alpacas, deer, donkeys, sheep, goats, horses and a pony, with ducks, a peacock and wild pigeons in the aviary.",
    noBookingTitle: "No booking needed",
    noBooking:
      "The animals are part of the resort, so there is nothing to book. Walk down from the bungalows and they are there, whenever you feel like going round.",
    galleryEyebrow: "In pictures",
    galleryTitle: "Who lives here",
    galleryAside:
      "The deer and the alpacas share one enclosure and the birds another. Step through the photographs, or pick one to jump straight to it.",
    animalsTitle: "The animals",
    animalsAside: "Eleven kinds of animal live here. These are the ones to look out for.",
    askNote: "Questions about the animals before you come? Message the family.",
    askAction: "Message Mountain View Resort",
    captions: {
      herd: "The deer and alpaca enclosure",
      alpaca: "An alpaca, up close",
      alpaca_deer: "Alpacas and deer together",
      deer: "A young deer at the hay rack",
      stag: "The stag, resting",
      birds: "The aviary: pigeons and poultry",
    },
    animals: {
      kangaroo: {
        name: "Kangaroos",
        text: "The most unusual residents: watch how they move on their strong back legs, and how still they go when they rest.",
      },
      goats: {
        name: "Goats",
        text: "The busiest of the bunch, always the first to come and see who is at the fence.",
      },
      donkeys: {
        name: "Donkeys",
        text: "Calm and unhurried, with a patience that makes them the easiest animals to stand and watch.",
      },
      deer: {
        name: "Deer",
        text: "The deer share the large enclosure with the alpacas, and the young ones are the boldest of all.",
      },
      alpaca: {
        name: "Alpacas",
        text: "Gentle and endlessly curious, with the softest wool on the farm.",
      },
      ducks: {
        name: "Ducks",
        text: "They potter about near the water, keeping to themselves unless something takes their interest.",
      },
      peacock: {
        name: "Peacock",
        text: "He keeps the birds' enclosure lively — if you are lucky he will open his tail while you are there.",
      },
      pigeons: {
        name: "Wild pigeons",
        text: "They live in the aviary beside the poultry and are the calmest of the birds.",
      },
      sheep: {
        name: "Sheep",
        text: "Grazing quietly, they are the easiest animals for children to watch up close.",
      },
      horses: {
        name: "Horses",
        text: "They stand at the edge of their pasture, unhurried and quite used to being looked at.",
      },
      pony: {
        name: "Pony",
        text: "The smallest of the horses, and the one children ask about most.",
      },
    },
  },
  me: {
    eyebrow: "U resortu Mountain View",
    title: "Mini zoo",
    intro:
      "Na kratkoj šetnji od bungalova, na imanju resorta živi mala grupa životinja: kenguri, alpake, jeleni, magarci, ovce, koze, konji i poni, a u volijeri patke, paun i divlji golubovi.",
    noBookingTitle: "Nije potrebna rezervacija",
    noBooking:
      "Životinje su dio resorta, pa nema šta da se rezerviše. Spustite se od bungalova i one su tu, kad god poželite da prošetate.",
    galleryEyebrow: "U slikama",
    galleryTitle: "Ko ovdje živi",
    galleryAside:
      "Jeleni i alpake dijele jedan ograđeni prostor, a ptice drugi. Prođite kroz fotografije ili odaberite jednu da skočite pravo na nju.",
    animalsTitle: "Životinje",
    animalsAside: "Ovdje živi jedanaest vrsta životinja. Ovo su one koje treba potražiti.",
    askNote: "Pitanja o životinjama prije dolaska? Pišite porodici.",
    askAction: "Pišite resortu Mountain View",
    captions: {
      herd: "Ograđeni prostor za jelene i alpake",
      alpaca: "Alpaka izbliza",
      alpaca_deer: "Alpake i jeleni zajedno",
      deer: "Mladi jelen kraj jasala",
      stag: "Jelen koji se odmara",
      birds: "Volijera: golubovi i živina",
    },
    animals: {
      kangaroo: {
        name: "Kenguri",
        text: "Najneobičniji stanovnici: pogledajte kako se kreću na snažnim zadnjim nogama i kako se smire kada se odmaraju.",
      },
      goats: {
        name: "Koze",
        text: "Najživlje u društvu, uvijek prve priđu da vide ko je došao do ograde.",
      },
      donkeys: {
        name: "Magarci",
        text: "Mirni i bez žurbe, sa strpljenjem zbog kojeg ih je najlakše gledati.",
      },
      deer: {
        name: "Jeleni",
        text: "Jeleni dijele veliki ograđeni prostor sa alpakama, a mladunci su najsmjeliji.",
      },
      alpaca: {
        name: "Alpake",
        text: "Blage i neprestano znatiželjne, sa najmekšom vunom na imanju.",
      },
      ducks: {
        name: "Patke",
        text: "Čeprkaju kraj vode i drže se svoje grupe dok ih nešto ne zainteresuje.",
      },
      peacock: {
        name: "Paun",
        text: "Drži volijeru živom — ako imate sreće, otvoriće rep dok ste tamo.",
      },
      pigeons: {
        name: "Divlji golubovi",
        text: "Žive u volijeri pored živine i najmirnije su ptice.",
      },
      sheep: {
        name: "Ovce",
        text: "Tiho pasu i najlakše ih je gledati izbliza, posebno sa djecom.",
      },
      horses: {
        name: "Konji",
        text: "Stoje na rubu pašnjaka, bez žurbe i navikli da ih gledaju.",
      },
      pony: {
        name: "Poni",
        text: "Najmanji među konjima i onaj za kojim djeca najčešće pitaju.",
      },
    },
  },
  ru: {
    eyebrow: "В Mountain View Resort",
    title: "Мини-зоопарк",
    intro:
      "В нескольких минутах от бунгало, на территории отеля живёт небольшая коллекция животных: кенгуру, альпаки, олени, ослы, овцы, козы, лошади и пони, а в вольере — утки, павлин и дикие голуби.",
    noBookingTitle: "Бронирование не нужно",
    noBooking:
      "Животные — часть отеля, бронировать ничего не надо. Спуститесь от бунгало, и они рядом, когда захотите прогуляться.",
    galleryEyebrow: "В фотографиях",
    galleryTitle: "Кто здесь живёт",
    galleryAside:
      "Олени и альпаки делят один вольер, птицы — другой. Пролистайте фотографии или выберите любую, чтобы перейти к ней.",
    animalsTitle: "Животные",
    animalsAside: "Здесь живут одиннадцать видов животных. Вот кого стоит увидеть.",
    askNote: "Есть вопросы о животных до приезда? Напишите семье.",
    askAction: "Написать в Mountain View Resort",
    captions: {
      herd: "Вольер оленей и альпак",
      alpaca: "Альпака крупным планом",
      alpaca_deer: "Альпаки и олени вместе",
      deer: "Молодой олень у кормушки",
      stag: "Олень на отдыхе",
      birds: "Вольер: голуби и домашняя птица",
    },
    animals: {
      kangaroo: {
        name: "Кенгуру",
        text: "Самые необычные обитатели: посмотрите, как они двигаются на сильных задних лапах и как замирают на отдыхе.",
      },
      goats: {
        name: "Козы",
        text: "Самые бойкие: всегда первыми подходят посмотреть, кто пришёл к ограде.",
      },
      donkeys: {
        name: "Ослы",
        text: "Спокойные и неторопливые, с терпением, из-за которого их легче всего рассматривать.",
      },
      deer: {
        name: "Олени",
        text: "Олени делят большой вольер с альпаками, а молодняк — самый смелый.",
      },
      alpaca: {
        name: "Альпаки",
        text: "Ласковые и очень любопытные, с самой мягкой шерстью на ферме.",
      },
      ducks: {
        name: "Утки",
        text: "Возятся у воды и держатся своей стаи, пока что-нибудь их не заинтересует.",
      },
      peacock: {
        name: "Павлин",
        text: "Не даёт вольеру скучать — если повезёт, он раскроет хвост при вас.",
      },
      pigeons: {
        name: "Дикие голуби",
        text: "Живут в вольере рядом с домашней птицей и они самые спокойные из птиц.",
      },
      sheep: {
        name: "Овцы",
        text: "Тихо пасутся, и их проще всего рассматривать вблизи, особенно с детьми.",
      },
      horses: {
        name: "Лошади",
        text: "Стоят у края выгона — не спеша и привыкнув, что на них смотрят.",
      },
      pony: {
        name: "Пони",
        text: "Самая маленькая из лошадей — и та, о которой дети спрашивают чаще всего.",
      },
    },
  },
  sq: {
    eyebrow: "Në Mountain View Resort",
    title: "Mini zoo",
    intro:
      "Pak minuta larg bungalove, në hapësirën e resortit jeton një grup i vogël kafshësh: kangurë, alpaka, drerë, gomarë, dele, dhi, kuaj dhe një poni, ndërsa në kafaz rosa, pallua dhe pëllumba të egër.",
    noBookingTitle: "Nuk nevojitet rezervim",
    noBooking:
      "Kafshët janë pjesë e resortit, kështu që nuk ka asgjë për të rezervuar. Zbritni nga bungalotë dhe ato janë aty, sa herë të doni të shëtisni.",
    galleryEyebrow: "Në fotografi",
    galleryTitle: "Kush jeton këtu",
    galleryAside:
      "Drerët dhe alpakat ndajnë një rrethim, zogjtë një tjetër. Shfletoni fotografitë ose zgjidhni një për të kaluar direkt tek ajo.",
    animalsTitle: "Kafshët",
    animalsAside: "Këtu jetojnë njëmbëdhjetë lloje kafshësh. Këto janë ato që duhen parë.",
    askNote: "Pyetje për kafshët para se të vini? Shkruani familjes.",
    askAction: "Shkruani Mountain View Resort",
    captions: {
      herd: "Rrethimi i drerëve dhe alpakeve",
      alpaca: "Një alpaka nga afër",
      alpaca_deer: "Alpakat dhe drerët bashkë",
      deer: "Një drer i ri te korita",
      stag: "Dreri që pushon",
      birds: "Kafazi: pëllumbat dhe shpendët",
    },
    animals: {
      kangaroo: {
        name: "Kangurët",
        text: "Banorët më të pazakontë: shikoni si lëvizin me këmbët e pasme të forta dhe si qetësohen kur pushojnë.",
      },
      goats: {
        name: "Dhitë",
        text: "Më të gjallat e grupit, gjithmonë të parat që vijnë të shohin kush është te rrethimi.",
      },
      donkeys: {
        name: "Gomarët",
        text: "Të qetë dhe pa nxitim, me një durim që i bën më të lehtë për t'i vëzhguar.",
      },
      deer: {
        name: "Drerët",
        text: "Ndanë rrethimin e madh me alpakat, dhe të vegjlit janë më të guximshmit.",
      },
      alpaca: {
        name: "Alpakat",
        text: "Të buta dhe gjithmonë kureshtare, me leshin më të butë në fermë.",
      },
      ducks: {
        name: "Rosat",
        text: "Merren pranë ujit dhe qëndrojnë me tufën e tyre, derisa diçka t'u tërheqë vëmendjen.",
      },
      peacock: {
        name: "Palloi",
        text: "E mban kafazin e zogjve të gjallë — nëse jeni me fat, do të hapë bishtin ndërsa jeni aty.",
      },
      pigeons: {
        name: "Pëllumbat e egër",
        text: "Jetojnë në kafazin pranë shpendëve dhe janë më të qetët e zogjve.",
      },
      sheep: {
        name: "Delet",
        text: "Kullosin qetësisht dhe janë më të lehtat për t'u parë nga afër, sidomos me fëmijë.",
      },
      horses: {
        name: "Kuajt",
        text: "Qëndrojnë në skaj të kullosës, pa nxitim dhe të mësuar që t'i shikojnë.",
      },
      pony: {
        name: "Poni",
        text: "Më i vogli i kuajve dhe ai për të cilin fëmijët pyesin më shpesh.",
      },
    },
  },
};

// The order the animals are shown in, the same in every language.
export const MINI_ZOO_ANIMALS = [
  "kangaroo",
  "goats",
  "donkeys",
  "deer",
  "alpaca",
  "ducks",
  "peacock",
  "pigeons",
  "sheep",
  "horses",
  "pony",
];

export function miniZooCopy(language) {
  return MINI_ZOO_COPY[language] || MINI_ZOO_COPY.en;
}