# TikTok Post Stil Rehberi — "Day in my Life" estetiği

Referans: 5 örnek slayt (kapak, 06:20 sabah rutini, 08:22 matcha, kahvaltı kolajı, 13:00 masa başı).
Genel his: **sıcak, yumuşak, günlük/vlog**; fotoğraf ön planda, yazılar küçük ve zarif, aralara serpiştirilmiş sticker'lar.

## 1. Format
| | |
|---|---|
| Oran | **3:4 dikey** (TikTok foto modu) — varsayılan 1080×1440 |
| Slayt sırası | Kapak → saat saat akış (06:20, 08:22, 13:00 …) → kapanış |
| Fotoğraf | Doğal ışık, üstten çekim (flat-lay) veya göz hizası; nesneler net, arka plan sade |

## 2. Yazı tipleri
| Kullanım | Örnekteki görünüm | Bizim font (`fonts/`) | Alternatif (CapCut/Canva/Instagram) |
|---|---|---|---|
| Büyük başlık ("Day in my Life") | İnce, uzun kuyruklu kaligrafi, krem renk | **Pinyon Script** | Canva: *Pinyon Script*, *Monsieur La Doulaise*; CapCut: "Elegance" tarzı script |
| Yemek/mekan etiketi ("breakfast platter", "avocado toast") | Beyaz, daha yuvarlak el yazısı | **Great Vibes** (veya Allura, Parisienne) | Canva: *Great Vibes*, *Allura* |
| Caption / açıklama | Beyaz, sade sans-serif, küçük punto, hafif gölge | **Inter Regular** (iOS SF Pro hissi) | Instagram/TikTok "Classic" / "Modern"; Canva: *Inter*, *Helvetica Neue* |
| Küçük etiket ("one", "6 am - 10 pm") | İnce sans, açık pembe | **Inter Light** | Canva: *Inter Light* |
| Saat rakamları | Medium sans, karolar içinde | **Inter Medium** | — |

**Kurallar:** Caption'lar küçük harf ağırlıklı ("morning routine: shower, makeup…"). Script başlıklar 2–3 satıra bölünür, satırlar hafif kaydırılır (merdiven) ve ~5–10° eğilir. Her caption 1–3 emoji ile biter (✨🫧🧘🏻‍♀️ 🍵💚 🥹🫶).

## 3. Renkler
| Ad | Hex | Nerede |
|---|---|---|
| cream | `#F6F1DE` | Büyük script başlık |
| white | `#FFFFFF` | Caption, yemek etiketi, yıldızlar |
| blush | `#F2C6D3` | "one", saat aralığı gibi ikincil etiketler |
| clock_bg | `#F2F2F2` (~%88 opak) | Flip-saat karoları |
| clock_ink | `#4A4A4A` | Saat rakamı (nötr) |
| clock_pink | `#EC6F9A` | Saat rakamı (pembe varyant — pembe tonlu fotoğraflarda) |
| star_yellow | `#FFD34E` | ⭐ sticker |

Fotoğraflar canlı ama sıcak; vurgu renkleri: pembe, kobalt mavi, matcha yeşili, turuncu.

## 4. İmza öğeler
1. **Flip-clock saat damgası** — 4 ayrı yuvarlak köşeli karo, ortadan geçen ince çizgi. **Kullanıcı tercihi: şeffaf/buzlu cam karolar + beyaz rakam (varsayılan `glass`)**, pembe kullanma. Kapak hariç her slaytta; genelde caption'ın hemen altında veya fotoğrafın boş köşesinde.
2. **Caption** — ortalanmış (veya bölünmüş slaytta sola yaslı), genişliğin ~%40–60'ı, fotoğrafın boş/koyu alanına.
3. **Yıldız sticker'ları** — küçük beyaz dolu yıldızlar, bir adet büyük puantiyeli (polka) yıldız, sarı ⭐ emoji. 2–4 adet, köşelere dağınık.
4. **Konum hapı** — yarı saydam beyaz yuvarlak kutu + pin ikonu + BÜYÜK HARF metin (kapakta "FEBRUARY").
5. **Kolaj düzenleri** — `full` (tek foto), `stack2` (üst/alt ikiye bölünmüş), `top_split` (üstte bir, altta yan yana iki). Kenar boşluğu yok, fotoğraflar birbirine dayalı.
6. (İsteğe bağlı) Piksel el imleci 👉 gibi küçük ironik sticker'lar.

## 5. Kapak şablonu
(Kullanıcı tercihi: başlık Türkçe "Benimle / bir / Gün", düz/eğiksiz, "one" ve saat aralığı yok, hapta Türkçe tarih ör. "22 Kasım".)
- Ayna selfie / tam boy outfit fotoğrafı
- Sol üst: "one" (blush, ince)
- Ortada çapraz: **Day / in my / Life** (Pinyon Script, krem, dev boy)
- Script'in sağ üstünde: "6 am - 10 pm"
- Altta: "as a full time … in <şehir>" (küçük beyaz caption)
- En altta: konum/ay hapı

