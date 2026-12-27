const FILES =
  "https://base44.app/api/apps/6add6db1a4366797590573f0/files/mp/public/6add6db1a4366797590573f0/";

// The bungalow the family photographed room by room: the outside first, then
// the ground floor with its beds and table, the stairs, and the beds under the
// roof. Only the types we have photographs of are listed here; a type with no
// entry shows no picture rather than one belonging to another bungalow.
const SIX_BED_BUNGALOW = [
  { key: "outside", src: `${FILES}8eb3affe8002fed1be1fcb371a1708dd_9d4e9ecc2f6c87904247058a092abd70_WhatsAppImage2026-12-27at193858.jpeg` },
  { key: "beds", src: `${FILES}48651645267e1f38d8a341fab21aef9d_a05e96bcccbbcf23082a289b4796f305_WhatsAppImage2026-12-27at1938581.jpeg` },
  { key: "beds_other", src: `${FILES}28f148cfd627cc314e23c92f6aefaf04_30d431951c66eb3d06aae291246db40c_WhatsAppImage2026-12-27at1938584.jpeg` },
  { key: "stairs", src: `${FILES}7e8174744413ca85adb410dcefa229e2_82139c11994db05bada1c3c983ea1e44_WhatsAppImage2026-12-27at1938592.jpeg` },
  { key: "upstairs", src: `${FILES}5fb0427ddebe57498963d13440872b2f_7be1513a12b05fbd74bbd265ee82fa22_WhatsAppImage2026-12-27at1938593.jpeg` },
  { key: "attic", src: `${FILES}b122760e90490f59150df914782f816e_fd93d75bc71833b574a2cbb57b71f1d8_WhatsAppImage2026-12-27at1938594.jpeg` },
  { key: "attic_balcony", src: `${FILES}da147de3df0a7bf3a8b6aadf0aec0c4e_3de4690c81842e75f0871fe5309c709a_WhatsAppImage2026-12-27at1938595.jpeg` },
  { key: "table", src: `${FILES}86f085bf1bc787fa74fde4d9cf50a16d_75c4b4ef262bf546ed87c5208bd6a8c2_WhatsAppImage2026-12-27at1938582.jpeg` },
  { key: "door", src: `${FILES}987ed156690a40015dcc0bde4a397f83_d2b77040e9c2f906a274168750471df5_WhatsAppImage2026-12-27at1938591.jpeg` },
];

// The family bungalow, photographed the same way: the double-bedded room it is
// known by, then the stairs and the beds under the roof, and the balcony.
const FAMILY_BUNGALOW = [
  { key: "family_bed", src: `${FILES}377bfb0df28e4a05e82a29697aa7c30b_0030ca915a213e4c970c0c10b3e97d80_WhatsAppImage2026-12-27at194648.jpeg` },
  { key: "family_stairs", src: `${FILES}81e65882e39a15c09f7d0b07f5d3ca9d_d6b17045987fbf0b10368d2264000343_WhatsAppImage2026-12-27at1946482.jpeg` },
  { key: "family_room", src: `${FILES}8ad9b46d26900d7a24f41e8dc9734c22_fef0c04585acef9d27fa94e6050b991f_WhatsAppImage2026-12-27at1946483.jpeg` },
  { key: "family_landing", src: `${FILES}af5562faa43140a38d19228ee042093d_f2f3f8f57ca765bb88df0a44dc7542c3_WhatsAppImage2026-12-27at1946481.jpeg` },
  { key: "family_attic", src: `${FILES}4f97481b1e03f9b9c6b16e4e092d40be_562d248bab9df429a978f0e92061c0d2_WhatsAppImage2026-12-27at1946486.jpeg` },
  { key: "family_attic_window", src: `${FILES}3319ddcd70ead5213322a4c14128ef70_08382615608fdecfd37c0da1fc43a785_WhatsAppImage2026-12-27at1946487.jpeg` },
  { key: "family_attic_beds", src: `${FILES}22d017413e99434dddba52050f16dd8f_ee336cd078dc18b9f5989396b718d6cd_WhatsAppImage2026-12-27at1946488.jpeg` },
  { key: "family_balcony", src: `${FILES}9d0ff17c74d4df1a5aac0a3d83f66602_f15548689e5c63f7af40e88f0ff794d9_WhatsAppImage2026-12-27at1946484.jpeg` },
  { key: "family_view", src: `${FILES}f831dfac1f51f7d750faf06679d7d40c_7ea1e7f1bbba025308a1b97a446a0711_WhatsAppImage2026-12-27at1946485.jpeg` },
  { key: "family_door", src: `${FILES}0bfb4c1c7b70486cb95bd6489fc19709_3204318a2b69e78c0a1263bcfff8e1ec_WhatsAppImage2026-12-27at1946491.jpeg` },
];

// The standard bungalow: its own door from the path, the double bed, the space
// under the stairs and the beds in the roof.
const STANDARD_BUNGALOW = [
  { key: "standard_outside", src: `${FILES}85fbb261081147e9f84b8cf29506827f_ebafd8d93a8036eb87f81eeee0ed65f8_WhatsAppImage2026-12-27at195641.jpeg` },
  { key: "standard_bed", src: `${FILES}7260d32e186da22f9c7c0ff960903bb9_8a464296cf21404c1b2527d0f38dbc0f_WhatsAppImage2026-12-27at1956411.jpeg` },
  { key: "standard_room", src: `${FILES}178afa20972a9e01046145fb245c35c6_3b726cec929e3101d0625dc251bd8d4d_WhatsAppImage2026-12-27at1956413.jpeg` },
  { key: "standard_under_stairs", src: `${FILES}5b32c42b089187cafc7050f826f3218c_c1b6eae3b7fb2e8a869e65d15d0a9f37_WhatsAppImage2026-12-27at1956412.jpeg` },
  { key: "standard_upstairs", src: `${FILES}7ea6e05aa34e6add7f060b553f4a8949_38429c7238b68ad42605ce07c5a0b7b5_WhatsAppImage2026-12-27at1956414.jpeg` },
  { key: "standard_attic", src: `${FILES}cb1e7a1a46cc1f681aa2adb4597b02d0_c71c7dc376ea4ebf5582e03e72a229fe_WhatsAppImage2026-12-27at1956415.jpeg` },
];

export const ROOM_PHOTOS = {
  resort: {
    bungalow: SIX_BED_BUNGALOW,
    family: FAMILY_BUNGALOW,
    standard: STANDARD_BUNGALOW,
  },
};

export function roomPhotosFor(propertyId, roomId) {
  return ROOM_PHOTOS[propertyId]?.[roomId] || [];
}