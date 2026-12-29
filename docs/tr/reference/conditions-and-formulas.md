---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Teknik Referans"
chapterCode: "R1"
chapterLead: "Kesin koşullar, formüller, eşikler ve uç durumlar"
refBadges: [{"cls": "is-cadence", "text": "Kodla doğrulanmış spesifikasyon"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "1–16. bölümleri kapsar"}]
---

# Kesin Koşullar, Eşikler ve Formüller


Bu referans, **Ekonomi Otomatikleştirme** modunun verdiği her kararı öngörebilmeniz veya doğrulayabilmeniz için kesin denetimleri, formülleri, varsayılanları, bekleme sürelerini ve istisna kurallarını listeler.

::: tip Oyun kuralı değerleri hakkında not
Ticaret bakımı, para basımı enflasyonu, pazar erişimi mesafe çarpanları ve K.T.O. maliyet ölçeklemesi gibi değerler çalışma zamanında aktif oyun tanımlamalarından (`defines`) dinamik olarak okunur. Aşağıdaki sayılar değiştirilmemiş EU5 1.4 sürümünü yansıtır; başka bir mod bu değerleri değiştirirse Ekonomi Otomatikleştirme otomatik olarak uyum sağlar.
:::

## 1. Çalışma Sıklığı, Tetikleyiciler ve Otomasyon Devri {#cadence}

<FlowChart kind="loop" />

### İnceleme Takvimi

| Döngü | Sıklık | Neyi değerlendirir | Ana koşul |
| --- | --- | --- | --- |
| **Aylık tam inceleme** | Her ayın 1'i | Tüm açık adımlar (yöntemler, yapılar, K.T.O.'lar, kontrol, pazarlar, yollar, yükseltmeler, şehirleşme, kanal/iskele, kamu yapıları, gümrük, ticaret siparişleri, pazar ticareti, kapat/ödenek/yıkım, maliye, kredi, Kent Hakları, kabine, donanma) | Ana anahtar `Otomatik inşa et ve geliştir` **AÇIK** |
| **Ek inşaat incelemesi** | Günlük (`bp_api_cadence_mode = 1`, vars.) / İş bitince (`2`) / Yalnız aylık (`0`) | Yalnız olağan kârlı yapılar (K.T.O./uzun vade hariç) | **2–20. günler (1. günden sonra)**; `hazine ≥ rezerv + tipik_maliyet` VE `kalan_aylık_bütçe ≥ tipik_maliyet`. İptalde de tetiklenir. Sonraki ay geçerli |
| **Üretim yöntemleri** | Haftalık (7 günde bir) + açılışta hemen | Çalışan tüm yapılarınız, yuva yuva | Borçta ve savaşta da çalışır |
| **Savaş başı bakımı** | Anında (savaşın başladığı / katılındığı gün) | Mod askerî bakımı yalnızca Maliyenin tümü ve Askerî bakım açıkken değiştirir. Askerî bakım yapılandırılan **Savaş** oranına yükselir | Vergiler, para basma ve saray maliyeti yine aylık güncellenir |

### Devralınan Oyun Otomasyonları

Her aylık incelemede (ve bir ayar değiştirildiğinde hemen), mod o adımı yürütürken ilgili oyun otomasyonunu kapatır:

| Mod ayarı (AÇIK) | Kapatılan oyun otomasyonu |
| --- | --- |
| Ana anahtar (`Otomatik inşa et ve geliştir`) | `Yapılar`, `Yapıları Otomatik Olarak Genişlet` |
| `K.T.O. genişletme` VEYA `Neler inşa edilir = İşaretliler` | `K.T.O`, `K.T.O.'yu Otomatik Olarak Genişlet` |
| `Üretim yöntemleri` | `Üretim Yöntemleri` |
| `Kapatma ve yeniden açma` | `Yapıları Açıp Kapat`, `Yapılara Ödenek Ver` |
| `Maliyenin tümü` | `Bakiye`, otomatik para basımı, zümre başına otomatik vergi |
| `Kredi yönetimi` | `Kredi Yönetimi` |
| `İhracat gümrük vergileri` | `Gümrük Vergileri` |
| `Kabine` (`Kabine işleri` / `Boş koltukların doldurulması`) | `Kabine` (ve koltuk doldurma açıkken `Kabine Üyeleri`) |
| `Gemi inşası` (Denizlerdeki Varlık altında) | `Donanma yapımı` |
| `Amiraller` (Denizlerdeki Varlık) | `Amiralleri değiştir` ve otomatik eğitim (tüm filolar) |

### `Neler inşa edilir = İşaretliler` Modu

**İnşaat koşulları → Neler inşa edilir** ayarını `İşaretliler` (`bp_api_marked_only`) konumuna getirmek, modu katı bir oyuncu yönlendirmeli moda alır:

