---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Rehber"
chapterCode: "06"
chapterLead: "Genel bakış sayfası"
---

# Ayarlar Penceresi ve Listeler

<ShotShowcase spec-lang="turkish" :tabs='[{"id": "overview", "label": "Genel bakış", "caption": "Genel bakış", "file": "overview_turkish.jpg"}, {"id": "buildings", "label": "Yapılar", "caption": "Yapılar", "file": "buildings_turkish.jpg"}, {"id": "rgo", "label": "K.T.O.", "caption": "K.T.O.", "file": "rgo_turkish.jpg"}, {"id": "urban", "label": "Şehirleşme", "caption": "Şehirleşme", "file": "urban_turkish.jpg"}, {"id": "balance", "label": "Maliye", "caption": "Maliye", "file": "balance_turkish.jpg"}, {"id": "trade", "label": "Ticaret", "caption": "Ticaret", "file": "trade_turkish.jpg"}, {"id": "cabinet", "label": "Kabine", "caption": "Kabine", "file": "cabinet_turkish.jpg"}, {"id": "navy", "label": "Denizlerdeki Varlık", "caption": "Denizlerdeki Varlık", "file": "navy_turkish.jpg"}, {"id": "places", "label": "İller", "caption": "İller", "file": "places_turkish.jpg"}]' />

<TemplateCards />

### Bir Bakışta: Temel Varsayılanlar ve Ayarlanabilir Aralıklar

