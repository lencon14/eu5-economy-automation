# Yapılar, Yeni İnşa ve RGO

<div class="ea-glance"><span class="ea-badge is-on">Genişletme ve Yeni: AÇIK</span><span class="ea-badge is-on">K.T.O.: AÇIK</span><span class="ea-badge is-off">K.T.O. Güçlendirme: KAPALI</span><span class="ea-badge is-off">Köprüler: KAPALI</span><span class="ea-badge is-cadence">Ayda en fazla 50 başlangıç</span></div>

<FlowChart kind="buildings" />

### Bir Bakışta: Yapı Koşulları, Yollar, Şehirleşme ve Kanallar

| Özellik | Kesin Eşik / Formül | Sınır / Limit |
| --- | --- | --- |
| **Yapı genişletme** | Kârlı, işçi tam, `≥ 3 ay` kayıt, tam kâr dönüşü `≥ fiyat` | `6/pazar`, `1/il`, `50/ay` |
| **İşçi ve terfi** | `işsiz + terfiler(24 ay) ≥ gereken_işçi` | `0` = yalnızca bugünün işsizleri |
| **Sıra doygunluğu** | `max(0,4, ölçek / (ölçek + sıradaki))` (`ölçek ≥ 3`) | Yalnızca sıralama eğrisi |
| **Yeni yapılar (kanıtlı)** | Aynı pazar, önce yüksek kontrol (`kontrol ağır. > 0`) | En fazla `3` başka il |
| **Bir pazardaki ilk yapı** | `0` yapınızın olduğu pazar, çıktı eksik, `0,5×` değer | `1/tür`, `3/ay`, `3 ay` bekleme |
| **Yollar** | `PE < %75`, kâr `≥ 0,5`, kenar `16 / 18,3 / 21,3 / 32`, kazanç `≥ 1` | `1/ay`, boğaz aşımı yok |
| **Kasaba / Şehir / Megapol** | Nüfus `30b` / `400b`; nakit eşiği `1.200 / 4.400 / 16.000d` (10y) | `< 30b` kasaba varken yeni yok |
| **Kanal / İskele / Köprü** | Kanal: Şehir `gelişim ≥ 20`; İskele: kıyı Kasaba; `kontrol ≥ %30` | `1/ay`; Köprü vars. KAPALI |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_turkish.jpg" alt="Yapılar sayfası" caption="Yapılar sayfası" />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Yapı Koşulları, Sıralama Formülü ve Ek İnşaat](/tr/reference/conditions-and-formulas#buildings) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v5)](/tr/reference/api-and-compatibility)
:::

## 3. Yapıları genişletme

### Adaylar

kârlı, işçileri tam, maksimum seviyesinin altında, inşaatı sürmeyen ve üç aylık kâr kaydı olan üretim yapılarınız. Oyunun otomatik genişletme işareti, sonraki paragraftaki “İşaretliler” dışında burada hiçbir şeyi değiştirmez.

### Yalnızca işaretlenenler

“Neler inşa edilir” ayarı “İşaretliler” iken (“Yapılar” sayfası, “İnşaat koşulları”; başta “Tümü”) mod yalnızca oyunda otomatik genişletmeye ayarladığınız yapıları ve K.T.O.'ları, tutulacak altın, işçiler ve ayın bütçesi dâhilinde başlatır. Kâr aranmaz; geri dönüş ve pazar başına başlangıç sayısı denetlenmez. İşaretler yalnızca “İşaretliler” seçiliyken yapılan değerlendirmelerde okunur ve inşaat bir sonraki değerlendirmeden itibaren başlar. Başka hiçbir şey inşa edilmez: işaretsiz genişletme veya yeni yapı, kontrol, pazar, yol, şehirleştirme, yükseltme, kanal ve iskele, kamu yapısı veya yıkım yok. 7. bölümdeki hesaplar biriktirmez, tuttukları yeniden serbest kalır. “K.T.O. genişletme” kapalı olsa da işaretli K.T.O.'ları mod inşa eder; öncelikli il kırsal ise kasaba olmayı beklemez. Üretim yöntemleri, ticaret, gümrük, siparişler, kapatma ve yeniden açma, Hazine adımları ve otomatik Kent Hakları ayarlandığı gibi çalışır. Oyun kendi otomatik genişletmesinin kapalı olduğu uyarısını verebilir: kapalı bırakın. “Tümü”ne dönmek her adımı kendi ayarına döndürür ve işaretlerin artık bir anlamı kalmaz.

