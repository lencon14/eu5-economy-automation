---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "İsteğe bağlı sistemler"
chapterCode: "07"
chapterLead: "Devredilen koltuklara sıralı 20'ye kadar kabine eylemi ve boş koltukların doldurulması."
glanceKey: "cabinet"
---

# Kabine

<FlowChartOps kind="cabinet" />

### Bir Bakışta: Varsayılan 17 Eylemli Öncelik Sırası

| # | Eylem | Başlangıç | Bitiş | Acil / Koltuk |
| --- | --- | --- | --- | --- |
| 1 | Hükûmeti Güçlendir | `< 52` *(kabile `< 36`)* | `56` *(kabile `44`)* | Acil `30` *(kabile `20`)* |
| 2 | Ülkede İstikrarı Sağla | `< 0` | `2` | Acil `-25` |
| 3 | Toparlanma Çabası | Refah `≤ -%10` | `%0` | Sınır `2` koltuk |
| 4 | Asilere Baskı | İlerleme `≥ %50` | `%40` | `≥ %75` dinlenmez |
| 5 | Zümreyi Yatıştır | Memnuniyet `< %45` | `%50` | Mod vergisinde min `< %25` |
| 6 | Vilayeti Bütünleştir | Fethedilen | Bütünleşmiş | Sınır `10` koltuk |
| 7 | Vilayet Kontrolünü Artır | `maks − knt ≥ %10` | Maksimum | Sınır `1` *(ülke)* |
| 8 | Kabile Askerlerini Yerleşik Düzene Geçir | `≥ 1.000` | `< 500` | Göçebelerde atlanır |
| 9 | Toplumları Kültürümüze asimile et | Yurt dışı | Yurt / `%95` | Sınır `1` koltuk |
| 10 | Vilayete Din Değiştirt | Hedef altı | `%95` | Sınır `2` koltuk |
| 11 | Savaş Yorgunluğunu Azalt | `3` savaş / `6` barış | `< 2` | Acil `8` |
| 12 | Enflasyonu Düşür | `≥ %2` | `%1` | 1 yıl durgunluk |
| 13–17 | Kaygı / Yenilik / Şehir / Dip. / Geliştir | Kullanılabilir | — | Geliştir sınır `10` |

<ZoomShot src="/screenshots/cabinet_turkish.jpg" alt="Kabine" caption="Kabine" />

