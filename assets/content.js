// İçerik: listeler, kurallar, adımlar. Metinleri buradan değiştirebilirsin.

// Film kataloğu. imdb kimliği biliniyorsa yazıldı; afişler sayfada IMDb'den çekilir.
// dk: yaklaşık süre (bilinmiyorsa null). lang: "tr" yerli, "en" yabancı.
export const FILMS = [
  { id: "hababam", t: "Hababam Sınıfı", y: 1975, g: "Komedi", dk: 87, lang: "tr", imdb: "tt0252487", w: "Okuldan çıkıp okul filmi: herkesin bildiği klasik." },
  { id: "gora", t: "G.O.R.A.", y: 2004, g: "Komedi", dk: 127, lang: "tr", imdb: "tt0384116", w: "Replikleri birlikte söylenen bilim kurgu komedisi." },
  { id: "arog", t: "A.R.O.G", y: 2008, g: "Komedi", dk: null, lang: "tr", w: "Taş devrine düşen Arif; G.O.R.A.'nın devamı." },
  { id: "vizontele", t: "Vizontele", y: 2001, g: "Komedi", dk: 110, lang: "tr", w: "Köye ilk televizyonun gelişi." },
  { id: "organize", t: "Organize İşler", y: 2005, g: "Komedi", dk: null, lang: "tr", w: "Asım Noyan ve çetesi; bol replik." },
  { id: "yahsibati", t: "Yahşi Batı", y: 2010, g: "Komedi", dk: null, lang: "tr", w: "Vahşi Batı'da iki Osmanlı elçisi." },
  { id: "recep", t: "Recep İvedik", y: 2008, g: "Komedi", dk: null, lang: "tr", w: "Kafa dağıtmalık, kalabalık izlemelik." },
  { id: "hokkabaz", t: "Hokkabaz", y: 2006, g: "Dram", dk: null, lang: "tr", w: "Komedi ile dram arası bir yol hikâyesi." },
  { id: "babamveoglum", t: "Babam ve Oğlum", y: 2005, g: "Dram", dk: 108, lang: "tr", w: "Mendil hazır olsun." },
  { id: "ayla", t: "Ayla", y: 2017, g: "Dram", dk: 125, lang: "tr", w: "Kore Savaşı'ndan gerçek bir hikâye." },
  { id: "homealone", t: "Home Alone", y: 1990, g: "Komedi", dk: 103, lang: "en", imdb: "tt0099785", w: "Aralık gecesine tam uyan klasik." },
  { id: "jumpstreet", t: "21 Jump Street", y: 2012, g: "Komedi", dk: 109, lang: "en", imdb: "tt1232829", w: "Liseye geri gönderilen iki polis." },
  { id: "freeguy", t: "Free Guy", y: 2021, g: "Komedi", dk: 115, lang: "en", imdb: "tt6264654", w: "Oyun içindeki NPC kendi hikâyesini yazıyor." },
  { id: "jumanji", t: "Jumanji: Welcome to the Jungle", y: 2017, g: "Macera", dk: 119, lang: "en", imdb: "tt2283362", w: "Oyunun içine çekilen dört lise öğrencisi." },
  { id: "budapest", t: "The Grand Budapest Hotel", y: 2014, g: "Komedi", dk: 99, lang: "en", imdb: "tt2278388", w: "Otel temalı gece için yerinde seçim." },
  { id: "interstellar", t: "Interstellar", y: 2014, g: "Bilim kurgu", dk: 169, lang: "en", imdb: "tt0816692", w: "Uzun ama büyük ekranda izlenecek film." },
  { id: "inception", t: "Inception", y: 2010, g: "Bilim kurgu", dk: 148, lang: "en", imdb: "tt1375666", w: "Bitince tartışması uzun süren bir yapım." },
  { id: "matrix", t: "The Matrix", y: 1999, g: "Bilim kurgu", dk: 136, lang: "en", imdb: "tt0133093", w: "Kırmızı hap mı, mavi hap mı?" },
  { id: "dune", t: "Dune", y: 2021, g: "Bilim kurgu", dk: 155, lang: "en", imdb: "tt1160419", w: "Görüntü ve ses için büyük ekran filmi." },
  { id: "dune2", t: "Dune: Part Two", y: 2024, g: "Bilim kurgu", dk: 166, lang: "en", imdb: "tt15239678", w: "İlk filmi izleyenler için devamı." },
  { id: "rpo", t: "Ready Player One", y: 2018, g: "Bilim kurgu", dk: 140, lang: "en", imdb: "tt1677720", w: "Oyun ve film göndermeleriyle dolu." },
  { id: "eeaao", t: "Everything Everywhere All at Once", y: 2022, g: "Bilim kurgu", dk: 139, lang: "en", imdb: "tt6710474", w: "Çoklu evrende çılgın bir aile hikâyesi." },
  { id: "bttf", t: "Back to the Future", y: 1985, g: "Macera", dk: 116, lang: "en", imdb: "tt0088763", w: "Eskimeyen zaman yolculuğu klasiği." },
  { id: "spiderverse", t: "Spider-Man: Into the Spider-Verse", y: 2018, g: "Animasyon", dk: 117, lang: "en", imdb: "tt4633694", w: "Görsel olarak çok güçlü, herkese hitap eder." },
  { id: "acrossverse", t: "Spider-Man: Across the Spider-Verse", y: 2023, g: "Animasyon", dk: 140, lang: "en", imdb: "tt9362722", w: "İlk filmden de iddialı devam." },
  { id: "shrek", t: "Shrek", y: 2001, g: "Animasyon", dk: 90, lang: "en", imdb: "tt0126029", w: "Kısa, komik, herkes bilir." },
  { id: "up", t: "Up", y: 2009, g: "Animasyon", dk: 96, lang: "en", imdb: "tt1049413", w: "İlk on dakikası bile yeter." },
  { id: "toystory", t: "Toy Story", y: 1995, g: "Animasyon", dk: 81, lang: "en", imdb: "tt0114709", w: "Kısa ve nostaljik." },
  { id: "ratatouille", t: "Ratatouille", y: 2007, g: "Animasyon", dk: 111, lang: "en", imdb: "tt0382932", w: "Akşam yemeğinden sonra iyi gider." },
  { id: "coco", t: "Coco", y: 2017, g: "Animasyon", dk: 105, lang: "en", imdb: "tt2380307", w: "Müziği ve renkleriyle öne çıkar." },
  { id: "insideout", t: "Inside Out", y: 2015, g: "Animasyon", dk: 95, lang: "en", imdb: "tt2096673", w: "Kafamızın içindeki duygular." },
  { id: "kungfupanda", t: "Kung Fu Panda", y: 2008, g: "Animasyon", dk: 92, lang: "en", imdb: "tt0441773", w: "Kısa ve hafif bir gece filmi." },
  { id: "hoteltr", t: "Hotel Transylvania", y: 2012, g: "Animasyon", dk: 91, lang: "en", imdb: "tt0837562", w: "Kısa ve hafif bir animasyon." },
  { id: "topgun", t: "Top Gun: Maverick", y: 2022, g: "Aksiyon", dk: 131, lang: "en", imdb: "tt1745960", w: "Ses ister; 23:00'ten önce başlamalı." },
  { id: "madmax", t: "Mad Max: Fury Road", y: 2015, g: "Aksiyon", dk: 120, lang: "en", imdb: "tt1392190", w: "İki saat boyunca durmayan kovalamaca." },
  { id: "darkknight", t: "The Dark Knight", y: 2008, g: "Süper kahraman", dk: 152, lang: "en", imdb: "tt0468569", w: "Türünün en çok konuşulan filmi." },
  { id: "endgame", t: "Avengers: Endgame", y: 2019, g: "Süper kahraman", dk: 181, lang: "en", imdb: "tt4154796", w: "Üç saat; maraton gecesine göre." },
  { id: "infinitywar", t: "Avengers: Infinity War", y: 2018, g: "Süper kahraman", dk: 149, lang: "en", imdb: "tt4154756", w: "Endgame'den önce izlenir." },
  { id: "nowayhome", t: "Spider-Man: No Way Home", y: 2021, g: "Süper kahraman", dk: 148, lang: "en", imdb: "tt10872600", w: "Sürprizleriyle salonda alkış aldı." },
  { id: "quietplace", t: "A Quiet Place", y: 2018, g: "Gerilim", dk: 90, lang: "en", imdb: "tt6644200", w: "Kısa ve gergin; gece geç saate uygun." },
  { id: "signs", t: "Signs", y: 2002, g: "Gerilim", dk: 106, lang: "en", imdb: "tt0286106", w: "Mısır tarlası, tuhaf işaretler." },
  { id: "sixthsense", t: "The Sixth Sense", y: 1999, g: "Gerilim", dk: 107, lang: "en", imdb: "tt0167404", w: "Sonunu kimse söylemesin." },
  { id: "split", t: "Split", y: 2016, g: "Gerilim", dk: 117, lang: "en", imdb: "tt4972582", w: "Tek kişide yirmi üç kişilik." },
  { id: "insidious", t: "Insidious", y: 2010, g: "Korku", dk: 103, lang: "en", imdb: "tt1591095", w: "Işıklar kapalı izlenir." },
  { id: "knivesout", t: "Knives Out", y: 2019, g: "Gizem", dk: 130, lang: "en", imdb: "tt8946378", w: "Katili tahmin etmeye dayalı ortak izleme." },
  { id: "glassonion", t: "Glass Onion", y: 2022, g: "Gizem", dk: 139, lang: "en", imdb: "tt11564570", w: "Knives Out'un devamı, ayrı bir hikâye." },
  { id: "nowyousee", t: "Now You See Me", y: 2013, g: "Gizem", dk: 115, lang: "en", imdb: "tt1670345", w: "Sihirbaz soyguncular." },
  { id: "prestige", t: "The Prestige", y: 2006, g: "Gizem", dk: 130, lang: "en", imdb: "tt0482571", w: "İki sihirbazın rekabeti." },
  { id: "hp1", t: "Harry Potter and the Sorcerer's Stone", y: 2001, g: "Fantastik", dk: 152, lang: "en", imdb: "tt0241527", w: "Kış gecesi klasiği." },
  { id: "lotr1", t: "The Lord of the Rings: The Fellowship of the Ring", y: 2001, g: "Fantastik", dk: 178, lang: "en", imdb: "tt0120737", w: "Uzun ama değer." },
  { id: "potc", t: "Pirates of the Caribbean: The Curse of the Black Pearl", y: 2003, g: "Macera", dk: 143, lang: "en", imdb: "tt0325980", w: "Jack Sparrow'un ilk macerası." },
  { id: "jurassic", t: "Jurassic Park", y: 1993, g: "Macera", dk: 127, lang: "en", imdb: "tt0107290", w: "Dinozorlar hâlâ iyi görünüyor." },
  { id: "forrest", t: "Forrest Gump", y: 1994, g: "Dram", dk: 142, lang: "en", imdb: "tt0109830", w: "Herkesin sevdiği bir hayat hikâyesi." },
  { id: "truman", t: "The Truman Show", y: 1998, g: "Dram", dk: 103, lang: "en", imdb: "tt0120382", w: "Hayatı canlı yayında olan adam." },
  { id: "socialnet", t: "The Social Network", y: 2010, g: "Dram", dk: 120, lang: "en", imdb: "tt1285016", w: "Facebook'un kuruluşu." }
];

