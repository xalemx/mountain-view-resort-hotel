const FILES =
  "https://base44.app/api/apps/6add6db1a4366797590573f0/files/mp/public/6add6db1a4366797590573f0/";

// The bungalow the family photographed room by room: the outside first, then
// the ground floor with its beds and table, the stairs, and the beds under the
// roof. Only the types we have photographs of are listed here; a type with no
// entry shows no picture rather than one belonging to another bungalow.
const SIX_BED_BUNGALOW = [
  { key: "outside", src: `${FILES}8eb3affe8002fed1be1fcb371a1708dd_9d4e9ecc2f6c87904247058a092abd70_WhatsAppImage2026-12-27at193858.jpeg` },
  { key: "beds", src: `${FILES}48651645267e1f38d8a341fab21aef9d_a05e96bcccbbcf23082a289b4796f305_WhatsAppImage2026-12-27at1938581.jpeg` },
  { key: "beds_wide", src: `${FILES}f0cfdd2fd81650d1be0fff5dc34ad5ac_4d5d932fe4d47e0758ed27af79b69840_WhatsAppImage2026-12-27at1938583.jpeg` },
  { key: "beds_other", src: `${FILES}28f148cfd627cc314e23c92f6aefaf04_30d431951c66eb3d06aae291246db40c_WhatsAppImage2026-12-27at1938584.jpeg` },
  { key: "stairs", src: `${FILES}7e8174744413ca85adb410dcefa229e2_82139c11994db05bada1c3c983ea1e44_WhatsAppImage2026-12-27at1938592.jpeg` },
  { key: "upstairs", src: `${FILES}5fb0427ddebe57498963d13440872b2f_7be1513a12b05fbd74bbd265ee82fa22_WhatsAppImage2026-12-27at1938593.jpeg` },
  { key: "attic", src: `${FILES}b122760e90490f59150df914782f816e_fd93d75bc71833b574a2cbb57b71f1d8_WhatsAppImage2026-12-27at1938594.jpeg` },
  { key: "attic_balcony", src: `${FILES}da147de3df0a7bf3a8b6aadf0aec0c4e_3de4690c81842e75f0871fe5309c709a_WhatsAppImage2026-12-27at1938595.jpeg` },
  { key: "table", src: `${FILES}86f085bf1bc787fa74fde4d9cf50a16d_75c4b4ef262bf546ed87c5208bd6a8c2_WhatsAppImage2026-12-27at1938582.jpeg` },
  { key: "door", src: `${FILES}987ed156690a40015dcc0bde4a397f83_d2b77040e9c2f906a274168750471df5_WhatsAppImage2026-12-27at1938591.jpeg` },
];

export const ROOM_PHOTOS = {
  resort: { bungalow: SIX_BED_BUNGALOW },
};

export function roomPhotosFor(propertyId, roomId) {
  return ROOM_PHOTOS[propertyId]?.[roomId] || [];
}