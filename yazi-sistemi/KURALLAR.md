# Yazım kuralları

Amaç: insanların sık sorduğu hukuki soruları sade, doğru ve kaynağıyla anlatmak.
Bu dosya yazı yazan her oturum için bağlayıcıdır.

## Doğruluk

1. Her hukuki cümle, **o oturumda resmî metninden okunmuş** bir maddeye dayanır. Hafızadan, blogdan, haber sitesinden bilgi yazılmaz.
   Madde metni: `node yazi-sistemi/sistem.mjs madde TBK 352` (geçici madde için `madde TBK geçici 2`). Kanun listede yoksa `kanunlar.json` dosyasına eklenir.
2. Maddenin bütün fıkralarını, istisnalarını ve dipnottaki değişiklikleri oku. İstisna, sonucu değiştiriyorsa yazıda yer alır.
3. Yazıda geçen her madde için `dogrulama/<slug>.json` dosyasına iddia ve resmî metinden **aynen** alınmış alıntı girilir. Denetim, alıntıyı resmî metinle karşılaştırır.
4. Emin olunmayan cümle yazılmaz. Uygulamada farklı görüş varsa bu söylenir ya da konu dışarıda bırakılır.
5. Yargı kararı yalnızca resmî kaynakta (Yargıtay Karar Arama, Anayasa Mahkemesi Kararlar Bilgi Bankası, Resmî Gazete) tam metni okunduysa yazılır. Esas ve karar numarası hafızadan yazılmaz. Kayıt: `{"mahkeme","esas","karar","tarih","kaynak","alinti","okunma"}`. Karar okunamadıysa yazı yalnızca kanuna dayanır.
   - Yargıtay Karar Arama doğrulama kodu (captcha) istiyor. Kodu aşmaya çalışma. Yargıtay kararı yalnızca Resmî Gazete'de yayımlanmışsa (içtihadı birleştirme kararları) ya da site sahibi karar metnini verdiyse kullanılır.
   - Anayasa Mahkemesi bilgi bankası normal tarayıcıyla açılıyor; Playwright ile sayfa ziyaret edilerek okunabilir. Arka plan servisine doğrudan istek atma, yetki istiyor.
6. Her yıl değişen tutar, oran ve sınırlar (parasal sınırlar, harçlar, tavanlar) yazılmaz; "her yıl yeniden belirlenir" denir.
7. Hesap örneğindeki sayının örnek olduğu açıkça söylenir.

## Dil

- İlk paragraf soruyu doğrudan yanıtlar. Giriş süsü yoktur.
- Kısa cümle, günlük kelime. Zorunlu terim ilk geçtiğinde parantez içinde açıklanır.
- Ara başlıklar okurun soracağı sorulardır. Uzun madde listesi yerine kısa paragraf; karşılaştırma varsa tablo.
- "Mutlaka", "kesinlikle", "hemen" gibi abartılar kullanılmaz. Okura "siz" diye seslenmeden, tarafsız anlatılır.
- Uzunluk 350–1400 kelime. Uzatmak için cümle eklenmez.

## Yazıda bulunmayacaklar

Çağrı veya iletişim yönlendirmesi, büro tanıtımı, övgü ve uzmanlık iddiası, sonuç vaadi, gerçek dava veya müvekkil örneği, başka siteye bağlantı, avukata başvurma tavsiyesi.

## Biçim

`content/yazilar/<slug>.md` dosyası şu üst bilgiyle başlar; başlık, kategori ve slug `konular.json` ile aynı olur:

    ---
    baslik: Kiracı Hangi Durumlarda Tahliye Edilir?
    ozet: 90–170 karakterlik, yazıyı özetleyen tek veya iki cümle.
    kategori: Kira
    kontrol: 2026-12-27
    ---

- `kontrol`, mevzuatın okunduğu gündür.
- Atıf biçimi yalnızca `(TBK m. 350, 352)`, `(HUAK m. 18/B)`, `(TBK geçici m. 2)`, birden fazla kanun için `(İİK m. 83; İş K. m. 35)`. Kısaltmalar `kanunlar.json` anahtarlarıdır. "352. madde" yazılmaz.
- Örnek olarak `kiraci-hangi-durumlarda-tahliye-edilir` yazısına ve doğrulama dosyasına bak.

## Oturum akışı

1. Dalı güncelle, `DEVIR.md` dosyasını oku, `npm install` ve `node yazi-sistemi/sistem.mjs durum` çalıştır.
2. **Sınır kontrolü.** `get_session` ile oturum kimliğini al; `list_events` aracını bu kimlik, `kinds: ["rate_limit_event"]` ve `limit: 100` ile çağır. En yeni kayıttaki `unifiedWindows.five_hour.utilization` 0,70'e veya `seven_day.utilization` 0,80'e ulaştıysa yeni yazıya başlama, 5. adıma geç. Bu kontrolü her yazıdan önce yinele. Değer okunamıyorsa oturumda en fazla iki yazı yaz.
3. **İkinci okuma.** Durumu `taslak` olan yazıları yazan oturum sen değilsen, her birini maddelerin resmî metniyle satır satır yeniden karşılaştır. Yanlış, eksik veya abartılı cümleyi düzelt. `kontrol` komutu temizse `konular.json` içinde durumunu `hazir` yap. Kendi yazdığın yazıyı `hazir` yapma.
4. **Yeni yazı.** `konular.json` sırasıyla en fazla dört yazı yaz. Her yazıdan sonra `kontrol` komutunu temiz çıkana kadar çalıştır, durumunu `taslak` yap, commit'le ve dala gönder.
5. `TASLAK=1 npx next build` ile derlemenin geçtiğini gör. `DEVIR.md` dosyasını güncelle, commit'le, gönder ve oturumu bitir.

## Kesin sınırlar

- `content/yazilar/onay.json` dosyasına dokunma ve `onayla` komutunu çalıştırma. Onayı yalnızca site sahibi verir.
- `main` dalına hiçbir şey gönderme.
- Onaylanmış bir yazıyı değiştirme. Hata görürsen `DEVIR.md` içinde "Onaylı yazıda düzeltme gerekiyor" başlığı altına yaz.
- Commit mesajları kısa ve nötr olur ("Yazı ekle: …", "İkinci okuma: …").