// IMDb kimliği ve afişi (IMDb'den bir kez çekildi; misafirin tarayıcısı ayrıca aramaz).
const IMDB = {
  hababam: ["tt0252487", "MV5BZTdhN2ViYjctMGZlZi00ZGRmLWIxMWQtNzJiMDY1ZDcxNjJmXkEyXkFqcGc@"],
  gora: ["tt0384116", "MV5BMjE0MTY2MDI3NV5BMl5BanBnXkFtZTcwNTc1MzEzMQ@@"],
  arog: ["tt1286126", "MV5BMDMyODRjMWMtNzkzMi00NmJmLTljODEtMWI3NWViZjYxZmZjXkEyXkFqcGc@"],
  vizontele: ["tt0270053", "MV5BZjVmYTAwYjUtNWI3ZC00YTQzLWE5NmMtYTk3YjExOTI1ZjJmXkEyXkFqcGc@"],
  organize: ["tt0470883", "MV5BOTM4MjY0NTQ3OF5BMl5BanBnXkFtZTcwMjI5NjkzMQ@@"],
  yahsibati: ["tt1567448", "MV5BMTMyMWY0NzQtZmNkNS00ZGQ3LWIzNTEtNzY1ODEyYmIwNWMzXkEyXkFqcGc@"],
  recep: ["tt1193516", "MV5BYzU0M2JkZTItNWEwYy00Y2ViLTg4YjMtNTEzMTcxYzA3NWU3XkEyXkFqcGc@"],
  hokkabaz: ["tt0827503", "MV5BYjBiZmJlMTEtZDA1ZS00ZGYyLTliNmQtYTk4OGQyNGE4MTY3XkEyXkFqcGc@"],
  babamveoglum: ["tt0476735", "MV5BZDE3MTBkNmQtNGFjMC00YTcwLWExY2ItN2MyMGZkNWJlMmFmXkEyXkFqcGc@"],
  ayla: ["tt6316138", "MV5BMDRhYTNiMjMtY2U1OC00NWIwLTk0MTEtMDY1NTMxZDExYjBmXkEyXkFqcGc@"],
  homealone: ["tt0099785", "MV5BNzNmNmQ2ZDEtMTc1MS00NjNiLThlMGUtZmQxNTg1Nzg5NWMzXkEyXkFqcGc@"],
  jumpstreet: ["tt1232829", "MV5BMTg2NjJiODctM2IyMS00MmQ5LWI1YmQtNTBjMTI4M2U2YzA5XkEyXkFqcGc@"],
  freeguy: ["tt6264654", "MV5BN2I0MGMxYjUtZTZiMS00MzMxLTkzNWYtMDUyZmUwY2ViYTljXkEyXkFqcGc@"],
  jumanji: ["tt2283362", "MV5BZjI5MzdmODctYjA4NS00ZmMxLWJlOWUtOGVhMjA0OGMxMWYzXkEyXkFqcGc@"],
  budapest: ["tt2278388", "MV5BMzM5NjUxOTEyMl5BMl5BanBnXkFtZTgwNjEyMDM0MDE@"],
  interstellar: ["tt0816692", "MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@"],
  inception: ["tt1375666", "MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@"],
  matrix: ["tt0133093", "MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@"],
  dune: ["tt1160419", "MV5BNWIyNmU5MGYtZDZmNi00ZjAwLWJlYjgtZTc0ZGIxMDE4ZGYwXkEyXkFqcGc@"],
  dune2: ["tt15239678", "MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@"],
  rpo: ["tt1677720", "MV5BNzVkMTgzODQtMWIwZC00NzE4LTgzZjYtMzAwM2I5OGZhNjE4XkEyXkFqcGc@"],
  eeaao: ["tt6710474", "MV5BOWNmMzAzZmQtNDQ1NC00Nzk5LTkyMmUtNGI2N2NkOWM4MzEyXkEyXkFqcGc@"],
  bttf: ["tt0088763", "MV5BZmM3ZjE0NzctNjBiOC00MDZmLTgzMTUtNGVlOWFlOTNiZDJiXkEyXkFqcGc@"],
  spiderverse: ["tt4633694", "MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@"],
  acrossverse: ["tt9362722", "MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@"],
  shrek: ["tt0126029", "MV5BN2FkMTRkNTUtYTI0NC00ZjI4LWI5MzUtMDFmOGY0NmU2OGY1XkEyXkFqcGc@"],
  up: ["tt1049413", "MV5BNmI1ZTc5MWMtMDYyOS00ZDc2LTkzOTAtNjQ4NWIxNjYyNDgzXkEyXkFqcGc@"],
  toystory: ["tt0114709", "MV5BZTA3OWVjOWItNjE1NS00NzZiLWE1MjgtZDZhMWI1ZTlkNzYwXkEyXkFqcGc@"],
  ratatouille: ["tt0382932", "MV5BMTMzODU0NTkxMF5BMl5BanBnXkFtZTcwMjQ4MzMzMw@@"],
  coco: ["tt2380307", "MV5BMDIyM2E2NTAtMzlhNy00ZGUxLWI1NjgtZDY5MzhiMDc5NGU3XkEyXkFqcGc@"],
  insideout: ["tt2096673", "MV5BOTgxMDQwMDk0OF5BMl5BanBnXkFtZTgwNjU5OTg2NDE@"],
  kungfupanda: ["tt0441773", "MV5BZDU5MDNiMGItYjVmZi00NDUxLTg2OTktNGE0NzNlNzM4NzgyXkEyXkFqcGc@"],
  hoteltr: ["tt0837562", "MV5BMTM3NjQyODI3M15BMl5BanBnXkFtZTcwMDM4NjM0OA@@"],
  topgun: ["tt1745960", "MV5BMDBkZDNjMWEtOTdmMi00NmExLTg5MmMtNTFlYTJlNWY5YTdmXkEyXkFqcGc@"],
  madmax: ["tt1392190", "MV5BZDRkODJhOTgtOTc1OC00NTgzLTk4NjItNDgxZDY4YjlmNDY2XkEyXkFqcGc@"],
  darkknight: ["tt0468569", "MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@"],
  endgame: ["tt4154796", "MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@"],
  infinitywar: ["tt4154756", "MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@"],
  nowayhome: ["tt10872600", "MV5BMmFiZGZjMmEtMTA0Ni00MzA2LTljMTYtZGI2MGJmZWYzZTQ2XkEyXkFqcGc@"],
  quietplace: ["tt6644200", "MV5BMjI0MDMzNTQ0M15BMl5BanBnXkFtZTgwMTM5NzM3NDM@"],
  signs: ["tt0286106", "MV5BNDUwMDUyMDAyNF5BMl5BanBnXkFtZTYwMDQ3NzM3"],
  sixthsense: ["tt0167404", "MV5BZWQ2OTY0M2UtMTQxNC00MmIzLTllNDQtNDQ0MTQyYzI2M2ZiXkEyXkFqcGc@"],
  split: ["tt4972582", "MV5BNTZjNmVjMzAtZjg2Mi00MWNmLTk5NTItOTExZDYwNTE2YmExXkEyXkFqcGc@"],
  insidious: ["tt1591095", "MV5BMTYyOTAxMDA0OF5BMl5BanBnXkFtZTcwNzgwNTc1NA@@"],
  knivesout: ["tt8946378", "MV5BZDU5ZTRkYmItZjg0Mi00ZTQwLThjMWItNWM3MTMxMzVjZmVjXkEyXkFqcGc@"],
  glassonion: ["tt11564570", "MV5BMzI2ZDYxZTEtMzVlOC00OTUyLTgyNTAtYWFhNmRhZjAzZWE1XkEyXkFqcGc@"],
  nowyousee: ["tt1670345", "MV5BMTY0NDY3MDMxN15BMl5BanBnXkFtZTcwOTM5NzMzOQ@@"],
  prestige: ["tt0482571", "MV5BZWU0NWZhYzMtZmNlYy00MjA1LTgyZWEtYmNjNzdjYmRkOTkzXkEyXkFqcGc@"],
  hp1: ["tt0241527", "MV5BNTU1MzgyMDMtMzBlZS00YzczLThmYWEtMjU3YmFlOWEyMjE1XkEyXkFqcGc@"],
  lotr1: ["tt0120737", "MV5BNzIxMDQ2YTctNDY4MC00ZTRhLTk4ODQtMTVlOWY4NTdiYmMwXkEyXkFqcGc@"],
  potc: ["tt0325980", "MV5BNDhlMzEyNzItMTA5Mi00YWRhLThlNTktYTQyMTA0MDIyNDEyXkEyXkFqcGc@"],
  jurassic: ["tt0107290", "MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@"],
  forrest: ["tt0109830", "MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@"],
  truman: ["tt0120382", "MV5BNzA3ZjZlNzYtMTdjMy00NjMzLTk5ZGYtMTkyYzNiOGM1YmM3XkEyXkFqcGc@"],
  socialnet: ["tt1285016", "MV5BMjlkNTE5ZTUtNGEwNy00MGVhLThmZjMtZjU1NDE5Zjk1NDZkXkEyXkFqcGc@"]
};
for (const f of FILMS) {
  const m = IMDB[f.id];
  if (m) { f.imdb = m[0]; f.poster = `https://m.media-amazon.com/images/M/${m[1]}._V1_QL75_UX300_.jpg`; }
}
export const GENRES = ["Komedi", "Aksiyon", "Bilim kurgu", "Animasyon", "Süper kahraman", "Macera", "Fantastik", "Gerilim", "Korku", "Gizem", "Dram"];
export const GENRE_COLORS = { "Komedi": "#d97706", "Bilim kurgu": "#2563eb", "Animasyon": "#db2777", "Gerilim": "#334155", "Korku": "#1f2937", "Gizem": "#7c3aed", "Macera": "#ea580c", "Aksiyon": "#dc2626", "Süper kahraman": "#b91c1c", "Fantastik": "#059669", "Dram": "#0369a1", "Öneri": "#0d9488" };

