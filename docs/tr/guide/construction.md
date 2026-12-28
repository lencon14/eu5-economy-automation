---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Spesifikasyon"
chapterCode: "03"
chapterLead: "Bütçe içinde büyütme, yeni yapı, K.T.O., yol, yükseltme, şehirleşme, kanal ve iskele."
glanceKey: "construction"
---

# Yapılar, Yeni İnşa ve K.T.O.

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

<ZoomShot src="/screenshots/rgo_turkish.jpg" alt="K.T.O." caption="K.T.O." />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Yapı Koşulları, Sıralama Formülü ve Ek İnşaat](/tr/reference/conditions-and-formulas#buildings) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v6)](/tr/reference/api-and-compatibility)
:::

## 3. Yapıları genişletme

### Adaylar

kârlı, işçileri tam, maksimum seviyesinin altında, inşaatı sürmeyen ve üç aylık kâr kaydı olan üretim yapılarınız. Oyunun otomatik genişletme işareti, sonraki paragraftaki “İşaretliler” dışında burada hiçbir şeyi değiştirmez.

### Yalnızca işaretlenenler

“Neler inşa edilir” ayarı “İşaretliler” iken (“Yapılar” sayfası, “İnşaat koşulları”; başta “Tümü”) mod yalnızca oyunda otomatik genişletmeye ayarladığınız yapıları ve K.T.O.'ları, tutulacak altın, işçiler ve ayın bütçesi dâhilinde başlatır. Kâr aranmaz; geri dönüş ve pazar başına başlangıç sayısı denetlenmez. İşaretler yalnızca “İşaretliler” seçiliyken yapılan değerlendirmelerde okunur ve inşaat bir sonraki değerlendirmeden itibaren başlar. Başka hiçbir şey inşa edilmez: işaretsiz genişletme veya yeni yapı, kontrol, pazar, yol, şehirleştirme, yükseltme, kanal ve iskele, kamu yapısı veya yıkım yok. 7. bölümde saray hesabı dışındaki hesaplar biriktirmeyi durdurur ve bakiyelerini serbest bırakır. “K.T.O. genişletme” kapalı olsa da işaretli K.T.O.'ları mod inşa eder; öncelikli il kırsal ise kasaba olmayı beklemez. Üretim yöntemleri, ticaret, gümrük, siparişler, kapatma ve yeniden açma, Hazine adımları ve otomatik Kent Hakları ayarlandığı gibi çalışır. Oyun kendi otomatik genişletmesinin kapalı olduğu uyarısını verebilir: kapalı bırakın. “Tümü”ne dönmek her adımı kendi ayarına döndürür ve işaretlerin artık bir anlamı kalmaz.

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
- <strong>Yollar · Standart</strong>: aynı anda bir yol; modun başlattığı bir yol inşa halindeyken sıradaki seçilir ve onun için biriktirilir. Pazar erişimi %75'in altında olan, yapılarınızdan gelen kârı 0,5 veya üzeri olan ve pazar erişimi daha yüksek komşu bir ilinizin bulunduğu yerler adaydır (boğazın öte yakası asla sayılmaz). Yolla o komşuya bağlanınca düşük taraftaki Yakınlığın ne kadar iyileştiği (mevcut arazi, yol türü ve yayılma hızıyla, en az 1 artış) × düşük tarafın Vergi Tabanı ÷ mesafe ile sıralanır. Yalnızca beklenen fiyatı “Kontrol yatırımları: geri dönüş (yıl)” içinde geri dönen bir yol inşa edilir ve onun için biriktirilir; hesap mübaşirlerdeki gibidir (5. bölüm). Pazarında kereste, tuğla veya kum eksikken yol bekler; çelik yoksa ya da eksikse demir yolu yerine bir alt yol türü inşa edilir. Para yol hesabından (7. bölüm) ödenir ve tahmin fiilen ödenen tutarla düzeltilir. Hesap yokken yalnızca tutulacak altının üstünde 100 Düka veya fazlası varken. <strong>En İyi Güzergâhlar</strong> Başkentten, valilerden ve diğer kaynaklardan en iyi Yakınlığı ve pazar merkezlerinden en iyi Pazar Erişimini veren güzergâhlardaki tüm yolları, maliyetine değmese de inşa eder. <strong>Tüm Ağ</strong> Önce “En İyi Güzergâhlar” döşenir, sonra kalan tüm komşu illeriniz arasına da yol yapılır. Son iki mod geri ödeme şartı aramaz. Aylık sınır 1–50 kesimdir, başlangıçta 5. Eski yolların değiştirilmesi kapatılabilir.
- <strong>Yükseltmeler</strong>: ayda bir yükseltme, sonraki türe, önce en yüksek seviye; fiyat tutulacak altının üstüne, inşaat bütçesi payına ve ayın kalan bütçesine sığarsa ve sonraki türün malzemeleri eksik değilse. Kârla değerlendirilmez. “Hariç” olarak ayarlanan türler yükseltilmez. Savunma Yapıları (Şarampol'dan Kale'ye ve sonrası) yalnızca “Savaş hazırlığı” açıkken yükseltilir: kâr getirmez ve bakım masrafı vardır.
- <strong>Kamu yapıları</strong> İzinli ve öncelikli türler, kontrol hesabından ödenen konseylerle birlikte ayda 0–10 başlangıç sınırını paylaşır (ilk değer 1). Öncelikliler kârlı yapılardan önce gelir, diğerleri kalanı kullanır. Eğitim, gıda, sağlık ve inanç hesapları sınır 0 olsa bile kendi türlerini ayrı izin almadan inşa edebilir. Hariç tutma bunları da engeller. Toplam sınır, iş gücü ve para ortaktır. Süren inşaatların bakımı hesaba katılır. <strong>İnsan gücü için inşa et</strong> (başlangıçta kapalı) Otomatik mod düzenli asker yokken bile vergi tabanını ve tahmini insan gücü kullanımını dikkate alır. 1× oyunun ölçütüdür, 0× yalnızca mevcut orduyu destekler. Sabit asker sayısı bu hesabın yerini alır. İki aylık açıkta işçi, mal, maliyet, istisna ve sınırlar kontrol edilir. Asker alımı oyuncuya aittir.
- <strong>Manastırlar</strong>: Ortodoks Manastırı ve Miafizitizm Manastırı (bedeli altın değil Dinî Nüfuz) aynı anda bir tane inşa eder. Yalnızca bedel artı “Saklanacak Dinî Nüfuz” kadar Dinî Nüfuz varken. “Kamu yapıları”nın “Aylık sınır”ına sayılır.
- <strong>Kasaba ve şehre yükseltme</strong>: bir ili bir derece yükseltir (kırsal yerleşim yeri → kasaba → şehir; pazar merkezindeki şehir olarak başkent → megapol). Ayda en fazla biri başlar; aynı anda bir tane, sahip olduğunuz her 100 il için bir tane daha (en fazla dört) ve her vilayette bir tane sürebilir. Kasaba 30 bin nüfusta şehir, şehir 400 bin nüfusta megapol olur; ama megapol ancak hiçbir kasaba şehir olamadığında ya da bir yıl boyunca hiçbiri başlayamadığında kurulur. Kasabaların sırası: ilin alabileceği yapı seviyesi sayısı (nüfus, gelişim, pazar erişimi), eksi ayda kaybedilen altın (kasabaya sığmayan K.T.O. seviyeleri ve yalnızca kırsal yapılar; 1 düka 1 seviye sayılır), artı nehir ve doğal liman; vilayeti sonra yiyecek sıkıntısı çekecek iller ötekilerden sonra gelir. Şehirlerin sırası: pazar erişimi; %65'in altındaki iller ötekilerden sonra. Bir vilayette her beş il için en fazla bir kasaba veya şehir olur (yukarı yuvarlanır; illerinin ortalama nüfusu 40 bin veya üzerindeyse iki katı, 10 binin altındaysa hiç). Pazarın yiyeceği, son 12 ayın ortalamasına göre kaybı karşılamalı, stoku da 24 ay yetmelidir. Pazarında yeterli cam, tuğla ve kereste olan iller önce gelir; sonra en az yarısı olanlar, sonra kalanlar. Bunların yetmediği bir pazarda aynı anda yalnızca bir yükseltme sürer. 6 aydır duran ya da süresinin iki katını aşan bir yükseltme artık sürenlerden sayılmaz. Öncelikli il dışında şunlar kırsal kalır: altın, gümüş, at veya demir olan yerleşimler; Mübaşiri olanlar; kasaba olunca bir yapı seviyesinden azına yer olacak olanlar; en az getirdiği kadar kaybedecek olanlar; ve ham maddesi pazarda eksik olan ya da kasaba olunca eksik kalacak olanlar (yalnızca inşaatların, yapıların, yolların veya birliklerin kullandığı mallar; 12 ay yetecek stok yeterlidir). “Şehirleşme” sayfası her yer için neyi beklediğini veya neden kaldığını söyler. Sırası yaklaşan il o zamana kadar yeni yapı almaz (en fazla 24 ay). Öncelikli il hepsinden önce gelir ve sınırı bir aşabilir. Para kasabaların ve şehirlerin ayrı hesaplarından (7. bölüm) ödenir; tek yer kaldıysa sonuncuyu başlatmamış olan hesap onu alır. Kasaba için 700, şehir için 2.500, megapol için 8.800 ya da o derecenin son maliyetinin 1,1 katı birikince başlar; oyunun dereceye daha düşük bir fiyata zaten izin verdiği yerde daha azıyla. Ayrıca tutulacak altın ve öteki hesaplar dışındaki Hazine 1.200, 4.400 veya 16.000 (ya da son maliyetin 1,1 katı; eksik kalan hesapta biriktirilir) olmalıdır; böylece hesabı aşan bir maliyet tutulacak altını harcamaz.
- <strong>Kanallar ve iskeleler</strong>: ayda bir: Gelişimi 20 veya üzeri olan, nehir, göl ya da deniz kıyısındaki şehirde kanal havuzu, kıyıdaki kasabada iskele; önce başkente en yakın ve pazar erişimi en iyi olanlar (iskelelerde liman niteliğine de bakılır). Yalnızca ilin kontrolü %30 veya üzeriyse ve fiyat inşaat bütçesi payına sığıyorsa. Köprüler varsayılan olarak kapalıdır; “Köprüler” açılırsa (“Yapılar” sayfası, “Kanallar ve iskeleler”) nehir üzerinde yolu olan illerde onlar da inşa edilir. Bu, temel sıralamadır. Beklenen iş gücüyle yolları iyileştirerek vergi tabanını inşaat ve bakım masrafını karşılayacak kadar artıran projelere öncelik verilir. İşçi bulunamayacaksa iş gücü olan başka bir yer öne geçer. Senin belirlediğin öncelikli yerler korunur.
