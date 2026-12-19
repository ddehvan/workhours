# Çalışma Saatleri — Web sürümü (iPhone için)

Sürüm 4.5
- **4.5 ile yeni:** 14 dil: İngilizce, Fransızca, Türkçe, Farsça, Azerbaycanca, İspanyolca, Rusça, Arapça, Pencapça, Hintçe, Çince, İtalyanca, Tagalogca, Ukraynaca; Ayarlar açılır listeleri de şık.
- **4.4 ile yeni:** tam Fransızca, İspanyolca, Rusça, Azerbaycanca ve Arapça; dil seçimi başlığın yanında şık bir açılır listedir.
- **4.3 ile yeni:** tarih alanına tıklayınca veya odaklanınca takvim otomatik açılır; takvim düğmesi kalır ve elle yazmak da mümkündür.
- **4.2 ile yeni:** üst düğmelerde ve rapor/fotoğraf dili seçiminde üç dilin adı da seçili dilde yazılır.
- **4.1 ile yeni:** beş tarih alanının hepsinde otomatik tireyle elle yazma ve takvimden seçme vardır; kesinti/ek ayı açıkça seçilir; yedek ve Excel/CSV mesajları geçicidir ve seçtiğiniz konuma göre yazılır, son yedek dosya adını da gösterir; kaydedilmemiş Ayar değişiklikleri uyarı verir.
- **E-posta eki düzeltildi, Excel/CSV de e-postayla gönderilebilir** (4.0 ile yeni): yedek e-postası Android'de dosyayı .txt uzantısıyla ekler (Chrome paylaşımda .json kabul etmez; geri yüklemek için uzantıyı .json yapın), iPhone'da ise gerçek .json eklenir; yedek metni artık e-postanın içine konulmaz, iptal ile ekleyemeyen tarayıcı sayfa içi mesajlarla ayırt edilir. Rapor menüsünde Excel ve CSV dosyaları için de aynı e-postayla gönderme işareti vardır; Excel Android'de .xlsx.txt olarak eklenir (sondaki .txt kısmını silin), iPhone'da gerçek .xlsx olarak. E-posta dosyası geçicidir ve iptal etmek dosya oluşturmaz.

Kişisel bir maaş uygulaması: giriş/çıkış, günlük ayrıntı, satışlar, komisyon ve aylık kesintilerle **tarih aralığı**, **hafta**, **iki hafta** ve **ay** raporları (tarih aralığı raporu birincidir ve uygulama açıldığında varsayılan olarak, içinde bulunulan aya ayarlı gösterilir). Yalnızca sizin için, kendi telefonunuzda; hesap yoktur ve hiçbir veri sunucuya gönderilmez. Uygulama **Farsça, İngilizce ve Türkçe**dir; ilk açılışta İngilizce başlar, üstteki düğmelerle dili değiştirin, seçiminiz hatırlanır.

## Neler var

- Beş öğeli bir **alt menü**: **Ana sayfa** (yalnızca giriş/çıkış düğmesi ve günün özeti), **Ekle** (satış ekle, manuel saat girişi, kesinti ekle), **Rapor** (maaş hesabı; düzenleme ve silme ile saat/satış/kesinti listeleri, CSV/XLSX çıktısı), **Yedek** ve **Ayarlar**

