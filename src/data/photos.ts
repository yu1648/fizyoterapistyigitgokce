/**
 * Fotoğraf alanları. Kaynak dosyalar `photos/<ad>.jpg` klasöründedir.
 * Bir fotoğrafı değiştirmek için aynı adla yeni dosyayı koyup `npm run build`
 * çalıştırın; site optimize edilmiş WebP/JPG sürümlerini kendisi üretir.
 *
 */
export const photoSlots: { name: string; pos?: string; credit: string; source: string }[] = [
  { name: "hero", pos: "62% 30%", credit: "", source: "" },
  { name: "yigit-gokce", pos: "50% 20%", credit: "", source: "" },
  { name: "yigit-yasli", pos: "55% 35%", credit: "", source: "" },
  { name: "yigit-manuel", pos: "45% 35%", credit: "", source: "" },
  { name: "yigit-ortayas", pos: "50% 40%", credit: "", source: "" },
  { name: "yigit-sporcu", pos: "55% 40%", credit: "", source: "" },
  { name: "yigit-yasli2", pos: "50% 35%", credit: "", source: "" },
  { name: "yigit-evde", pos: "50% 40%", credit: "", source: "" },
];

export const photoPos = (name: string) => photoSlots.find((p) => p.name === name)?.pos ?? "50% 50%";
