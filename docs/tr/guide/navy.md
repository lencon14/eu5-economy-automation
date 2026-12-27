# Deniz Varlığı

<div class="ea-glance"><span class="ea-badge is-off">Varsayılan olarak KAPALI</span><span class="ea-badge is-manual">Yalnızca devredilen filolar</span><span class="ea-badge is-cadence">Aylık planlama</span><span class="ea-badge is-off">Devriye ve Gemi İnşası: KAPALI</span></div>

::: warning Panel Otomasyonu Uyarısı
Devriye oluşturma ve gemi inşası, oyunun Amaçlar veya asker alımı panellerini birkaç saniyeliğine açıp kapatır. Bu durum oyununuzu bölüyorsa devriyeleri ve gemi inşasını **KAPALI** bırakın.
:::

<FlowChartOps kind="navy" />

### Bir Bakışta: Denizlerdeki Varlık Varsayılanları ve Sınırlar

| Ayar / Kural | Varsayılan | Notlar |
| --- | --- | --- |
| **Hedef varlık / ufuk** | `90` / `60 ay` | Sabit ufuk; vergi tabanı → ticaret sırası |
| **Hasarlı gemi ayırma eşiği** | Gemi `< %50` / Ort. `< %90` | `%0` ayırmayı kapatır; sakin = tam onarım, dalgalı = ay ortası |
| **Amiral değişim puan farkı** | `0` (Asla) | Aralık `10–50` (öneri `20`); hükümdar/veliaht vars. hariç |
| **Gemi ağırlıkları** | Hafif `100` / Kadırga `0` / Ağır `0` | İsteğe bağlı kadırga yedeği; nakliye asla inşa edilmez |
| **Denizci sınırları** | `%50` aylık yenil. / `%50` yedek | Yalnızca devredilen filolar için geçerli |
| **Devriyede asgari bakım** | `%100` | Barışta devriye varken ve bakımı mod belirlerken |
| **Savaş / Savaş hazırlığı** | Tümünü askıya al | Mod filolarını devriyeden çıkarır; inşa, yükseltme, amiral durur |

