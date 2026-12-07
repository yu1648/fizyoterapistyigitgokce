/**
 * Fotoğraf alanları. Kaynak dosyalar `photos/<ad>.jpg` klasöründedir.
 * Bir fotoğrafı değiştirmek için aynı adla yeni dosyayı koyup `npm run build`
 * çalıştırın; site optimize edilmiş WebP/JPG sürümlerini kendisi üretir.
 *
 * Mevcut fotoğraflar Pexels'ten alınmıştır (Pexels Lisansı: ticari kullanım
 * serbest, kaynak gösterme zorunlu değil). Kliniğin kendi mekânı değildir.
 */
export const photoSlots: { name: string; pos?: string; credit: string; source: string }[] = [
  { name: "hero", pos: "62% 30%", credit: "", source: "" },
  { name: "hakkimizda", pos: "55% 35%", credit: "Fatih Ustaosmanoğlu", source: "https://www.pexels.com/photo/19440815/" },
  { name: "yaklasim", pos: "50% 55%", credit: "Jsme MILA", source: "https://www.pexels.com/photo/18429415/" },
  { name: "hizmet-omurga", pos: "50% 50%", credit: "Funkcinės Terapijos Centras", source: "https://www.pexels.com/photo/20860586/" },
  { name: "hizmet-manuel", pos: "45% 50%", credit: "Funkcinės Terapijos Centras", source: "https://www.pexels.com/photo/20860599/" },
  { name: "hizmet-postur", pos: "45% 40%", credit: "Funkcinės Terapijos Centras", source: "https://www.pexels.com/photo/20860623/" },
  { name: "hizmet-sporcu", pos: "50% 55%", credit: "Funkcinės Terapijos Centras", source: "https://www.pexels.com/photo/20860624/" },
  { name: "hizmet-norolojik", pos: "45% 40%", credit: "Jsme MILA", source: "https://www.pexels.com/photo/18509795/" },
  { name: "hizmet-evde", pos: "50% 55%", credit: "Jsme MILA", source: "https://www.pexels.com/photo/29372734/" },
  { name: "evde-fizik-tedavi", pos: "70% 40%", credit: "Jsme MILA", source: "https://www.pexels.com/photo/29372730/" },
  { name: "orta-yas", pos: "56% 50%", credit: "Kampus Production", source: "https://www.pexels.com/photo/6111608/" },
  { name: "yigit-yasli", pos: "55% 35%", credit: "", source: "" },
  { name: "yigit-manuel", pos: "50% 35%", credit: "", source: "" },
  /** İsteğe bağlı: Yiğit Gökce'nin gerçek portresi. photos/yigit-gokce.jpg eklenirse sitede kullanılır. */
  { name: "yigit-gokce", pos: "50% 20%", credit: "", source: "" },
];

export const photoPos = (name: string) => photoSlots.find((p) => p.name === name)?.pos ?? "50% 50%";
