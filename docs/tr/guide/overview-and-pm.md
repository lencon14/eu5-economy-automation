# Ekonomi Otomatikleştirme: spesifikasyon

<div class="ea-glance"><span class="ea-badge is-on">Üretim yöntemleri: AÇIK</span><span class="ea-badge is-cadence">Haftalık yöntem kontrolü</span><span class="ea-badge is-cadence">Günlük inceleme (1–20. günler)</span><span class="ea-badge is-cadence">Aylık tam inceleme</span></div>

<FlowChart kind="loop" />

### Bir Bakışta: Çalışma Sıklığı ve Üretim Yöntemleri

| Sistem / Kural | Sıklık / Eşik | Notlar |
| --- | --- | --- |
| **Aylık tam inceleme** | Her ayın 1'i | Tüm açık modülleri çalıştırır; ilgili oyun otomasyonlarını kapatır |
| **Günlük ek inceleme** | 1–20. günler (`bp_api_cadence_mode = 1`) | Yalnızca olağan kârlı yapılar; `hazine > tut + tipik maliyet` gerekir |
| **Üretim yöntemi taraması** | 7 günde bir + açılışta | Yuva yuva; borçta ve savaşta da çalışır |
| **Yöntem geçiş eşiği** | `> max(0,02, %10 × max(|en_iyi|, |mevcut|))` | Kârı `0` olan yapılar ve kilitli yöntemler dahil |
| **Girdi kıtlığı eşiği** | Eksiklik `> %5` VE stok `< 12 ay` | Duran yapılar tükenmemiş eksik girdilere geçebilir |
| **6 tablolu hız sınırı** | Son 6 aylık tablodan herhangi birinde eksik | İlk aralıkta en fazla 1 geçiş, sonra fazla arza göre sınır |