## 6. Renk düzenleme (grade) önerisi
Hafif sıcak ve mat: parlaklık +3%, sıcaklık +5, siyahları biraz kaldır (fade 10–15), doygunluk aynı veya +5%. Telefonla: Pozlama +5, Sıcaklık +8, Siyah Nokta −10, Kontrast −5.

## 7. Stil B — "office day" / el yazısı notlar (2. referans seti)
Kullanıcının sonradan beğendiği iki referanstan çıkanlar; postlara karıştırılarak kullanılabilir.

| Öğe | Görünüm | Araçtaki karşılığı |
|---|---|---|
| Büyük başlık | Pembe (`pop_pink` `#F7A1B9`), düz sans, küçük harf, dev boy, satırlar sıkışık ("day / in my / life"), iki fotoğrafın birleşim çizgisine ortalı | `title` (Inter, `line_height` 0.86) |
| Üst/alt mini etiket | Beyaz küçük sans: "office day edition" üstte, "as an experience designer" altta | `label` + `font: "sans"`, `color: "white"`, `align: "center"` |
| Sade saat | "8:45 am" — beyaz düz sans, iki fotoğrafın birleşim çizgisinde | `clock` + `style: "plain"` |
| El yazısı notlar | Beyaz kalemle yazılmış gibi, hafif eğik: "double shot please!", "my morning fuel" | `hand` (Caveat; Türkçe karakter destekli), `rotate` |
| Checklist | El yazısı başlık (":" ile biter) + titrek el çizimi kutucuklu maddeler | `hand` + `checklist: true`; "- " ile başlayan satır önceki maddenin devamı |
| Doodle'lar | Elle çizilmiş meyve/ok/kalp illüstrasyonları | `doodle` (`arrow`, `heart`, `sparkle`, `underline`, `circle`, `swirl`); meyve vb. için `emoji` |

Not: Referanstaki el yazısı daha "kalem çiziği" gibi; Türkçe karakterleri (ş, ğ, İ) eksiksiz destekleyen en yakın font Caveat olduğu için o seçildi.

