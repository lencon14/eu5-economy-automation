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
| **İnşaat değerlendirmesi (ek)** | Günlük (`bp_api_cadence_mode = 1`, varsayılan) / Tamamlandığında (`2`) / Yalnızca aylık (`0`) | Yalnızca olağan kârlı yapılar (asla K.T.O. veya uzun vadeli proje değil) | **Yalnızca 1–20. günler**; `treasury > gold_to_keep + typical_cost` VE `remaining_monthly_budget ≥ typical_cost`. Sonraki aydan itibaren geçerlidir |
| **Üretim yöntemleri** | Haftalık (7 günde bir) + açılışta hemen | Çalışan tüm yapılarınız, yuva yuva | Borçta ve savaşta da çalışır |
| **Savaş başı bakımı** | Anında (savaşın başladığı / katılındığı gün) | Askerî bakım yapılandırılan **Savaş** oranına yükselir | Vergiler, para basma ve saray maliyeti yine aylık güncellenir |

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

### Yollar (varsayılan AÇIK, ayda en fazla 1)

Modun başlattığı bir yol hâlâ inşa halindeyken yeni yol başlamaz.

- **Uygunluk**: `market_access < %75`, kendi yapı kârı `≥ 0,5` ve pazar erişimi daha yüksek bir kara komşusu (asla boğaz ötesi değil).
- **Yakınlık kenar maliyeti (`bp_road_edge_cost`)**:

| Kenar arazisi | Hız çarpanı | Yol yakınlık maliyeti (`16 / hız`) |
| --- | --- | --- |
| Düzlük (veya Yayla → Yayla) | `1,000` | `16,00` |
| Yayla → Yayla olmayan | `0,875` | `≈ 18,29` |
| Tepe / Sulak alan | `0,750` | `≈ 21,33` |
| Dağlar | `0,500` | `32,00` |

- **Kazanç ve Sıra**: `gain = higher_proximity - edge_cost - lower_proximity` (**`≥ 1`** olmalı). Sıralama: `gain × lower_tax_base / distance`.
- **Geri dönüş ve Malzemeler**: beklenen maliyet `Kontrol yatırımları: geri dönüş (yıl)` içinde geri dönmelidir (uzun vadeli uzatma dahil). Kereste, tuğla veya kum stoku boşken bekler (`bp_api_road_goods_months = 0`). Çelik yoksa veya eksikse demir yolunu bir alt yol türüne indirir.
- **Finansman**: Temel yol hesabından ödenir (Temel pay = `0` ise `gold_to_keep` üstünde `≥ 100 Düka` gerekir).

### Yükseltmeler (varsayılan AÇIK, ayda en fazla 1)

Önce en yüksek seviye; **kâra göre değerlendirilmez**. Maliyet tutulacak altının üstüne, inşaat bütçesi payına ve kalan aylık bütçeye sığıyorsa ve sonraki türün inşaat malzemeleri eksik değilse başlar. **Savunma yapıları** (Şarampol → Kale ve sonrası) **yalnızca `Savaş hazırlığı` AÇIK iken** yükseltilir.

### Şehirleşme — Kasaba / Şehir / Megapol (varsayılan AÇIK, aynı anda 1)

| Adım | Nüfus eşiği | Notlar |
| --- | --- | --- |
| Kırsal → **Kasaba** | **`10.000`** *(`5.000–50.000`; `Önce geliştir` muaf)* | Herhangi bir kasabanız `30.000` nüfusun altındaysa VEYA vilayetteki Kasaba+Şehir sayısı `≥ ceil(vilayet_illeri / 5)` ise engellenir (vilayet ort. nüfusu `≥ 40b` iken iki katı; `< 10b` iken `0`) |
| Kasaba → **Şehir** | **`30.000`** *(başka bir mod düşürürse dinamik okunur)* | — |
| Şehir → **Megapol** | **`400.000`** | Yalnızca pazar merkezinde Şehir olan başkent |

- **Kesin hariçler**: altın, gümüş, demir, kereste, yün, baharat, cıva; dağlar; eşik altı kontrol (vars. `%40`); nehir kenarı yiyecek K.T.O.'ları; (Önce geliştirilecek dışında) Mübaşiri veya kârlı kırsal yapısı olan kırsal yerler. Pazar yiyeceği açığa düşecekse asla şehirleştirmez.
- **Nakit eşiği** (`free_treasury + urbanization_account`):