| Yön | `İşaretliler` modundaki davranış |
| --- | --- |
| **Ne inşa EDİLİR** | Yalnızca oyun arayüzünde **Otomatik Genişlet** olarak işaretlediğiniz yapılar ve K.T.O.'lar. İşaretler inceleme sırasında okunur; inşaat bir sonraki incelemede başlar |
| **Atlanan denetimler** | Kârlılık, geri dönüş süresi, girdi kıtlığı denetimleri ve pazar başına başlangıç sınırı **yok sayılır** |
| **Hâlâ uygulananlar** | `Tutulacak altın`, işçiler (+ terfi süresi), aylık bütçe ve oyunun inşaat izni |
| **Ne DURDURULUR** | İşaretsiz genişletme/yeni yapılar, bir pazardaki ilk yapılar, kontrol (Mübaşirler), pazarlar, yollar, şehirleşme, yükseltmeler, kanal/iskele, kamu yapıları, yıkım |
| **Amaç hesapları** | Biriktirmeyi durdurur; önceden ayrılan hesap bakiyeleri olağan Hazine parasına geri döner |
| **K.T.O. etkileşimi** | `K.T.O. genişletme` kapalı olsa bile işaretli K.T.O.'lar mod tarafından inşa edilir; oyunun `K.T.O` ve `K.T.O.'yu Otomatik Olarak Genişlet` otomasyonları kapalı kalır |
| **Önce geliştirilecek** | Kırsal bir öncelikli il, kasaba olmayı **beklemez** |
| **Değişmeyen sistemler** | Üretim yöntemleri, ticaret, gümrük vergileri, ticaret siparişleri, kapatma/açma, maliye ve otomatik Kent Hakları ayarlandığı gibi sürer |

### Geri Döndürülebilirlik Kuralları

- Bir anahtarı veya ana anahtarı **KAPALI** konuma getirmek **yalnızca** modun kendisinin kapattığı oyun otomasyonlarını geri açar.
- **İhracat gümrük vergileri KAPALI**: mod öncesi değerleri geri yükler (`0` ya da üst sınır olmayan her değer `0` yapılır).
- **Kapatma ve yeniden açma KAPALI**: mod ödeneklerini hemen kaldırır ve modun kapattığı yapıları yeniden açar (oyun engellerse her ay tekrar dener).
- **Pazar ticareti KAPALI**: modun yönettiği pazarları aktif ticaretleri koruyarak oyun otomasyonuna geri verir; elle kapattığınız pazarlar kapalı kalır.
- **Hazine ve Borç**: ana anahtar KAPALI iken mod hiçbir şey başlatmaz; yalnızca devraldığı ögeleri geri vermeyi tamamlar.

---

## 2. Üretim Yöntemleri {#production-methods}

<FlowChart kind="pm" />

Çalışan her yapınız için haftalık değerlendirilir (yabancı topraklardaki yapılarınız dahil; bunlar yalnızca türe göre hariç tutulabilir). Oyunda kilitli yöntemler **atlanmaz**; türleri **Türe göre → Yöntem** altında veya illeri **Hariç tutulan iller** altında dışarıda bırakın.

### Geçiş Eşiği Formülü

Birden fazla yöntem yuvası olan yapılar yuva yuva bağımsız değerlendirilir. Bir yuva ancak ve ancak şu koşul sağlanırsa `best_method` yöntemine geçer:

```text
best_profit > current_profit + max(0.02, 0.10 × max(|best_profit|, |current_profit|))
```

Kârı şu an `0` olan yapılar da kontrol edilir ve kârlı bir yöntem varsa geçiş yapar.

### Girdi Kıtlığı Denetimi

Bir girdi malı o pazarda aşağıdaki İKİ koşul da sağlandığında **eksik** sayılır:

- Pazar eksikliği **`> %5`**
- Pazar stoku **`< 12 aylık`** talep (`bp_api_stock_months = 12`)

| Durum | Kural |
| --- | --- |
| **Normal yapı** | Mevcut yöntemin kullanmadığı eksik bir girdiyi kullanan yöntemler elenir |
| **Duran yapı istisnası** | Girdi eksikliğinden duran ve eksik olmayan daha iyi bir yöntemi bulunmayan yapı, girdisi eksik ama **tamamen tükenmemiş** bir yönteme geçebilir |
| **Henüz eksiklik tablosu yok** | Kayıt yüklendikten hemen sonra, geçişler aylık eksiklik tablosu oluşana kadar bekler |

### Geçiş Hızı Sınırı (6 Tablolu Hafıza)

Onlarca yapının aynı kıt girdiye aynı anda geçmesini önlemek için:

- **Son 6 aylık eksiklik tablosundan herhangi birinde** eksik olan girdiler `(pazar, mal)` başına sınırlandırılır.
- İlk iki tablo arasında o girdiye en fazla **1 yapı** geçebilir.
- Sonraki tablolarda geçiş sayısı **fazla arzın** karşılayabileceği sayı ile sınırlandırılır.

---

## 3. Yapıları Genişletme, Yeni Yapılar ve Sıralama Formülü {#buildings}

<FlowChart kind="buildings" />

### Genişletme Uygunluğu ve Güvenlik Denetimleri

**Temel aday**: sahip olduğunuz, üreten, kârlı, işçileri tam, maksimum seviyenin altında, inşaatı sürmeyen ve **en az 3 aylık** kâr kaydı olan yapı.

**Aylık beklenen değer**: seviye başına güncel kâr eksi son 3 ayda gözlenen kâr düşüşü. (Uzun vadeli geri dönüş uzatması aktifken düşüş eğilimi **8 çeyrekten** sonra kesilir.)

1 seviye başlatmak için aşağıdaki denetimlerin tamamı geçilmelidir:

| Denetim | Kesin koşul |
| --- | --- |
| **Oyun izni** | Oyun inşaata izin verir; ilde inşaat halindeki seviyeler dahil boş yer vardır |
| **Yapı seviyesi sınırı** *(isteğe bağlı, vars. KAPALI)* | İnşaat halindekiler dahil toplam yapı seviyesi `≤ Desteklenen Yapı Seviyesi`. Mevcut fazlalık yıkılmaz; seviye değiştiren yükseltmeler, pazarlar, yollar ve K.T.O.'lar etkilenmez |
| **Geri dönüş** | `base_payback_months + extension_months` boyunca toplanan değer **`≥ fiyat`**. Her zaman **kârın tamamı** kullanılır (`Hazine dışındaki Kâr'ın değeri` ile indirilmez) |
| **Girdiler** *(`İşaretliler` modunda atlanır)* | En az bir üretim yönteminin girdileri pazarda yeterlidir VE aynı pazarda aynı türden çalışan yapılarınızdan hiçbiri girdi eksikliği nedeniyle sıfır/eksi kâr etmemektedir |
| **Yapım malzemeleri** | **Yalnızca** bir inşaat malzemesi pazarda eksikse **ve** stoku okunamıyorsa bekler. Stok okunabiliyorsa inşaat başlar (stoktan çeker) |
| **İşçiler** | `unemployed + promotions_within(months_allowed_for_promotion)` **`≥ new_level_staffing`** (varsayılan pencere: `24` ay; `0` yalnızca bugünkü işsizleri kontrol eder) |
| **Bütçe** | `price ≤ treasury - gold_to_keep` VE `price ≤ remaining_monthly_budget` |
| **Başlangıç sınırı** | `≤ starts_per_market` (varsayılan `6`, aralık `1–20`), **il başına 1**, **ayda toplam 50** |
| **İl güvenliği** | Hâlâ sizin ve **savaş cephesinde değil** (Bölüm 5) |

### Sıralama Çarpanı Formülü

Denetimlerden geçen tüm adaylar şu puanın azalan sırasına göre başlatılır:

```text
Rank = (Value / Price)
     × TreasuryFactor
     × ControlFactor
     × (1 + ShortageBonus + EmploymentBonus)
     × GrowFirst
     × WarGoods
     × PipelineSaturation
     × ScarceLabor
     × MaterialStockBalance
```