<ZoomShot src="/screenshots/navy_turkish.jpg" alt="Deniz varlığı sayfası" caption="Deniz varlığı sayfası" />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Denizlerdeki Varlık Hedefleri, Yıpranma ve Sınırlar](/tr/reference/conditions-and-formulas#optional-systems) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v5)](/tr/reference/api-and-compatibility)
:::

## 16. Denizlerdeki Varlık (varsayılan olarak kapalı)

“Denizlerdeki Varlık” sayfası; “Aylık gözden geçirme” ile açılır. Tek başına bir öneri emir vermez ve hiçbir maliyeti yoktur.

- <strong>Nerede</strong>: limanlarınızdan ulaşılabilen deniz vilayetleri her ay, daha iyi Kontrolün kazandıracağı Vergi Tabanına, ardından kendi pazarlarınızın ticaretine göre sıralanır (başka ülkelerin pazarları yalnızca siz seçerseniz). Her satır en düşük değeri, hedefe (90) ulaşmak ve onu korumak için gereken gemileri ve bir öneriyi gösterir. Açık denizde gemiler yıpranır ve limanda onarılanların yerine başkaları gerekir; bu yüzden daha çok gemi ister. Yeni gemiler yalnızca beklenen geliri inşa ve bakım giderini aşan denizler ile “Önce” işaretli denizler için inşa edilir; “Mevcut filo”, yalnızca eldeki gemileri kullanan denizleri gösterir. “Önce” ve “Hariç” sizin seçiminizdir. Gemilerin limanların onarabildiğinden hızlı yıprandığı bir vilayet (“Çok dalgalı”) için, “Önce” olarak işaretlemediğiniz sürece gemi inşa edilmez; sakin bölgeleri kalıyorsa yalnızca onlar elde tutulur (“Yalnız sakin sular”). Daha iyi bir liman olduğunda vilayet yeniden plana girer. Başka bir mod Denizlerdeki Varlık kurallarını veya gemilerin yıpranmasını değiştirirse mod değişen değerlerle hesaplar.
- <strong>Hangi filolar</strong>: yalnızca “Devret” olarak ayarladıklarınız. Kurduğunuz filolar siz devredene kadar sizde kalır; nakliye gemisi olan filolar yeni devredilemez. Devredilen bir filoyu hareket ettirseniz, devriyeden alsanız, başka bir görev verseniz, bölseniz ya da birleştirseniz de mod onu en geç ertesi ay kurallarına göre işine döndürür. Ayrılan filoları ve birleştiği filoyu da mod yönetir. Bir filoyu kendiniz kullanmak için “Devret”i kapatın. “Hafifleri ayır”, kendi limanınızdaki devredilmiş bir filonun hafif gemilerini modun yönettiği yeni bir filoya ayırır. Devir yalnızca bu kayıtta geçerlidir ve “Aylık gözden geçirme”yi kapattığınızda sona erer (modu kapattığınızda sürer). Mod filoların “Masrafları Kıs” ayarını asla değiştirmez.
- <strong>Devriyeler</strong>: “Devriyeler” (kapalı) açıkken, görevsiz devredilmiş filolar barışta önerilen denizlerde devriye gezer. Denizde devriye yoksa mod yeni bir devriye oluşturur. Bir deniz hedefine ulaşınca fazla gemiler sıradaki denize geçer; tek bir filo varsa ikiye bölünür. Yalnızca ticaretle kazandıran veya gemilerine yetecek kadar kazandırmayan bir denizdeki filo, planda daha üstteki bir deniz gemiye ihtiyaç duyarsa hedeften önce oraya geçer. Devriyesiz denizde kalan hasarlı filo onarım için limana gönderilir. Limanda onarılan filo, sakin denizlere tamamen sağlam olunca çıkar; dalgalı denizlere ise durumu sonraki ayın başında denizde olmaya yetecek kadar iyileşince ayın ortasında çıkar (Denizlerdeki Varlık o anda denizde olan filolara göre belirlenir). Kapatıldığında yalnızca modun gönderdiği filolar görevden çekilir.
- <strong>Hasarlı gemiler</strong>: devredilen bir filoda durumu “Şu durumun altındaki gemileri ayır” değerinin (%50) altında bir gemi varsa ya da filonun ortalaması %90'ın altındaysa, yalnızca hasarlı gemiler ayrı bir filoya alınır. Bu filo limanda onarılır, sonra aynı denizin devriyesine döner; sağlam gemiler denizde kalır. %0 yaparsanız ayırmaz.
- <strong>Kendiliğinden açılan paneller</strong>: devriye oluşturmak ve gemi siparişlerini hazırlamak için mod, “Amaçlar” veya asker alımı panelini birkaç saniyeliğine açar, harita modunu kısa süre değiştirir ve paneli yeniden kapatır. Fareyi oynatmaz, tuşlara basmaz. Bunu yalnızca gerektiğinde yapar: kayıt yüklendikten sonra oyun devam ettirildiğinde, bir adım açılıp tüm paneller kapatıldığında ve düzenli yenilemede (yılda bir veya ayda bir). Oyun ilerlerken açık bir paneliniz kapanabilir ve seçili birimlerin seçimi kalkar. Oyun duraklatılmışsa mod bekler. Asker alımı panelini kendiniz açarsanız, mod paneli bir sonraki kez kendisi açana kadar modun gemi siparişleri durur. Bu sizi rahatsız ederse devriyeleri ve gemi inşasını açmayın. Başka bir mod “Amaçlar” ekranını değiştiriyorsa ikisinden yalnızca biri etkili olur; o zaman devriyeleri kendiniz oluşturun, devredilen filolar onlara katılır. Panel iş bitmeden kapatıldıysa ya da bir filoya yeni bir hedef gerekiyorsa, aralık ne olursa olsun sonraki ay yeniden açılabilir.
- <strong>Amiraller</strong>: “Amiraller” (kapalı) barışta boş komutanlıkları doldurur: önce diplomatik beceri, sonra denizde hız, bakım ve onarıma yarayan beceri ve nitelikler. Hükümdar ve veliaht, siz “Aday yap” veya “Öncelik ver” olarak ayarlamadıkça hariç tutulur. Onarımdaki bir filoya, onarım bitene kadar amiral atanmaz. “Amiral değişimi için puan farkı”na (Asla) bir değer girerseniz, yılda bir kez en iyi aday en az bu kadar iyiyse amiral değiştirilir (kim seçmiş olursa olsun); 20 iyi bir başlangıçtır.
- <strong>Yükseltmeler ve limanlar</strong>: “Gemi yükseltmeleri” (kapalı) barışta kendi limanınızda her seferinde bir gemi yükseltir. Görevsiz filolarda yükseltilecek gemi yoksa, devriyedeki filolar sırayla limana çağrılır ve sonra devriyeye döner. “Limanlara ve denizcilere öncelik ver” (kapalı) ayda en fazla bir liman yapısı başlatır; devriyelerin denizcisi yetmiyorsa denizci kazandıranlar önce gelir.
- <strong>Yeni gemiler</strong>: “Gemi inşası” (kapalı) açıkken, barışta devriyelerin eksik gemileri boş tersane yerlerinde, tutulacak altın ve denizci sınırları içinde sipariş edilir. Gemiler, devriyedeki devredilmiş filolardan en çok eksiği olana katılır. Açıkken oyunun “Donanma yapımı” otomasyonu kapatılır, bu anahtar kapatılınca geri verilir; durumu aynı sayfada görünür. Savaş ve nakliye gemilerini kendiniz toplayın. “Devriye için gemi önerileri” sınıflara ağırlık verir: Hafif Gemi 100, Kadırga 0, Ağır Gemi 0; “Hafif gemi inşa edilemiyorsa kadırgaya izin ver” (kapalı). Nakliye gemisi asla sipariş edilmez.
- <strong>Sınırlar</strong>: “Aylık denizci sınırı” (aylık yenilenmenin %50'si; yalnızca devredilen filolar sayılır), “Yedek denizci oranı” (inşa veya yükseltmeden sonra %50), “Devriyede asgari Donanma Bakımı” (%100; yalnızca barışta, devredilmiş bir filo devriyedeyken ve askerî bakımı mod belirlerken).
- <strong>Savaş</strong>: savaşta veya “Savaş hazırlığı” açıkken modun eklediği filolar bu devriyelerden ayrılır; gemi sipariş edilmez, yükseltilmez ve amiral atanmaz.
