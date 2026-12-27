---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Teknik Referans"
chapterCode: "R3"
chapterLead: "Uyumluluk ve API (v5)"
---

# Mod Uyumluluğu ve Harici API (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">Dinamik define okuma</span>
  <span class="ea-badge is-on">Saray Otomasyonu hazır</span>
</div>

## 1. Dinamik Oyun Kuralı ve Kapsamlı Mod Uyumluluğu

Ekonomi Otomatikleştirme, oyun motoru sunduğu sürece denge sayılarını sabit kodlamaktan kaçınır:

- **Canlı tanımlamalar (`defines`)**: ticaret kapasitesi bakımı, halk askeri memnuniyet eşiği, maksimum doğal hastalık direnci, para basımı enflasyon çarpanı, kabine beceri değiştiricisi, pazar mesafe ve çekim kuralları, K.T.O. maliyet ölçeklemesi, deniz yıpranma/onarım eşikleri ve maksimum denizci deposu `define:` değerleriyle dinamik okunur.
- **Dinamik yapı etkileri**: modlu yapı türleri ve değiştirilmiş oyun etkileri çalışma zamanında incelenir (`bp_fx_*`, `bp_wt_*`) ve eğitim, gıda, depolama, sağlık, inanç, kale, denizlerdeki varlık ve kontrol yapıları otomatik sınıflandırılır.
- **Derece eşikleri**: başka bir mod Kasaba'yı Şehir'e yükseltmek için gereken nüfusu `30.000` altına düşürürse, mod bunu gözlemlediğinde dinamik olarak uyum sağlar.
- **Bilinen sınırlama**: aynı Hazine ve inşaat yuvaları için yarışan başka **otomatik inşaat** modlarıyla birlikte kullanmayın. **Amaçlar** panelini değiştiren modlar otomatik devriye oluşturmayla çakışabilir (devriyeleri elle oluşturursanız devredilen filolar yine onlara katılır).

## 2. Saray Otomasyonu Entegrasyonu

Yardımcı mod **Saray Otomasyonu** aktif olduğunda:

- Karar, ek bir **Saray** sayfası içeren birleşik bir pencere (**Ekonomi ve Saray Otomatikleştirme: ayarlar**) açar.
- Temel, Eğitim, Gıda, Sağlık ve İnanç yanında ortak `Hesapların tavanı` (`%60`) sınırına tabi özel bir **Saray** hesabı (varsayılan **`%15`**, aralık `%0–30`) eklenir.
- Saray hesabı yalnızca Saray Otomasyonu fon talep ederken (`cau_api_court_want`) biriktirir ve yalnızca o mod için `bp_api_court_budget` üzerinden ödeme yapar.

## 3. Harici API Referansı (`bp_api_version = 5`)

Yayımlanan `bp_api_*` adlarının sürümler boyunca sessizce yeniden adlandırılmayacağı veya kaldırılmayacağı garanti edilir. Listelenmeyen `bp_` sembolleri dahilidir ve bildirim olmadan değişebilir.

### Tetikleyici (Trigger)

| Ad | Kapsam | Anlam |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Ekonomi Otomatikleştirme bir insan oyuncu ülkesinde çalışırken doğru (`bp_api_enabled` ayarlı) |

### Salt Okunur Çıktı Değişkenleri (`country`)

| Değişken | Anlam |
| --- | --- |
| `bp_api_version` *(script value)* | Güncel API sürümü (`5`) |
| `bp_api_last_built` | Son incelemede başlatılan inşaat sayısı |
| `bp_api_last_spent` | Son incelemede harcanan Düka (Temel ve Kamu hesapları dahil) |
| `bp_api_court_on` | Saray hesabı aktifken `1` |
| `bp_api_court_bank` | Saray hesabında biriken güncel bakiye |
| `bp_api_court_budget` | Saray Otomasyonu'nun şu an harcayabileceği tutar (borç/açıkta `0`) |

### Ana Yapılandırma Değişkenleri (`country`)

| Değişken | Varsayılan | Anlam |
| --- | --- | --- |
| `bp_api_enabled` | Ayarlı değil (KAPALI) | Ana anahtar (varlığı modu etkinleştirir) |
| `bp_api_marked_only` | Ayarlı değil (KAPALI) | `İşaretliler` otomatik genişletme modu |
| `bp_api_cadence_mode` | `1` (Günlük) | `0` aylık, `1` günlük 1–20. günler, `2` tamamlandığında |
| `bp_api_max_payback_months` | `60` | Ay cinsinden temel geri dönüş tavanı (`12–240`) |
| `bp_api_reserve_months` | `1` | Hazine'de tutulan gelir ayı (`0–24`) |
| `bp_api_reserve_min` | `50` | Düka cinsinden asgari altın tabanı |
| `bp_api_non_treasury_weight` | `1` | Hazine dışındaki kârın ağırlığı (`0–1`, yalnızca sıra) |
| `bp_api_base_share` | `0.2` | Aylık bütçeden Temel hesaplara ayrılan pay |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Kamu hesabı payları (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Kâr dışı tüm hesapların birleşik tavanı (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Kıtlıktan muaf tutan stok ayı |
| `bp_api_debt_build` | Ayarlı değil (KAPALI) | Borçluyken de normal inşa et |
| `bp_api_war_prep` | Ayarlı değil (KAPALI) | Savaş malı önceliği + savaş bakımı + kale yükseltmeleri |
| `bp_api_respect_building_limit` | Ayarlı değil (KAPALI) | Desteklenen Yapı Seviyelerine uy |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Ayarlı değil (KAPALI) | `2` = yalnızca öner, diğer değer = otomatik |
| `bp_api_cab_enabled` | Ayarlı değil (KAPALI) | Kabine otomasyonunu aç |
| `bp_api_navy_enabled` | Ayarlı değil (KAPALI) | Denizlerdeki Varlık modülünü aç |

### Dinamik Etki Sınıflandırma Listeleri (`bp_fx_*`)

`bp_fx_have = 1` olduğunda doldurulur: `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand` ve `bp_fx_idle`.
