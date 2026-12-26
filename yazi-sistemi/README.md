# Yazı sistemi

Yazılar bulutta, zamanlanmış oturumlarla hazırlanır. GitHub Actions kullanılmaz.

| Adım | Ne olur |
|---|---|
| Sıra | `konular.json` içindeki 100 konu sırayla yazılır |
| Taslak | Her cümle resmî mevzuat metnine dayandırılır, alıntılar otomatik denetlenir |
| İkinci okuma | Yazıyı yazmayan başka bir oturum, metni baştan kontrol eder |
| Onay | Yalnızca site sahibi verir; onaysız yazı siteye çıkmaz |
| Yayın | Onaylanan yazı siteye ve site haritasına eklenir |

**Onay vermek:** "Yazılar: yönetici" oturumuna "1, 2 ve 5 onay" gibi yazmak yeterlidir. Düzeltme de oradan istenir.

**Okumak:** Taslaklar, çalışma dalının Vercel önizlemesinde `/yazilar/` sayfasında "Taslak" etiketiyle görünür.

**Onay kilidi:** Onay, yazının o anki metnine bağlanır (`content/yazilar/onay.json`). Metin sonradan değişirse yazı yeniden onaylanana kadar yayından kalkar.

**Durum:** `node yazi-sistemi/sistem.mjs durum`
