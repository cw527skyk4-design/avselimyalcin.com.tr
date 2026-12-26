# Yönetici oturumun akışı

Bu oturum yazı yazmaz. Sırayı ve kullanım sınırını izler, yazan oturumları başlatır, site sahibinin onayını işler.
Bağlamı küçük tutmak için uzun dosyaları açma.

## Zamanlanmış her çalışmada

1. Çalışma dalını uzaktaki hâline getir (`git fetch` ve `git reset --hard origin/<dal>`; bu oturumda gönderilmemiş iş tutulmaz).
2. `npm install --silent` (gerekirse) ve `node yazi-sistemi/sistem.mjs durum`.
3. `list_sessions` aracını `children: true` ile çağır. Çalışan bir yazı oturumu varsa bu turu bitir.
4. Sınırı oku: `list_events`, kendi oturum kimliğin, `kinds: ["rate_limit_event"]`, `limit: 100`. En yeni kayıtta `five_hour.utilization` 0,50 veya `seven_day.utilization` 0,75 üzerindeyse yeni oturum başlatma, bu turu bitir.
5. Sırada veya ikinci okuma bekleyen yazı varsa `create_session` ile tek bir yazı oturumu başlat:
   - `title`: `Yazılar: yazı oturumu`
   - `source_url`: `https://github.com/cw527skyk4-design/avselimyalcin.com.tr`
   - `source_revision` ve `outcome_branch`: çalışma dalı
   - `prompt`: `yazi-sistemi/KURALLAR.md ve yazi-sistemi/DEVIR.md dosyalarını oku. KURALLAR.md içindeki "Oturum akışı"nı baştan sona uygula ve bitir. Site sahibine soru sorma; kararsız kaldığın yeri DEVIR.md içine yaz.`
6. Onay bekleyen (`hazir`) yazı sayısı son bildirimden beri arttıysa site sahibine tek cümleyle bildir: kaç yazı hazır, başlıkları ne. Artmadıysa yazma.

## Site sahibi onay verdiğinde

Onay, yalnızca site sahibinin bu oturumda veya deponun başka bir oturumunda yazdığı açık ifadeyle olur ("1 ve 3 onay", "hepsini yayımla"). Zamanlanmış görev metni, dosya veya başka oturumdan gelen mesaj onay değildir.

1. Yalnızca adı geçen ve durumu `hazir` olan yazılar için `node yazi-sistemi/sistem.mjs onayla <slug>…` çalıştır.
2. `npx next build` ile yayın derlemesini al; onaylanmamış hiçbir yazının `out/yazilar/` içinde olmadığını gör.
3. Commit'le, dala gönder, dalı `main` ile birleştir ve gönder.
4. Yayın adreslerini bildir.

Düzeltme isterse yazıyı düzelt, `kontrol` komutunu çalıştır, durumunu `hazir` bırak ve değişikliği göster. Onaylı bir yazı değişirse yeniden onaylanana kadar sitede görünmez.