## 8. Fotoğrafik düzen (kullanıcı tercihi)
Kullanıcı her slaytı alt alta bölmeyi sevmedi; "daha fotoğrafik" istiyor:
- Varsayılan: tek fotoğraf tam ekran (`layout: full`).
- İkinci fotoğraf gerekiyorsa üstüne eğik **polaroid kart** (`insets`: `x, y, w, aspect, rotate, crop, frame: polaroid | rounded | plain`).
- Alt alta (`stack2`) sadece renk/konu uyumu olan ikili için (ör. kırmızı kazak + Toro'nun kırmızı kazağı).

## 9. Stil C — "photo dump / a day in my life" (3. referans)
| Öğe | Görünüm | Araçtaki karşılığı |
|---|---|---|
| Dev beyaz başlık | Kalın beyaz sans, iki fotoğrafın birleşim çizgisine binen | `title` + `font: "sans_bold"`, `color: "white"` |
| Vurgu etiketleri | Açık pembe dikdörtgen, koyu pembe yazı, köşeli parantez: "[ as a student ]", başlığa çapraz yerleşir | `tag` (`text`, `rotate`, `brackets: false` ile parantezsiz) |
| Arama çubuğu | Beyaz yuvarlak kutu, pembe vurgulu seçili metin + imleçler, sağda bordo ok butonu: "My everyday routine" | `search` (`text`, `width`) |
| Klasör ikonu | Pembe masaüstü klasörü, altında "photo dump" | `folder` (`text`, `size`) |
| Yıldızlar | Çok sayıda küçük beyaz 5 köşeli yıldız, dağınık | `star` + `style: "white"` |

## 10. Kaldırıldı
Düğme sticker'ları kullanıcı tarafından beğenilmedi — kullanma.

## 11. Mesaj balonu + mum boya çizimleri (5. referans: "weekend favorites")
- **iMessage balonu:** açık gri yuvarlak balon, kuyruklu, siyah sade yazı + sonda ✨; balonun sol üstünde küçük emojiler (💌⭐️) → `bubble` (`text`, `top`, `tail: right | left`, `size`).
- **Krem/altın mum boya çizimleri:** elle çizilmiş dağınık yıldızlar, puantiyeli fiyonk, kalp → `crayon` (`shape: star | bow | heart`, `size`, `rotate`, `color` varsayılan `crayon` #F4E2A3).
- Referanstaki kişinin çizgi film karakteri hâli araçla otomatik yapılamaz; istenirse kullanıcının kendi çizimi/sticker'ı `insets` (frame: plain) ile eklenebilir.
- **Kullanıcı tercihi:** süs olarak bu krem/altın mum boya yıldızları, fiyonk ve kalbi kullan (slayt başına 2–4). Düğme sticker kullanma.

## 12. Sade "vlog story" düzeni (6. referans seti — kullanıcı tercihi, 26 Kasım)
- Polaroid/çerçeveli foto (`insets`) **bu tarzda kullanma**; kullanıcı beğenmedi.
- Birden fazla foto: kenar boşluksuz `stack2` / `stack3` bantlar (veya tek tam foto).
- Caption: beyaz, ince/regular sans (kalın + hale denendi, kullanıcı sevmedi), **sola yaslı**; açık zeminde koyu kahve `#4A3A30` (`align: left`, x≈0.06–0.13), size ≈0.044; foto birleşim çizgisine değil, bir fotonun içine.
- Konum: BÜYÜK HARF yarı saydam pin hapı, caption'ın hemen altında, sola yaslı (`pill` + `align: left`).
- Süsler (mum boya yıldız/kalp, beyaz küçük yıldız, şeffaf saat) korunur.
- Saatler yatayda ortalı (x=0.5), boş alana; slayt başına 5–7 süs (mum boya yıldız + küçük beyaz yıldız).
- Çıktı 1440×1920, keskinleştirme açık, JPEG q98 — fade düşük (≈5) tut, net görünsün.

## 13. Stil D — Pinterest "day in a life" seti (13 Aralık referansları)
| Öğe | Görünüm | Araçtaki karşılığı |
|---|---|---|
| Dev tereyağı sarısı başlık | Yuvarlak geometrik kalın sans, açık sarı `#FFF3B0`, tüm fotoğrafı kaplar; altında aynı renkte küçük "as a ..." | `title` + `font: round_bold`, `color: butter`; `label` + `font: round_bold` |
| Mesaj balonu + köşe emojisi | Beyaz/açık gri iMessage balonu ("day in a life", "audiobooks 🎧🎀", "choosing : comfort"), sağ üst köşesinde 💌 | `bubble` + `badge: "💌"`, `tail: left|right` |
| Altın varak yıldızlar | Büyük, kabarık, dokulu altın yıldızlar; iki fotoğrafın birleşim çizgisinde, iki yanda | `gold` (`size` ≈0.2, `rotate`) |
| Sarı pin hapı | Krem-sarı zemin, siyah yazı: "📍 creating cozy spaces" | `pill` + `bg: butter` |
| Tireli liste | Beyaz sade sans, "-reading different genres" gibi alt alta | `caption` + `align: left`, satırlar `\n` |
| İtalik serif not | Beyaz italik serif cümle ("always struggled with audiobooks...") | `caption` + `font: serif_italic`, size ≈0.055 |
| Ekran görüntüsü kartı | Podcast/audiobook ekranı köşeleri yuvarlak, çerçevesiz kart olarak | `insets` + `frame: rounded` (polaroid değil) |

## 14. Kesilmiş portre kapak (16 Aralık referansı)
- Arka plan: ilgili günün bir fotoğrafı (örn. büyük bardak), üstten `shade` gradyanı ile hafif koyulaştırılır.
- Önde kullanıcı `cutout` (rembg isnet; buket/pürüzlü kısımlar alttan kırpılır, alt kenar tuvalin altına yaslanır).
- Büyük tereyağı sarısı 3 satır başlık ("benimle / bir / gün"), üstünde küçük beyaz etiket ("ofis günü"), altında parantez yazısı.
- Sticker yıldızlar: `star` + `style: gingham` (pembe ekose), `style: scribble` (mavi karalama) + altın yıldız.

## 15. Yazı tipi araştırması (20 Aralık)
- Araştırma: TikTok'un kendi fontu TikTok Sans açık kaynak (OFL, Google Fonts); 2026 altyazı yazılarında kalın/yarı kalın sans öne çıkıyor, script ve ince ağırlıklar caption için geri planda.
- Seçim: `tiktok_bold` (wght 700) caption, `tiktok_black` (wght 850) kapak başlığı. Poppins (`round_bold`) alternatif olarak duruyor.
- Okunaklılık: karışık zeminde `caption` + `box`; açık zeminde koyu yazı.

## 16. Stil E — editorial / Pinterest (20 Aralık)
Kapak: arkada manzara, önde kesilmiş portre (ince beyaz çizgi), dev italik serif "benimle / bir gün", üstte küçük harf aralıklı künye, sağ altta tarih künyesi. İç slaytlar: glass flip-saat ortada, küçük sade yazı + tek tük italik serif cümle, koyu cam konum hapı, film grain + vinyet, soluk renk.

## 17. Pinterest referansları (20 Aralık, 2 görsel)
- **Gün adı hapı + daktilo yazı:** sol altta gri-şeffaf pill (📍 + "Tuesday") ve altında Courier benzeri daktilo yazı ("study with me at home ⭐") → `pill` (`bg:#6B6B6B`, `alpha:115`, `align:left`) + `caption` `font: typewriter`. İki foto kenar boşluksuz üst üste, sıcak tonlu doğal ışık.
- **"day in my life" kapağı:** ortada çok kalın, sıkı satır aralıklı krem (#F6EFC9) 3 satır başlık (`tiktok_black`, `line_height ≈ 0.8`), üstte küçük "a little moments", altta köşeli parantezli açıklama "[...]", sadece iki sticker (gingham + mavi karalama yıldız).

## 18. Stil F — kolaj kapak + daktilo (20 Aralık, kullanıcının sevdiği)
Bkz. CLAUDE.md "Stil F". Referans dosyalar: posts/19aralik_v2/*.json.