export const DINNER = [
  { id: "pizza", t: "Pizza" }, { id: "doner", t: "Döner / dürüm" }, { id: "lahmacun", t: "Lahmacun" },
  { id: "burger", t: "Burger" }, { id: "pide", t: "Pide" }, { id: "kofte", t: "Köfte ekmek" },
  { id: "tavuk", t: "Tavuk kanat / tenders" }, { id: "cigkofte", t: "Çiğ köfte dürüm" }, { id: "kumpir", t: "Kumpir" },
  { id: "noodle", t: "Noodle / Çin yemeği" }, { id: "sushi", t: "Sushi" }, { id: "makarna", t: "Evde makarna" }
];
export const BREAKFAST = [
  { id: "serpme", t: "Serpme kahvaltı" }, { id: "menemen", t: "Menemen" }, { id: "sucuk", t: "Sucuklu yumurta" },
  { id: "tost", t: "Tost" }, { id: "pankek", t: "Pankek" }, { id: "simit", t: "Simit ve peynir" },
  { id: "sade", t: "Sade kahvaltı" }, { id: "yok", t: "Kahvaltı istemem" }
];
export const DRINK = [
  { id: "cay", t: "Çay" }, { id: "kahve", t: "Türk kahvesi" }, { id: "filtre", t: "Filtre kahve" },
  { id: "sut", t: "Sıcak çikolata / süt" }, { id: "meyve", t: "Meyve suyu" }, { id: "ayran", t: "Ayran" }, { id: "gazli", t: "Gazlı içecek" }
];

