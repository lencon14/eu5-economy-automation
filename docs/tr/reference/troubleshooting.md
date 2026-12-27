---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Teknik Referans"
chapterCode: "R2"
chapterLead: "Kesin Eşikler, Varsayılanlar ve Tanılama"
---

# Koşul → Davranış ve Tanılama

<div class="ea-glance">
  <span class="ea-badge is-cadence">Sorun giderme tablosu</span>
  <span class="ea-badge is-on">Hızlı tanılama</span>
</div>

Modun bir şeyi **neden** inşa ettiğini, atladığını, kapattığını veya duraklattığını öğrenmek istediğinizde bu tabloları kullanın.

## 1. "Son adaylar" Durum Sözlüğü

**Yapılar** sayfasındaki **Son adaylar** altında gösterilir (son inceleme turunu kapsar):

| Durum etiketi | Tetikleyen kesin koşul | Nasıl değiştirilir |
| --- | --- | --- |
| **İnşa edilemez** | Oyunun inşaat denetimi seviyeyi reddetti (maksimum seviye, eksik teknoloji/yasa, kilitli yuva veya Hazine) | O ilde oyunun inşa düğmesinin ipucunu inceleyin |
| **Kayıt bekleniyor** | Henüz **3 aylık** kâr kaydı birikmedi | 3 aylık kayıt birikene kadar bekleyin |
| **Beklenen değer yok** | Aylık beklenen değer (kâr eksi son 3 aylık düşüş) `≤ 0` | Üretim yöntemlerini değiştirin veya girdi/talep eksikliklerini giderin |
| **Geri dönüş çok uzun** | `base_payback_months + extension_months` boyunca toplanan değer `< fiyat` | `En uzun geri dönüş (ay)` değerini artırın, maliyeti düşürün veya uzun vadeli uzatmayı bekleyin |
| **Mal yetersiz** | Gerekli bir inşaat malzemesi pazarda eksik **ve** stoku okunamadı | Malzemeyi Ticaret / Ticaret Siparişleri ile ithal edin |
| **İşçi yetersiz** | `unemployed + promotions_within(promotion_window) < new_level_staffing` | `Terfi için tanınan ay` değerini artırın (vars. `24`) veya nüfus bekleyin |
| **Bu ay bekletildi** | Tüm denetimlerden geçti ancak aylık bütçe, pazar başlangıç sınırı veya genel sınır (`50/ay`) doldu | Pazar başına başlangıç sayısını artırın (vars. `6`), yedeği düşürün veya sonraki ayı bekleyin |
| **Başlatıldı** | İnşaat son inceleme sırasında sıraya alındı | — |
| **İnşa ediliyor** | Bu ilde zaten bir seviye inşa ediliyor | — |
| **Yapı seviyesi sınırı** | Desteklenen Yapı Seviyesini aşıyor (`Yapı seviyesi sınırına uy` AÇIK) **veya** il savaş cephesinde | `Yapı seviyesi sınırına uy` ayarını kapatın veya barışı / sınır değişimini bekleyin |

## 2. "Mod şu anda neden hiçbir şey inşa etmiyor?"

Bu koşulları yukarıdan aşağıya kontrol edin (ilk eşleşen tüm yeni başlangıçları durdurur):

| # | Koşul | Etki | Çözüm / Kontrol |
| --- | --- | --- | --- |
| 1 | Ana anahtar `Otomatik inşa et ve geliştir` **KAPALI** | Hiçbir şey başlatmaz; yalnızca devraldıklarını geri vermeyi tamamlar | Ayarları açın → sol üst çarkı AÇIK yapın |
| 2 | `borç > 12 × aylık_fazla` VEYA `(borç > 0 VE bakiye ≤ 0)` | Tüm yeni başlangıçlar duraklar (yöntemler hâlâ değişir) | Borcu ödeyin, bakiyeyi dengeleyin veya `Borçluyken de inşa et`i açın |
| 3 | `hazine ≤ tutulacak_altın` | Yedeğin üstünde harcanabilir fon yok (`≥ 50d` veya `50d + açık`) | `Tutulacak Düka` / `reserve_min` değerini düşürün veya fazlayı artırın |
| 4 | Savaşta VE askerî bakım henüz okunamıyor | Okunana kadar tüm başlangıçlar duraklar | Sonraki aylık adımı bekleyin |
| 5 | Tüm adaylar **savaş cephesinde** (düşman sınırına `≤ 50` mesafe, kuşatma/işgal veya komşu) | Cephe illerinde başlangıç yok | Cephenin kaymasını veya savaşın bitmesini bekleyin |
| 6 | `Neler inşa edilir` ayarı **`İşaretliler`** | İşaretsiz tüm yapıları yok sayar; otomatik genişletme işareti yoksa bekler | Oyun arayüzünde yapıları işaretleyin veya `Tümü`ne dönün |
| 7 | `Yapı seviyesi sınırına uy` **AÇIK** | Desteklenen Yapı Seviyesinin üstündeki seviyeleri engeller | Seçeneği kapatın veya daha yüksek sınır bekleyin |
| 8 | `Terfi için tanınan ay` **`0`** | Tüm işçilerin **bugün** işsiz olmasını şart koşar | Varsayılana (`24` ay) döndürün |

