# Claude için notlar

Bu repo kullanıcının TikTok foto-postlarını üretmek için. Kullanıcı Türkçe konuşuyor — Türkçe yanıt ver; post metinleri (caption) varsayılan olarak İngilizce, küçük harf ağırlıklı ve emojili (kullanıcı aksini söylemedikçe).

İş akışı: kullanıcı fotoğraf gönderdiğinde onları `photos/` altına kopyala, STYLE_GUIDE.md'deki kurallara göre `posts/<ad>.json` yaz, `python3 tiktok_post.py posts/<ad>.json` çalıştır, çıktıyı küçültüp kendin kontrol et (yazı yüze/ürüne denk geliyor mu, okunuyor mu), sonra `output/` dosyasını kullanıcıya gönder.

Emoji: caption'larda emoji yok. Kalın/haleli caption'ı sevmedi — regular sans kullan. Eski not: caption sonunda en fazla 1 emoji (kullanıcı yazı yanındaki emojileri azaltmak istedi); süs olarak fotoğrafın içine `star` + `style: twinkle` parıltılar (3–4 adet, logo/yüz üstüne değil). Yerleşim ipuçları: el yazısı notları (`hand`) eğik değil düz yaz (rotate 0). Kullanıcı yazıların bol emojili ve kenara değil göz hizasına (karenin üst üçte biri–ortası) yakın olmasını seviyor; caption ve saati fotoğrafın boş/sade alanına koy; yüzleri ve logo/ürünleri kapatma; açık zeminlerde gölgeyi (`shadow`) artır.

Üç stil var (STYLE_GUIDE.md): A = script başlık + şeffaf flip-saat; B = pembe sans başlık, el yazısı notlar, checklist, sade saat, doodle; C = beyaz kalın başlık, pembe [etiket], arama çubuğu, photo dump klasörü, beyaz yıldızlar. Kullanıcı B öğelerini postlarına eklemeyi istedi; uygun slaytlarda ikisini karıştırabilirsin.

Düzen: varsayılan tek tam fotoğraf; ikinci foto için polaroid `insets`; `stack2` yalnızca birbirine uyan ikililer için (kullanıcı her şeyi alt alta koymayı sevmedi).

Süs: kullanıcı en çok krem/altın mum boya çizimlerini (`crayon`: star, bow, heart) seviyor — slayt başına 2–4 tane kullan. Düğme sticker'ı sevmedi, kullanma.

Güncel varsayılan (26 Kasım): STYLE_GUIDE §12 — insets/polaroid yok; bantlar + sola yaslı caption + büyük harf pin.

Kalite: çıktılar 1440×1920 + keskinleştirme; grade'de fade ≈5 (fazlası görüntüyü soluk/bulanık gösteriyor). Saatleri ortala, yıldızları bol kullan.

Stil D (13 Aralık, STYLE_GUIDE §13): tereyağı sarısı dev başlık, badge'li mesaj balonu, altın yıldız (`gold`), sarı pin, tireli liste, italik serif not. Kullanıcının en yeni beğendiği set — yeni postlarda bunu temel al.

Caption fontu (13 Aralık, güncel): beyaz yazılar `font: round_bold` (Poppins SemiBold), size ≈0.035, shadow 150. (Calibri bold denendi, beğenilmedi.)