export const BRING = [
  { id: "cips", t: "Cips ve çerez" }, { id: "icecek", t: "İçecekler" }, { id: "tatli", t: "Tatlı / çikolata" },
  { id: "cekirdek", t: "Çekirdek" }, { id: "kahvalti", t: "Kahvaltılık (peynir, zeytin)" }, { id: "simit", t: "Sabah simidi" },
  { id: "oyun", t: "Kutu / kart oyunu" }, { id: "tulum", t: "Fazladan uyku tulumu" }, { id: "priz", t: "Çoklu priz" }
];

export const RULES = [
  ["Onaysız giriş yok", "Rezervasyonu onaylanmayan gelmez, listede olmayan kimse çağrılmaz."],
  ["Ailen haberdar olsun", "Yatıya kaldığını ailen bilmeli; bunu rezervasyonda onaylıyorsun."],
  ["Ayakkabılar kapıda", "Ayakkabılar girişte kalır, montlar giriş dolabına."],
  ["Kapalı alanlar", "Ebeveyn odası ve kardeş odası kapalıdır; girilmez, eşyalara dokunulmaz."],
  ["Evde kedi var", "Giriş ve balkon kapısını kapalı tut. Kum kabı banyoda; banyoyu kullanmadığında kapısını aralık bırak. Kediye yiyecek verme."],
  ["Sesler", "23:00'ten sonra müzik ve ses kısık; 01:30'dan sonra sessiz saatler."],
  ["Tek banyo", "Misafirler için tek ortak banyo var; kısa kullan, sırayla."],
  ["Mutfak", "Kullandığın bardak ve tabağı lavaboya bırak."],
  ["Hasar", "Kırılan ya da dökülen bir şey olursa hemen söyle."],
  ["Fotoğraf", "Kimsenin fotoğrafı ya da videosu izni alınmadan paylaşılmaz."]
];