| Çarpan | Kesin tanım ve varsayılan |
| --- | --- |
| **TreasuryFactor** | `treasury_share + (1 - treasury_share) × non_treasury_weight`, burada `treasury_share = (profit × control × location_rate) / profit`. Varsayılan `non_treasury_weight = %100` (Büyüme), `%70` (Dengeli), `%30` (Temkinli) |
| **ControlFactor** | `Kontrolün değeri` ile ağırlıklıdır (varsayılan `%70`): `%100`'de `control` ile çarpar, `%0`'da kontrolü yok sayar |
| **ShortageBonus + EmploymentBonus** | `1 + shortage_weight × output_shortage_share + employment_weight × (eligible_unemployed / max_eligible_this_month)` (varsayılan her biri `%0`; çarpımsal değil toplamsal) |
| **Önce geliştirilecek / Geliştirilecek iller** | `× 1,5` |
| **WarGoods** | Savaşta **veya** `Savaş hazırlığı` AÇIK iken, birimlerinizin kullandığı ve pazarda eksik olan malları üreten yapılar için `× 1,5` |
| **PipelineSaturation** | Yumuşak aynı pazar eğrisi (`bp_diversity_effects.txt`, yalnızca sıra): `scale = max(3, floor(market_location_count × 0.02) + 1)`; `factor = max(0.4, scale / (scale + queued_levels))`. Sırada bekleyen projesi olmayan ilk proje `1,0` kalır |
| **ScarceLabor** | Kıt işçileri alacak projelerin sırasını düşürür (yalnızca sıra; güvenlik denetimleri değişmez) |
| **MaterialStockBalance** *(vars. KAPALI)* | Baskı altındaki inşaat malzemelerini sağlayan kârlı projeleri öne alır; stoğu fazla çıktıları veya pahalı kıt girdileri geri atar (yalnızca sıra) |
| **Açık geçersiz kılmalar** | **Önce** olarak ayarlanan türler her zaman olağan adayların önünde sıralanır. **Hariç** türler, yapılar ve iller sıralamadan önce çıkarılır |

### Yeni Yapılar ve Bir Pazardaki İlk Yapı

| Tür | Varsayılan | Aday kuralı | Değer formülü | Sınır / Bekleme |
| --- | --- | --- | --- | --- |
| **Kanıtlanmış türler (Yeni yapılar)** | AÇIK | Bir pazarda kârlı, işçisi tam ve 3 aylık kaydı olan herhangi bir yapı (maksimum seviyede veya genişletme KAPALI olsa da) **aynı pazardaki** diğer illerinizi açar (kontrol ağırlığı `> 0` iken önce yüksek kontrol aranır) | `min(proven_profit_per_level, engine_expected_profit)` | Pazar ve tür başına en fazla **3 başka il** |
| **Bir pazardaki ilk yapı** | AÇIK | Kanıtlanmış tür, **0** adet sahip olduğunuz **başka bir pazarda** aday olur (yabancı yapılar olabilir); yalnızca çıktı eksik ve kanıtlı yöntemle girdiler yeterliyse | `0.5 × min(proven_profit_per_level, engine_expected_profit)` | **Tür başına 1 yer**, toplam **3/ay**; `(pazar, tür)` başına tamamlandıktan sonra **3 ay bekleme** |

---

## 4. K.T.O., Yollar, Yükseltmeler, Şehirleşme, Kanallar ve Kamu Hesapları {#extra-construction}

<FlowChart kind="urban" />

### K.T.O. Genişletme ve Güçlendirme Yapıları

- **K.T.O. genişletme** (varsayılan AÇIK, mod `Yalnızca girdi`; isteğe bağlı `Büyüme ve gıda`):
  - `Yalnızca girdi`: yapılarınızın pazarda eksikliğini çektiği girdiyi üreten, dolu ve işsiz köylüleri olan K.T.O.'larınızı genişletir.
  - `Büyüme ve gıda`: ayrıca kârlı K.T.O.'ları ve gıda eksikliklerini de değerlendirir.
  - Yapılarla **aynı aylık bütçe, işçi ve başlangıç sınırı havuzunda** yarışır. Gerçek maliyet güvenlik payıyla canlı tanımlamalardan (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) hesaplanır.
- **K.T.O. güçlendirme yapıları** (varsayılan KAPALI): gerçek K.T.O. çıktısı, tam işçi, bakım, arz ve inşaat gecikmesine göre `K.T.O. genişletme`den bağımsız değerlendirilen özel yatırımlar (örn. Kereste İmalathanesi).

### Yollar (varsayılan AÇIK)

Üç döşeme yöntemi (`bp_api_road_mode`) ve isteğe bağlı eski yol yenileme (`bp_api_road_upgrade`, vars. AÇIK):

- **Standart (`1`, varsayılan)**: aynı anda bir yol; modun başlattığı yol sürerken sıradaki seçilir ve biriktirilir.
  - Koşullar: `market_access < 75%`, kendi kârı `≥ 0.5`, daha yüksek pazar erişimli kara komşusu (boğaz hariç).
  - Arazi, yol türü ve yayılım hızlarını doğrudan etkin oyun kurallarından okur (`bp_road_edge_cost`).
  - Kazanç ve sıra: yakınlık kazancı **`≥ 1`**, `gain × lower_tax_base / distance` sırası.
  - Geri dönüş ve malzeme: `Kontrol geri dönüş (yıl)` içinde (uzatma dahil). Kereste/taş/kum boşsa bekler (`bp_api_road_goods_months = 0`). Çelik yoksa demiryolunu düşürür.
  - Finansman: **Yollar** hesabı (`0` ise rezerv üstü `≥ 100` düka gerekir).
- **En İyi Güzergâhlar (`2`)**: geri dönüşe bakmaksızın en iyi Yakınlık ve Pazar Erişimi rotalarını döşer.
- **Tüm Ağ (`3`)**: önce En İyi Güzergâhlar, sonra kalan tüm komşu il çiftleri (geri dönüşsüz).
- **Aylık sınır** (`bp_api_road_max`): En İyi Güzergâhlar / Tüm Ağ için (vars. **`5`**, **`1–50`**).

### Yükseltmeler (varsayılan AÇIK, ayda en fazla 1)

Önce en yüksek seviye; **kâra göre değerlendirilmez**. Maliyet tutulacak altının üstüne, inşaat bütçesi payına ve kalan aylık bütçeye sığıyorsa ve sonraki türün inşaat malzemeleri eksik değilse başlar. **Savunma yapıları** (Şarampol → Kale ve sonrası) **yalnızca `Savaş hazırlığı` AÇIK iken** yükseltilir.

### Şehirleşme — Kasaba / Şehir / Megapol (vars. AÇIK)

Ayda en çok **1 il** başlar; eşzamanlı **`1 + floor(iller / 100)`** (maks. **`4`**, **eyalet başına `1`**). Duran inşaat (**6 ay** veya **2×** süre) kotadan düşer. Sıradaki il en çok **`24 ay`** yeni yapıları bekletir.

