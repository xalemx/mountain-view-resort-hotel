const FILES =
  "https://base44.app/api/apps/6add6db1a4366797590573f0/files/mp/public/6add6db1a4366797590573f0/";

// The bungalows from the inside: the beds, the rooms and the stairs up to the
// loft, in the order a guest would walk through them. Captions live with the
// copy below, keyed by the photo key.
export const ROOM_PHOTOS = [
  { key: "double_view", src: `${FILES}9fa8cb8fa25c943bec3e4b9e4051d053_87cff113abeb070ca716f791db030117_WhatsAppImage2026-12-23at12241499.jpeg` },
  { key: "double_window", src: `${FILES}15949f45946c4c40495df0157fa836b4_99495b9c6cb206d1cf5beee2e1f1e903_WhatsAppImage2026-12-23at122414.jpeg` },
  { key: "twin_attic", src: `${FILES}61edac7762e8f94bdfc1a244715bbd6e_fcd29a5bc43f3cff67a51ff88863f206_WhatsAppImage2026-12-23at12241488.jpeg` },
  { key: "twin_door", src: `${FILES}c6264c71bbead400b3f258360665c335_e0ea5c8c2114624ff2edab8f5639de07_WhatsAppImage2026-12-23at12241477.jpeg` },
  { key: "family_beds", src: `${FILES}81d920ed0aae1e0bc895aa329c2e751e_6be868152e828cf1ee2a49bb35c7fdf3_WhatsAppImage2026-12-23at12241277.jpeg` },
  { key: "double_loft", src: `${FILES}68cbfb73800c43183db8629dcbad39af_01d61bc8ebc766593b352a466110e0a7_WhatsAppImage2026-12-23at12240966.jpeg` },
  { key: "stairs_room", src: `${FILES}e4c297226658570c14a06f1bda0f1400_47f85da33ec91a6068a55a90821441c0_WhatsAppImage2026-12-23at12240955.jpeg` },
  { key: "stairs_table", src: `${FILES}1358163b9a177084e5ff589ccb5de05e_8aba2abc444bb31eb4bf295ed28ba09a_WhatsAppImage2026-12-23at1224093344.jpeg` },
  { key: "room_door", src: `${FILES}5d6a89a72b79dae5381b1a2646ac8af9_60137f1f2493cf2909f88e452c203b2f_WhatsAppImage2026-12-23at12240922.jpeg` },
  { key: "bungalow_front", src: `${FILES}8b3358be43161b0ba8dde99a57c5b3b1_36bec4d26445c63d03f9dae9cca9e682_WhatsAppImage2026-12-23at12241266.jpeg` },
];

// The words around the room gallery, in each of the four languages.
export const ROOM_GALLERY_COPY = {
  en: {
    eyebrow: "Rooms and beds",
    title: "Where you sleep",
    aside:
      "The bungalows are built of wood, and the beds are made up before you arrive. Here is what the rooms look like, inside and out.",
    captions: {
      double_view: "A double bed, with the bungalows in the doorway",
      double_window: "The double room, under its own window",
      twin_attic: "Two single beds under the roof",
      twin_door: "A twin room, a bed on either side",
      family_beds: "The family bungalow, with the stairs to the loft",
      double_loft: "The double bed, beside the stairs",
      stairs_room: "The stairs up to the loft",
      stairs_table: "The table and kitchen corner",
      room_door: "Inside, with the door open to the lawn",
      bungalow_front: "The bungalow from outside",
    },
  },
  me: {
    eyebrow: "Sobe i kreveti",
    title: "Gdje se spava",
    aside:
      "Bungalovi su od drveta, a kreveti su namješteni prije vašeg dolaska. Ovako sobe izgledaju, iznutra i spolja.",
    captions: {
      double_view: "Bračni krevet, sa bungalovima na vratima",
      double_window: "Bračna soba, pod svojim prozorom",
      twin_attic: "Dva kreveta ispod krova",
      twin_door: "Soba sa dva kreveta, po jedan sa svake strane",
      family_beds: "Porodični bungalov, sa stepenicama na galeriju",
      double_loft: "Bračni krevet, uz stepenice",
      stairs_room: "Stepenice na galeriju",
      stairs_table: "Sto i kuhinjski dio",
      room_door: "Unutra, sa vratima otvorenim na travnjak",
      bungalow_front: "Bungalov spolja",
    },
  },
  ru: {
    eyebrow: "Номера и кровати",
    title: "Где вы спите",
    aside:
      "Бунгало построены из дерева, а кровати застелены до вашего приезда. Вот как выглядят номера — внутри и снаружи.",
    captions: {
      double_view: "Двуспальная кровать, в дверях видны бунгало",
      double_window: "Двуспальный номер под своим окном",
      twin_attic: "Две односпальные кровати под крышей",
      twin_door: "Номер с двумя кроватями — по одной с каждой стороны",
      family_beds: "Семейное бунгало с лестницей на антресоль",
      double_loft: "Двуспальная кровать рядом с лестницей",
      stairs_room: "Лестница на антресоль",
      stairs_table: "Стол и кухонный уголок",
      room_door: "Внутри, дверь открыта на лужайку",
      bungalow_front: "Бунгало снаружи",
    },
  },
  sq: {
    eyebrow: "Dhomat dhe krevatet",
    title: "Ku flini",
    aside:
      "Bungalotë janë prej druri dhe krevatet shtrohen para se të vini. Kështu duken dhomat, brenda dhe jashtë.",
    captions: {
      double_view: "Një krevat dopio, me bungalotë në derë",
      double_window: "Dhoma dopio, nën dritaren e saj",
      twin_attic: "Dy krevate tek nën çati",
      twin_door: "Dhoma me dy krevate, një në secilën anë",
      family_beds: "Bungalow familjar, me shkallët për në galeri",
      double_loft: "Krevati dopio, pranë shkallëve",
      stairs_room: "Shkallët për në galeri",
      stairs_table: "Tavolina dhe këndi i kuzhinës",
      room_door: "Brenda, me derën hapur nga lëndina",
      bungalow_front: "Bungalow nga jashtë",
    },
  },
};

export function roomGalleryCopy(language) {
  return ROOM_GALLERY_COPY[language] || ROOM_GALLERY_COPY.en;
}