- Canlı vardiya sayacı ve günün toplamıyla büyük bir **Giriş / Çıkış** düğmesi
- **Giriş/çıkışta fotoğraf ve konum** (3.0'da yeni, ikisi de varsayılan olarak açık; **Ayarlar**'dan istediğinizi kapatabilirsiniz): Giriş/Çıkış düğmesine basınca saat hemen kaydedilir, sonra fotoğraf için kamera açılır ve telefon konumu kaydeder. Tarih, saat, Giriş/Çıkış yazısı ve koordinatlar (doğruluğuyla birlikte) fotoğrafın altında büyük koyu bir bantta, açıkça okunacak şekilde fotoğrafın kendisine yazılır; konum izni vermezseniz veya konum bulunamazsa damgada tarih, saat, yazı ve "Konum yok" görünür. Kamerayı iptal ederseniz veya konum izni vermezseniz saat yine kaydedilir ve kısa bir not gösterilir. **Rapor**da her vardiyanın giriş/çıkış fotoğrafları görünür (büyütmek için fotoğrafa dokunun, kapatmak için tekrar dokunun) ve konumu, OpenStreetMap'i yeni sekmede açan **Haritada gör** bağlantısıyla gösterilir. Tarayıcı ilk seferde kamera ve konum izni ister. Fotoğraflar ve konumlar yalnızca bu telefonda saklanır (fotoğraflar tarayıcının IndexedDB depolamasında, böylece küçük yerel depolama dolmaz) ve hiçbir sunucuya gönderilmez; harita bağlantısı yalnızca siz dokunduğunuzda OpenStreetMap'e bağlanır. Fotoğrafa yazılan metnin dili, uygulama dilinden bağımsız olarak **Ayarlar**dan ayrıca seçilebilir (**Excel raporu ve fotoğraf dili**: فارسی / English / Türkçe). **Fotoğrafı galeriye kaydet** açıkken (varsayılan açık, **Ayarlar**'da) damgalı fotoğraf galeriye de kaydedilir: Android webde Downloads klasörüne indirilir ve galeride görünür; iPhone tarayıcısı fotoğrafı kendisi Fotoğraflar galerisine koyamaz, bu yüzden fotoğraftan sonra **Fotoğrafı galeriye kaydet** düğmesi çıkar, ona dokunun ve **Save Image** seçeneğini seçin. Uygulama içi fotoğraflar çok büyürse bir vardiyanın fotoğrafını **Rapor**da **Fotoğrafı sil** düğmesiyle silin ya da **Ayarlar**da uygulama içi fotoğrafların sayısını ve yaklaşık boyutunu görüp **Tüm fotoğrafları sil** ile hepsini kaldırın; yalnızca uygulama içi kopya silinir, saatleriniz, konumlar ve maaşınız aynen kalır ve telefon galerisine kaydedilen kopya silinmez.
- **Manuel saat girişi ve düzeltme**: giriş veya çıkış yapmayı unuttuysanız **Ekle** menüsündeki "Manuel saat girişi" kartından ekleyin; her rapor satırında da **Düzenle** ve **Sil** düğmeleri vardır. Gece vardiyaları (gece yarısından sonra çıkış) doğru hesaplanır
- Başlangıç/bitiş tarihi seçicileriyle **tarih aralığı** raporu birincidir ve uygulama açıldığında gösterilen odur; ardından önceki/sonraki dönem düğmeleriyle hafta (Pazartesi başlangıçlı), iki hafta ve ay raporları gelir; toplam saat ve gün gün ayrıntı. Her raporda seçili dönemin maaş hesabı alt alta ve her zaman görünür: toplam saat, temel tutar, satış toplamı, komisyon, kesintiler, ekler ve net tutar
- Ayarlar'da **saat ücreti**; her günün tutarı ve her raporun toplam tutarı (saat × ücret) gösterilir
- **Satış ekle**, **Ekle** menüsündedir: her satış için fatura numarasını, tarihi, **satış tutarını** ve **"Nakit satış, vergi alınmadı"** işaretini girersiniz; satışlar düzenlenebilir veya silinebilir. Nakit satışlarda vergi alınmaz: nakit işaretiyle vergi sıfır olur ve komisyon satış tutarının tamamı üzerinden hesaplanır; işaret yoksa kartlı satıştır ve tutar vergi dahildir
- **Komisyon**: yüzde Ayarlar'dadır ve her zaman vergi öncesi tutar üzerinden hesaplanır (nakit: tutarın tamamı; kart: vergi dahil tutar, varsayılan %13 vergiyle 1,13'e bölünür).
- Satış toplamları gösterilir: toplam faturalanan, toplam vergi ve toplam komisyon
- **Aylık kesintiler**: **Ekle** menüsünden eklenir (formda kesintinin hangi ay için olduğu yazar); kesinti listesi **Rapor** menüsünde her zaman görünür; kendiniz girersiniz: serbest bir başlık (örn. "Koltuk taksitleri") ve tutar, **her ay tekrarla** seçeneğiyle. Tekrar eden kesinti, oluşturduğunuz aydan itibaren otomatik görünür; listedeki her kesintinin ekler gibi **Düzenle** ve **Sil** düğmesi vardır; düzenleme başlığını, tutarını ve aylık tekrarını değiştirir, silerseniz tüm aylardan kaldırılır
- Rapordaki **maaş hesabı**, seçili dönem hangisi olursa olsun (tarih aralığı, hafta, iki hafta veya ay) her zaman görünür ve her satır ayrıdır, sıfır olsa bile: toplam saat, temel tutar (saat × saat ücreti), satış toplamı, komisyon, toplam kesintiler ve **net tutar** (temel tutar + komisyon − kesintiler)
- Seçilen raporun, seçili uygulama dilinde Excel çıktısı, **CSV** veya gerçek **.xlsx** dosyası olarak (sayılar sayı olarak kalır, Excel'de toplayabilirsiniz); her çıktıda aynı maaş hesabı satırları (toplam saat, temel tutar, satış toplamı, komisyon, kesintiler, ekler, net tutar) ile ayrıntılı satışlar (fatura numarası, satış türü, satış tutarı, vergi, fatura toplamı, komisyon) ve kesintiler de yer alır
- Mola, izin veya fazla mesai yoktur

- **Excel ve CSV kaydetme yolu** (3.7 ile yeni): Excel (.xlsx) ve CSV çıktısı, Yedek al ile aynı klasör ve dosya adı seçme penceresini açar, böylece rapor dosyasının nereye kaydedileceğini siz seçersiniz; pencereyi iptal etmek hiçbir şey kaydetmez. iPhone Safari gibi seçicisi olmayan tarayıcılar raporu, yedek yedeği gibi, doğrudan Downloads klasörüne indirir. Seçiciden önce ekstra onay yoktur.
- **Ayarlar**daki **Tehlikeli alan** (3.5 ile yeni) iki ayrı düğme içerir. **Tüm verileri temizle**, iki onaydan sonra tüm kayıtları (giriş/çıkış saatleri, satışlar, kesintiler, ekler ve uygulama içi fotoğraflar) siler, ayarlarınızı ve dilinizi korur; telefon galerinize kaydedilen fotoğraflar silinmez ve önce yedek almanız önerilir. **Varsayılan ayarlara dön** yalnızca ayarları ilk açılış varsayılanlarına döndürür (İngilizce uygulama ve Excel raporu/fotoğraf dili, saat ücreti ve komisyon 0, vergi %13, hafta Pazartesi başlar, iki haftalık dönem bugün başlar, fotoğraf/konum/galeriye kaydetme açık, fotoğrafı uygulama içinde kaydetme kapalı) ve tüm kayıtlarınızı korur.

## Yedekleme — önemli

- **Sayfa içi kaydetme mesajları** (3.9 ile yeni): Excel ve CSV dosyalarının kaydedildi, iptal edildi veya kaydedilemedi mesajı, yedek mesajı gibi sayfanın içinde, dışa aktarma düğmelerinin altında görünür; OK gerektiren ayrı bir pencere açılmaz.
- **Geçici e-posta dosyası** (3.9 ile yeni): e-postayla gönderilen yedek dosyası geçicidir; webde yalnızca bellektedir, APK'da ise e-posta uygulamasından döndükten sonra veya sonraki açılışta silinen tek bir geçici önbellek dosyasıdır. İptal etmek veya göndermemek hiçbir yedek dosyası oluşturmaz veya indirmez, bin kez göndermeye basıp vazgeçseniz bile.
- **Yedekleme**nin ekranın altında kendi menüsü vardır. **Yedek al**, nereye kaydedeceğinizi seçmeniz için klasör ve dosya adı seçme penceresini açar (varsayılan Downloads); iPhone Safari gibi seçicisi olmayan tarayıcılar doğrudan Downloads klasörüne indirir. Yedek dosyasının adı tarih, saat ve sürümü içerir, örneğin `workhours-backup-2026-12-18-0308-v4.0.json`. **Yedeği geri yükle** adı ne olursa olsun yalnızca yedek (json) dosyalarını gösterir ve mevcut verilerin yerine koyar. Konumlar yedeğe her zaman konulur, damgalı fotoğraflar da sıkıştırılmış olarak konulur; yedeğin tamamı yaklaşık 8 MB'den büyük olacaksa dosyanın çok büyümemesi için fotoğraflar o dosyaya konulmaz (konumlar dahil diğer her şey yine kaydedilir ve uygulama bunu söyler). Geri yükleme fotoğraflı da fotoğrafsız da çalışır, eski sürümlerin yedekleri de geri yüklenir
- **E-postayla da gönder**: işareti açın, e-postanızı girin ve yalnızca **E-postayla gönder** düğmesine basın. **Yedek al** her zaman klasör ve dosya adı seçme penceresini açar (seçicisi olmayan tarayıcıda doğrudan indirir) ve e-posta işareti bunu hiç değiştirmez. Yedek, e-postanın içinde metin olarak değil, ekli dosya olarak gönderilir: paylaşım penceresi doğrudan açılır, e-posta uygulamanızı seçersiniz, dosya zaten eklidir, hiçbir şey indirilmez. Android'de yedek .txt uzantısıyla eklenir (Chrome'un paylaşım listesinde .json yoktur); geri yüklemek için uzantıyı .json yapın. iPhone'da .json dosyasının kendisi eklenir. E-posta dosyası geçicidir ve yalnızca bellektedir; iptal etmek veya göndermemek hiçbir dosya oluşturmaz veya indirmez, kaç kez iptal ederseniz edin. Tarayıcı dosyayı ekleyemezse sayfa içi mesaj uygulamayı Chrome veya Safari içinde açmanızı söyler; yedek metni e-postanın içine konulmaz. E-posta adresiniz bu telefonda hatırlanır
- Uygulamanın önceki sürümünün yedek dosyaları hâlâ geri yüklenebilir; eski tek aylık satış tutarı otomatik olarak o ayın 1'i tarihli tek satış kaydına çevrilir ve eski taksit/peşinat alanları yok sayılır
- Veriler yalnızca bu telefonun tarayıcı depolamasında saklanır, hiçbir sunucuda değil. Safari verilerini temizlerseniz veya telefon değiştirirseniz kayıtlar kaybolur; bu yüzden düzenli yedek alın ve dosyayı güvenli bir yerde saklayın

