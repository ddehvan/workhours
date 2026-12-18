# Çalışma Saatleri — Web sürümü (iPhone için)

Sürüm 2.0

Kişisel bir maaş uygulaması: giriş/çıkış, günlük ayrıntı, satışlar, komisyon ve aylık kesintilerle **tarih aralığı**, **hafta**, **iki hafta** ve **ay** raporları (tarih aralığı raporu birincidir ve uygulama açıldığında varsayılan olarak, içinde bulunulan aya ayarlı gösterilir). Yalnızca sizin için, kendi telefonunuzda; hesap yoktur ve hiçbir veri sunucuya gönderilmez. Uygulama **Farsça, İngilizce ve Türkçe**dir; ilk açılışta İngilizce başlar, üstteki düğmelerle dili değiştirin, seçiminiz hatırlanır.

## Neler var

- Beş öğeli bir **alt menü**: **Ana sayfa** (yalnızca giriş/çıkış düğmesi ve günün özeti), **Ekle** (satış ekle, manuel saat girişi, kesinti ekle), **Rapor** (maaş hesabı; düzenleme ve silme ile saat/satış/kesinti listeleri, CSV/XLSX çıktısı), **Yedek** ve **Ayarlar**

- Canlı vardiya sayacı ve günün toplamıyla büyük bir **Giriş / Çıkış** düğmesi
- **Manuel saat girişi ve düzeltme**: giriş veya çıkış yapmayı unuttuysanız **Ekle** menüsündeki "Manuel saat girişi" kartından ekleyin; her rapor satırında da **Düzenle** ve **Sil** düğmeleri vardır. Gece vardiyaları (gece yarısından sonra çıkış) doğru hesaplanır
- Başlangıç/bitiş tarihi seçicileriyle **tarih aralığı** raporu birincidir ve uygulama açıldığında gösterilen odur; ardından önceki/sonraki dönem düğmeleriyle hafta (Pazartesi başlangıçlı), iki hafta ve ay raporları gelir; toplam saat ve gün gün ayrıntı. Her raporda seçili dönemin maaş hesabı alt alta ve her zaman görünür: toplam saat, temel tutar, satış toplamı, komisyon, kesintiler ve net tutar
- Ayarlar'da **saat ücreti**; her günün tutarı ve her raporun toplam tutarı (saat × ücret) gösterilir
- **Satış ekle**, **Ekle** menüsündedir: her satış için fatura numarasını, tarihi, **satış tutarını**, **teslimatı** ve **"Nakit satış, vergi alınmadı"** işaretini girersiniz; satışlar düzenlenebilir veya silinebilir. **Fatura toplamı = satış tutarı + teslimat**. Nakit satışlarda vergi alınmaz: nakit işaretiyle vergi sıfır olur ve komisyon teslimat hariç satış tutarının tamamı üzerinden hesaplanır; işaret yoksa kartlı satıştır ve tutar vergi dahildir
- **Komisyon**: yüzde Ayarlar'dadır ve ne üzerinden hesaplanacağını siz seçersiniz: teslimat hariç vergi öncesi tutar (varsayılan) veya vergi ve teslimat dahil fatura toplamı. Vergi oranı da Ayarlar'dadır, varsayılan Ontario HST %13'tür; kartlı satışlarda vergi, vergi dahil tutardan ayrılır, nakit satışlarda vergi sıfırdır
- Satış toplamları gösterilir: toplam faturalanan, toplam vergi, toplam teslimat ve toplam komisyon
- **Aylık kesintiler**: **Ekle** menüsünden eklenir (formda kesintinin hangi ay için olduğu yazar); kesinti listesi **Rapor** menüsünde her zaman görünür; kendiniz girersiniz: serbest bir başlık (örn. "Koltuk taksitleri") ve tutar, **her ay tekrarla** seçeneğiyle. Tekrar eden kesinti, oluşturduğunuz aydan itibaren otomatik görünür; silerseniz tüm aylardan kaldırılır
- Rapordaki **maaş hesabı**, seçili dönem hangisi olursa olsun (tarih aralığı, hafta, iki hafta veya ay) her zaman görünür ve her satır ayrıdır, sıfır olsa bile: toplam saat, temel tutar (saat × saat ücreti), satış toplamı, komisyon, toplam kesintiler ve **net tutar** (temel tutar + komisyon − kesintiler)
- Seçilen raporun, seçili uygulama dilinde Excel çıktısı, **CSV** veya gerçek **.xlsx** dosyası olarak (sayılar sayı olarak kalır, Excel'de toplayabilirsiniz); her çıktıda aynı maaş hesabı satırları (toplam saat, temel tutar, satış toplamı, komisyon, kesintiler, net tutar) ile ayrıntılı satışlar (fatura numarası, satış türü, satış tutarı, vergi, teslimat, fatura toplamı, komisyon) ve kesintiler de yer alır
- Mola, izin veya fazla mesai yoktur

## Yedekleme — önemli

- **Yedekleme**nin ekranın altında kendi menüsü vardır. **Yedek al**, nereye kaydedeceğinizi seçmeniz için klasör ve dosya adı seçme penceresini açar (varsayılan Downloads); iPhone Safari gibi seçicisi olmayan tarayıcılar doğrudan Downloads klasörüne indirir. Yedek dosyasının adı tarih, saat ve sürümü içerir, örneğin `workhours-backup-2026-12-18-0308-v2.0.json`. **Yedeği geri yükle** adı ne olursa olsun yalnızca yedek (json) dosyalarını gösterir ve mevcut verilerin yerine koyar
- **E-postayla da gönder**: işareti açın, e-postanızı girin ve yalnızca **E-postayla gönder** düğmesine basın. **Yedek al** her zaman klasör ve dosya adı seçme penceresini açar (seçicisi olmayan tarayıcıda doğrudan indirir) ve e-posta işareti bunu hiç değiştirmez. Yedek, e-postanın içinde metin olarak değil, ekli dosya olarak gönderilir: paylaşım penceresi doğrudan açılır, e-posta uygulamanızı seçersiniz, dosya zaten eklidir, hiçbir şey indirilmez ve uygulamada hiçbir mesaj gösterilmez (iptal de sessizdir). Tarayıcı .json dosyasını kabul etmezse (Chrome'un paylaşım listesinde .json yoktur), aynı yedek .txt uzantısıyla eklenir; geri yüklemek için uzantıyı .json yapın. Yalnızca paylaşım hiç mümkün değilse yedek dosyası sessizce ve uygulamada mesaj olmadan indirilir ve kısa bir notla e-posta açılır; göndermeden önce indirilen dosyayı Downloads klasöründen kendiniz ekleyin. Yedek metni, tüm ek yolları başarısız olursa e-postanın içine konulur ve bu durumda uygulamada kısa bir not gösterilir. E-posta adresiniz bu telefonda hatırlanır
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