| Aşama | Nüfus | Notlar |
| --- | --- | --- |
| Kırsal → **Kasaba** | **`5,000`** *(`5,000–50,000`; `Önce geliştir` muaf)* | Eyalette Kasaba+Şehir `< ceil(il / 5)` (ort. `≥ 40k` ise 2×; `< 10k` ise `0`) |
| Kasaba → **Şehir** | **`30,000`** *(başka mod düşürürse dinamik)* | Pazar erişimine göre (`< 65%` sona) |
| Şehir → **Megapol** | **`400,000`** | Yalnız pazar merkezindeki başkent Şehir; yükselecek Kasaba yoksa veya **1 yıl** bekler |

- **Kasaba sırası**: boş yapı seviyesi eksi aylık kaybedilen düka (`1` düka = `1` seviye, K.T.O. ağırlığı `1`) + nehir (`0.5`) + Doğal Liman (`1`); yiyecek açığı olan eyaletler sonra. Varsayılanlar: `min_control = 0%`, `Kapasiteye yakın` (`≥ 60%`) = `Diğerleri gibi`, `Kıt ham maddeleri koru` = AÇIK.
- **Kesin hariçler** *(`Önce geliştir` muaf)*: `altın, gümüş, at, demir`; mübaşir; `< 1` boş seviye; net kayıp; kıt ham madde (stok `< 12a`).
- **Yiyecek ve malzeme**: **12 aylık ortalama** kaybı karşılamalı ve stok **`24 ay`** yetmeli. Cam, taş, kereste tam pazarlar öncelikli (kıt pazarda tek seferde 1).
- **Ayrı Kasaba ve Şehir hesapları** (`serbest_hazine + hesap`):

| Derece | Hesap birikim eşiği | Toplam kasa eşiği |
| --- | --- | --- |
| Kasaba | `max(700, 1.1 × last_cost)` *(oyun ucuzsa az)* | `max(1,200, 1.1 × last_cost)` |
| Şehir | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Megapol | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Kanallar, İskeleler ve Köprüler (Kanal/İskele AÇIK, Köprü KAPALI; 1/ay)

- **Kanal Havuzu**: nehir, göl veya kıyıda `gelişim ≥ 20` olan Şehir.
- **İskele**: kıyıdaki Kasaba (başkente mesafe, pazar erişimi ve liman niteliğine göre sıralanır).
- **Köprüler** (vars. KAPALI): açıldığında yolu olan nehirlerde kurulur.
- **Öncelik ve işgücü**: beklenen çalışanlar ve kısa rotalar inşa+bakımı karşılarsa öne geçer. İlk adayda işçi yoksa çalışanlı seçenek öne geçer.

### Kamu Yapısı Hesapları ve Elle İzin Verilen Kamu Yapıları

Kesin konum puanlama formülleri (`bp_np_stage_order`):

| Hesap (varsayılan pay) | Hedef formül |
| --- | --- |
| **Eğitim** (`%5`; Dengeli `%10`) | `population × clamp((100 - literacy) / 100, 0.1, 1.0) × effect_size` |
| **Gıda Üretimi** (`%5`) | `population × (1 + clamp((|consumption| - production) / max(|consumption|, 0.001), 0, 1)) × effect_size` |
| **Gıda Depolama** (`%5`) | `population × (1.5 if province_food_percentage ≥ 80% else 1.0)` |
| **Sağlık** (`%5`) | `population × effect_size × (2.0 if disease_present else 1.0)` |
| **İnanç** (`%5`) | `population × non_state_share_weight × effect_size`; ağırlıklar `0,875` (`<%25` devlet dini), `0,625` (`<%50`), `0,375` (`<%75`), `0,17` (`<%90`), `0,05` (`<%99`), `0,01` (`≥%99`). `has_any_convertable_pops` gerekir |

- Hesaptan ödenen yapılar `Kamu yapıları: Aylık sınır` değerine (vars. `1`, aralık `0–10`) **sayılmaz** ve `Aylık sınır = 0` iken de sürer.
- Bir türü `Hariç` yapmak hem elle izin verilen hem hesaptan ödenen inşaatı engeller.
- **Manastırlar** (Ortodoks / Miafizitizm): `≥ keep_influence` tutarak Dinî Nüfuz ile ödenir, aynı anda 1 tane, `Aylık sınır`a sayılır.
- **İnsan gücü için inşa et** (`bp_rf_army`, vars. KAPALI): otomatik kip `0` düzenli birlikle bile vergi tabanı ve tahmini maliyet kullanır. **Yatırım çarpanı** (`bp_rf_factor`, `0–3×`, vars. `1×`; `0×` = mevcut ordu). Açık **birlik hedefi** (`bp_rf_target`, `0–5,000,000`) otomatiği geçersiz kılar. **2 ay** kıtlık sonrası değerlendirilir; alım elle yapılır.
---

## 5. Hazine, Aylık Bütçe, Amaç Hesapları, Borç ve Savaş {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Tutulacak Altın ve Aylık Bütçe

```text
gold_to_keep = max(
  reserve_min [default 50],
  monthly_income × reserve_months [default 1],
  50 + last_month_deficit (if last month was negative)
)

monthly_budget = new_treasury_inflow (excluding windfalls > 2× normal)
               + 0.10 × old_free_cash (above reserve & accounts)
               - base_account_deposits
```

Harcanmayan aylık bütçe, en fazla **1 tipik inşaat maliyetine** kadar sonraki aya devreder.

### Amaç Hesapları

Her amaç kendi bağımsız hesabında biriktirir; çapraz aktarım olmaz. Kullanılmayan paylar olağan bütçede kalır. Kapatıldığında veya **`24 ay`** hedefsiz kalınca hazineye döner. Açık, hazine düşüşü, iflas, ağır borç veya rezerv altı savaşta durur (`< 5%` fazlada yarıya iner).

| Hesap | Büyüme / Dengeli / Temkinli (`0–50%`) | Tavan | Notlar |
| --- | --- | --- | --- |
| **Yollar** | `6%` / `5%` / `3%` | Sonraki yol `1.05×` | Bağımsız hesap |
| **Pazarlar** | `10%` / `7%` / `5%` | Sonraki pazar `1.05×` | Yeni ve Taşıma ortak |
| **Şehirleşme** | `10%` / `7%` / `5%` | Sonraki aşama `1.05×` | **`3 : 1`** (Kasaba : Şehir) |
| **Kontrol** | `4%` / `3%` / `2%` | Sonraki mübaşir `1.05×` | Bağımsız hesap |
| **Eğitim / Yiyecek / Sağlık / İnanç** | her biri `5%` (`0–30%`; Dengeli Eğt. `10%`) | Sonraki hedef `1.05×` | Sıkışmada azalır; krizde `0` |
| **Saray** *(Court Automation ile)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Yalnız istendiğinde |

