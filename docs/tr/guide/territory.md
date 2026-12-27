# Kontrol, Pazarlar, Bölgeler ve Haklar

<div class="ea-glance"><span class="ea-badge is-on">Mübaşirler: AÇIK</span><span class="ea-badge is-manual">Valiler: Yalnızca elle</span><span class="ea-badge is-off">Pazarlar: KAPALI</span><span class="ea-badge is-on">Kent Hakları: AÇIK</span><span class="ea-badge is-off">Pazar hakları: KAPALI</span></div>

<FlowChartOps kind="markets" />

### Bir Bakışta: Kontrol, Pazarlar, Öncelikli İller ve Kent Hakları

| Özellik | Varsayılan | Ana Koşullar | Sınır / Bekleme |
| --- | --- | --- | --- |
| **Mübaşirler (Kontrol)** | AÇIK | `ΔVergiTabanı − Bakım`, bakım `≤ %50` fazla, dönüş `≤ 20y` | Ayda en fazla `1` |
| **Yerel / Donanma Valisi** | **Elle** | Mod asla inşa etmez; mevcutlar hesaba girer | Oyuncu seçer |
| **Yeni pazarlar** | KAPALI (3'lü) | `PE < %50`, 8 yer, `≥ 6` il, birikimde `0,5×` dönüş | `1/yıl`, `5y` yer, isyan engeli |
| **Pazar taşıma** | KAPALI (3'lü) | `800 × (1 + enfl.)`, başkent hariç, `≥ 6` il kalır | `5y` kilit, `1y` genel |
| **Öncelikli / Geliştirilecek** | Yok | `× 1,5` sıra; kırsal öncelikli il kasaba olmayı bekler | Ayda `1` yuva (yeni/knt/kamu) |
| **Kent Hakları** | AÇIK (Pzr KAPALI) | Sanayi hakları, `SN ≥ 95`, başkent yedeğini korur | Yılda en fazla `1` |

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Kontrol, Pazarlar, Taşıma ve Kent Hakları](/tr/reference/conditions-and-formulas#territory) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v5)](/tr/reference/api-and-compatibility)
:::

## 5. Kontrole yatırım

- Mübaşir (kırsal bir ilde Maksimum Kontrolü yükseltir) inşa eder; “Türe göre” altında “Hariç” olarak ayarlanmışsa inşa edilmez. Mod, Yerel Vali ve Donanma Valisi yapılarını asla inşa etmez; önceki bir sürümün onları inşa etmeye ayarlandığı kayıtlarda da: Nereye kurulacakları tüm ülkeyi ilgilendiren bir karardır; buna siz karar verir ve siz inşa edersiniz. Kurulu valiler kontrol, yol ve pazar hesaplarına girer.
- Değer = artan kontrolün eklediği vergi tabanı − bakım. Ülkeye ulaşmayan kısım, sırada “Hazine dışındaki Kâr'ın değeri” ile sayılır; geri dönüş ise değerin tamamıyla değerlendirilir. Bakım ayrıca aylık fazlanın yarısına sığmalıdır. Ayda en fazla bir.
- Paraya en son bakılır: yalnızca parası yetmeyen yapılar arasında fiyat başına değeri en yüksek olan kontrol hesabının (7. bölüm) hedefi olur ve onun için para biriktirilir. Hesap varken yalnızca o hesabın parası kullanılır; hesap yokken (“Kâr dışı yatırım payları” altındaki “Temel” 0) tutulacak altının üstündeki Hazine'nin en fazla yarısı kullanılır.
- Yalnızca fiyatın “Kontrol yatırımları: geri dönüş (yıl)” içinde geri döndüğü yerlerde inşa edilir. Ayarlanan süre temel süredir; otomatik uzatma 7. bölümde açıklanır.

## 6. Yeni pazarlar ve pazar taşıma (varsayılan olarak kapalı)

- Adaylar: kasabalarınız, şehirleriniz ve pazar erişimi %25'in altındaki iller. Mevcut pazarın sahibiyle Pazar Nüfuzu üzerine antlaşmanız olan yerler hariç (oyunun eylemiyle aynı).
- Yeni pazar, hiçbir pazarın iyi ulaşmadığı illeriniz içindir (pazar erişimi %50'nin altında). Bu bölgelere sırayla, her birine birkaç ay bakılır: en fazla sekiz olası yer; her birinden pazar erişimi, taşımada olduğu gibi adım adım hesaplanır. Bir yerin değeri = bu illerin vergi tabanı × kontrol × pazar erişimi kazancı eksi illerinizin tüm kaybı; zaten iyi ulaşılan illerin kazancı sayılmaz ve “Önce geliştirilecek” seçimi hesaba girmez. Kazanç olası tahmin hatasından büyük olmalı ve pazara en az altı il girmelidir.
- Tahmini maliyet: (250 + 5 × ülkenin aylık geliri) × (1 + enflasyon) × pazar erişimi (en az %10). Oyunun gerçek fiyatı ödenir.
- Ek gelir bedeli “Kontrol yatırımları: geri dönüş (yıl)” süresinin yarısı içinde geri getiriyorsa (altın zaten varsa sürenin tamamı içinde) bölgenin en iyi yerinde inşa edilir. Yılda en fazla bir, aynı anda bir. Para pazar hesabından (7. bölüm) ödenir. Biri için birikim yapılırken öteki bölgeler bekler. “Yeni pazarlar” açıklamasının altında her bölge için pazarın nerede kurulacağını ya da neden henüz kurulmadığını görürsünüz.
- Bir pazarın inşaatına ödeme yapıldıktan sonra aynı ülke genellikle aynı ilde tekrar denemeden önce 5 yıl bekler. Pazar erişimi %25 veya üzerindeyken %25'in altına düşerse tekrar değerlendirilebilir; başka ülkeler bu kısıtlamadan etkilenmez.
- İlerlemesi %50'yi geçmiş bir isyanın destekçilerinin halkın %10'u veya fazlası olduğu yerlerde ve savaşta cephedeki yerlerde inşa edilmez: kontrolü düşük bir yerde pazar, ülkenin toplayamadığı vergiyi artırır ve bu da isyanı hızlandırır.
- <strong>Pazar taşıma</strong> (kapalı; ayrı bir anahtar): bir pazarın merkezini, o pazarda pazar erişiminin ülkenize en çok kazandırdığı kasabaya (ya da daha büyüğüne) taşır: tüm illerinizdeki vergi tabanı × kontrol × pazar erişimi toplamı; pazarın komşularından alacağı ve onlara vereceği iller de sayılır. Mod pazarlarınıza sırayla, her birine iki ila dört ay bakar ve pazar erişimini adım adım hesaplar (arazi, yollar, nehirler, kıyılar, limanlar). Kazanç tahminin yanılabileceğinden büyükse, ek gelir bedeli ve kaybolan pazar yapılarını “Kontrol yatırımları: geri dönüş (yıl)” süresi içinde geri getiriyorsa, pazarda en az altı il kalıyorsa ve pazar hesabında oyunun fiyatı birikmişse taşır (“Temel” 0 ise hesap yoktur: tutulacak altının üstündeki altın fiyatın en az iki katı olmalıdır). Başkentin pazarı asla taşınmaz; yeni kurulan ya da taşınan pazar beş yıl yerinde kalır, pazarın ayrıldığı yere de beş yıl yenisi kurulmaz. İki uçtan hiçbiri cephede ya da hariç tutulan bir ilde olamaz; bir pazar kurulduktan ya da taşındıktan sonra bir yıl ikisi de yapılmaz. “Pazara göre” her pazar için neden kaldığını ya da nereye gideceğini söyler; orada “Taşı” ile hariç tutulan pazar taşınmaz (bu, özel yuvalarda saklanır ama kaydın dışına yazılmaz). Maliyet bu ayın harcamasına sayılır. Pazar hesabı, iki anahtardan biri açıkken biriktirir. İkisi de açıksa sıradaki yeni pazar önce gelir: taşımanın bedeli, yeni bir pazar için biriktirilmeyen aylarda birikir. Hesabın 36 ayda fiyatına ulaşamayacağı ya da hesap yokken altın bekleyen yeni bir pazar, taşımayı durdurmaz. Yeni bir pazardan sonra sıra, önceden bulunmuş taşımadadır; taşımanın ulaşacağı bir bölgede taşıma yeni pazardan önce gelir.
- İkisinin her biri “Kapalı” (başta), “Önerileri göster” ya da “Otomatik” (bu bölümde açık sayılan budur) olur. “Önerileri göster” seçiliyken mod aynı hesabı yapar ve yeri, ek geliri, bedeli ve kaç yılda geri döneceğini gösterir; para biriktirmez ve ödemez, yalnızca önerilen bir şey başka hiçbir şeyi bekletmez. Siz yaptıktan sonra yeni haritaya göre yeniden hesaplar.

## 10. Öncelikli il ve geliştirilecek iller

### Öncelikli il

*(“İller” sayfasındaki “Önce geliştirilecek”)*

“Haritada seç” illerinizden birini seçer. O il, kasaba ve şehre yükseltmede ve yeni yapılarda en önce gelir ve “Kasaba ve şehre yükseltme” ya da “Kanallar ve iskeleler” kapalıyken bile yükseltilir, iskele ve kanal alır (köprüler yalnızca açıklarsa; bölüm 8). Kırsal bir il kasaba olana kadar (oyun bu adıma izin verdiği, şehirleşme hesabı ödeyebildiği ve borç yokken) başka bir şey inşa etmez ve kasaba olmak Mübaşirlerden önce gelir. “Kaldır” seçimi kaldırır. Başkent asla taşınmaz.

### Geliştirilecek iller

*(“Geliştirilecek iller”)*

“Haritada seç” istediğiniz kadar ilinizi seçer; bir ili yeniden seçmek onu çıkarır, “Tümünü temizle” listeyi boşaltır. “Koşullara göre geliştirme” ile koyduğunuz koşulların hepsini karşılayan illeriniz her ayın başında eklenir: Bütünleşme, Kırsal Yerleşim Yeri ya da Kasaba / Şehir, Kontrol (altında), Pazar Erişimi (altında), nüfus (altında ya da en az) ve seçilen bir ille aynı Vilayet, Alan, Bölge ya da Pazar (başta hepsi kapalı; bunları karşılayan alınan topraklar kendiliğinden girer). Mod bunları asla kendisi seçmez. Sonraki aydan itibaren yeni yapılar, Mübaşirler ve kamu yapıları bu iller için ayda birer yer ayırır ve sırada 1,5 kat ağırlık taşırlar; bir yapı yine aynı sürede kendini amorti etmelidir. Cephedeki iller ve hariç tutulan iller şimdilik hiçbir şey başlatmaz. İlerlemesi yarıyı geçmiş asilerin nüfusun onda birini tuttuğu yerlerde bu öncelik ve kabinenin büyüme görevleri durur, ama olağan inşaat sürebilir (işaret kalır). Liste her il için Kontrol ve Pazar Erişimini, durumunu (“İnşaatta”, “Bekliyor”, “Cephe”, “Asiler”, “Sizin değil”), modun bu ay orada başlattığını ve ödediğini, yapı adaylarının nereye kadar geldiğini gösterir; altında ayın toplamı. “Haritada göster”, “Geliştirilecek iller” harita moduna geçer.

## 11. Kent Hakları

- <strong>Kent Hakları</strong> (açık): Siyasi Nüfuz kullanarak, sanayi haklarından yılda en fazla birini verir. Mevcut haklar, yuvalar, yasalar ve başkentin ayrılmış payı içinde yapılır. Mevcut hakları asla geri almaz. Kapatmak henüz verilmemiş hakları iptal eder.
- <strong>Pazar hakları</strong> (kapalı; yalnızca yukarıdaki açıkken): ölçülen pazar erişiminin yetersiz olduğu yerlere pazar hakları ekler, sanayiden ayrı sıralanır.
- <strong>Önerilen Kent Hakları</strong>: “Kent Hakları öner”, sanayi, pazar, K.T.O., gıda, eğitim ve liman hakları için en iyi yerlerin ve mevcut bir hakkın yükseltmelerinin salt okunur bir gösterimini sunar. Hiçbir şey vermez ve harcamaz; “Kent haklarını aç” oyunun olağan panelini açar, orada oyunun onayı ve bedeli olduğu gibi geçerlidir.
