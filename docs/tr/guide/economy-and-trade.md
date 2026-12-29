---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-economy"
chapterGroup: "Spesifikasyon"
chapterCode: "05"
chapterLead: "Aylık bütçe, amaçlı hesaplar, borç ve savaş kuralları, gümrük, ticaret ve ödenekler."
glanceKey: "economy_trade"
---

# Para Kuralları, Ticaret ve İşlemler

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Bir Bakışta: Yedekler, Amaç Hesapları, Borç ve Savaş

| Kural | Varsayılan / Formül | Duruş / Tavan |
| --- | --- | --- |
| **Tutulacak altın** | `max(50d, gelir × 1 ay, 50d + açık)` | Asla harcanmaz |
| **Aylık bütçe** | `yeni giriş (>2× geçici hariç) + %10 eski para − temel` | Devir `≤ 1` tipik maliyet |
| **Temel hesap** | `%20` (Yol · Pazar · Şehirleşme · Kontrol) | `1,05×` hedef; krizde `0` |
| **Kamu hesapları** | `4 × %5` (Eğitim · Gıda · Sağlık · İnanç) + Saray `%15` | Toplam tavan **`%60`** (`%30–90`) |
| **Uzun vadeli uzatma** | `yıl < 1800`, borç yok, fazla varken `+12 ay/ay` | Maks **`+180 ay`** (`+15 yıl`) |
| **Hafif borç** | `borç ≤ 12 × fazla` VE `bakiye > 0` | `36 ay` dönüş; sadece yapı/KTO |
| **Ağır borç / açık** | `borç > 12 × fazla` VEYA `(borç > 0 ve bakiye ≤ 0)` | İnşaat durur; yöntemler sürer |
| **Savaş yedeği ve cephe** | `1,5× ask. bakım + 6× açık`; mesafe `≤ 50` veya kuşatma/işgal | Cephede inşaat yok |

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Vergi ve harcamaları elle ayarlama {#manual-balance}

<div class="ea-alert-steps">
<ZoomShot src="/screenshots/balance_default.jpg" alt="1. Japonca arayüzden bir örnek. “Maliyenin tümü” başlangıçta kapalıdır." :detail='{"size": [1400, 787], "view": [2, 143, 400, 160], "mark": [9, 187, 381, 27]}' />
<ZoomShot src="/screenshots/balance_hand.jpg" alt="2. “Diplomatik Harcama” ayarını kendiniz yapmak için o satırdaki dişliyi kapatın. “Diğer bakım” seçeneğinin ayrı bir dişlisi vardır." :detail='{"size": [1400, 787], "view": [2, 238, 400, 160], "mark": [30, 302, 122, 30]}' />
</div>

**Diplomatik Harcama**

“Diplomatik Harcama” ayarını kendiniz yapmak için “Maliyenin tümü” seçeneğini açmadan önce ilgili dişliyi kapatın. Sonra oyun içinde oranı ayarlayın. “Diğer bakım” diğer beş gideri ayrı yönetir. Oranı düşürmek yenilenme sırasında diplomat sayısını azaltabilir. %0 hedefinde %0,1 gönderilir.

Harcamaları devrederken mevcut diplomatlarınızı korumak istiyorsanız önce “Mevcut diplomatları koru” seçeneğini açın.

**Maliyenin tümü**

“Maliye” bölümünde “Maliyenin tümü” yanındaki çarkı kapatıp “Elle” seçeneğini seçin. Oyunun ekonomi panelinde her zümrenin otomatik vergi oranı ve otomatik para basımı için ayrı ayarları da kontrol edin.

Savaşa girince elle ayarladığın oranı korumak için ilgili kalemi modda devre dışı bırak. Oyunun bütçe otomasyonu kapalıyken ekonomi ekranında, elle yöneteceğin her kalem için savaş başındaki otomatik artışı da kapat (Ordu Bakımı, Donanma Bakımı, Tahkimat Bakımı).

### Bir Bakışta: Gümrük, Siparişler, İşletme, Maliye ve Kredi

| Sistem | Varsayılan | Temel Kural |
| --- | --- | --- |
| **İhracat gümrük vergileri** | AÇIK | `%0` veya üst sınır: Yapım (`< 3 ay` stok), Kıtlık (gıda), Gelir, Hariç |
| **Ticaret Siparişleri (İthal)** | AÇIK | İnşaat malzemesi `< 1 ay` stok; `60 gün` ön sipariş; en çok `2/tur`; `180g` bekleme |
| **Pazar ticareti** | AÇIK | Kendi + başkent + `≥ 0,1` kap. pazar; ayda `3` kıtlık ithali + arbitraj |
| **Kapatma ve yeniden açma** | AÇIK | Kapat: `3 ay` zarar (`3/ay`); Aç: `≥ 3 ay` kapalı + kıtlık |
| **Ödenekler / Yıkım** | AÇIK | Ödenek `≤ %25` fazla; Sığmayan yıkım `1/ay` (savaşta asla) |
| **Vergi / Basım / Saray** | KAPALI | VERGİLER 50 / 40 % · Alt sınır %25 · PARA BASMA 0% · SARAY MALİYETİ 60 |
| **Diplomatik Harcama** | KAPALI | Tabi Devlet Sadakati 55 / 50 · Korunacak diplomat sayısı 1 · Aylık Diplomat 0.10 · Eksikken aylık artış 0.20 · İlhak sırasında alt sınır 50% · En fazla 20 puan kesinti |
| **Askerî bakım** | KAPALI | Askerî bakım · Barış 50% · Teyakkuz 75% · Savaş 100% · Moda bırak / Ordu / Donanma / Tahkimat |
| **Kredi yönetimi** | AÇIK | Kredi `son ve 12a ort < 0` |

<ZoomShot src="/screenshots/trade_turkish.jpg" alt="Ticaret sayfası" caption="Ticaret sayfası" />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Hazine, Hesaplar, Borç, Savaş ve Ticaret Formülleri](/tr/reference/conditions-and-formulas#finances) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v6)](/tr/reference/api-and-compatibility)
:::

## 7. Para kuralları

- <strong>Tutulacak altın</strong>: aylık gelir × “Tutulacak Düka (aylık gelir sayısı)”, en az 50 Düka. Geçen ayın bakiyesi eksideyse en az 50 + o açık (henüz kapanmış bir ay yoksa tahmini) tutulur; böylece Hazine ay sonunda 0'ın altına düşmez. Bunun altındaki altın harcanmaz.
- <strong>Aylık bütçe</strong>: her ay, önceki aylık değerlendirmeden bu yana Hazine'ye giren para (olağanın 2 katını aşan geçici gelirler hariç; bunlar eski para sayılır) artı ondan önce de var olan serbest paranın (tutulacak altın ve hesaplar hariç) %10'u. Bundan hesaplara ayrılan kısım çıkarılınca kalan, olağan yapıların (K.T.O.'lar dâhil) bu ayki bütçesidir ve tüm başlangıçları sınırlar. Harcanmayan kısım, en fazla 1 tipik inşaat maliyeti kadar sonraki aya eklenir. Günlük ek değerlendirmeler de aynı bütçenin kalanını kullanır.
- <strong>Amaca göre hesaplar</strong>: “Kâr dışı yatırım payları” altındaki “Yollar”, “Pazarlar”, “Şehirleşme” ve “Kontrol”, aylık bütçenin o payını kendi hesabına ayırır (fazla aylık gelirin %5'inden azsa yarısı; açıkta, Hazine sürekli azalırken, iflasta, ağır borçta veya savaşta Hazine tutulacak altının altındayken hiç ayrılmaz). Her hesap, ne kadar sürerse sürsün, bir sonraki inşa edilecek şeyin (hedef) fiyatının 1,05 katına kadar biriktirir ve yalnızca o amaç için kullanılır. Hiçbir pay başka bir amaca geçmez: adım kapalıyken, inşa edecek bir şeyi yokken veya hesabı doluyken payı olağan yapıların bütçesinde kalır. Şehirleşmenin iki hesabı vardır: biri kasabalar, biri şehirler için; ikisinde de para eksikken pay 3'e 1 bölünür. Hesaplardaki para tutulacak altına dâhildir. Para ayrılmayan dönemlerde hesaplar da kullanılmaz. Adım kapatılınca ya da 24 ay hedef olmayınca o hesabın parası olağan paraya döner.
- <strong>Kamu yapısı hesapları</strong>: aylık bütçe × “Kâr dışı yatırım payları” altındaki “Eğitim”, “Gıda”, “Sağlık” ve “İnanç” (varsayılan olarak her biri %5) her hesaba, bir sonraki 1 yapıya kadar ayrılır (para darken daha az, krizde hiç). Eğitim (kütüphaneler, üniversiteler ve benzerleri) çok insanın okuryazarlıktan yoksun olduğu yerlerde; gıda (sulama, su kemerleri, ambarlar) gıdanın yetmediği ve çok insanın yaşadığı yerlerde; sağlık (hastaneler, tecrithaneler ve benzerleri) hastalık bağışıklığının düşük olduğu, hastalık bulunan veya çok insanın yaşadığı yerlerde; inanç (manastırlar, medreseler ve benzerleri) ülkenin dinine geçirilebilecek toplumların olduğu yerlerde inşa edilir. Her biri yalnızca kendi hesabından ödenir; bunlar “Kamu yapıları”nın “Aylık sınır”ına sayılmaz ve 0 sınırı onları durdurmaz. “Hariç” olarak ayarlanan türler inşa edilmez. Oyunda ayrı mod Saray Otomasyonu varsa “Saray” hesabı da vardır (varsayılan %15): yalnızca o mod para istediği sürece biriktirir ve yalnızca onun için öder. Bütün bu hesaplar toplamda en fazla “Hesapların tavanı” (%60) alır; üstünde her hesap aynı oranda daha az biriktirir ve kalan kârlı yapılara gider.
- <strong>İnşaat bütçesi payı</strong>: yükseltmelerde ve kanal ve iskelelerde 1 inşaatın fiyat sınırı (Hazine × pay), kamu yapısı hesaplarının ödemediği “Öncelik” kamu yapılarının aylık payı ve “Şehirleşme” 0 iken aynı anda kaç şehirleşme inşa edilebileceği (Hazine × pay ÷ tipik inşaat maliyeti; açıkta erken harcama sırasında %50) için kullanılır. Diğer yapılar yukarıdaki aylık bütçeyle belirlenir.
- <strong>Uzun vadeli yatırım</strong>: 1800'den önce, borç yoksa, bu ayın ve 3 aylık ortalama bakiye negatif değilse, tipik inşaat 1 aylık gelirden pahalı değilse ve Hazine tutulacak altın artı bu maliyetten fazlaysa, geri dönüş uzatması her ay 12 ay artar (en çok 180). Borç onu 0'a sıfırlar. İki bakiyeden yalnızca biri negatifse aynı kalır; ikisi de negatifse 12–36 ay düşer. Aksi halde (1800 veya sonrası ya da altın yetersizse) yarıya iner. Yapıların temel aylarına eklenir; kontrol ve pazarların yıllarına uzatma ÷ 12 eklenir. Uzatma sırasında kârın düşüş eğilimi 8 çeyrekten sonra kesilir. Hesaplar ve savaş için tutulan para fazla para sayılmaz.
- <strong>Açıkta erken harcama</strong>: “Açıkta erken harca (ay)” 0 değilken, bakiye eksideyken ve Hazine bu kadar ay içinde tükenecekken tutulacak altın bir aylık gidere iner ve geri dönüş en az 120 ay üzerinden değerlendirilir; böylece altın varken kullanılır.
- <strong>Borç</strong> (“Borçluyken de inşa et” kapalıyken): bakiye artıdaysa ve borç (yabancı ülkelerden ve zümrelerden alınan borçlar; “Kredi yönetimi”ni mod yürütmüyorsa Hükûmet Tahvilleri de) aylık fazlanın 12 aylığını aşmıyorsa, borç tutarı tutulacak altına eklenir (borç alınan para harcanmaz), geri dönüş en fazla 36 ay yapılır ve yalnızca olağan yapılar (K.T.O.'lar ve K.T.O. güçlendirme yapıları dâhil) başlatılır. Borç daha ağırsa ya da borç varken bakiye eksideyse yeni hiçbir şey başlatılmaz. “Kredi yönetimi”ni mod yürütürken Hükûmet Tahvilleri borç sayılmaz; tutarları tutulacak altına eklenir.
- <strong>Savaş</strong>: savaş sırasında en az ordu, donanma, tahkimat ve paralı askerlerin aylık bakımının 1,5 aylığı ile aylık açığın 6 aylığının toplamı tutulur. Bakım henüz okunamıyorken hiçbir şey başlatılmaz. Düşman ülkenin sınırına 50 mesafe içindeki illeriniz ile kuşatma altındaki veya başka ülkelerce işgal edilmiş illeriniz ve komşuları cephe sayılır; cephede yapı, K.T.O., yükseltme, şehirleşme, yeni pazar, kontrol yapısı ve yol inşa edilmez.

## 9. Ticaret, işletme ve maliye

- <strong>İhracat gümrük vergileri</strong>: ayda bir, her mal için İhracat Gümrük Vergisini 0 ya da üst sınıra (ülkenin gümrük vergisi üst sınırı) ayarlar. Amaç, “Mala göre” altındaki “Gümrük amacı” ile seçilir; her basışta değişir.
- “Gümrük geliri”: Merkezi ülkenizde bulunan en az bir pazarda ihracat talebi 1 veya daha fazlaysa en yüksek değer, aksi hâlde 0. “Kıtlığı önle”: merkezi sizde olan bir pazarda eksikken üst sınır, aksi halde 0. “Yapım”: kıtlıktaki gibi, ayrıca inşaatta kullanılırken ve pazar stoku talebin 3 aylığından azken de üst sınır. “Hariç”: mod dokunmaz.
- Varsayılan amaç: yapıların inşasında gereken mallar için “Yapım”, gıda için “Kıtlığı önle”, diğerleri için “Gümrük geliri”. Moda bırakılan bir vergiyi değiştirirseniz ertesi ay modun değerine döner; kendiniz belirlemek istediğiniz mal için önce “Hariç”i seçin. Kapatmak (bunu ya da modu), modun ayarlamadan önceki değerlere geri döndürür (değer 0 ya da üst sınır değilse 0 yapılır). Açıkken oyunun “Gümrük Vergileri” otomasyonu kapatılır, bu anahtar kapatılınca geri verilir. Merkezi sizde olan pazar yokken hiçbir şey yapmaz. İthalat gümrük vergilerine ve ithalat sübvansiyonlarına dokunmaz. Önceki sürümdeki kereste, tuğla ve cama %50 uygulama davranışı kaldırıldı (eski kayıtlarda bir kez 0'a döndürülür).
- <strong>Ticaret Siparişleri</strong>: her ay, illerinizin bulunduğu her pazar için, inşaatta kullanılan, ithalat hariç yetmeyen ve pazar stoku talebin 1 aylığından az olan inşaat malzemelerine ithalat Ticaret Siparişi oluşturur (her seferde toplam en fazla 2; yalnızca oyun ithalatı önerdiğinde ve aynı mal için sizin siparişiniz yokken). Ticaret Kapasitesini eksikliğe göre 1'er artırıp azaltır; eksiklik olmayan veya ticaret olmayan 2 tur üst üste gelirse iptal eder (ticareti olmayan mal 180 gün sipariş edilmez). Ayarlarını değiştirseniz de modun siparişleri modun olarak kalır. “Kendi Ticaret Siparişlerimi de bu moda bırak” açıkken (varsayılan), kendi siparişleriniz de ayarları ne olursa olsun aynı kurallara uyar ve gerekmediklerinde iptal edilir: inşaat malzemelerinin (“Mala göre” altındaki “Sipariş” sütununda çarkı olan mallar) ithalat siparişleri ve “İhracat Ticaret Siparişleri de oluştur” açıkken tüm malların ihracat siparişleri. Bir pazarda aynı mal için birden çok sipariş bire indirilir. Birden çok mal içeren sipariş iptal edilir ve kuralların istediği mallar için tek mallık siparişlerle değiştirilir. İçinde kapsam dışı bir mal olan siparişe ve “Tüm İthalatlar” gibi siparişlere dokunulmaz (bir siparişten tek bir mal çıkarılamaz). Bu seçeneği kapatınca siparişleriniz o anki hâlleriyle size geri verilir; değiştirilmiş olan geri gelmez. “Ticaret Siparişleri”ni ya da modu kapatmak modun siparişlerini iptal eder ve sizinkileri aynı şekilde geri verir. Mallar “Mala göre” altındaki “Sipariş” ile tek tek hariç tutulabilir.
- Yalnız bu modla yeni ticaret emirlerinin asgari kârı 0,25 yerine 0 olur. Diğer modlar bunu değiştirebilir. Güncel değer ayardan bağımsız olarak kendi yeni emirleriniz için de geçerlidir.
- <strong>Pazar ticareti</strong>: Ticaret Kapasiteniz olan pazarları (merkezi sizde olan pazarlar, başkentin pazarı ve 0,1 veya daha fazla Ticaret Kapasiteniz olan diğer her pazar; merkezi başka ülkelerde olan pazarlar dahil) oyunun ticaret otomasyonundan çıkarır ve ticaretleri mod oluşturur. Oyunun o pazarlardaki ticaretleri silinmez, devralınır. Her pazarda ayda en fazla 3; pazarda eksik olan ve inşaat, yapılar veya nüfus tarafından kullanılan malları, ticaret menzilinde fazlası olan en ucuz pazardan getirir (inşaat ve yapılarda kullanılan mallar biraz daha pahalı olsa da). Kalan Ticaret Kapasitesi ucuz yerden alıp pahalı yere satan ticaretlere gider ve kâr ettikçe sürer. Zarar eden ticaretler iptal edilir. Kendi Ticaret Siparişlerinizin ticaretlerine dokunmaz; bu pazarlardaki diğer bütün ticaretleri mod yürütür. Bir pazarın merkezi sizinle savaşta olan, size ambargo uygulayan veya izolasyonda olan bir ülkedeyken o pazarla yeni ticaret kurulmaz, var olanlar da büyütülmez (başkentinizin pazarı hariç). “Pazara göre” altında “Ticaret” ile hariç tutulan pazarlar alınmaz, oyunda kalır. Kapatmak (bunu ya da modu) modun aldığı pazarları oyunun otomasyonuna geri verir (otomasyonunu kendiniz kapattığınız pazar kapalı kalır; modun ticaretleri kalır).
- <strong>Kapatma ve yeniden açma</strong>: 3 ay üst üste zarar etmiş, ürettiği mal pazarda eksik olmayan ve bir sonraki aşamadaki eksik bir malın girdisi de olmayan yapılarınızdan ayda en fazla 3'ünü kapatır (Ödeneği bu ay süren yapılar hariç; yeniden açtığınız bir yapı koşullara uyuyorsa yine kapatılır: türünün “Kapat” sütunuyla, “Hariç tutulan iller” ile ya da tek tek “Yapıya göre” altında hariç tutun). Kapatıldıktan 3 ay veya daha fazla sonra ürettiği mal veya bir sonraki aşaması eksik hale gelirse ya da yapı mal üretmiyorsa yeniden açar (sizin kapattıklarınızı da; süre, modun yapıyı kapalı gördüğü aydan sayılır). Hariç tuttuğunuz yapıyı mod kapattıysa bir sonraki aylık incelemede yeniden açılır ve modun ona verdiği Ödenek sona erer; sizin kapattığınız veya Ödenek verdiğiniz yapı olduğu gibi kalır.
- <strong>Ödenekler</strong> (yalnızca “Kapatma ve yeniden açma” açıkken): sürekli zarar eden, ürettiği mal veya bir sonraki aşaması eksik olan ve girdileri yeterli yapılara Ödenek verilir. Yeni Ödenekler yalnızca hepsi birlikte ayın fazlasının 1/4'üne sığarken başlar (sürenler bunun için sona erdirilmez; açık veren aylarda yenisi verilmez). Eksiklik ortadan kalktığında, işçileri tamken de zarar etmez olduğunda ve açık veren aylarda kaldırır. Kendi verdiğiniz Ödenek de aynı koşullarla gözden geçirilir, uymuyorsa kaldırılır ve bu 1/4'e sayılır. Kaldırdığınız bir Ödenek, koşullar sürüyorsa geri gelir. “Kapatma ve yeniden açma” açıkken oyunun “Yapıları Açıp Kapat” ve “Yapılara Ödenek Ver” otomasyonları kapatılır. “Kapatma ve yeniden açma” ya da mod kapatıldığında, modun verdiği Ödenekleri hemen kaldırır ve modun kapattığı yapıları yeniden açar (oyunun hemen açmadığı bir yapı açılana kadar her ay yeniden istenir). Yalnızca “Ödenekler” kapatılırsa sonraki aylık değerlendirmede kaldırılırlar.
- <strong>Maliyenin tümü (KAPALI) · Kredi yönetimi (AÇIK)</strong>  Maliyenin tümü seçeneğini açmadan önce kalemleri seçin. Mod devraldığında seçili kalemler hemen değişebilir. Bir satırı kapatmak son değeri korur. “Diplomatik Harcama” ayarını kendiniz yapmak için “Maliyenin tümü” seçeneğini açmadan önce ilgili dişliyi kapatın. Sonra oyun içinde oranı ayarlayın. “Diğer bakım” diğer beş gideri ayrı yönetir.
- <strong>Vergi oranları</strong>  Varsayılan memnuniyet hedefleri normalde %50, tasarrufta %40 olup her zümre için ayarlanabilir. Koruma açıkken ağır borçta bile ilk alt sınır %25’tir. Vergi adımı azami oranın %5’idir. Tasarruf hedefi normal hedefi aşmaz. Seçili zümreye özel hedefler belirleyin. Diğerleri ortak değerleri kullanır. Tasarrufta düşük olan geçerlidir. Toparlanma payı 2% Toparlanırken mevcut değere hedefe kadar bu payı ekleyin. Alt sınır önceliklidir. Ağır borç hedefi 0% Borç vergi tabanının 10 katını aşarsa tüm zümrelerde geçerlidir. Korunan alt sınır devam eder. Ağır borçta azami vergi artışı 100%
- <strong>Para Basmak</strong>  Para basımı enflasyonu ≤ izin verilen sınır (vars. %0 / ay, aralık %0–0,5) iken +%1. Aşımda hemen aşım kadar (≥ %1) düşer ve 1 yıl sabit kalır
- <strong>Saray maliyeti</strong>  Aylık ayarlama 60 hükûmet gücünü hedefler. Saray harcaması dışındaki aylık değişimi hesaba katar ve farkın %50’sini kapatır. 55–65 eşikleri de seçilebilir. Sürekli açıkta varsayılan hedef 5 puan düşer. 50 olan varsayılan alt sınır kabile uyumunda uygulanmaz. Vergilendirme kapalı olan ülkelerde saray harcamalarının etkisi yoktur.
- <strong>Diplomatik Harcama</strong>  Mod, hedefler için gereken en yüksek oranı seçer. 0 hedefi o korumayı kapatır. Oranı kendiniz ayarlamak için bu dişliyi kapatın. Oranı düşürmek yenilenme sırasında diplomat sayısını azaltabilir. %0 hedefinde %0,1 gönderilir. Doğrudan bağlı her ülke ayrı incelenir. 50 altında ödemeler azalabilir. Tasarruf hedefi normal hedefi aşmaz. Tabi Devlet Sadakati 55 / 50 · Korunacak diplomat sayısı 1 · Aylık Diplomat 0.10 · Eksikken aylık artış 0.20 · İlhak sırasında alt sınır 50% · En fazla 20 puan kesinti
- <strong>Diğer bakım</strong>  Kültür %0, gıda ve bina bakımı %100, koloni ve keşif %100 (tasarrufta %50).
- <strong>Askerî bakım</strong>  Barış 50% · Teyakkuz 75% · Savaş 100% · Seçili kalemler barış, alarm veya savaş oranını izler. Hazırlıkta savaş oranı kullanılır. Alarm koşulları · Komşu rakip, Düşman komşu, Bir deniz bölgesi ötedeki düşman veya rakip Kara tehdidi ordu ve kaleleri, deniz ötesi tehdit donanmayı etkiler. Kapalıyken ikisi de üçünü etkiler. Rakip veya düşman komşu kara alarmına yol açarsa ve iki ülkede de liman varsa farklı denizlerde bile donanma alarma geçer. Kapalıyken ordu elle yönetilse de ordu oranları kullanılır. Savaşa girince elle ayarladığın oranı korumak için ilgili kalemi modda devre dışı bırak. Oyunun bütçe otomasyonu kapalıyken ekonomi ekranında, elle yöneteceğin her kalem için savaş başındaki otomatik artışı da kapat (Ordu Bakımı, Donanma Bakımı, Tahkimat Bakımı). Barışta deniz alt sınırı devriye, devriye onarımı ve doğrudan modda kullanılabilen güç için geçerlidir. Donanma oranını mod yönetmelidir. Yüksek oran korunur. Savaşa hazırlıkta ve savaşta, daha düşük olsa bile devriye alt sınırının yerini savaş oranı alır.
- <strong>Kredi yönetimi</strong> (açık): oyunun “Kredi Yönetimi” otomasyonunu devralır. “Borç almak için Hazine alt sınırı” ayarı “Otomatik” iken (varsayılan), hem geçen ay hem de son 12 ayın ortalaması açık verdiyse ve Hazine'de iki açıktan küçük olanın 2 aylığından az varsa borç alır. Tek bir açık ayı için borç almaz (aynısı bir ay daha olsa zümrelerin verebileceğinden fazlası gerekecekse hariç). Orada bir sayı varken (0–10000), açık verilen bir aydan sonra veya Hazine zaten eksideyken, Hazine gelecek aya kadar bu sayının altına düşecekse borç alır. Biri yetiyorsa zümrelerden borç, yetmiyorsa tahvil alır, ayda en fazla 3. Açık verilmeyen bir ayda, tutulacak miktarın üstündeki altın yetiyorsa en pahalısından başlayarak bir tahvili geri öder. Zümre borçları vadesine kadar sürer (erken ödemek faizden tasarruf ettirmez). Tahvilden gelen para inşaatta kullanılmaz.
- <strong>Sığmayan seviyelerin yıkımı</strong> (açık): ayda bir kez, ilinin güncel sınırını aşan ve 3 ay üst üste zarar eden ya da 3 ay veya daha uzun süredir kapalı olan bir yapıdan bir seviye düşürür (savaş sırasında asla). Kârlı yapılara, ürünü pazarda eksik olanlara, “Hariç” olarak ayarlananlara ve “Kapat” sütunu kapalı olan türlere dokunmaz.