- **Toplam tavan (`bp_api_frame_cap`)**: vars. **`60%`** (`30–90%`). Yalnız bu ay biriktiren hesaplar sayılır; aşılırsa `cap / sum` ile daraltılır.
- **Süre sınırı yok**: her hesap `1.05×` hedefine kadar biriktirir.

### Uzun Vadeli Yatırım Uzatması

Yapı geri dönüş aylarını `+ext` (ve kontrol/pazar geri dönüş yıllarını `+ext / 12`) kadar, en fazla **`+180 ay`** (`+15 yıl`) uzatır:

| Koşul | Uzatmaya etkisi |
| --- | --- |
| `yıl < 1800` VE `borç yok` VE `bakiye ≥ 0` VE `3 ay ort. ≥ 0` VE `tipik maliyet ≤ 1 aylık gelir` VE `hazine > yedek + tipik maliyet` | **`+12 ay / ay`** (tavan `180`) |
| Herhangi bir borç var | **`0`'a sıfırlanır** |
| Güncel / 3 aylık ortalama bakiyeden yalnızca biri negatif | **Aynı kalır** |
| Hem güncel hem 3 aylık ortalama bakiye negatif | **`-12` ila `-36 ay` düşer** |
| `yıl ≥ 1800` VEYA yetersiz Hazine | **Yarıya iner** |

### Açıkta Erken Harca *(varsayılan `0` = kapalı)*

`0`'dan büyük ayarlandığında, `bakiye < 0` ve Hazine o kadar ay içinde `0`'a inecekse: `gold_to_keep` **1 aylık gidere** düşer ve geri dönüş **en az `120 ay`** olur.

### Borç Kademeleri *(`Borçluyken de inşa et` KAPALI iken)*

| Durum | Davranış |
| --- | --- |
| `bakiye > 0` VE `borç ≤ 12 × aylık_fazla` | Borç tutarı `gold_to_keep`e eklenir (borç alınan altın harcanmaz). Geri dönüş **`36 ay`** ile sınırlıdır. Yalnızca olağan yapılar ve K.T.O.'lar başlar |
| `borç > 12 × aylık_fazla` VEYA `(borç > 0 VE bakiye ≤ 0)` | **Tüm yeni inşaat durur**. Üretim yöntemleri değişmeye devam eder |
| **Kredi yönetimi AÇIK** | Hükûmet Tahvilleri borç duruşuna **sayılmaz**; tutarları `gold_to_keep`e eklenir |

### Savaş Kuralları

- **Asgari savaş yedeği**: `1,5 × (ordu + donanma + tahkimat + paralı asker bakımı) + 6 × aylık_açık`. Bakım henüz okunamıyorsa inşaat başlamaz.
- **Cephe**: düşman sınırına **50 mesafe** içindeki kendi illeriniz VEYA kuşatılmış/işgal edilmiş kendi illeriniz ve bitişik komşuları. Cephede yapı, K.T.O., yükseltme, şehirleşme, pazar, kontrol yapısı veya yol başlamaz.

---

## 6. Ticaret, İhracat Gümrük Vergileri, İşletme, Maliye ve Kredi {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### İhracat Gümrük Vergileri (AÇIK, aylık)

Her malın ihracat gümrük vergisini `0` veya ülkenin gümrük üst sınırına (`max_tariff`) ayarlar:

| Amaç | Üst sınırın uygulandığı durum | Varsayılan atama |
| --- | --- | --- |
| `Yapım` | Merkezi sizde olan pazarda eksik VEYA inşaatta kullanılıyor ve stok `< 3` aylık talep | İnşaat malzemeleri |
| `Gümrük geliri` | En az bir kendi merkezli pazarda ihracat talebi ≥ `1` | Diğer mallar |
| `Gümrük geliri` | Kendi pazarınızdan ihraç ediliyor | Diğer tüm mallar |
| `Hariç` | Mod asla dokunmaz | Yalnızca elle seçim |

### Ticaret Siparişleri (AÇIK, aylık)