<FlowChart kind="pm" />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Çalışma Sıklığı ve Üretim Yöntemleri](/tr/reference/conditions-and-formulas#cadence) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v5)](/tr/reference/api-and-compatibility)
:::

Modun neye ve ne zaman baktığı, nasıl karar verdiği ve ne yaptığı. Ayarlar penceresindeki her ögenin anlamı ve değiştirince neyin değiştiği.

## 1. Ne zaman çalışır ve ne yapar

- Yalnızca ayarlar penceresinde “Otomatik inşa et ve geliştir” açıkken çalışır: ayda bir tam değerlendirme ve varsayılan olarak aylar arasında yapı değerlendirmeleri (sonraki madde). Kapalıyken mod hiçbir şey başlatmaz; yalnızca aldıklarını geri vermeyi tamamlar (bölüm 12).
- “İnşaat değerlendirmesi” aylar arasına ek değerlendirmeler ekler; varsayılan Günlük (Aylık: yok; Tamamlandığında: bir inşaat bittikten sonra; Günlük: önceki okuma bittiği her an). Bu ek değerlendirmeler yalnızca olağan kârlı yapıları, ayın 20'sine kadar, aynı aylık bütçe ve sınırlar içinde yeniden ele alır. Bu da yalnızca Hazine tutulacak altın artı tipik bir inşaat maliyetinin üstündeyken ve aylık bütçenin kalanı en az tipik bir inşaat maliyeti kadarken olur. K.T.O.'lar ve uzun vadeli projeler aylık kalır; üretim yöntemleri her hafta değerlendirilir (bölüm 2). Sonraki aydan itibaren geçerlidir.
- Her aylık değerlendirmede oyunun “Yapılar” ve “Yapıları Otomatik Olarak Genişlet” otomasyonlarını kapatır. “K.T.O. genişletme” açıkken “K.T.O” ve “K.T.O.'yu Otomatik Olarak Genişlet” otomasyonlarını, modun kendi üretim yöntemleri açıkken “Üretim Yöntemleri” otomasyonunu, 9., 15. ve 16. bölümlerdeki adımlar açıkken de sırasıyla “Yapıları Açıp Kapat”, “Yapılara Ödenek Ver”, “Bakiye” (ve otomatik para basımını ve zümre başına vergi oranlarının otomatik ayarını), “Kredi Yönetimi”, “Gümrük Vergileri”, “Kabine” (ve “Boş koltukların doldurulması” açıkken “Kabine Üyeleri”) ve “Donanma yapımı” otomasyonlarını da kapatır (yeniden açarsanız sonraki ay yine kapatır). Bir ayarı değiştirmek bunu hemen uygular: mod şimdi neyi yürütüyorsa o kapatılır, artık yürütmediği şey ise yalnızca modun kendisi kapatmışsa yeniden açılır. “Neler inşa edilir” ayarı “İşaretliler” iken, “K.T.O. genişletme” nasıl ayarlanmış olursa olsun “K.T.O.'yu Otomatik Olarak Genişlet” ve “K.T.O” otomasyonlarını kapatır.
- Açık adımları yürütür: üretim yöntemleri, genişletme ve yeni yapılar, kontrole yatırım, yeni pazarlar, pazar taşıma ve açtığınız ek adımlar (bir pazardaki ilk yapı, K.T.O.'lar, K.T.O. güçlendirme yapıları, yollar, yükseltmeler, kamu yapıları, manastırlar, şehirleşme, kanal ve iskeleler, gümrük vergileri, ticaret siparişleri, pazarlarınızın ticareti, kapatma ve yeniden açma, ödenekler, yıkım, maliye, kredi, kabine, Denizlerdeki Varlık, Kent Hakları).
- Her şey oyunun kendi inşaatıyla yapılır; fiyat, süre ve yapım malzemeleri oyunun kurallarına uyar.
- Borç varken ve savaş sırasında yeni inşaatlar 7. bölümdeki kurallarla kısıtlanır. Üretim yöntemleri yine değiştirilir.

## 2. Üretim yöntemleri

- Çalışan her yapınız için mevcut her yöntemin kârı oyunun kendi işleviyle okunur.
- Her hafta, en kârlı yöntem şu ankinden iki kârdan büyüğünün %10'undan (en az 0,02) fazla kazandırıyorsa yapı o yönteme geçer. Tür veya pazar başına aylık sınır yoktur. Şu anki yöntemle kârı 0 olan yapılar da incelenir; kazandıran bir yöntem varsa ona geçer.
- İki veya daha fazla yöntem yuvası olan yapılar yuva yuva incelenir; bir geçiş yalnızca o yuvayı değiştirir. Yöntemi oyunda kilitlenen yapılar da değiştirilir; bir türü “Türe göre” altındaki “Yöntem” ile, bir ili “Hariç tutulan iller” ile dışarıda bırakın. Başka ülkelerin toprağındaki yapılarınız da değiştirilir; onlar yalnızca türe göre hariç tutulabilir.
- Girdi beklemesi: pazarda eksik olan (eksiklik %5'in üstünde ve pazar stoku 12 aylıktan az) ve şu anki yöntemin kullanmadığı bir girdiyi kullanan yöntem atlanır, kalan yöntemlerin en iyisi seçilir. Girdi eksikliğinden duran ve daha iyi bir yöntemi olmayan yapılar, yalnızca onlar, girdisi eksik ama tükenmemiş bir yönteme de geçebilir. O pazarın eksiklik tablosu henüz yokken (yüklemeden hemen sonra) geçişler bekler. Tablo ayda bir oluşturulur.
- Geçiş hızı: son 6 tabloda eksik olan bir girdiye geçen yapılar, pazar ve mal başına, iki tablo arasında önce 1 tane, sonra fazla arzın karşılayabileceği sayıya kadar sınırlanır. Böylece çok sayıda yapı aynı anda aynı girdiye geçip yeni bir eksiklik yaratmaz.

## 14. Yapmadıkları

::: info
- Yapıları kaldırmak (yıkmak); “Sığmayan seviyelerin yıkımı” açıkken hariç (bölüm 9).
- Sizin oluşturduğunuz devriyelerin alanlarını değiştirmek veya devretmediğiniz filolara komuta etmek (bölüm 16).
- Ticaret Kapasitenizin olmadığı pazarlarda ticaret (9. bölüm; Ticaret Siparişleri yalnızca inşaat malzemesi ithal eder, seçerseniz ihracat da yapar).
- İsyanları yatıştırma (memnuniyet, bütünleşme, din değişimi); seçtiğiniz kabine görevleri hariç (bölüm 15).
:::