export const FAQ = [
  ["Okuldan nasıl gideceğiz?", "Son zilden sonra okulun önünde toplanıp grup halinde toplu taşımayla gidiyoruz. Taksi fonu dolarsa ya da Kaan onaylarsa taksiye geçilir."],
  ["Sonradan gelebilir miyim?", "Evet. Ulaşım bölümünde 'Sonradan geleceğim' seç ve saatini yaz. Adres onaylı misafirlere özelden gönderilir."],
  ["Ne getirmeliyim?", "Pijama, diş fırçası, şarj aleti ve yer yatağı seçtiysen varsa uyku tulumu. Görevler sayfasındaki bavul listesine bak."],
  ["Kedi alerjim var.", "Kurallar sayfasında belirt; sadece Kaan görür ve ona göre yer ayarlanır."],
  ["Yemek parası ne kadar?", "Masraf defterinde kim ne ödediyse yazılır, site kim kime ne kadar borçlu hesaplar."]
];

export const PACK = ["Pijama / rahat kıyafet", "Diş fırçası", "Şarj aleti ve kablo", "Terlik ya da kalın çorap", "Yedek tişört ve iç çamaşırı", "Küçük havlu", "Bakiyeli İstanbulkart", "Kulaklık", "Uyku tulumu (yer yatağı seçtiysen)"];