| Hedef derece | Son 10 yılda ödeme yapılmadı | Son 10 yılda ödeme yapıldı |
| --- | --- | --- |
| Kasaba | `max(1.200, 2 × last_cost)` | `1,5 × last_cost` |
| Şehir | `max(4.400, 2 × last_cost)` | `1,5 × last_cost` |
| Megapol | `max(16.000, 2 × last_cost)` | `1,5 × last_cost` |

### Kanallar, İskeleler ve Köprüler (Kanal/İskele AÇIK, Köprü KAPALI; 1/ay)

- **Kanal Havuzu**: nehir, göl veya kıyıda `gelişim ≥ 20` olan Şehir.
- **İskele**: kıyıdaki Kasaba (başkente mesafe, pazar erişimi ve liman niteliğine göre sıralanır).
- **Gereksinimler**: `local_control ≥ %30` ve fiyat `≤` inşaat bütçesi payı.
- **Köprüler** (vars. KAPALI): açıldığında yolu olan nehir illerinde inşa edilir.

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

| Hesap | Varsayılan pay | Hedef tavanı | Duruş koşulu |
| --- | --- | --- | --- |
| **Temel** (Yollar, Pazarlar, Şehirleşme, Kontrol) | `%20` (`%0–50`) | `1,05 ×` sonraki hedef | Fazla gelirin `< %5`'i ise yarıya iner; açık, iflas, ağır borç veya yedek altı savaşta `0` (donar) |
| **Eğitim / Gıda / Sağlık / İnanç** | her biri `%5` (`%0–30`) | `1,05 ×` sonraki hedef | Para darken azalır; krizde `0` |
| **Saray** *(yalnızca Saray Otomasyonu moduyla)* | `%15` (`%0–30`) | `1,05 × cau_api_court_want + 1` | Yalnızca o mod fon istediği sürece biriktirir |

- **Birleşik tavan (`bp_api_frame_cap`)**: varsayılan **`%60`** (aralık `%30–90`). Etkin paylar tavanı aşarsa her hesap `cap / sum` oranında küçülür.
- **Temel dağıtım önceliği**: hedefi **12 ay** içinde ulaşılabilir olan hesaplar önce alır (en yakın hedeften başlayarak, kalan fark **beklenen her ay için %15** azaltılır), sonra **36 ay** içindekiler. Kalanı olağan kârlı yapılara döner.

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
| `Kıtlığı önle` | Merkezi sizde olan pazarda eksik | Gıda |
| `Gümrük geliri` | Kendi pazarınızdan ihraç ediliyor | Diğer tüm mallar |
| `Hariç` | Mod asla dokunmaz | Yalnızca elle seçim |

### Ticaret Siparişleri (AÇIK, aylık)

- **İthalat siparişleri**: inşaat malı, ithalatsız yetersiz, stok `< 1` aylık talep. Tur başı en fazla **2 yeni sipariş**. Kapasite ayda **±1** değişir. Eksiklik veya ticaret olmayan **2 ardışık turdan** sonra iptal edilir (ticaretsiz iptalde **180 gün** bekleme).
- **Ön sipariş öngörüsü** (vars. AÇIK): başlatılan yapılar malzemelerini **60 gün** işaretler; `stok < max(5, 3 × talep)` ve `yerel_arz < 1,1 × talep + 1` olduğunda eksik sayılır.
- **Varsayılan minimum kâr**: `bp_defines.txt`, anahtar durumundan bağımsız olarak yeni Ticaret Siparişlerinin varsayılan minimum kârını **`0`** yapar (oyun varsayılanı `0,25`).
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

### Maliyenin Tümü ve Kredi Yönetimi (AÇIK)