### Değer

*(aylık beklenen kazanç)*

yapının kârı. Kâr son üç ayda düştüyse değer bu düşüş kadar azaltılır.

<strong>Yalnızca bunların hepsi sağlanırsa 1 seviye başlatılır</strong>:

- Oyun inşaata izin verir (maksimum seviye, Hazine ve oyunun diğer denetimleri). O türün ildeki maksimum seviyesinde, inşa halindekiler dâhil, boş yer vardır.
- “Yapı seviyesi sınırına uy” (varsayılan kapalı): inşa halindekiler dâhil, ilin sınırını aşacak yeni seviye eklenmez. Mevcut fazlalıklar kaldırılmaz; seviyenin yerini alan yükseltmeler ve yapı dışı yatırımlar eskisi gibi sürer.
- Geri dönüş: “En uzun geri dönüş (ay)” boyunca toplanan değer fiyata ulaşır. Değer kârın tamamıdır; “Hazine dışındaki Kâr'ın değeri” ile indirilmez. Ayarlanan süre temel süredir; otomatik uzatma 7. bölümde açıklanır.
- Girdiler: yapının en az bir üretim yöntemi için bütün girdiler pazarda yeterlidir ve aynı pazarda o türden çalışan yapılarınızın hiçbiri girdi eksikliği yüzünden kârsız kalmamıştır. “İşaretliler” seçiliyken başlatılan yapılarda bu denetlenmez.
- Yapım malzemeleri: yapı yalnızca bir malzeme pazarda eksikse ve stoku okunamadıysa bekler. Stok okunabildiyse inşaat başlar (inşaat stoktan kullanır).
- İşçiler: ilin işsizleri ile “Terfi için tanınan ay” içinde terfi edenler yeni seviyeyi doldurur.
- Bütçe: fiyat, tutulacak altının üstüne ve bu ayın bütçesinin kalanına (7. bölüm) sığar.
- Sayı: pazar başına ayarlanan başlangıç sayısına kadar, il başına 1 inşaat ve toplamda ayda en fazla 50 başlangıç.
- Yer: il hâlâ sizindir ve savaşta cephede (7. bölüm) değildir.

### Sıra

geçen adaylar, fiyatın her 1 Düka'sı başına değerin şunlarla çarpımı sırasıyla başlatılır:

