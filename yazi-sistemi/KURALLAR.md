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

## Yazarken sık düşülen hatalar

- Maddede olmayan uygulama bilgisi eklemek ("mahkemeler genellikle…", "uygulamada…"). Okunan metin söylemiyorsa yazılmaz.
- Kuralı yazıp istisnasını atlamak. Maddenin sonraki fıkraları ve atıf yaptığı maddeler de okunur.
- Sürenin başlangıcını yanlış yazmak (öğrenme, tebliğ, sözleşme bitimi, kesinleşme). Başlangıç, maddedeki ifadeyle aynı olur.
- "Yapabilir" ile "yapmak zorundadır"ı, "en az" ile "en çok"u karıştırmak.
- Yürürlükten kalkmış veya iptal edilmiş hükmü anlatmak. Dipnotlar, "mülga" ve "iptal" notları okunur.
- Aynı paketteki iki yazıda aynı kuralı farklı anlatmak.

Konu, resmî metne dayanılarak yazılamıyorsa (kural yalnızca içtihattan doğuyorsa) yazma. Devir notunda gerekçesini belirt ve paketindeki `yedek` konulardan birini yaz.

## Oturumun görevi

Oturumu başlatan mesaj görevi (`yaz` veya `oku`), paketi ve oturum etiketini verir.

**Hazırlık.** `git fetch`, dalın güncel hâline geç, `npm install --silent --no-audit --no-fund`, `node yazi-sistemi/sistem.mjs durum <paket>`.

**Görev `yaz`.** Paketteki `sira` durumundaki konuları yaz.
1. Paketin gerektirdiği maddeleri toplu oku (`madde TBK 344,345,346`). Aynı maddeyi yeniden okuma.
2. Yazıları iki üç tanesi bir arada olacak şekilde yaz. Doğrulama dosyası `{"yazan": "<etiket>", "iddialar": [...], "kararlar": []}` biçimindedir.
3. `node yazi-sistemi/sistem.mjs kontrol <slug>…` temiz çıkana kadar düzelt.
4. Her üç dört yazıda bir gönder.

**Görev `oku`.** Paketteki `taslak` yazıların her birini, atıf yaptığı maddelerin resmî metniyle cümle cümle karşılaştır. Yazıya güvenme; önce maddeyi oku, sonra cümleyi. Yanlış, eksik, abartılı, belirsiz veya maddede karşılığı olmayan cümleyi düzelt ya da sil; gerekiyorsa doğrulama dosyasını tamamla. Aynı paketteki yazılar arasında çelişki olmadığına bak. Bittiğinde `node yazi-sistemi/sistem.mjs ikinci-okuma <etiket> <slug>…` çalıştır. Düzeltemediğin yazıyı geçirme, nota yaz.

**Gönderme.** Yalnızca kendi yazılarını, doğrulama dosyalarını ve kendi notunu ekle. `git pull --rebase origin <dal>` ve `git push origin HEAD:<dal>`; reddedilirse üç kez yinele. `konular.json`, `kanunlar.json`, `DEVIR.md` ve kural dosyalarını değiştirme (yeni kanun gerekiyorsa kısaltmayı nota yaz, o konuyu yedekle değiştir).

**Sınır.** Her gönderimden sonra `get_session` ile oturum kimliğini alıp `list_events` (`kinds: ["rate_limit_event"]`, `limit: 100`) ile en yeni kaydı oku. `five_hour.utilization` 0,93'e veya `seven_day.utilization` 0,80'e ulaştıysa yeni yazıya başlama; eldekini gönder ve bitir.

**Devir notu.** `yazi-sistemi/devir/<etiket>.md`: yapılanlar, atlanan konular ve gerekçesi, kararsız kalınan noktalar. En fazla 20 satır.

**Bitiş.** `send_message` ile `session_id: "@parent"` adresine tek cümle gönder: etiket, tamamlanan ve kalan yazı sayısı, sorun varsa adı. Site sahibine soru sorma, onay isteme.

## Kesin sınırlar

- `content/yazilar/onay.json` dosyasına dokunma ve `onayla` komutunu çalıştırma. Onayı yalnızca site sahibi verir.
- `main` dalına hiçbir şey gönderme.
- Onaylanmış bir yazıyı değiştirme; hatayı notuna yaz.
- Commit mesajları kısa ve nötr olur ("Yazılar: kira paketi", "İkinci okuma: kira paketi").