## 3. "Bir Üretim Yöntemi neden değişmedi?"

| Neden | Kesin kontrol |
| --- | --- |
| İyileşme eşiğin altında | Kazanç **`max(0.02, 0.10 × max(|best|, |current|))`** değerini aşmalı |
| Girdi eksik | Girdi eksikliği **`> %5`** VE stok **`< 12 ay`** (yalnızca duran yapılar aşabilir) |
| Eksiklik tablosu yok | Kayıt yüklendikten hemen sonra aylık eksiklik tablosunu bekler |
| Geçiş hızı sınırı aktif | Girdi **son 6 aylık tablodan** birinde eksikti (ilk aralık 1 geçiş, sonra fazla arz sınırı) |
| Hariç tutuldu | Tür **Türe göre → Yöntem** altında kapalı veya il **Hariç tutulan iller** listesinde |
| Mod anahtarı KAPALI | `Üretim yöntemleri` anahtarı kapalı |

## 4. Sistem Bazında Hızlı Tanılama Referansı

| Sistem | Tetiklenmemesinin yaygın nedeni |
| --- | --- |
| **Yol** | Modun başlattığı başka bir yol inşa halinde; `PE ≥ %75`; kendi yapı kârı `< 0,5`; yakınlık kazancı `< 1`; geri dönüş `control_payback_years` üstünde; kereste/tuğla/kum boş; boğaz geçişi |
| **Şehirleşme** | `< 30b` nüfuslu herhangi bir kasabanız var (yeni kasabayı engeller); vilayet Kasaba/Şehir oranı dolu; hariç tutulan ham madde (altın/gümüş/demir/kereste/yün/baharat/cıva), dağ, düşük kontrol veya nehir yiyecek K.T.O.'su; pazar yiyeceği açığa düşecek; nakit eşiği (`1.200` / `4.400` / `16.000` veya `2×` / `1,5×` son maliyet) sağlanmadı |
| **Yeni pazar** | Anahtar `Kapalı` veya `Önerileri göster`; bölgede `PE ≥ %50`; `6`'dan az il katılıyor; kazanç tahmin hatasını aşmıyor; geri dönüş `0,5 × control_payback_years` üstünde (birikimde); 1 yıl genel veya 5 yıl yer beklemesi; `> %50` ilerleme ve `≥ %10` halk isyanı |
| **Pazar taşıma** | Anahtar `Kapalı` veya `Önerileri göster`; başkent pazarı; `Pazara göre → Taşı` altında hariç; 5 yıl pazar kilidi veya 1 yıl genel bekleme; 36 ay içinde ulaşabilen yeni pazar öncelik alıyor |
| **Kabine** | Görev 1 yıllık durgunluk beklemesine girdi (Acil değil, asiler `< %75`); koltuk `Hariç` veya `Yalnızca bu görev`; mod vergilerinde zümre minimum vergide `%25`'e ulaştığı için `Zümreyi Yatıştır` atlandı |
| **Deniz Devriye / İnşa** | Savaşta veya `Savaş hazırlığı` AÇIK; filo devredilmemiş (`Devret`); deniz `Önce` olmadan `Çok dalgalı`; denizci sınırı (`%50` yenilenme / `%50` yedek) doldu; oyuncu asker alımı ekranını elle açtı |

## 5. Geri Döndürülebilirlik ve Kaldırma Matrisi

| İşlem | Anında etki | Sonraki aylık inceleme |
| --- | --- | --- |
| **İhracat gümrük vergileri** KAPALI | Mod öncesi vergi değerlerini geri yükler (`0` veya üst sınır değilse `0`); mod kapattıysa oyun `Gümrük Vergileri` otomasyonunu geri açar | — |
| **Kapatma ve yeniden açma** KAPALI | Mod ödeneklerini hemen kaldırır; modun kapattığı yapıları açmaya başlar | Engellenen yapıları tekrar açmayı dener |
| Yalnızca **Ödenekler** KAPALI | Sonraki incelemeye kadar mevcut ödenekleri korur | Mod ödeneklerini kaldırır |
| **Pazar ticareti** KAPALI | Modun yönettiği pazarları oyun otomasyonuna döndürür (aktif ticaretleri ve elle kapatılanları korur) | — |
| **Ticaret Siparişleri** KAPALI | Mod siparişlerini iptal eder; devralınan oyuncu siparişlerini olduğu gibi döndürür (değiştirilen çok mallı siparişler geri yapılmaz) | — |
| **Ana Anahtar** KAPALI | Hiçbir şey başlatmaz; devir iadesini çalıştırır | Bekleyen açma/iade işlemlerini tamamlar |
| **Modu kayıttan kaldır** | Önce her zaman **Ana Anahtarı KAPALI** yapın — aksi halde modun kapattığı oyun otomasyonları Otomatikleştirme Paneli'nden elle açılana kadar kapalı kalır | — |