export const DEFAULT_TASKS = ["Bulaşık", "Çöp ve geri dönüşüm", "Salonu toplama", "Yer yataklarını ve battaniyeleri katlama", "Kahvaltı sofrasını kurma", "Kahvaltı sofrasını toplama", "Çay demleme"];

// Rezervasyon adımları — admin panelinden hangileri zorunlu seçilir.
export const STEPS = [
  { id: "profil", t: "Profil", r: "profil", d: "Adın, sınıfın ve rengin", ok: m => !!(m.name && m.color && m.cls) },
  { id: "yer", t: "Yatak yeri", r: "plan", d: "Kat planından yerini kap", ok: m => m.stay === "gunubirlik" || !!m.spot },
  { id: "ulasim", t: "Ulaşım", r: "ulasim", d: "Okuldan mı, sonradan mı?", ok: m => m.from === "okul" || (m.from === "sonra" && !!m.late) },
  { id: "film", t: "Film oyu", r: "sinema", d: "En fazla 3 film seç", ok: m => (m.films || []).length > 0 },
  { id: "yemek", t: "Yemek", r: "yemek", d: "Akşam ve kahvaltı tercihi", ok: m => !!m.dinner && (m.stay === "gunubirlik" || !!m.breakfast) },
  { id: "minibar", t: "Minibar", r: "minibar", d: "Getireceğin bir şey seç", ok: m => (m.bring || []).length > 0 || !!m.bringOther },
  { id: "muzik", t: "Müzik", r: "muzik", d: "Şarkı öner ya da oy ver", ok: m => !!(m.flags && m.flags.muzik) },
  { id: "oyun", t: "Oyun", r: "oyunlar", d: "Bir mini oyunda skor yap", ok: m => !!(m.flags && m.flags.oyun) },
  { id: "lobi", t: "Lobi", r: "lobi", d: "Lobiye bir mesaj yaz", ok: m => !!(m.flags && m.flags.lobi) },
  { id: "kurallar", t: "Kurallar", r: "kurallar", d: "Oku ve onayla", ok: m => !!(m.rulesOk && m.parentsOk) }
];

export const DEFAULT_CFG = {
  schoolOut: "15:10", meet: "Okulun ana kapısı", travel: 40, taxiTravel: 20, routeNote: "", cap: 6,
  transport: "karar", taxiFare: 0, filmFinal: "", dinnerFinal: "", notice: "",
  required: STEPS.map(s => s.id), resOpen: true, spotsOff: []
};

export const COLORS = ["#ff6a3d", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa", "#f472b6", "#22d3ee", "#f87171", "#a3e635", "#fb923c", "#e879f9", "#2dd4bf"];