## iPhone ana ekranına kurulum

1. Uygulama bağlantısını iPhone'da **Safari**'de açın (özellikle Safari, başka tarayıcı değil).
2. **Paylaş**'a dokunun (yukarı oklu kare).
3. **Ana Ekrana Ekle**'yi, sonra **Ekle**'yi seçin.
4. "Çalışma Saatleri" simgesi ana ekranda durur ve diğer uygulamalar gibi açılır. İlk açılıştan sonra çevrimdışı da çalışır.

Bu sürümün haftalık yenilemesi yoktur ve Mac gerekmez.

## GitHub Pages'te yayınlama

Bu klasör GitHub Pages için hazırdır (göreli yollar, .nojekyll dahil):

1. Örneğin **workhours** adında herkese açık bir GitHub deposu oluşturun.
2. Bu klasördeki tüm dosyaları depo köküne koyun: index.html, manifest.webmanifest, sw.js, simgeler ve .nojekyll.
3. Depoda **Settings**, sonra **Pages**'e gidin; Build and deployment altında **Deploy from a branch**, dal **main**, klasör **/(root)** seçip kaydedin.
4. Birkaç dakika sonra uygulama bağlantısı hazırdır: https://USERNAME.github.io/workhours/ (USERNAME GitHub kullanıcı adınızdır).
5. O bağlantıyı iPhone'da Safari'de açın ve Paylaş, ardından Ana Ekrana Ekle kullanın.

İlk açılıştan sonra uygulama çevrimdışı çalışır ve giriş yaptıktan sonra uygulamayı kapatmak kaydı kaybettirmez. GitHub'a yeni sürüm gönderildiğinde uygulama, internetle bir sonraki açılışında kendini günceller; verileriniz yerinde kalır.

Not: index.html'i telefonda doğrudan açmak (HTTPS bağlantısı olmadan) çalışır ama ana ekran kurulumu ve çevrimdışı modu eksik olur.

- Additions (اضافات / Ekler) work like deductions: add title, amount and optional monthly repeat in the Add menu; total additions are added in the salary breakdown and exports.

Fotoğraflar yalnızca kullanıcının kendisi için giriş/çıkış kanıtıdır, resmi belge değildir.
