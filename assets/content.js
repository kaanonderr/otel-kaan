// İçerik: listeler, kurallar, adımlar. Metinleri buradan değiştirebilirsin.

export const FILMS = [
  { id: "hababam", t: "Hababam Sınıfı", y: 1975, g: "Komedi", dk: 87, w: "Okuldan çıkıp okul filmi: herkesin bildiği klasik." },
  { id: "gora", t: "G.O.R.A.", y: 2004, g: "Komedi", dk: 127, w: "Replikleri birlikte söylenen bilim kurgu komedisi." },
  { id: "interstellar", t: "Interstellar", y: 2014, g: "Bilim kurgu", dk: 169, w: "Uzun ama büyük ekranda izlenecek film." },
  { id: "inception", t: "Inception", y: 2010, g: "Bilim kurgu", dk: 148, w: "Bitince tartışması uzun süren bir yapım." },
  { id: "spiderverse", t: "Spider-Man: Into the Spider-Verse", y: 2018, g: "Animasyon", dk: 117, w: "Görsel olarak çok güçlü, herkese hitap eder." },
  { id: "knivesout", t: "Knives Out", y: 2019, g: "Gizem", dk: 130, w: "Katili tahmin etmeye dayalı ortak izleme." },
  { id: "quietplace", t: "A Quiet Place", y: 2018, g: "Gerilim", dk: 90, w: "Kısa ve gergin; gece geç saate uygun." },
  { id: "bttf", t: "Back to the Future", y: 1985, g: "Macera", dk: 116, w: "Eskimeyen zaman yolculuğu klasiği." },
  { id: "topgun", t: "Top Gun: Maverick", y: 2022, g: "Aksiyon", dk: 131, w: "Ses ister; 23:00'ten önce başlamalı." },
  { id: "hoteltr", t: "Hotel Transylvania", y: 2012, g: "Animasyon", dk: 91, w: "Kısa ve hafif bir animasyon." }
];
export const GENRE_COLORS = { "Komedi": "#d97706", "Bilim kurgu": "#2563eb", "Animasyon": "#db2777", "Gerilim": "#334155", "Gizem": "#7c3aed", "Macera": "#ea580c", "Aksiyon": "#dc2626", "Öneri": "#0d9488" };

export const DINNER = [
  { id: "pizza", t: "Pizza" }, { id: "doner", t: "Döner / dürüm" }, { id: "lahmacun", t: "Lahmacun" },
  { id: "burger", t: "Burger" }, { id: "makarna", t: "Evde makarna" }
];
export const BREAKFAST = [{ id: "menemen", t: "Menemen" }, { id: "sade", t: "Sade kahvaltı" }, { id: "yok", t: "Kahvaltı istemem" }];
export const DRINK = [{ id: "cay", t: "Çay" }, { id: "kahve", t: "Kahve" }, { id: "sut", t: "Sıcak çikolata / süt" }, { id: "meyve", t: "Meyve suyu" }];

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
  ["Tek banyo", "Misafirler için tek ortak banyo var; sabah için banyo sırasından saat al."],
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
  { id: "banyo", t: "Banyo sırası", r: "banyo", d: "Sabah için saatini al", ok: m => m.stay === "gunubirlik" || !!m.bath },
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
  required: STEPS.map(s => s.id), resOpen: true, spotsOff: [],
  bathFrom: "08:45", bathTo: "10:30", bathStep: 15
};

export const COLORS = ["#ff6a3d", "#60a5fa", "#34d399", "#fbbf24", "#a78bfa", "#f472b6", "#22d3ee", "#f87171", "#a3e635", "#fb923c", "#e879f9", "#2dd4bf"];