Kullanıcı dili: "ok çık" = fotoğraftaki nesneden ok işareti (doodle arrow) + el yazısı etiket ekle. Kapakta "(beyaz yaka, doktora öğrencisi ve min seviye content creator)" parantez yazısı kalıcı (15 Aralık ofis günü için de istendi). Açık/beyaz zeminde el yazısı ve ok koyu (#3A3A3A, shadow 0).

Yazı dengesi (16 Aralık): kullanıcı "çoğunda TikTok sadeliği, bazıları balonda" istedi. Yazıların çoğu sade `caption` (round_bold, açık zeminde koyu #3A3A3A shadow 0, koyu zeminde beyaz + shadow); `bubble` sadece birkaç vurgu cümlesinde (slayt başına en fazla 1, slaytların yaklaşık yarısında).

Yazı tipi (20 Aralık): TikTok'un resmi açık kaynak fontu **TikTok Sans** (`font: tiktok_bold` caption, `tiktok_black` büyük başlık; değişken eksenli, Türkçe tam destek) denendi — 19 Aralık postunda kullanıldı. Beğenmezse `round_bold` (Poppins) geri gelir. Okunması zor zeminde `caption` + `box` (satır arkası kutu: beyaz/siyah) kullan.
Portre: "beni güzelleştir" isteğinde `retouch.py` (hafif cilt yumuşatma + yüz aydınlatma, yüz hatlarına dokunmaz) + rembg kesit (`cutout`). Kesit kalıntılarını (çalı, bitki) elle temizle, alfa kenarını yumuşat.

Stil E — editorial/Pinterest (20 Aralık, kullanıcı 26 yaşında; balon/emoji/pastel sticker "çocuk çocuk" bulundu): balon (bubble), emoji, kalp/gingham/scribble/altın yıldız KULLANMA. Bunun yerine: DİK (italik değil) serif (`serif_med`, Cormorant Garamond) başlık ve duygusal tek kelimeler, `tiktok_med` küçük yazılar, `kicker` (harf aralıklı BÜYÜK HARF künye), koyu cam `pill` (konum, büyük harf), seyrek beyaz `twinkle` parıltı (slayt başına 2), sade `shade` gradyan, `film` (tane + vinyet), soluk grade (sat 0.9, fade 6, contrast 1.07). Saatler glass stil, sayfa kenarına değil fotoğrafın ortasına yakın; açık zeminde rakamlar koyu (`color: #262626`). Yeni postlarda bunu varsayılan al.

Pinterest referansları (20 Aralık, STYLE_GUIDE §17): daktilo yazı (`typewriter`), gün adı hapı, kalın krem 3 satır kapak başlığı. Kullanıcı italik yazı istemiyor (20 Aralık): serif kullanılacaksa dik (`serif_med`), asla italik.

Stil F — kolaj kapak (20 Aralık, kullanıcı "çok sevdim" dedi, yeni VARSAYILAN): kapak = sen olmayan 3 sıcak tonlu foto `stack3` + ortada `tiktok_black` krem (#F6EFC9) 3 satır "benimle / bir / gün" (line_height 0.8) + altında "[...]" parantezli açıklama + sadece 2 sticker (gingham + scribble yıldız). "küçük anlar" gibi üst yazı YOK. İç slaytlar: glass flip-saat ortada, duygusal tek kelimeler `tiktok_black` krem, cümleler `typewriter` (size ≈0.034, beyaz), konumlar gri cam pill (`#6B6B6B`, alpha 120, normal harf + pin), sticker sadece 2-3 slaytta. Örnek: posts/19aralik_v2/ (v2_ önekli), eski 19 Aralık (posts/19aralik) korunur.

25 Aralık postu (Stil F, posts/25aralik/d25_*.json): "ok çık" notları `hand` (Caveat) + beyaz/koyu `doodle arrow`; zeminin açık/koyu olmasına göre renk seç. Fotoğraf kadrajını (`focus` y) tahmin etme, her slaytı küçük önizlemede kontrol et. Saati verilmeyen slaytlara saat koyma. Yeni container'da `photos/` boş gelir (gitignore) — kaynak: /root/.claude/uploads.

Kullanıcı tercihleri (26 Aralık): saatler fotoğrafın dikey ortasına yakın (en üste değil); kapak parantez yazısı el yazısı (`hand`); uzun cümleler birkaç slaytta SMS balonu (`bubble`, uzunsa iki balon üst üste), hepsinde değil; kedi/hayvan fotoğraflarında tatlı emoji (`emoji`: 🐱🤍✨🎀); okunmayan notlarda balon veya `box` kullan.

Pinterest hissi (26 Aralık): hayvan fotoğrafında en fazla 1 küçük emoji; okunmayan notlarda balon yerine `shade` gradyan + daktilo yazı. Balon sadece birkaç slaytta.

Planner (28 Aralık): `planner/` = kullanıcının 2027 dijital planner'ı (artifact, slug 8e4e4d9f-63b1-489f-9493-495d7828ee24; bordo saten, Bodoni Moda + Great Vibes + Jost). Değişiklikte aynı artifact'ı güncelle; kayıtlı veri `data/users/<id>` altında, öğe başına bir belge (`k` alanı tür), kimlikleri ve alan adlarını bozma.

Planner uygulaması ve widget (29 Aralık): `planner/desk.js` = bilgisayar uygulaması (kurulum, mini pencere, bildirim, menü çubuğu), hızlı ekle, akşam kapanışı, yedek, .ics. Yetenek bildirimi: assets, db, sample, ui, user, desktop, downloads (hepsi birlikte gönderilmeli). `planner-widget/` = iPhone/iPad widget'ı (ayrı artifact, slug ad013463-72b5-4929-9556-95a07b79d156); planner verisini okuyamaz, kendi sayacı var. `log` anahtarını ve ayar anahtarlarını (habits, dailyGoal) bozma.

Planner yıl görünümü ve Google (1 Ocak 2027): `planner/yearly.js` = boncuklu açılış, Yılım, Yol haritası (`year` belgesinde `list` [{t,d,on}] ve `pace`), Hepsi birikiyor, alışkanlık boncukları, görevi takvime sürükleme. `planner/gcal.js` = Google Takvim eşlemesi (yetenek: `mcp`, sunucu "Google Calendar", list_calendars/list_events/create_event/update_event/delete_event). Google etkinlikleri yalnızca bellekte tutulur; planner etkinliğinde `g` {c,i,h,r,at}, ayar belgesi `google` (k `gcfg`), silme kuyruğu `gdel-<id>`. Yalnızca planner'ın oluşturduğu kayıtlar değiştirilir/silinir.
