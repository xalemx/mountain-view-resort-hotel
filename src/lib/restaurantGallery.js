const FILES =
  "https://base44.app/api/apps/6add6db1a4366797590573f0/files/mp/public/6add6db1a4366797590573f0/";

// The restaurant table, in the order it is worth looking at: the grill first,
// then the bread, the cold plates and the sweets, then the room they are served
// in. Captions live in the restaurant copy, keyed by the photo key.
const RESTAURANT_PHOTOS = [
  { key: "lamb", src: `${FILES}498287e5ecb6082c0bf0b2ed99aad04a_520d2f0339eac13b5437b7327630d60c_Lamb.jpeg` },
  { key: "mixed_grill", src: `${FILES}76edb442fd89093e7312acf38eef0a61_158e1526ba9b254b2cc05e0de60dad15_MixGrill.jpeg` },
  { key: "trout", src: `${FILES}46d8b07bc930c4f0a908bf94cff563e3_f818774eb5bd7e9df30d7b8407df1501_fish.jpeg` },
  { key: "veal", src: `${FILES}f8ad137fae77e65d0569b5d6763240dd_3fc33ede44279f5e7961fba0a2ceb31e_GrillVeal.jpeg` },
  { key: "grill_plate", src: `${FILES}3ecf6c6c2707ea87ba114d0395d4ecf5_10516c6682b345376d9195886aa949ce_WhatsAppImage2026-12-23at105331.jpeg` },
  { key: "veal_ribs", src: `${FILES}645103f9fe47307be5c1592de5243ea2_1559a28c4228cbbfe8a95ba424bd5390_VealRibbs.jpeg` },
  { key: "flija", src: `${FILES}881b27a0b4f97b8db5b495f2b7d66153_d4abe8f7cbb18b638fbd2475492ab2a9_Flija.jpeg` },
  { key: "bread_boards", src: `${FILES}d0ac81f6a9847f2050dc2cac0396ec40_f7d5d79b4faa9ef58b7a0bb7c363bea8_WhatsAppImage2026-12-23at104247.jpeg` },
  { key: "lepinja", src: `${FILES}5b42313e1d040e5a89b0aba3dd53b6cc_e3ea2aa2681ae307a26635735b57352e_Lepinja.jpeg` },
  { key: "cheese", src: `${FILES}30e50cccbd1e8d46672f6a74fd8a44e7_6ab06380e49299a81db275a2a0abb1ba_Cheese.jpeg` },
  { key: "priganice", src: `${FILES}26cda70db698d262881aaaac340caed6_2d6757e7140596ceacdb8fd4c8530ae1_Priganice.jpeg` },
  { key: "dessert", src: `${FILES}ad1cea6a5ff782f6f0ef822c5ac5b441_addb0b99ac64de0fddf4584014cb3cad_Dessert.jpeg` },
  { key: "pasta", src: `${FILES}ea179e391a0484f70ea9d8f34be947d7_063dc981ae8f1e2091b2a3f24da66fc4_Pasta.jpeg` },
  { key: "pizza", src: `${FILES}33979baa13980c11b0fd7ff62219507e_af14125d48e3c23760f5897b98fe5ee5_pizza.jpeg` },
  { key: "dining_room", src: `${FILES}a4e2e5229324765340190308d4b85572_ac5257a54650af6fc824724e6c03398a_Restaurant.jpeg` },
  { key: "hall", src: `${FILES}f23c130224cdc69c6c28860a63989c47_e544d8cdd12a07a7f7e81c3012a9497b_Wedding.jpeg` },
];

export const RESTAURANT_GALLERY = {
  photos: RESTAURANT_PHOTOS,
  credit: "Photographs of our restaurant and its dishes are our own.",
};