::: tip Teknik Referans
Kesin koşullar, formüller, eşikler ve uç durumlar: [Varsayılan 17 Eylemli Kabine Tablosu ve Bekleme Süreleri](/tr/reference/conditions-and-formulas#optional-systems) · [Tanılama ve Sorun Giderme](/tr/reference/troubleshooting) · [Uyumluluk ve API (v6)](/tr/reference/api-and-compatibility)
:::

## 15. Kabine (varsayılan olarak kapalı)

“Kabine” sayfasındaki “Kabine işleri” (kapalı) açılınca kabineye görevlerini mod verir. Kapalıyken “Mod belirlemediğinde kim karar verir” altında “Oyun” (oyunun “Kabine” otomasyonu) veya “Elle” seçilir.

- Mod seçiliyken koltuklar ve öncelikler bu sayfada belirlenir. Her koltuk için “Mod” (önceliklere uyar), “Yalnızca bu görev” (seçtiğiniz tek görev) veya “Hariç” (dokunulmaz) seçilir. “Mod” olan bir koltuğun görevini değiştirirseniz, mod ertesi ayın başında önceliklere göre yeniden karar verir. Önceliklerde olmayan görev, süresi belirli olsa bile durdurulur; sürmesini istiyorsanız koltuğu “Hariç” yapın. Hiçbir üye değiştirilmez. İlk 12 koltuk devredilebilir. Diğerlerini siz yönetirsiniz.
- Öncelikler: oyunun 81 kabine eyleminden en çok 20'si, sizin sıranızla. Ayda bir kez görevler yukarıdan aşağıya dağıtılır; şu an gerekmeyen görev koltuğunu sonrakine bırakır. Ülkenizin henüz kullanamadığı eylemler önceden seçilebilir. Birçoğunda başlangıç ve bitiş, koltuk sayısı ve “Yerler” (hangilerinin önce geleceği) değiştirilebilir; asimilasyonun hedef kültürü ve yayılacak din de seçilebilir. Göçü Teşvik Et, insanları ya şehir olmak için gereken 30 bine en yakın kasabaya, sırayla birer birer (“Şehir olmaya yakın Kasabalar”; oraya ulaşan, bir yılda neredeyse büyümeyen veya artık şehir olamayacak kasaba 5 yıl dinlenir) ya da nüfus kapasitesi ile Kontroldeki boş yerin en çok olduğu yere (“Önce en çok yeri olan”) gönderir.
- Önerilen sıra ile başlangıç ve bitiş. Kısa süren ama koltuk olmadan düzelmeyen görevler: Hükûmeti Güçlendir (Hükûmet Gücü 52'nin altındayken, 56'ya kadar; kabilelerde 36 ve 44); Ülkede İstikrarı Sağla (İstikrar 0'ın altındayken, 2'ye kadar); Toparlanma Çabası (Refahı −%10 veya daha düşük bir il varken, 0'a kadar); Asilere Baskı (asiler %50'deyken, %40'a kadar); Zümreyi Yatıştır (memnuniyet %45'in altındayken, %50'ye kadar). Uzun süren ve koltuk olmadan ilerlemeyen görevler: Vilayeti Bütünleştir (fethedilen vilayetler); Vilayet Kontrolünü Artır; Kabile Askerlerini Yerleşik Düzene Geçir (vilayette 1.000 Kabile Askerinden itibaren, 500'den az kalana kadar); Toplumları Kültürümüze asimile et; Vilayete Din Değiştirt. Zamanla kendiliğinden gelenler: Savaş Yorgunluğunu Azalt (savaşta 3, barışta 6'dan itibaren, 2'nin altına inene kadar); Enflasyonu Düşür (%2'den itibaren, %1'e kadar); Kaygıları Azalt; Yeniliğe Teşvik Et. En son: Şehirleşmeyi Teşvik Et; Diplomatik Girişimler; Vilayeti Geliştir (önce geliştirilecek iller, sonra en iyi vilayetler).
- Koltukların paylaşımı: yapacak işi olan her görev, sırayla bir koltuk alır; ikinci koltuklar ondan sonra dağıtılır (“Önce her göreve bir koltuk”, açık). Her ayın ilk günü bütün görevlere yeniden bakılır. Üstteki bir görevin yapacak işi olunca önce boştaki bir üyeyi, sonra ikinci bir koltuğu, sonra en alttaki görevin koltuğunu alır. Ulaşılan düzey kalır, ama din değiştirme %95'in üstünde yeniden başlayamaz. “Acil değer”e (Hükûmet Gücü 30, kabilelerde 20; Savaş Yorgunluğu 8; İstikrar −25) ulaşan görev sırasını beklemeden koltuk alır.
- Hükûmeti Güçlendir, Ülkede İstikrarı Sağla, Asilere Baskı, Savaş Yorgunluğunu Azalt ve Enflasyonu Düşür, bir yıl koltukla düzelme olmazsa bir yıl dinlenir. Acil değerde ve asiler %75 veya üzerindeyken dinlenmezler.
- Vilayet Kontrolünü Artır: koltuk, Kontrolü kendi Maksimum Kontrolünün en az 10 puan (“Artış payı”) altında olan ve oraya bir yıl içinde kendiliğinden ulaşamayacak vilayete gider. Azamiye ulaşınca koltuk geri verilir; “Koltuğu tut” onu orada bırakır.
- Zümreyi Yatıştır: vergi oranlarını mod belirlerken yalnızca en düşük verginin bile %25 memnuniyete çıkaramadığı zümre koltuk alır. “Yalnızca bu görev” bu kurala uymaz.
- “Nereye kadar”: asimilasyon, yer Yurt Toprağı olana kadar veya seçtiğiniz orana kadar, din değiştirme bir orana (%95) kadar sürer. İkisi de %50 ile %100 arasında ayarlanabilir.
- Görev, kullandığı beceride en iyi olan üyeye verilir; kişisel Kabine Verimliliği de hesaba katılır.
- Asimilasyon ve din değiştirme, hariç tutulan bir ilin bulunduğu vilayetleri atlar ve sonradan bir ili hariç tutarsanız durur. Diğer işler, o vilayet ya da alanda moda bıraktığınız illerin artık ihtiyacı kalmayınca durur (süresi belli bir iş sonuna kadar sürer). Payı bir yılda neredeyse değişmeyen vilayet 5 yıl dinlenir. Geliştirilecek ya da hariç tutulan bir ilin bulunduğu vilayetten kimse gönderilmez.
- “Boş koltukların doldurulması” (açık): üyesi olmayan koltuğa uygun en iyi karakter getirilir (nitelikler de sayılır; generaller ve amiraller yerlerinde kalır). Uygun kimse yoksa, Siyasi Nüfuzunuz 30 veya üzerindeyken ayda en fazla bir saray mensubu işe alınır. “Yönetim üyelerine öncelik ver” (kapalı) önce uygun Yönetim üyelerini karşılaştırır.
- Eski kayıtlar: hiç değiştirmediğiniz kabine sırası yeni önerilen sıra olur; değiştirdiğiniz sıra kalır ve 10 yer daha eklenir.