| Kaldıraç | Kesin kural |
| --- | --- |
| **Zümre vergileri** | Maksimum verginin **`%5`'i** kadar adım atar (hedefe yakın `%1`; memnuniyet `≥ hedef + 0,02` ise doğrudan maks.). Hedef memnuniyet: normal **`%50`**, para az/borçta **`%40`**, `borç ≥ 10 × vergi_tabanı` iken **`%0`** |
| **Para Basmak** | Para basımı enflasyonu `≤ izin verilen sınır` (vars. **`%0` / ay**, aralık `%0–0,5`) iken `+%1`. Aşımda hemen aşım kadar (`≥ %1`) düşer ve **1 yıl** sabit kalır |
| **Saray maliyeti** | Histerezis (vars.): Hükûmet Gücü `< 55` iken `≥ 65` (borçta `≥ 55`) olana kadar `%100`, diğer zamanlarda `%0` öder. Yumuşak mod (KAPALI): her ay `60`'a olan farkın `%50`'sini kapatır |
| **Askerî bakım** | Barış **`%50`**, Teyakkuz **`%75`** (komşu rakip veya hasım komşu / 1 deniz bölgesi ötede), Savaş **`%100`** (savaş günü anında veya barışta `Savaş hazırlığı` AÇIK ise) |
| **Kredi yönetimi** | Otomatik mod, **HEM** geçen ay **HEM** 12 aylık ortalama negatif VE `hazine < 2 × min(|son|, |ort|)` iken borç alır (istisna: tek bir açık tekrarlansa zümre sınırını aşacaksa). 1 zümre borcu yetiyorsa alır, yoksa tahvil (ayda en fazla **`3`**). Açık olmayan aylarda en pahalı karşılanabilir **`1` tahvili/ay** geri öder |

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

İkisi de `Otomatik` iken sıradaki yeni pazar, **yalnızca 36 aylık birikim içinde ulaşılabilirse** (`bp_bs_far_reach`) önce biriktirir; aksi halde taşıma ilerler.

### Önce Geliştirilecek ve Geliştirilecek İller

- Yeni yapılar, Mübaşirler ve kamu yapıları için ayda **1'er yuva** ayırır ve **`× 1,5` sıralama çarpanı** uygular (geri dönüş denetimi değişmez).
- Kırsal **Önce geliştirilecek** il, Kasaba olana kadar orada başka bir şey inşa etmez (`İşaretliler` veya borç durumu hariç).
- **`%50` ilerlemeyi** geçmiş ve yerel halkın **`≥ %10`'unu** tutan isyan sürerken duraklatılır (işaretler korunur).

### Kent Hakları (AÇIK; Pazar hakları KAPALI)

Siyasi Nüfuz (`≥ 95`), mevcut haklar, yuvalar, yasalar ve başkent yedeği içinde yılda en fazla **1** sanayi hakkı verir. Mevcut hakları asla geri almaz. 6 kategorinin tamamında (sanayi, pazar, K.T.O., gıda, eğitim, liman) salt okunur öneri sunar.

---

## 8. Kabine ve Denizlerdeki Varlık {#optional-systems}

<FlowChartOps kind="cabinet" />

### Kabine *(varsayılan KAPALI, 81 eylemden en çok 20)*

Varsayılan 17 eylemli öncelik sırası (`bp_cab_s1`–`bp_cab_s17`; göçebe ülkelerde eylem 67 atlanır):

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

### Denizlerdeki Varlık *(varsayılan KAPALI, yalnızca devredilen filolar)*

<FlowChartOps kind="navy" />

- **Hedef**: **60 aylık** ufukla `90` varlık; deniz vilayetlerini kontrol vergi tabanı kazancı → kendi pazar ticareti → yabancı ticaret (açıksa) sırasına göre dizler.
- **Çok dalgalı denizler**: `Önce` işaretli değilse yıpranmanın liman onarımını aştığı denizler atlanır (`Yalnız sakin sular` sakin bölgeleri tutar).
- **Hasarlı gemi ayırma**: herhangi bir gemi **`< %50`** durumdaysa VEYA filo ortalaması **`< %90`** ise hasarlı gemileri ayrı filoya alır (`%0` ayırmayı kapatır). Dalgalı denizlere giden onarılmış filolar ayın 1'ine yetişmek için **ay ortasında** çıkar.
- **Amiraller**: önce Diplomatik beceri + hız, bakım ve denizde onarım nitelikleri. Hükümdar ve veliaht varsayılan olarak **hariçtir** (`Aday yap` / `Öncelik ver` isteğe bağlı). Puan farkı `≥` eşik olduğunda (öneri `20`, aralık `10–50`) isteğe bağlı yıllık değişim.
- **Gemi inşası ve sınırlar**: varsayılan ağırlıklar **`Hafif 100 / Kadırga 0 / Ağır 0`** (hafif yoksa isteğe bağlı kadırga; nakliye asla). Devredilen filolar için aylık denizci yenilenmesinin en fazla **`%50`'si**, inşa/yükseltme sonrası **`%50`** yedek denizci, barış devriyelerinde **`%100`** asgari donanma bakımı. Savaş veya `Savaş hazırlığı` sırasında tüm devriyeler, siparişler, yükseltmeler ve amiral değişiklikleri durur.

