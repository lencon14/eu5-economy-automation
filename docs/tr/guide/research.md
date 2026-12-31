---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "İsteğe bağlı sistemler"
chapterCode: "09"
chapterLead: "Bir öneri görmek veya sırayı moda güncelletmek için geliştirmeler listesini aç."
---

# Araştırma

[Ayarlar Penceresi ve Listeler](./settings) → **Araştırma**

Bu özellik başlangıçta kapalıdır. Ana düğmeyi açıp bir araştırma modu seç. Araştırma özelliği kendiliğinden pencere açmaz.

| Araştırma modu | Araştırma Sırası |
| --- | --- |
| **Kapalı** | Önerileri gizler ve sırayı korur. |
| **Yalnız öneriler** | <span class="ea-control-label">Geliştirme listesini aç</span><br>Önerileri görmek için Geliştirmeler ekranını aç. Sırayı sen belirlersin. |
| **İstekle sıraya al** | <span class="ea-control-label">Listeyi aç ve sıraya al</span><br>Ayarlardaki bu düğme listeyi açar ve mevcut seçeneklere göre birkaç geliştirmeyi sıraya ekler. |
| **Açılınca sıraya al** | <span class="ea-control-label">Listeyi aç ve sırayı güncelle</span><br>Geliştirmeler ekranını her açtığında mevcut ve korunan araştırmalar sırasını korur. Mod kalan seçimlerini yeniler. |

Her iki toplu ekleme modu da oyunun otomatik araştırmasını duraklatır. Yetkiyi geri aldığında mod yalnızca kendisinin kapattığı otomatik araştırmayı yeniden açar. Yetkiyi devrettiğin sırada otomatik araştırmayı yeniden açarsan mod bir sonraki kontrolde bu özelliği tekrar kapatır.

## Hedef sıra uzunluğu {#batch}

Varsayılan hedef toplam 3 geliştirmedir. Bir araştırma sürerken sıraya elle bir tane daha eklediysen tek yer kalır. Zaten dört kayıt varsa dördü de korunur.

::: tip Mevcut sıradan sonraki öneri
Sıra dolu olsa bile öneri modu, sıra tamamlanınca araştırabileceğin bir geliştirme gösterir. Mevcut sıra değişmez.
:::

Mevcut ve elle eklenen araştırmalar dahildir. Hedef küçülse de korunan kayıtlar silinmez.

## Araştırma Sırası {#queue}

Devralınan tüm kayıtlar, mevcut araştırma ve elle eklenenlerin ön koşulları korunur.

<span class="ea-control-label">Çıkar</span> → <span class="ea-control-label">Listeyi aç ve çıkar</span>

Bir ön koşulu çıkarmak ona bağlı kayıtları da çıkarır. Sonraki hesaplamada yeniden seçilebilirler.

## Öncelikli hedefler {#priority}

Ağaçta bir çağ seç, ağacı kapat ve ayarlara dön. Ön koşulları ve tahminî süreyi görmek için bir ad seç. Bu düğmeyle onayla.

<span class="ea-control-label">Geliştirme ağacını aç</span> → <span class="ea-control-label">Araştırma</span> → <span class="ea-control-label">Ara</span> → <span class="ea-control-label">Öncelik ekle</span>

::: warning Geliştirme ağacını aç
Oyunun ağacındaki bir geliştirmeye tıklamak onu sıraya alır. Öncelikleri burada belirle.
:::

Hedefler ve ön koşulları sırayla öncelik alır. Engelli hedefler listede kalır ve sonrakine geçilir.

<span class="ea-control-label">Kaldır</span> · Yalnızca önceliği kaldırır, sırayı korur.

## Çağ aralığı {#age-range}

Önce çağı bitir · En fazla 1 çağ ileri · En fazla 2 çağ ileri · Mevcut çağa kadar

Uygun veya sırada geliştirmesi olan en eski çağ temel alınır. Yenilikler dâhil koşulları bekleyenler açılana kadar atlanır.

**Yalnız seçilen hedefler ve ön koşulları çağ sınırını aşabilir.** Bir yeniliği benimsedikten sonra listeyi yeniden açtığında veya toplu ekleme istediğinde koşullar yeniden denetlenir.

## Araştırma öncelikleri {#fields}

Ekonomi · Ordu · Denizcilik · İç işler · Diplomasi · Bilim

Başlangıçta ekonomi ilk sıradadır. Her alanın çarpanını ayarlayabilir ve ülkenin hangi koşullarının dikkate alınacağını seçebilirsin. Sıraya tıklayıp alan seç. Ağırlıklar ×4, ×2 ve ×1, diğerleri ×0,5. Eşit ağırlık için tümünü boş bırak.

## Önceki geliştirmeler {#earlier}

Yalnız verime göre · 3 seçimde 1 eski · Eskilere öncelik ver · Önce en eskiler

Varsayılan olarak mevcut çağa kadar seçim yapabilirsin. Geride kalınan her çağ değeri 1,5 ile çarpar. Her üç normal seçimden birinde en az iki çağ gerideki seçenekler arasından en eski çağa öncelik verilir.

Fark mevcut çağdan geriye sayılır. Sıklığa yalnızca modun tamamlanan normal seçimleri dâhildir.

::: info Geliştirme listesini aç
Liste doğrulanamadı. Aramayı ve filtreleri temizleyip yeniden aç.
:::
