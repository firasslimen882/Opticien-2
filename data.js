const U='ckfinder/images/'
export const P={about:'/tr/page/HAKKIMIZDA',services:'/tr/page/HIZMETLERIMIZ',brands:'/tr/video-galeri/markalar',faq:'/tr/blog/21/sık-sorulan-sorular',contact:'/main/contact'}
export const nav=[['ANA SAYFA','/'],['HAKKIMIZDA',P.about],['HİZMETLERİMİZ',P.services],['MARKALAR',P.brands],['SIK SORULAN SORULAR',P.faq],['İLETİŞİM',P.contact]]
export const intro="Defne Optik olarak, optik sektöründe 1974'ten beri gözlüğün merkezi olan İstanbul Sirkeci'de hizmet vermekteyiz."
export const about=[intro,'Bu deneyimimizi en teknolojik cihazlara yaptığımız yatırımlarla daima ileriye taşımaktayız.','Müşteri memnuniyeti en hassas konumuzdur.','Biliyoruz ki sunduğumuz kalite ve hizmet bu memnuniyeti beraberinde getirecektir.','Dünyaca ünlü markaların en yeni koleksiyonlarını % 100 orjinallik garantisi ile temin ediyoruz.','Barkod sistemi ile müşterilerimizin beğenisine sunuyoruz.']
export const address='Hobyar Mahallesi, Mimar Kemalettin Caddesi, Gençten Ticaret Merkezi No:6C 34112 Sirkeci/Fatih İstanbul'
export const logo=U+'logo/defne-optil-logo-yeni.JPG'
export const slides=[U+'slider/line-art-charmant-slider-calismasi.JPG',U+'markalar/defne-optik-markalar-slider-calismasi1.JPG']
export const photos=['defne-optik.jpg','defne-optik4.jpg','defne-optik2.jpg'].map(f=>U+'gorseller/'+f)
export const team=[['Eda AYHAN',U+'gorseller/20200305_152842_site.jpg'],['Hüsnü TAŞPINAR',U+'gorseller/20200305_141102_site.jpg']]
export const services=`SGK Anlaşmalı Hizmet|SGK hakkınızı kullanabilme imkanı|sgk
Garanti|Tüm optik ve güneş gözlüklerinde 2 yıl garanti|garanti
Profesyönel Yönlendirme|Yüz şeklinize ve modaya uygun çerçeve seçimi|profesyonel
% 100 Orjinal Ürün|Tüm ürünlerinlerin orjinallik garantisi|original
Ücretsiz Kargo|Tüm ürünlerimizde ücretsiz kargo imkanı|kargo
Hediye Paketi|Ücretsiz hediye paketi imkanı|hediye
Satış sonrası Hizmet|Müşteri memnuniyetini devamlı kılan orjinal yedek parça temini|satis-sonrasi
Bebek - Çocuk - Genç Gözlük|Her yaşa uygun trend gözlük koleksiyonları|cocuk
% 100 Müşteri Memnuniyeti|Fiyat ve doğru işçiliğin doğal sonucu dünyaca ünlü markaların ürünleri|musteri-mem
Bakım Hizmeti|Defne Optik'ten satın alınmamış olsa bile tüm gözlükleriniz için ömür boyu ücretsiz Ultrasonik temizlik, vida ve plaket değişimi|bakim
Mavi Işık Testi|Defne Optik'ten satın alınmamış olsa bile tüm optik gözlük camlarınızın mavi ışık korumasının ücretsiz % ölçümü|isik
Ultraviolet Işık Testi|Defne Optik'ten satın alınmamış olsa bile tüm optik gözlük camlarınızın UV korumasının ücretsiz % ölçümü|ultraviole
Tamir|Optik ve güneş gözlüklerinize kaynak imkanı|tamir
Aksesuar|Gözlük kılıfı, gözlük ipi, temizleme bezi ve spreyi|gunes-gozlugu
Teknoloji|Son teknoloji cihazlarla cam kesimi ve cam ölçümü|teknoloji
Dil Desteği|İngilizce satış imkanı|dil-destegi
Odaklama|Profesyonel odaklama hizmeti|focus
Güleryüzlü Hizmet|Güler yüzlü, ilgili ve tecrübeli profesyoneller ile özel bir deneyim|guler-yuzlu`.split('\n').map(l=>{const[t,d,i]=l.split('|');return{t,d,i:U+`iconlar/hizmetler-${i}.png`}})
export const brands=`Armani Exchange|blancia-milango-banner-4.jpg|01s32FvOmo4
Blancia Milano|blancia-milango-banner.JPG|uGE3MkwiHiQ
Burberry London England|burberry-london-england-banner-4.jpg|im_XokuRgvU
Bvlgari Roma|bvlgari-roma-banner-4.jpg|SxeZYW2T8rw
Cerruti 1881|cerruti-1881.JPG
Despada|despada-banner.JPG|50n3Tzrv4nI
Dolce Gabbana|dolce-gabbana-banner-4.jpg|mLIouassoAE
Emporio Armani|emporio-armani-banner-4.jpg|gwmnfGJTEGw
Fisher Price|fisher-price.jpg
Fred|fred-banner-2.jpg
Giorgio Armani|giorgio-armani-banner-3.jpg|8am8U7a6a5w
Hermossa|hermossa-banner-2.jpg|4km6RRPr1mA
Hickmann|hickmann.JPG|li0Cb6JwLQc
Loewe|loewe-banner.JPG
Michael Kors|michael-kors-banner-2.jpg|KL5RrzwajTc
Miu Miu Eyewear|miu-miu-eyewear-banner-4.jpg|8nrAYV2fl0k
Persol|persol-banner-5.jpg|VQy20n6jQnk
Post Malone|post-malone-banner-1.jpg|mSdyPlR0wac
Prada|prada-banner-1.jpg|3WsgXyZNTkg
Rayban|rayban-banner-1.jpg|xLPRAjKVwoY
Slastik|slastik-banner-4.jpg|V4XyCdyMRrI
Valentino|valentino-banner-3.jpg|B6r3PspWFok
Versace|versace-banner-2.jpg|Ammg3uae5IM
Vogue|gigi-hadid-for-vogue-eyewear-banner-4.jpg|mal6FjTihBE`.split('\n').map(l=>{const[n,f,v]=l.split('|');return{n,img:U+'markalar/'+f,v}})
export const logos='armani-exchange-logo-4 arnette-logo blancia-milano-marka-1 burberry-logo bvlgari-logo dakley-logo dolce-gabbana-logo emporio-armani-logo-1 fred-marka-1 giorgio-armani-logo-1 loewe-marka-2 logo-cerruti-1881 logo-hermossa logo-hickmen-1881 michael-kors-logo-1 miu-miu-logo oliver-poeples persol-logo postmalone-logo-1 prada-eyewear-logo rayban-logo slastik-marka-1 valentina-logo versace-logo vogua-logo'.split(' ').map(n=>`gallery/${n}.png`)
export const posts=[[72,'Bebeklerde-Cocuklarda-ve-Genclerde-Gozluk-Kullanimi','Bebeklerde Çocuklarda ve Gençlerde Gözlük Kullanımı','genclerde-gozluk-kullanimi-1.jpg'],[71,'Neden-gunes-gozlugu-kullanmaliyiz','Neden güneş gözlüğü kullanmalıyız?','Neden-gunes-gozlugu-kullanmaliyiz-1.jpg'],[70,'Presbiyopi-nedir','Presbiyopi nedir?','Presbiyopi-nedir-1.jpg'],[69,'Astigmatizma-Nedir','Astigmatizma Nedir?','astigmatizma-nedir.JPG'],[68,'Miyopi-Uzagi-gorememe-Nedir','Miyopi (Uzağı görememe) Nedir?','Miyopi-1.jpg'],[67,'Hipermetropi-Yakini-gorememe-Nedir','Hipermetropi (Yakını görememe) Nedir?','yakini-gormeme.JPG']].map(([id,s,t,f])=>({url:`https://www.defneoptik.com.tr/tr/post/${id}/${s}`,t,img:U+'haber/'+f}))