---

## Etkin Kod Sabitleri ve Puan Ağırlıkları {#live-constants}

Etkin MOD kodundan otomatik çıkarıldı.

| Parametre | Değer | Kaynak |
| --- | --- | --- |
| `bp_urb_w_ma` — Pazar Erişimi | **`3`** | `bp_cycle_effects.txt:530` |
| `bp_urb_w_prox` — Yakınlık | **`2`** | `bp_cycle_effects.txt:531` |
| `bp_urb_w_river` — Şehirleşme (nehir) | **`1`** | `bp_cycle_effects.txt:532` |
| `bp_urb_w_harbor` — Şehirleşme (liman) | **`2`** | `bp_cycle_effects.txt:533` |
| `bp_urb_w_flat` — Şehirleşme (düzlük / arazi) | **`0.5`** | `bp_cycle_effects.txt:534` |
| `bp_urb_w_rgo` — K.T.O | **`1`** | `bp_cycle_effects.txt:535` |
| `bp_urb_w_city` — Şehirleşme (Kasaba → Şehir) | **`2`** | `bp_cycle_effects.txt:536` |
| `bp_urb_w_prov_food` — Şehirleşme (eyalet yiyeceği) | **`1.5`** | `bp_cycle_effects.txt:537` |
| `bp_urb_min_control` — Kontrol (min.) | **`40%`** | `bp_cycle_effects.txt:538` |
| `bp_urb_min_score` — Şehirleşme (min. puan) | **`2`** | `bp_cycle_effects.txt:539` |
| `road_cost_flat` — Yakınlık (düz yol) | **`16.0`** | `bp_cycle_effects.txt:516` |
| `road_cost_plateau` — Yakınlık (plato yolu) | **`18.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_hills` — Yakınlık (tepe / sulak alan) | **`21.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_mountains` — Yakınlık (dağ) | **`32.0`** | `bp_cycle_effects.txt:516` |
| `bp_road_access_max` — Pazar Erişimi (yol maks.) | **`75%`** | `bp_cycle_effects.txt:509` |
| `bp_road_gain_min` — Yakınlık (yol min. kazanç) | **`1`** | `bp_cycle_effects.txt:517` |
| `bp_road_budget_min` — Hazine (hesapsız yol min.) | **`100`** | `bp_cycle_effects.txt:520` |
| `div_scale_coeff` — Yapılar (doygunluk kats.) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Yapılar (doygunluk ölçek min.) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Yapılar (doygunluk tabanı) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Kontrol / Yakınlık | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Hazine (hesap hedef payı) | **`5%`** | `bp_cycle_effects.txt:341` |
| `bp_bs_bank_months` — Hazine (öncelik ufku, ay) | **`12`** | `bp_cycle_effects.txt:304` |
| `bp_bs_far_months` — Hazine (uzak ufuk, ay) | **`36`** | `bp_cycle_effects.txt:338` |
| `bp_phase_thin` — Hazine (dar fazla) | **`5%`** | `bp_cycle_effects.txt:368` |
| `bp_phase_long_startup` — Hazine (dar fazla hesap kats.) | **`50%`** | `bp_cycle_effects.txt:371` |
| `bp_fn_reads` — Yapılar (kayıtsız okuma/ay) | **`24`** | `bp_cycle_effects.txt:499` |
| `bp_fn_work` — Yapılar (kayıtsız çift/ay) | **`600`** | `bp_cycle_effects.txt:500` |
| `bp_fn_max` — Yapılar (kayıtsız başlangıç/ay) | **`1`** | `bp_cycle_effects.txt:501` |
| `bp_fn_every` — Yapılar (kayıtsız döngü, ay) | **`6`** | `bp_cycle_effects.txt:502` |
| `order_min_profit` — Ticaret (emir min. kâr) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Ticaret (ihracat kâr tabanı) | **`0.25`** | `bp_cycle_effects.txt:330` |
| `bp_api_order_xfood` — Ticaret (yiyecek ihracat stoku) | **`50%`** | `bp_cycle_effects.txt:332` |
| `bp_api_order_xwar` — Ticaret (savaş ihracat stoku, ay) | **`6`** | `bp_cycle_effects.txt:333` |
| `bp_pm_short_min` — Üretim Yöntemi (kıtlık min.) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Pazar (muaf stok, ay) | **`12`** | `bp_cycle_effects.txt:76` |