- Hazine'ye ulaşan kısım: sıra × (Hazine'ye ulaşan pay + kalan pay × “Hazine dışındaki Kâr'ın değeri”). Hazine'ye ulaşan kısım = kâr × kontrol × ilin oranı.
- Kontrol: sıra × kontrol, “Kontrolün değeri” ile ağırlıklı.
- Eksiklik: sıra × (1 + “Eksikliği gidermenin değeri” × yapının ürettiği malın eksiklik payı).
- İstihdam: sıra × (1 + “İstihdamın değeri” × orada çalışabilecek işsizlerin payı; bu ayın adayları arasındaki en yüksek tam sayılır).
- “Malzeme ve stok dengesi” (varsayılan kapalı): baskı altındaki inşaat malzemelerini sağlayan kârlı projeleri öne alır; zaten stoğu fazla olan malların ve pahalı, kıt girdi isteyen yapıların sırasını düşürür. Geri dönüş, işçi ve bütçe denetimleri değişmez.
- Öncelikli il (bölüm 10): sıra × 1,5.
- Savaştayken veya “Savaş hazırlığı” açıkken: birimlerinizin kullandığı ve pazarda eksik olan malları üreten yapılar için sıra × 1,5.
- Aynı pazarda zaten sırada olan projeler benzerlerinin sırasını düşürür (asla %40'ın altına değil) ve kıt işçileri alacak yapıların sırası düşer. Denetimler değişmez.
- “Önce” olarak ayarlanan türler diğerlerinden önce gelir. “Hariç” olarak ayarlanan türler ve tek tek hariç tutulan yapılar aday olmaz.

## 4. Yeni yapılar

### Kanıtlanmış türler

*(“Yeni yapılar”, varsayılan açık)*

bir pazarda kârlı, işçileri tam ve üç aylık kaydı olan bir yapı, türünün o pazarda kazandırdığının kanıtı sayılır, genişletilemediğinde de (maksimum seviyedeyken ya da genişletme türü veya o yapı için kapalıyken). Aynı tür, aynı pazarda işçisi olan en fazla üç başka ilinizde aday olur. Değeri o yapının 1 seviye başına gerçek kârıdır, en fazla oyunun yeni ilde beklediği kadar; denetimler ve sıra genişletmeyle aynıdır. “Kontrolün değeri” %0 değilken önce kontrolü yüksek iller aranır.

### İlk yapı

*(“Bir pazardaki ilk yapı”, varsayılan açık)*

bir pazarda kanıtlanmış bir tür, o türden yapınızın olmadığı başka bir pazarda ilk yapı olarak aday olur (başka ülkelerin yapıları olabilir). Yalnızca kanıtlayan yapının üretim yöntemiyle o pazarda çıktısı eksik ve girdileri yeterliyse. Tür başına 1 yer, ayda en fazla 3. Değer, kanıtlayan yapının 1 seviye başına kârının yarısıdır (en fazla oyunun yeni ilde beklediği kadar); denetimler genişletmeyle aynıdır. O pazarda, bu yapının tamamlanmasının üzerinden 3 ay geçene kadar aynı türden bir sonraki ilk yapı inşa edilmez; diğer türler beklemez.

## 8. Ek inşaat adımları (varsayılan olarak açık; K.T.O. güçlendirme yapıları, köprüler ve kamu yapılarına izin hariç)

- <strong>K.T.O. genişletme</strong> (açık; “Neler genişletilir”: “Yalnızca girdi” veya “Büyüme ve gıda”): Yalnızca girdi, yapılarınızın pazarda eksikliğini çektiği girdiyi üreten K.T.O.'larınızı, dolu oldukları ve işsiz köylülerin bulunduğu yerlerde genişletir. Büyüme ve gıda ayrıca kârlı K.T.O.'ları ve gıda eksikliklerini de değerlendirir. Uygun genişletmeler yapılarla aynı aylık bütçe, işçi ve inşaat yuvaları için yarışır. Hazine'ye ulaşan kısım oyunun gösterdiği seviye başına gelirdir; kârın geri kalanı sırada “Hazine dışındaki Kâr'ın değeri” ile sayılır; geri dönüş kârın tamamıyla değerlendirilir. Kapalıyken mod hiçbir K.T.O. başlatmaz ve oyunun iki K.T.O. otomasyonu ayarını sizin bıraktığınız gibi tutar; bunlar açıksa K.T.O.'ları oyun genişletir. “Neler inşa edilir” ayarı “İşaretliler” iken bölüm 3'e bakın.
- <strong>K.T.O. güçlendirme yapıları</strong> (kapalı): kereste imalathaneleri gibi özel yatırımlar; K.T.O.'nun gerçek üretimi, tam işçi, bakım, arz ve inşaat gecikmesine göre değerlendirilir. Diğer yapılarla aynı bütçe ve sıra; “K.T.O. genişletme”den bağımsızdır.
- <strong>Yollar</strong>: ayda bir yol; modun başlattığı bir yol inşa halindeyken başlatılmaz. Pazar erişimi %75'in altında olan, yapılarınızdan gelen kârı 0,5 veya üzeri olan ve pazar erişimi daha yüksek komşu bir ilinizin bulunduğu yerler adaydır (boğazın öte yakası asla sayılmaz). Yolla o komşuya bağlanınca düşük taraftaki Yakınlığın ne kadar iyileştiği (yüksek taraf − 16 − düşük taraf; tepe, sulak alan, yayla ve dağlık arazide 16'dan fazlası düşülür; 1'in altındaysa inşa edilmez) × düşük tarafın Vergi Tabanı ÷ mesafe ile sıralanır. Yalnızca beklenen fiyatı “Kontrol yatırımları: geri dönüş (yıl)” içinde geri dönen bir yol inşa edilir ve onun için biriktirilir; hesap mübaşirlerdeki gibidir (5. bölüm). Pazarında kereste, tuğla veya kum eksikken yol bekler; çelik yoksa ya da eksikse demir yolu yerine bir alt yol türü inşa edilir. Para yol hesabından (7. bölüm) ödenir ve tahmin fiilen ödenen tutarla düzeltilir. Hesap yokken yalnızca tutulacak altının üstünde 100 Düka veya fazlası varken.
- <strong>Yükseltmeler</strong>: ayda bir yükseltme, sonraki türe, önce en yüksek seviye; fiyat tutulacak altının üstüne, inşaat bütçesi payına ve ayın kalan bütçesine sığarsa ve sonraki türün malzemeleri eksik değilse. Kârla değerlendirilmez. “Hariç” olarak ayarlanan türler yükseltilmez. Savunma Yapıları (Şarampol'dan Kale'ye ve sonrası) yalnızca “Savaş hazırlığı” açıkken yükseltilir: kâr getirmez ve bakım masrafı vardır.
- <strong>Kamu yapıları</strong> (kârı olmayan yapılar): yalnızca “Türe göre” altında “İzinli” veya “Öncelik” olarak ayarlanan türler, oyunun izin verdiği yerde yeni veya genişletme olarak, “Aylık sınır”a (1; 0–10) kadar. “Öncelik” türleri kârlı yapılardan önce ele alınır; “İzinli” türler kalan parayı kullanır. Genel inşaat sınırını ve bütçeyi paylaşırlar; aylık bakiye eksideyken veya borç varken hiçbiri başlatılmaz. Başlatılan kamu yapılarının bakımı, tamamlanana kadar aylık fazladan önceden düşülür. “İzinli” veya “Öncelik” olarak ayarlanan Konsey Salonları kontrol yatırımı olarak değerlendirilir (bölüm 5) ve bu sınıra sayılır. Kâra göre değerlendirilmez.
- <strong>Manastırlar</strong>: Ortodoks Manastırı ve Miafizitizm Manastırı (bedeli altın değil Dinî Nüfuz) aynı anda bir tane inşa eder. Yalnızca bedel artı “Saklanacak Dinî Nüfuz” kadar Dinî Nüfuz varken. “Kamu yapıları”nın “Aylık sınır”ına sayılır.
- <strong>Kasaba ve şehre yükseltme</strong>: aynı anda bir il, bir derece (kırsal yerleşim yeri → kasaba → şehir; pazar merkezindeki şehir olarak başkent → megapol). Pazar erişimi, yakınlık, nehir, doğal liman, düzlük ve şehir olabilecek kasaba için puan; kaybedilen K.T.O. kârı aleyhe sayılır. Vilayetin yiyeceği puana katılır; pazarın yiyeceği açığa düşecekse asla şehirleştirmez. Yeni kasaba yalnızca hiçbir kasabanızın nüfusu 30 binin altında değilken ve vilayetinde beş il başına birden az kasaba veya şehir varken kurulur (yukarı yuvarlanır; illerinin ortalama nüfusu 40 bin veya üzerindeyse iki katı, 10 binin altındaysa hiç). Kasaba 30 bin nüfusta şehir, şehir 400 bin nüfusta megapol olur. Altın, gümüş, demir, kereste, yün, baharat veya cıva olan iller, dağlık ve kontrolü düşük iller, nehir kenarındaki yiyecek K.T.O.'ları ve (öncelikli il dışında) Mübaşiri ya da kasaba olunca kaybedilecek kârlı bir yapısı olan kırsal yerleşim yerleri şehirleştirilmez. Para şehirleşme hesabından (7. bölüm) ödenir. Ayrıca tutulacak altın ve hesaplar dışındaki Hazine ile şehirleşme hesabının toplamı, o derece için son 10 yılda ödeme yapılmadıysa kasaba için 1.200, şehir için 4.400, megapol için 16.000 (son maliyetin iki katı daha fazlaysa o), yapıldıysa son maliyetin 1,5 katı olana kadar başlanmaz (eksik kalan hesapta biriktirilir); böylece hesabı aşan bir maliyet tutulacak altını harcamaz.
- <strong>Kanallar ve iskeleler</strong>: ayda bir: Gelişimi 20 veya üzeri olan, nehir, göl ya da deniz kıyısındaki şehirde kanal havuzu, kıyıdaki kasabada iskele; önce başkente en yakın ve pazar erişimi en iyi olanlar (iskelelerde liman niteliğine de bakılır). Yalnızca ilin kontrolü %30 veya üzeriyse ve fiyat inşaat bütçesi payına sığıyorsa. Köprüler varsayılan olarak kapalıdır; “Köprüler” açılırsa (“Yapılar” sayfası, “Kanallar ve iskeleler”) nehir üzerinde yolu olan illerde onlar da inşa edilir.