| Ayar | Varsayılan (Büyüme) | Aralık | Şablon: Dengeli / Temkinli |
| --- | --- | --- | --- |
| **En uzun geri dönüş (ay)** | `60` | `12–240` (`12`'şer) | `48` / `36` |
| **Tutulacak Düka (ay)** | `1` | `0–24` | `2` / `3` |
| **Tutulacak en az Düka** | `50` | `50–10.000` | `50` / `50` |
| **İnşaat bütçesi payı** | `%10` | `%5–50` (`%5`'er) | `%10` / `%5` |
| **Temel hesap payı** | `%20` | `%0–50` (`%5`'er) | `%15` / `%10` |
| **Hazine dışındaki Kâr'ın değeri** | `%100` | `%0–100` (`%10`'ar) | `%70` / `%30` |
| **Eğitim / Gıda / Sağlık / İnanç** | her biri `%5` | `%0–30` (`%5`'er) | Eğitim `%10` / `%5` (kalan `%5`) |
| **Hesapların tavanı** | `%60` | `%30–90` (`%5`'er) | `%60` / `%60` |
| **Pazar başına aylık başlangıç** | `6` | `1–20` | `6` / `6` |
| **Terfi için tanınan ay** | `24` | `0–120` (`6`'şar) | `24` / `24` |
| **Kontrol geri dönüş (yıl)** | `20` | `5–100` (`5`'er) | `20` / `20` |
| **Kamu yapıları aylık sınır** | `1` | `0–10` | `1` / `1` |

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Kesin Eşikler, Varsayılanlar ve Tanılama](/tr/reference/conditions-and-formulas#cadence) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v6)](/tr/reference/api-and-compatibility)
:::

## 12. Ayarlar penceresi

Ülke panelinden açılır: içerik sekmesi (kitap simgesi) → “Kararlar” → “Ekonomi Otomatikleştirme: ayarlar”. Oyunda ayrı mod Saray Otomasyonu varsa “Ekonomi ve Saray Otomatikleştirme: ayarlar” ile açılır ve aynı pencerede “Saray” sayfası da bulunur. Oyunun menüsü açıkken gizlenir, menü kapanınca geri gelir.

- Sol üstteki çark, “Otomatik inşa et ve geliştir” (kapalı), modun tamamını açar veya kapatır. Bir satır, modun çalışıp çalışmadığını ve borcun inşaatı tutup tutmadığını yazar; yalnızca işaretlenenler inşa edilirken son okunan işaret sayısını da gösterir.
- Her sayfada ögeler solda, “Açıklama” sağdadır. Altın renkli çark, o ögenin moda bırakıldığını gösterir; açıp kapatmak için çarka basın. Yanındaki yazı işi şu anda kimin yaptığını (mod ya da oyun) söyler. Bir ögeye basınca açıklaması, ayarları ve onun dışında bırakılanlar sağda görünür. Sayfa adındaki çark, mod o sayfanın bir işini yaptığında altın renklidir.
- “Önerilen ayarları kullan” anahtarları ve sayıları önerilen değerlere döndürür ve devredilen bütün filoları size geri verir. Tür, yapı ve mal başına ayarlar, her kabine koltuğunda kimin karar verdiği ve yerler (geliştirilecek iller ve koşulları, hariç tutulan iller ve pazarlar, “Önce” veya “Hariç” işaretli deniz vilayetleri) korunur. Oyunun otomasyonu, modun üstlendiği işler için kapatılır, artık yapmadığı işler için geri verilir. “Oyun otomasyonunu geri getir” yalnızca önceki bir sürümde kapatılıp öyle kalmış oyun otomasyonları varsa görünür.
- Modu kapatmak aldıklarını geri verir: kapattığı oyun otomasyonunu, pazarları, ihracat gümrük vergilerini, kapattığı yapıları ve Ödeneklerini. “Devret” her filoda ayarlı kalır; modu yeniden açtığınızda mod o filolarla devam eder.
- Daha önceki bir sürümü kullanan kayıtların ayarları değişmez; şunlar hariç: “Borç almak için Hazine alt sınırı” 50'den “Otomatik”e geçer, “Ticaret Siparişleri” açıksa kendi ticaret siparişleriniz de moda bırakılır ve Valiler artık inşa edilmez. “Pazar taşıma”, “Yeni pazarlar”ın sahip olduğu değerle başlar. “Temel” payı “Yollar”, “Pazarlar”, “Şehirleşme” ve “Kontrol” paylarına ayrılır; onu değiştirdiyseniz “Maliye” sayfası nasıl bölündüğünü bir kez gösterir.

Aşağıda parantez içinde: önerilen değer ve −/+ ile ayarlanabilen aralık.

### Genel bakış

- “Şu anki durum”: her öge için bir satır; işi şu anda kimin yaptığı ve bu ay neyin başlatıldığı. Sayfasını açmak için satıra basın. “Şu anda inşaat”: borç inşaatı durdururken veya sınırlarken nedeni ve ne zaman normale döneceği.
- “Şablon”: Büyüme (geri dönüş 60 ay, tut 1 ay, inşaat bütçesi payı %10, yollar %6, pazarlar %10, şehirleşme %10, kontrol %4, Hazine dışındaki Kâr'ın değeri %100), Dengeli (48, 2, %10, %5, %7, %7, %3, %70), Temkinli (36, 3, %5, %3, %5, %5, %2, %30). Birine basmak bu 8 sayıyı ve eğitim (%5, %10, %5), gıda, sağlık ve inanç (her biri %5) paylarını, toplam 12 sayıyı doldurur; hepsi eşleşen kartta “Kullanımda” görünür. Hiçbiriyle eşleşmiyorsa “Özel” gösterilir. Önerilen değerler Büyüme ile aynıdır.
- “Özel 1”–“Özel 3”: “Kaydet” mevcut ayarları yuvaya kaydeder, “Yükle” geri getirir (kayıt dosyasının içinde saklanır). Kaydedilenler: anahtarlar ve sayılar, öncelikli il, geliştirilecek iller ve koşulları, hariç tutulan iller ve pazarlar, “Önce” veya “Hariç” işaretli deniz vilayetleri, tür ve mal listeleri (eski yuvalar yine yüklenir ve içermedikleri ayarları değiştirmez). Tek tek hariç tutulan yapılar, her kabine koltuğunda kimin karar verdiği, kabine için seçilen kültür ve din ve hangi filoların devredildiği kaydedilmez.
- “Dışa aktar” yuvayı kayıt dosyasının dışına (oyunun pin_collections.txt dosyası) yazar, “İçe aktar” başka bir kayıttan bile yuvaya okur. Dışa aktarılanlar: sayılar, anahtarlar, tür ve mal listeleri. Yerler (öncelikli il, geliştirilecek iller, kapsam koşulunun ili ve türü, hariç tutulan iller ve pazarlar, “Önce” veya “Hariç” işaretli deniz vilayetleri) ve yuvanın adı dışa aktarılmaz; yüklemek mevcut yerlerinizi korur. “(liste yok)” işaretli bir yuva (eski bir sürümden) mevcut listelerinizi korur; “(tür listesi yok)” işaretli olan (başka yapı türleriyle yazılmış) yalnızca mal listelerini yükler. Dışa aktarılanlar mod kaldırıldıktan sonra da orada kalır; zararı yoktur.
- “Sonuçlar”: bu ay şimdiye kadar başlatılan inşaatlar ve harcanan Düka (bunların K.T.O. genişletmeleri ve yolları). Altında alana göre başlangıçlar (kamu projesi, kontrol, yükseltme, şehirleştirme, pazar, kanal, iskele ve köprü). Ardından son 12 ayda inşaata harcanan Düka (kârlı yapılar ve kalanlar ayrı) ve bu kârlı yapıların başlatılırken kârlarına ve Vergi Tabanına ayda ne kadar eklemesinin beklendiği (tahmindir, kazanılan değildir; modu kapatmak sayımı baştan başlatır).

### Yapılar

*(kapatmak yalnızca o ögeyi durdurur; sağdaki listeler bölüm 13'te)*

- “Genişletme” her zaman çalışır (bölüm 3). “Yeni yapılar” ve “Bir pazardaki ilk yapı” (açık): bölüm 4. “Yükseltmeler” (açık): bölüm 8.
- “Kontrole yatırım” (açık) ve onun “Kontrol yatırımları: geri dönüş (yıl)” ayarı (20; 5–100, 5'er adım): bölüm 5. Bu geri ödeme süresi kontrol, normal yollar ve pazar taşıma için geçerlidir. Yeni pazarda para hazırsa tüm süre, biriktirilecekse yarısı kullanılır. Diğer yol modları bu süreyi dikkate almaz.
- “Kanallar ve iskeleler” (açık) ile “Köprüler” (kapalı), “Manastırlar” (açık) ile “Saklanacak Dinî Nüfuz” (0; 0–1000, 10'ar adım) ve “Kamu yapıları”nın “Aylık sınır”ı (1; 0–10): bölüm 8.
- “Üretim yöntemleri” (açık): bölüm 2. “Kapatma ve yeniden açma”, “Ödenekler” ve “Sığmayan seviyelerin yıkımı” (açık): bölüm 9.
- “İnşaat koşulları”: “Neler inşa edilir” (Tümü; İşaretliler): bölüm 3. “İnşaat değerlendirmesi” (Günlük; Aylık, İş bitince): bölüm 1. Yapı inşaatı bittiğinde veya iptal edildiğinde de değerlendirir.
- “En uzun geri dönüş (ay)” (60; 12–240, 12'şer adım): uzun olunca geri dönüşü daha uzun yapılar da inşa edilir. Otomatik uzatma bölüm 7'de.
- “Pazar başına aylık başlangıç” (6; 1–20): genişletmeler, yeni yapılar, kamu yapıları, K.T.O.'lar ve yükseltmeler sayılır.
- “Terfi için tanınan ay” (24; 0–120, 6'şar adım): uzun olunca işsizlerin henüz yetmediği yerlerde de inşa eder. 0 yalnızca bugünün işsizlerini sayar.
- “Yapı seviyesi sınırına uy” (kapalı): bölüm 3.
- “Adayların sırası”: koşulları geçen adaylardan hangisinin önce geleceğini aşağıdaki ağırlıklar belirler; olağan yapılarda geri dönüş ve güvenlik denetimleri değişmez.
- “Hazine dışındaki Kâr'ın değeri” (%100; %0–100): %100 yapının tüm kârına göre, %0 yalnızca Hazine'ye ulaşan gelire göre sıralar. Olağan yapılarda, K.T.O.'larda ve kontrole yatırımda yalnızca sırayı etkiler; geri dönüş denetimi değerin tamamıyla yapılır (bölüm 3). K.T.O. güçlendirme yapılarında değerin kendisiyle çarpılır.
- “Kontrolün değeri” (%70; %0–100): %100 değer × kontrole göre sıralar, %0 kontrolü yok sayar.
- “Eksikliği gidermenin değeri” (%0; %0–100), “İstihdamın değeri” (%0; %0–100), “Malzeme ve stok dengesi” (kapalı): bölüm 3.

### K.T.O.

- “K.T.O. genişletme”nin (açık) “Neler genişletilir” ayarı (Yalnızca girdi; Büyüme ve gıda) ve “K.T.O. güçlendirme yapıları” (kapalı): bölüm 8.
- “Ham maddeye göre”: bir ham maddenin çarkı kapalıyken mod onun K.T.O.'larını genişletmez.

### Şehirleşme

- Yükseltmeler ve üç yol modu bölüm 8’de, altı kent hakkı grubu bölüm 11’dedir.
- “Kasaba ve şehre yükseltme” ayarları: “Nüfustan itibaren şehirleştir” (5; 5–50, bin olarak), “Kontrolden itibaren şehirleştir” (%0; %0–100; %0 iken bakılmaz), “Nehrin değeri” (0,5; 0–3), “Limanın değeri” (1; 0–4), “K.T.O değerini koru” (1; 0–3), “Nüfus kapasitesine yakın yerler” (“Ötekiler gibi”; ayrıca “Sonra” ve “Önce”), “Pazarda eksik ham maddeleri koru” (açık), “Önerilen değerlere dön” (yalnızca bu değerleri geri getirir).

### Maliye

- Maliyenin tümü (KAPALI) · Kredi yönetimi (AÇIK) · Diplomatik Harcama / Diğer bakım / Askerî bakım  ·  “Savaş hazırlığı” (kapalı): açıkken, barışta da, birimlerinizin kullandığı ve pazarda eksik olan malları üreten yapılar savaştaki gibi sırada yükselir (× 1,5) ve askerî bakım savaş oranlarında tutulur.
- “Tutulacak Düka (aylık gelir sayısı)” (1; 0–24): bölüm 7. Yüksek olunca daha çok altın kalır, harcanacak daha az olur. “Tutulacak en az Düka” (50; 50–10000): tutulacak altın asla bunun altına düşmez.
- “İnşaat bütçesi payı” (%10; %5–50, %5'er adım): yükseltmelerin, kanalların ve iskelelerin fiyat sınırı ile kamu yapıları ve şehirleşme için ayrılan yer (bölüm 7).
- “Açıkta erken harca (ay)” (0 = asla; 0–240, 12'şer adım): bölüm 7. Daha çok yapı, ama borç daha erken gelir ve daha büyür.
- “Borçluyken de inşa et” (kapalı): açıkken 7. bölümdeki borç kuralları uygulanmaz ve borç varken de her zamanki gibi inşa edilir.
- “Kâr dışı yatırım payları”: “Yollar” (%6), “Pazarlar” (%10), “Şehirleşme” (%10), “Kontrol” (%4; her biri %0–50, %10'a kadar %1'er, sonra %5'er adım), “Eğitim”, “Gıda”, “Sağlık”, “İnanç” (her biri %5; %0–30) ve “Hesapların tavanı” (%60; %30–90), ötekiler %5'er adım: 7. bölümdeki hesaplar. 0 hiçbir şey ayırmaz. Oyunda Saray Otomasyonu varsa burada “Saray” da (%15; %0–30) vardır. İlk dördünün altında birikmiş para ve hedef, ne için olduğu (yanındaki düğme yeri haritada gösterir), daha ne kadar süreceği ve neden para ayrılmadığı ya da başlanmadığı görünür; kasabaların ve şehirlerin birer satırı vardır. Tavanın altında bu ay ayrılan payların toplamı durur.

### Ticaret

- “Yeni pazarlar” ve “Pazar taşıma” (Kapalı; Önerileri göster, Otomatik): bölüm 6. “Pazar ticareti”, “Ticaret Siparişleri” ve “İhracat gümrük vergileri” (açık): bölüm 9.
- “Ticaret Siparişleri” ayarları: “Kendi Ticaret Siparişlerimi de bu moda bırak” (açık): bölüm 9. “Modun inşaatlarından önce ithal et” (açık): yeni başlatılan bir yapının malzemelerini, talebi pazara ulaşmadan önce sipariş eder. “İnşaatlara eksik malların ithalatını kilitle” (kapalı): bu mallar eksikken diğer ticaretler bu ithalatın yerini almaz.
- “İhracat Ticaret Siparişleri de oluştur” (kapalı): ithalattan gelmeyen bir fazlası ve en az 3 aylık yerel talep kadar stoku olan mallar için ihracat siparişleri de oluşturur. Bunlar “İhracatın en düşük kârı” (0,25; −0,5 ile 1 arası), “Gıda ihracatı için gıda oranı” (%50; %0–100) ve “Savaş malları için stok ayı” (6; 0–24) değerlerini kullanır.
- “Mala göre”: her mal için “Gümrük amacı” (basınca değişir) ve “Sipariş” izni (yalnızca inşaat malzemeleri) seçilir. Bir sütun yalnızca onu kullanan bir öge açıkken değiştirilebilir. “İhracat”ı kapalı mallar, modun ticaretiyle kendi pazarlarınızın dışına gönderilmez (kendi pazarlarınız arasında yine hareket eder) ve mod onlar için ihracat siparişi vermez. “İthalat”, başka pazarlardan kendi pazarlarınıza giren mallar ve ithalat siparişleri için aynısını yapar.
- “Pazara göre”: her pazar için “Yürüten” (ticaretini kimin yürüttüğü) ile “Ticaret” ve “Taşı” çarkları. Çarkı kapalı olan pazar o ögenin dışında kalır.

### Kabine

[bölüm 15.](./cabinet)

### Denizlerdeki Varlık

[bölüm 16.](./navy)

### İller

- “Önce geliştirilecek”, “Geliştirilecek iller” ve “Koşullara göre geliştirme”: bölüm 10.
- “Hariç tutulan iller”: mod, haritada seçtiğiniz illere karışmaz (inşaat, K.T.O., yol, pazar, şehirleşme, Kent Hakları, üretim yöntemleri, kapatma, kabine işleri). Sonraki aylık değerlendirmede orada kapattığı yapıları yeniden açar ve kendi Ödeneklerini sona erdirir.

## 13. Türe ve yapıya göre ayarlar ve son adaylar

“Yapılar” sayfasının sağındaki üç liste.

- “Türe göre”: sahip olduğunuz yapı türleri. Ada göre, kategori düğmesiyle (yalnızca o kategori) ve “Değiştirilenler” ile süzülür. “Genişlet”, “Yeni”, “Yükselt”, “Yöntem” ve “Kapat” çarkları bir türü her seferinde tek bir ögenin dışında bırakır (sütun, ögesi açıkken görünür).
- “İnşa biçimi”, üreten türler: “Otomatik” → “Önce” → “Hariç”. “Önce”, bu türü koşulları geçen diğer adaylardan önce genişletir; “Hariç”, bu türü tüm otomatik inşaatın (genişletme, yükseltme, yeni yapı) dışında tutar. “Grup”, aynı kategorideki her türe bu türün ayarlarını verir.
- Kontrol ve altyapı türleri (Mübaşir ve benzerleri): “Otomatik” ⇔ “Hariç”. Yerel Vali ve Donanma Valisinde düğme yerine “Elle” yazar: mod onları asla inşa etmez.
- Kamu (üretmeyen) türleri: “İzin yok” → “İzinli” → “Öncelik” → “Hariç” (varsayılan olarak hepsi İzin yok). “İzin yok” iken eğitim, gıda, sağlık ve inanç hesapları (bölüm 7) kendi türlerini yine inşa eder; “Hariç” iken onlar da etmez. Bölüm 8. Ordu takviyesi veya liman ayarları da uygun yapılara izin verir. Hariç tutmalar geçerlidir.
- “Yapıya göre” altındaki “Kapatma, ödenek ve yıkım” (“Kapatma ve yeniden açma” ya da “Sığmayan seviyelerin yıkımı” açıkken): “Kapalı”, “Ödenek Verilmiş” veya “Kârsız” yapılarınız. Düğme “Hariç” konumundayken bu ildeki bu yapı türü kapatılmaz, yeniden açılmaz, Ödenek almaz ve yıkılmaz. Mod kendi kapattığını yeniden açar ve kendi Ödeneğini geri alır.
- “Hariç tutulan yapılar”: otomatik inşaatın dışında tek tek tutulan yapılar. “Kaldır” birini geri koyar. “Yapısı kalmayan yerlerde hariç tutulan türler”: o yapının artık bulunmadığı bir ilde hariç tuttuğunuz türler (orada o türden bir şey inşa edilmez); geri koymak için birine tıklayın.
- “Son adaylar”: son değerlendirmedeki yapılar ve sonuçları. İnşa halindeki yapılar da listelenir. Bir ildeki yeni türler, K.T.O.'lar, yollar, kanallar ve diğer işler listelenmez. Satırdaki “Otomatik” ⇔ “Hariç” düğmesi yalnızca bu ildeki bu yapı türü için geçerlidir.
- Sonuçlar: İnşa edilemez (oyunun denetimi) / Kayıt bekleniyor / Beklenen değer yok (değer 0 veya daha az) / Geri dönüş çok uzun / Mal yetersiz / İşçi yetersiz / Bu ay bekletildi (geçti, ama bütçe, pazar başına sayı veya eş zamanlı inşaatlar yer bırakmadı) / Başlatıldı / İnşa ediliyor / Yapı seviyesi sınırı (“Yapı seviyesi sınırına uy” açık ya da il cephede).

## [Araştırma](./research)

Bir öneri görmek veya sırayı moda güncelletmek için geliştirmeler listesini aç.