- **İthalat siparişleri**: inşaat malı, ithalatsız yetersiz, stok `< 1` aylık talep. Tur başı en fazla **2 yeni sipariş**. Kapasite ayda **±1** değişir. Eksiklik veya ticaret olmayan **2 ardışık turdan** sonra iptal edilir (ticaretsiz iptalde **180 gün** bekleme).
- **Ön sipariş öngörüsü** (vars. AÇIK): başlatılan yapılar malzemelerini **60 gün** işaretler; `stok < max(5, 3 × talep)` ve `yerel_arz < 1,1 × talep + 1` olduğunda eksik sayılır.
- **Varsayılan min. kâr**: yalnızca bu modla `bp_defines.txt` yeni ticaret emirlerini **`0`** (oyun `0.25`) yapar; başka mod değiştirebilir.
- **İhracat siparişleri** (vars. KAPALI): fazla `> max(1, 0,1 × talep)`, stok `≥ 3` ay, boş tüccar kapasitesi `≥ 1`, ayda en fazla **2**. Minimum kâr tabanı `0,25` (2 kaçırmada `1` küçültür veya iptal + `180 gün` bekleme). Gıda eşiği: stok `≥ %50` ve negatif olmayan bakiye (`< %25`'te iptal). Savaş askerî mal eşiği: stok `≥ 6` ay.

### Pazar Ticareti (AÇIK, aylık)

Merkezi sizde olan pazarları, başkent pazarını ve **`≥ 0,1` Ticaret Kapasiteniz** olan her pazarı (yabancı merkezli pazarlar dahil) kapsar:

- Pazar başına ayda en fazla **3 kıtlık ithali** (inşaat, yapılar, nüfus).
- Kalan kapasite kârlı arbitraj ticaretleri yapar; zarar eden ticaretler iptal edilir.
- Oyuncunun kendi ticaret siparişlerine dokunulmaz.
- Sizinle savaşta olan, ambargo uygulayan veya izolasyondaki ülkelerin merkez pazarlarıyla yeni/büyüyen ticaret kurulmaz (başkent pazarı hariç).

### Kapatma ve Yeniden Açma, Ödenekler ve Yıkım (AÇIK, aylık)

| Adım | Kesin koşul | Sınır |
| --- | --- | --- |
| **Kapat** | 3 ardışık zarar ayı, çıktısı eksik değil, eksik bir malın 1 adım girdisi değil, ödenek almıyor, zorunlu yerel mal dışı etkisi yok | Ayda en fazla **3 yapı** |
| **Yeniden aç** | `≥ 3` ay kapalı VE (çıktı veya 1 adım sonraki mal eksik VEYA mal üretmiyor) | Oyuncunun kapattıkları için de geçerli |
| **Ödenekler** *(`Kapatma ve yeniden açma` AÇIK olmalı)* | Sürekli zarar ediyor, çıktısı (veya 1 adım sonrası) eksik, girdileri yeterli. Yeni ödenekler yalnızca toplam `≤` aylık fazlanın **`%25`'i** iken başlar (açıkta yenisi yok). Eksiklik bitince, tam işçide kârlı olunca veya açıkta kalkar | Genel incelenir (oyuncu ödenekleri dahil) |
| **Yıkım** | İlin güncel sınırını aşıyor VE (3 ay zarar VEYA `≥ 3` ay kapalı). **Savaşta asla** | Ayda **1 seviye** |

### Maliyenin tümü (KAPALI) · Kredi yönetimi (AÇIK)

Vergi, para basımı ve bakımı moda bırakmak için aç. Mevcut kayıtlar ayarlarını korur. Borç alma ve geri ödeme ayrı yönetilir. Dişliyi kapatınca modun kapattığı oyun otomasyonu yeniden açılır. Değerleri kendin belirlemek için elle yönetimi seç. Önceki sürümde ayarları açtıysan seçimin kaydedilmiş olabilir. Maliyenin tümü seçeneğini açmadan önce kalemleri seçin. Mod devraldığında seçili kalemler hemen değişebilir. Bir satırı kapatmak son değeri korur.

| Kaldıraç | Kesin kural |
| --- | --- |
| **Zümre vergileri** | Varsayılan memnuniyet hedefleri normalde %50, tasarrufta %40 olup her zümre için ayarlanabilir. Koruma açıkken ağır borçta bile ilk alt sınır %25’tir. Vergi adımı azami oranın %5’idir. Tasarruf hedefi normal hedefi aşmaz. Seçili zümreye özel hedefler belirleyin. Diğerleri ortak değerleri kullanır. Tasarrufta düşük olan geçerlidir. Toparlanma payı 2% Toparlanırken mevcut değere hedefe kadar bu payı ekleyin. Alt sınır önceliklidir. Ağır borç hedefi 0% Borç vergi tabanının 10 katını aşarsa tüm zümrelerde geçerlidir. Korunan alt sınır devam eder. Ağır borçta azami vergi artışı 100% |
| **Para Basmak** | Para basımı enflasyonu `≤ izin verilen sınır` (vars. **`%0` / ay**, aralık `%0–0,5`) iken `+%1`. Aşımda hemen aşım kadar (`≥ %1`) düşer ve **1 yıl** sabit kalır |
| **Saray maliyeti** | Aylık ayarlama 60 hükûmet gücünü hedefler. Saray harcaması dışındaki aylık değişimi hesaba katar ve farkın %50’sini kapatır. 55–65 eşikleri de seçilebilir. Sürekli açıkta varsayılan hedef 5 puan düşer. 50 olan varsayılan alt sınır kabile uyumunda uygulanmaz. Vergilendirme kapalı olan ülkelerde saray harcamalarının etkisi yoktur. |
| **Askerî bakım** | Barış 50% · Teyakkuz 75% · Savaş 100% · Seçili kalemler barış, alarm veya savaş oranını izler. Hazırlıkta savaş oranı kullanılır. Alarm koşulları · Komşu rakip, Düşman komşu, Bir deniz bölgesi ötedeki düşman veya rakip Kara tehdidi ordu ve kaleleri, deniz ötesi tehdit donanmayı etkiler. Kapalıyken ikisi de üçünü etkiler. Rakip veya düşman komşu kara alarmına yol açarsa ve iki ülkede de liman varsa farklı denizlerde bile donanma alarma geçer. Kapalıyken ordu elle yönetilse de ordu oranları kullanılır. Savaşa girince elle ayarladığın oranı korumak için ilgili kalemi modda devre dışı bırak. Oyunun bütçe otomasyonu kapalıyken ekonomi ekranında, elle yöneteceğin her kalem için savaş başındaki otomatik artışı da kapat (Ordu Bakımı, Donanma Bakımı, Tahkimat Bakımı). Barışta deniz alt sınırı devriye, devriye onarımı ve doğrudan modda kullanılabilen güç için geçerlidir. Donanma oranını mod yönetmelidir. Yüksek oran korunur. Savaşa hazırlıkta ve savaşta, daha düşük olsa bile devriye alt sınırının yerini savaş oranı alır. |
| **Diplomatik Harcama** | Mod, hedefler için gereken en yüksek oranı seçer. 0 hedefi o korumayı kapatır. Oranı kendiniz ayarlamak için bu dişliyi kapatın. Oranı düşürmek yenilenme sırasında diplomat sayısını azaltabilir. %0 hedefinde %0,1 gönderilir. Doğrudan bağlı her ülke ayrı incelenir. 50 altında ödemeler azalabilir. Tasarruf hedefi normal hedefi aşmaz. Tabi Devlet Sadakati 55 / 50 · Korunacak diplomat sayısı 1 · Aylık Diplomat 0.10 · Eksikken aylık artış 0.20 · İlhak sırasında alt sınır 50% · En fazla 20 puan kesinti |
| **Diğer bakım** | Kültür %0, gıda ve bina bakımı %100, koloni ve keşif %100 (tasarrufta %50). |
| **Kredi yönetimi** | Otomatik mod, **HEM** geçen ay **HEM** 12 aylık ortalama negatif VE `hazine < 2 × min(|son|, |ort|)` iken borç alır (istisna: tek bir açık tekrarlansa zümre sınırını aşacaksa). 1 zümre borcu yetiyorsa alır, yoksa tahvil (ayda en fazla **`3`**). Açık olmayan aylarda en pahalı karşılanabilir **`1` tahvili/ay** geri öder |

“Diplomatik Harcama” ayarını kendiniz yapmak için “Maliyenin tümü” seçeneğini açmadan önce ilgili dişliyi kapatın. Sonra oyun içinde oranı ayarlayın. “Diğer bakım” diğer beş gideri ayrı yönetir.

**Diplomatik Harcama** · Hazine eşiği × vergi tabanı 1.5 · Hazine vergi tabanının bu katından azsa tasarruf edin. Savaşta eşik iki katıdır. · Borç, felaket, negatif istikrar, 0,55 altı hükûmet gücü veya yetersiz hazine de tasarruf nedenidir. Modun rezerv ve açık denetimi sürer. · Tasarrufta sadakat sınırı 50% · Açıkta sadakat için artır · Başlangıçta kapalıdır. Yüksek borçta, sürekli açıkta veya kasa modun rezervinin altındayken sırf sadakat için harcamayı artırmak üzere açın. · Tam harcamayla mümkün olup tasarruf sınırında ulaşılamayan hedef için sınıra kadar öder. Kapalıysa 50 de sağlanamadığında hedefi yok sayar. Ödeme koruması ayrıca uygulanır. · Kasa eşik altına düşerse normale dönmeden önce vergi tabanının bu katı kadar ek para gerekir. Varsayılan giriş 1,50 ve çıkış 1,75, savaşta iki katıdır. 0 tek eşik kullanır. · Dönüşte yedek ay sayısı 24 · Darboğazdan sonra yedek ve sürekli açık sınırlarının üzerinde kalarak artışı bu kadar ay karşılayana dek kısıtlı bütçeyi uygula. Sıfır bu denetimi kapatır.

Örneğin temel sınır 4 diplomatsa ve tam harcamayla 3 kişi ekleniyorsa 5 diplomatı tutmak için %34 gerekir (sınır 5,02). Diğer hedefler daha yüksek oran gerektirebilir. Sınırı artırmak hemen diplomat kazandırmaz.

---

## 7. Kontrol, Yeni Pazarlar, Taşıma, Öncelikli İller ve Kent Hakları {#territory}

<FlowChartOps kind="markets" />

### Kontrol — Mübaşirler (AÇIK, ayda en fazla 1)

```text
added_tax_base = min(1 - max_control, max(0, prox_source - prox) × 0.0075 + control_bonus) × potential_tax_base
value          = added_tax_base - upkeep
```

- Bakım aylık fazlanın **`≤ %50`'si** olmalıdır.
- Geri dönüş `Kontrol yatırımları: geri dönüş (yıl)` içine sığmalıdır (vars. **`20`**, aralık `5–100`, artı `uzatma / 12`).
- **Yerel Vali ve Donanma Valisi** **her zaman elledir** (mod asla planlamaz veya inşa etmez; mevcutlar kontrol/yol/pazar hesaplarına girer).

### Yeni Pazarlar ve Pazar Taşıma (ikisi de varsayılan KAPALI)

İkisi de 3'lü anahtar kullanır: `Kapalı` / `Önerileri göster` / `Otomatik`.

| Özellik | Aday ve uygunluk | Maliyet ve geri dönüş | Bekleme ve güvenlik |
| --- | --- | --- | --- |
| **Yeni pazar** | `PE < %50` bölgelere hizmet eder. En fazla **8 yer** inceler (Kasaba/Şehir veya `PE < %25`, Pazar Nüfuzu antlaşması yok). **`≥ 6` il** kazanır ve tahmin hatasını aşar | Tahm. `(250 + 5 × monthly_income) × (1 + inflation) × max(0.10, MA)`. Birikim yaparken **`0,5 × control_payback_years`** (nakit hazırsa tam süre) | Yılda en fazla **1**. **5 yıl** yer beklemesi (`≥%25`'ten `<%25`'e düşerse kalkar). İlerleme `> %50` ve halk `≥ %10` isyan veya cephede engellenir |
| **Pazar taşıma** | Kendi pazarlarınızı tek tek inceler (her biri 2–4 ay). Merkezi vergi tabanı × kontrol × PE kazancı en yüksek Kasaba/Şehir'e taşır, **`≥ 6` il** kalır | Pazar hesabında biriken `800 × (1 + inflation)` (Temel pay `= 0` ise yedek üstünde `2×`). Fiyat + kayıp yapıları `control_payback_years` içinde çıkarmalı | Başkent pazarı **asla** taşınmaz. Kuruluş/taşıma sonrası **5 yıl** kilit. Her ikisi arası **1 yıl** genel bekleme |

İkisi de `Otomatik` ise maliyet başına daha çok gelir getiren önce biriktirir (36 ay sınırı yok); 1 yıllık beklemede de birikim sürer. Yeni pazar biriktirirken diğer bölgeler de incelenir. Aynı bölgeyi taşıma karşılıyorsa taşıma öndedir.

### Önce Geliştirilecek ve Geliştirilecek İller

- Yeni yapılar, Mübaşirler ve kamu yapıları için ayda **1'er yuva** ayırır ve **`× 1,5` sıralama çarpanı** uygular (geri dönüş denetimi değişmez).
- Kırsal **Önce geliştirilecek** il, Kasaba olana kadar orada başka bir şey inşa etmez (`İşaretliler` veya borç durumu hariç).
- **`%50` ilerlemeyi** geçmiş ve yerel halkın **`≥ %10`'unu** tutan isyan sürerken duraklatılır (işaretler korunur).

### Kent Hakları (6 bağımsız grup)

**Sanayi**, **Pazarlar**, **K.T.O.**, **Yiyecek** ve **Eğitim** `Otomatik` / `Önerileri göster` / `Kapalı`; **Limanlar** `Önerileri göster` / `Kapalı` sunar. Başlangıçta yalnız **Sanayi** `Otomatik`'tir. Siyasi Etki (`≥ 95`), yasalar, yuvalar ve başkent rezervine uyar, hak iptal etmez ve ortak yıllık sınır **`1–4`** (vars. **`1`**) paylaşır. Elle verme kotayı tüketmez.

---

## 8. Kabine ve Denizlerdeki Varlık {#optional-systems}

<FlowChartOps kind="cabinet" />

### Kabine *(vars. KAPALI, 81 eylemden en çok 20, maks. 12 devredilen koltuk)*

Yalnız ilk **12 koltuk** devredilebilir (13+ elle kalır).

Varsayılan 17 eylem sırası (`bp_cab_s1`–`bp_cab_s17`, göçebeler 67 hariç):

| # | Eylem | Başlangıç | Bitiş | Acil değer | Varsayılan koltuk |
| --- | --- | --- | --- | --- | --- |
| 1 | Hükûmeti Güçlendir | `< 52` *(kabile `< 36`)* | `56` *(kabile `44`)* | `30` *(kabile `20`)* | — |
| 2 | Ülkede İstikrarı Sağla | `< 0` | `2` | `-25` | — |
| 3 | Toparlanma Çabası | Refah `≤ -%10` | `%0` | — | `2` |
| 4 | Asilere Baskı | İlerleme `≥ %50` | `%40` | `≥ %75` *(dinlenmez)* | — |
| 5 | Zümreyi Yatıştır | Memnuniyet `< %45` | `%50` | — | — |
| 6 | Vilayeti Bütünleştir | Fethedilen vilayet | Bütünleşmiş | — | `10` |
| 7 | Vilayet Kontrolünü Artır | `maks - kontrol ≥ %10` | Maksimum | — | `1` *(ülke)* |
| 8 | Kabile Askerlerini Yerleşik Düzene Geçir | `≥ 1.000` kabile askeri | `< 500` | — | — |
| 9 | Toplumları Kültürümüze asimile et | Yurt dışı vilayet | Yurt *(veya `%95`)* | — | `1` |
| 10 | Vilayete Din Değiştirt | Hedef oran altı | `%95` | — | `2` |
| 11 | Savaş Yorgunluğunu Azalt | `3` savaş / `6` barış | `< 2` | `8` | — |
| 12 | Enflasyonu Düşür | `≥ %2` | `%1` | — | — |
| 13 | Kaygıları Azalt | Kullanılabilir | — | — | — |
| 14 | Yeniliğe Teşvik Et | Kuruma ihtiyaç var | — | — | — |
| 15 | Şehirleşmeyi Teşvik Et | Uygun kasaba/vilayet | — | — | — |
| 16 | Diplomatik Girişimler | Kullanılabilir | — | — | — |
| 17 | Vilayeti Geliştir | Öncelikli / yüksek değer | — | — | `10` |

- **Dağıtım**: ikinci koltuk verilmeden önce her aktif göreve üstten alta 1 koltuk atanır. Acil eşikler sıranın önüne geçer.
- **Durgunluk beklemesi**: `Hükûmeti Güçlendir`, `Ülkede İstikrarı Sağla`, `Asilere Baskı`, `Savaş Yorgunluğunu Azalt` ve `Enflasyonu Düşür` 1 yılda ilerleme olmazsa **1 yıl** dinlenir (Acil değerde veya asiler `≥ %75` iken muaf).
- **Zümreyi Yatıştır vergi kuralı**: vergi oranlarını mod belirlerken yalnızca en düşük vergide bile `< %25` memnuniyette kalan zümreler yatıştırılır.
- **Göçü Teşvik Et (`by_32`)**: varsayılan mod `30b` nüfusa en yakın Kasaba'ya çeker (ilerlemez veya uygunsuzsa 5 yıl dinlenir); isteğe bağlı mod en geniş boş kapasiteye çeker.
- **Boş koltukların doldurulması (AÇIK)**: ilgili beceri + kabine verimliliği + niteliklere göre en uygun karakteri seçer. SN `≥ 30` iken ayda en fazla 1 saray mensubu işe alır. İsteğe bağlı **Yönetim üyelerine öncelik ver** (KAPALI).

### Denizlerdeki Varlık *(vars. KAPALI, yalnız devredilen filolar)*

<FlowChartOps kind="navy" />

- **Devriye yöntemi**: **Filo devriyesi** (vars.) filoları denize yollar. **Doğrudan katkı** (`bp_nv_direct`) kendi limanlarda tutar — her ay onarılmış gemiler hareket veya bölünme olmadan katkı verir.
- **Devriye denizleri**: **Yalnızca kazançlı denizler** (vars.) kazanç ve maliyeti karşılaştırır. **Erişilebilen tüm denizler** (`bp_nv_all_seas`) hariç tutulmamış tüm denizleri hedefe çıkarır (filo devriyesinde çıkış eşiği ~`90`; doğrudan katkıda seçilen hedef).
- **Hedef**: **60 ay** ufkunda `90` varlık.
- **Dalgalı denizler**: `Öncelik` yoksa atlanır (`Sakin bölgeler`).
- **Hasar bölme (Filo devriyesi)**: gemi `< 50%` VEYA ortalama `< 90%` (`0%` kapalı). Dalgalı denize ay ortasında çıkar.
- **Otomatik paneller**: Filo devriyesi ve Gemi inşası Hedefler veya alım ekranını kısaca açar. Düzenli yenileme duraklamada bekler (Aylık/Yıllık/Kapalı); ayar değişikliğinden sonra yan paneller kapanınca başlayabilir. Alım ekranını elle açmak sonraki otomatiğe kadar siparişleri durdurur.
- **Amiraller**: Diplomasi + hız, bakım ve onarım. Hükümdar ve varis varsayılan hariç. İsteğe bağlı yıllık değişim (`20`, `10–50`). Oyunun **Amiralleri değiştir** ve otomatik eğitimini durdurur.
- **Yükseltme ve limanlar**: `Yükseltme` (KAPALI) barışta tek tek. **`Liman ve denizcilere öncelik`** (KAPALI) ayda en çok 1 liman yapısı; **`Planlanan gemi payı`** (`bp_rf_sea_share`, vars. `100%`; `0%` = yalnız sonraki gemi).
- **İnşa ve sınırlar**: **`Hafif 100 / Kadırga 0 / Ağır 0`** (kadırga isteğe bağlı; taşıma gemisi yok). Aylık yenileme **`50%`**, rezerv **`50%`**, min. donanma bakımı **`100%`**. Savaş / `Savaş Hazırlığı` hepsini durdurur. Mod askerî bakımı yalnızca Maliyenin tümü ve Askerî bakım açıkken değiştirir.

---

## Etkin Kod Sabitleri ve Puan Ağırlıkları {#live-constants}

Etkin MOD kodundan otomatik çıkarıldı.

| Parametre | Değer | Kaynak |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Şehirleşme | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Pazar | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Şehirleşme | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Kontrol | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Şehirleşme (min.) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Şehirleşme (nehir) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Şehirleşme (liman) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — K.T.O | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Kontrol (min.) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Şehirleşme (Kasaba → Şehir) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Pazar Erişimi | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Şehirleşme | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Yakınlık (yol maks.) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Pazar Erişimi (yol maks.) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Yakınlık (yol min. kazanç) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Hazine (hesapsız yol min.) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Yapılar (doygunluk kats.) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Yapılar (doygunluk ölçek min.) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Yapılar (doygunluk tabanı) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Kontrol / Yakınlık | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Hazine (hesap hedef payı) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Hazine (uzak ufuk, ay) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Hazine (dar fazla) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Hazine (dar fazla hesap kats.) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Yapılar (kayıtsız okuma/ay) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Yapılar (kayıtsız çift/ay) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Yapılar (kayıtsız başlangıç/ay) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Yapılar (kayıtsız döngü, ay) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Ticaret (emir min. kâr) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Ticaret (ihracat kâr tabanı) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Ticaret (yiyecek ihracat stoku) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Ticaret (savaş ihracat stoku, ay) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Üretim Yöntemi (kıtlık min.) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Pazar (muaf stok, ay) | **`12`** | `bp_cycle_effects.txt:76` |
