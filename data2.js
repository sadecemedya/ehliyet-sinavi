// Ek konu notları ve sorular (sınavlarda sık çıkan konulara göre genişletilmiş banka)
(function () {
  const M = id => MODULES.find(m => m.id === id);
  const add = (id, list) => list.forEach(([q, o, a, e, l]) => M(id).questions.push({ q, o, a, e, l }));

  // ---------- TRAFİK: yeni konu notları (9–12) ----------
  M("trafik").lessons.push(
    { t: "Duraklama ve park yasakları", h: `
      <h4>Duraklamanın yasak olduğu yerler</h4>
      <div class="chips"><span>Yaya geçitleri</span><span>Kavşaklar</span><span>Tüneller</span><span>Köprüler</span><span>Demiryolu geçitleri</span><span>Tepe üstleri ve virajlar</span></div>
      <h4>Park etmenin yasak olduğu yerler</h4>
      <ul><li>Duraklamanın yasak olduğu <b>her yerde</b> park da yasaktır.</li>
      <li>Otobüs, tramvay durakları ve <b>yangın muslukları</b> önü, garaj ve geçiş yolu girişleri, engelli rampaları.</li></ul>
      <h4>Doğru park</h4>
      <ul><li>İki yönlü yolda araç, <b>sağ kenara ve trafik akış yönünde</b> park edilir.</li>
      <li>Park ederken <b>el freni</b> çekilir, araç vitese takılır (yokuşta tekerlekler kaldırıma doğru çevrilir).</li>
      <li>Kapı açmadan önce arkadan gelen araç ve bisikletliler kontrol edilir.</li>
      <li>Yerleşim yeri dışında gece duraklayan ve park eden araçların <b>park lambaları</b> yakılır.</li></ul>
      <div class="tip">💡 Kural basit: <b>Duraklama yasaksa park da yasaktır.</b> Tersi her zaman doğru değil: "Park yasak" levhası olan yerde kısa süre duraklanabilir.</div>` },
    { t: "Otoyol ve şerit kuralları", h: `
      <ul><li>Otoyola <b>yaya, bisiklet, motorlu bisiklet, traktör</b> ve lastik tekerlekli iş makineleri giremez.</li>
      <li>Otoyolda <b>geri gitmek, U dönüşü yapmak, duraklamak ve park etmek</b> yasaktır.</li>
      <li>Çok şeritli yollarda normalde <b>sağ şerit</b> izlenir; sol şerit geçme içindir.</li>
      <li>Şerit değiştirirken: <b>ayna → kör nokta → sinyal</b>, sonra yavaşça geç.</li>
      <li>Otoyola girerken <b>hızlanma şeridinde</b> hızlanılır, otoyoldaki araçlara yol verilerek katılınır.</li>
      <li>Çıkarken önceden sağ şeride geçilir, <b>yavaşlama şeridinde</b> yavaşlanır.</li>
      <li>Arıza olursa emniyet şeridine çekilir, dörtlü flaşör yakılır, reflektör konur, yolcular bariyerin dışında bekler.</li></ul>` },
    { t: "Yayalar, çocuklar ve diğer yol kullanıcıları", h: `
      <ul><li>Yaya yolu yoksa yayalar <b>taşıt yolunun en solundan</b>, karşıdan gelen trafiği görerek yürür.</li>
      <li><b>Beyaz bastonlu</b> (görme engelli) yayaya her durumda durup yol verilir.</li>
      <li><b>Okul geçidi</b> levhasında yavaşlanır, çocuklara karşı çok dikkatli olunur.</li>
      <li>Bisikletli ve motosikletliyi geçerken <b>yeterli yan mesafe</b> bırakılır.</li>
      <li>Çocuklar yaşına ve boyuna uygun <b>çocuk koltuğu</b> ile, tercihen arka koltukta taşınır.</li>
      <li>Hayvan sürüsüyle karşılaşınca yavaşlanır, gerekirse durulur, korna çalınmaz.</li></ul>` },
    { t: "Yük, çekme, belgeler ve muayene", h: `
      <ul><li>Yük araçtan taşıyorsa ucuna <b>gündüz kırmızı flama/bez, gece kırmızı ışık</b> konur.</li>
      <li>Arızalı araç çekilirken çekilen aracın direksiyonunda <b>sürücü belgesi olan</b> biri bulunur.</li>
      <li>Araç kullanırken yanında bulunacaklar: <b>sürücü belgesi, araç tescil belgesi (ruhsat), zorunlu trafik sigortası poliçesi</b>.</li>
      <li><b>Zorunlu trafik sigortası</b>, kazada <u>üçüncü kişilere</u> verilen zararı karşılar.</li>
      <li>Yeni hususi otomobil ilk muayeneye <b>3 yıl</b> sonra, daha sonra <b>2 yılda bir</b> girer.</li></ul>` }
  );

  add("trafik", [
    ["Aşağıdakilerden hangisi duraklamanın yasak olduğu yerlerdendir?", ["Yaya geçitleri", "Geniş yolun sağ kenarı", "Park cebi", "Otopark"], 0, "Yaya geçitleri, kavşaklar, tüneller, köprüler ve demiryolu geçitlerinde <b>duraklamak yasaktır</b>.", 9],
    ["Aşağıdakilerden hangisinin önüne park etmek yasaktır?", ["Boş arsa", "Otobüs durağı ve yangın musluğu", "Park cebi", "Mavi P levhalı alan"], 1, "Durak ve <b>yangın musluğu</b> önü acil durumlar için boş kalmalıdır.", 9],
    ["İki yönlü bir yolda araç nasıl park edilmelidir?", ["Yolun sol kenarına, ters yönde", "Yolun ortasına", "Yolun sağ kenarına, trafik akış yönünde", "Kaldırımın üzerine"], 2, "İki yönlü yolda <b>sağ kenara ve akış yönünde</b> park edilir.", 9],
    ["Park eden sürücü araçtan inmek için kapıyı açmadan önce ne yapmalıdır?", ["Korna çalmalıdır", "Arkadan gelen araç ve bisikletlileri kontrol etmelidir", "Motoru çalışır bırakmalıdır", "Dörtlü flaşörü yakmalıdır"], 1, "Ani açılan kapı arkadan gelen <b>bisikletli ve araçlar</b> için büyük tehlikedir.", 9],
    ["Yokuşta park eden sürücü aşağıdakilerden hangisini mutlaka yapmalıdır?", ["Vitesi boşa almalıdır", "El frenini indirmelidir", "Tekerlekleri yola doğru çevirmelidir", "El frenini çekip aracı vitese takmalıdır"], 3, "Aracın kaymaması için <b>el freni + vites</b>; tekerlekler kaldırıma doğru çevrilir.", 9],
    ["Yerleşim yeri dışında gece yol kenarında park eden aracın hangi lambaları yakılı olmalıdır?", ["Park lambaları", "Uzun huzmeli farlar", "Sis lambaları", "Hiçbiri"], 0, "Gece yol kenarındaki aracın görülmesi için <b>park lambaları</b> yakılır.", 9],
    ["Aşağıdakilerden hangisi otoyola giremez?", ["Otomobil", "Otobüs", "Traktör ve bisiklet", "Kamyon"], 2, "Otoyola <b>yaya, bisiklet, motorlu bisiklet ve traktör</b> giremez.", 10],
    ["Otoyolda aşağıdakilerden hangisi yasaktır?", ["Sağ şeritte gitmek", "Geri gitmek ve U dönüşü yapmak", "Sinyal vererek şerit değiştirmek", "Hız sınırına uymak"], 1, "Otoyolda <b>geri gitmek, U dönüşü, duraklama ve park</b> yasaktır.", 10],
    ["Çok şeritli yollarda sol şerit ne için kullanılır?", ["Sürekli yavaş seyir için", "Park etmek için", "Mola vermek için", "Geçme (sollama) için"], 3, "Normalde <b>sağ şerit</b> izlenir; sol şerit <b>geçme</b> içindir.", 10],
    ["Şerit değiştirmek isteyen sürücünün doğru sırası hangisidir?", ["Ayna ve kör nokta kontrolü, sinyal, sonra şerit değiştirme", "Önce şerit değiştirme, sonra sinyal", "Sadece sinyal", "Korna çalıp şerit değiştirme"], 0, "<b>Ayna → kör nokta → sinyal → manevra</b>.", 10],
    ["Otoyola katılan sürücü ne yapmalıdır?", ["Hızlanma şeridinde durup beklemelidir", "Hızlanma şeridinde hızlanıp otoyoldaki araçlara yol vererek katılmalıdır", "Doğrudan sol şeride geçmelidir", "Otoyoldaki araçların yavaşlamasını beklemelidir"], 1, "<b>Hızlanma şeridi</b> otoyol hızına ulaşmak içindir; öncelik otoyoldakilerindir.", 10],
    ["Otoyoldan çıkacak sürücü ne yapmalıdır?", ["Sol şeritten aniden çıkışa girmelidir", "Çıkışı kaçırırsa geri gitmelidir", "Önceden sağ şeride geçip yavaşlama şeridinde yavaşlamalıdır", "Otoyolda durup çıkışı beklemelidir"], 2, "Çıkış için <b>önceden sağa</b> geçilir; yavaşlama <b>yavaşlama şeridinde</b> yapılır.", 10],
    ["Otoyolda aracı arızalanan sürücü ne yapmalıdır?", ["Aracı bulunduğu şeritte bırakmalıdır", "Emniyet şeridine çekip dörtlü flaşörü yakmalı, reflektör koymalıdır", "Yolcuları yol üzerinde bekletmelidir", "Geri giderek en yakın çıkışa gitmelidir"], 1, "Emniyet şeridi, dörtlü flaşör ve reflektör; yolcular <b>bariyer dışında</b> bekler.", 10],
    ["Yaya yolu bulunmayan bir karayolunda yayalar nereden yürümelidir?", ["Taşıt yolunun en sağından", "Taşıt yolunun ortasından", "Orta refüjden", "Taşıt yolunun en solundan, karşıdan gelen trafiği görerek"], 3, "Yaya, <b>karşıdan gelen araçları görebilmek</b> için yolun en solundan yürür.", 11],
    ["Beyaz bastonlu bir yaya karşıya geçmek istediğinde sürücü ne yapmalıdır?", ["Durup yol vermelidir", "Korna çalmalıdır", "Hızlanarak geçmelidir", "Selektör yapmalıdır"], 0, "Beyaz baston <b>görme engelli</b> yayayı gösterir; her durumda durulup yol verilir.", 11],
    ["'Okul geçidi' levhasını gören sürücü ne yapmalıdır?", ["Hızını artırmalıdır", "Korna çalarak geçmelidir", "Yavaşlamalı ve çocuklara karşı dikkatli olmalıdır", "Sol şeride geçmelidir"], 2, "Okul bölgelerinde çocuklar aniden yola çıkabilir: <b>yavaşla, dikkat et</b>.", 11],
    ["Bisikletliyi geçen sürücü nasıl davranmalıdır?", ["Bisikletliye çok yakın geçmelidir", "Korna çalıp hızla geçmelidir", "Bisikletlinin arkasından sürekli selektör yapmalıdır", "Yeterli yan mesafe bırakarak geçmelidir"], 3, "Bisikletli dengesini kaybedebilir; <b>geniş yan mesafe</b> bırakılır.", 11],
    ["Çocuklar araçta nasıl taşınmalıdır?", ["Yaşına ve boyuna uygun çocuk koltuğuyla, tercihen arka koltukta", "Ön koltukta, anne kucağında", "Bagajda", "Kemersiz arka koltukta"], 0, "Çocuk, <b>uygun çocuk koltuğu</b> ile arkada taşınır; kucakta taşımak çok tehlikelidir.", 11],
    ["Yolda hayvan sürüsüyle karşılaşan sürücü ne yapmalıdır?", ["Korna çalarak sürüyü dağıtmalıdır", "Yavaşlamalı, gerekirse durmalı ve korna çalmamalıdır", "Hızlanarak geçmelidir", "Selektör yapmalıdır"], 1, "Korna hayvanları ürkütür; <b>yavaşla, gerekirse dur</b>.", 11],
    ["Yükü araçtan taşan bir aracın gece yükün ucuna ne konmalıdır?", ["Beyaz bez", "Mavi ışık", "Kırmızı ışık", "Hiçbir şey"], 2, "Taşan yükün ucuna <b>gündüz kırmızı flama, gece kırmızı ışık</b> konur.", 12],
    ["Araç kullanırken yanda bulundurulması zorunlu belgeler hangileridir?", ["Nüfus cüzdanı ve tapu", "Sürücü belgesi, araç tescil belgesi (ruhsat) ve trafik sigortası poliçesi", "Sadece ruhsat", "Sadece sürücü belgesi"], 1, "<b>Sürücü belgesi + ruhsat + zorunlu trafik sigortası</b>.", 12],
    ["Zorunlu trafik sigortası neyi karşılar?", ["Kendi aracınızdaki hasarı", "Aracın çalınmasını", "Sadece cam kırılmasını", "Kazada üçüncü kişilere verilen zararı"], 3, "Zorunlu trafik sigortası <b>karşı tarafın (üçüncü kişilerin)</b> zararını karşılar. Kendi aracın için kasko gerekir.", 12],
    ["Yeni alınan hususi bir otomobil ilk muayeneye ne zaman girer?", ["3 yıl sonra, sonra 2 yılda bir", "Her yıl", "6 ayda bir", "10 yılda bir"], 0, "Yeni hususi otomobil <b>3 yıl</b> sonra, sonra <b>2 yılda bir</b> muayene olur.", 12],
    ["Arızalı bir araç çekilirken, çekilen aracın direksiyonunda kim bulunmalıdır?", ["Kimse bulunmamalıdır", "Bir çocuk", "Sürücü belgesi olan bir kişi", "Herhangi bir yolcu"], 2, "Çekilen aracın yönlendirilmesi ve frenlenmesi için <b>sürücü belgeli</b> biri direksiyonda olur.", 12],
    ["Yanıp sönen kırmızı ışık sürücüye ne bildirir?", ["Durmasını, yol uygunsa geçmesini", "Hızlanmasını", "Yavaşlamadan geçmesini", "Geri dönmesini"], 0, "Yanıp sönen kırmızı: <b>dur, yol uygunsa geç</b> (DUR levhası gibi).", 2],
    ["Trafik ışıklarında tek başına yanan sarı ışık ne anlama gelir?", ["Yeşil yanacak, hazırlan", "Kırmızı yanacak, durmaya hazırlan", "Geçiş serbest", "Işık arızalı"], 1, "Tek sarı: <b>kırmızı yanacak</b>. Güvenle durabiliyorsan dur.", 2],
    ["Trafik görevlisi kolunu dikey olarak yukarı kaldırmışsa ne anlaşılır?", ["Sadece sağdan gelenler geçer", "Tüm yönler serbesttir", "Sadece yayalar durur", "Tüm yönlerdeki araçlar durur, kavşak içindekiler geçişini tamamlar"], 3, "Yukarı kaldırılmış kol: <b>herkes dikkat, dur</b>; kavşak içindekiler çıkar.", 2],
    ["Kırmızı ışıkta sağa dönüş ne zaman yapılabilir?", ["Her zaman", "Yeşil ok ışığı veya sağa dönüşün serbest olduğunu gösteren işaret varsa", "Gece saatlerinde", "Yol boş görünüyorsa"], 1, "Kırmızı ışıkta sağa dönüş ancak <b>ok ışığı veya serbest işareti</b> varsa yapılır.", 2],
    ["Yasaklayıcı ve kısıtlayıcı trafik işaretleri genellikle hangi şekildedir?", ["Kırmızı çerçeveli yuvarlak", "Mavi kare", "Yeşil dikdörtgen", "Sarı eşkenar dörtgen"], 0, "Yasaklayıcı işaretler <b>kırmızı çerçeveli yuvarlak</b> biçimindedir.", 1],
    ["Taşıt yolu üzerine çizilmiş zebra çizgileri neyi gösterir?", ["Park alanını", "Otobüs durağını", "Yaya geçidini", "Hız kesiciyi"], 2, "Zebra çizgileri <b>yaya geçidi</b>dir; yaya varsa durulur.", 1],
    ["Mavi zemin üzerinde kırmızı çerçeveli ve tek çapraz kırmızı çizgili yuvarlak levha ne anlama gelir?", ["Duraklamak ve park etmek yasaktır", "Giriş yoktur", "Park etmek yasaktır", "Mecburi yön"], 2, "Tek çizgi: <b>park yasak</b> (duraklama serbest). X şeklinde iki çizgi: duraklama ve park yasak.", 1],
    ["Bilgi işaretleri genellikle hangi şekildedir?", ["Üçgen", "Kare veya dikdörtgen", "Sekizgen", "Ters üçgen"], 1, "Bilgi işaretleri <b>kare/dikdörtgen</b> biçimindedir.", 1],
    ["60 km/s hızla giden bir otomobil önündeki araçla en az ne kadar mesafe bırakmalıdır?", ["10 metre", "20 metre", "30 metre", "60 metre"], 2, "Hızın yarısı kadar metre: 60 ÷ 2 = <b>30 m</b>.", 3],
    ["Yağmurlu ve kaygan havada takip mesafesi için hangisi doğrudur?", ["Azaltılmalıdır", "Değiştirilmemelidir", "Önemi yoktur", "Artırılmalıdır"], 3, "Kaygan yolda fren mesafesi uzar; takip mesafesi <b>artırılır</b>.", 3],
    ["Aksine bir işaret yoksa, otomobillerin şehirlerarası çift yönlü karayolunda azami hızı kaçtır?", ["90 km/s", "70 km/s", "110 km/s", "120 km/s"], 0, "Şehirlerarası çift yönlü yolda otomobil için azami hız <b>90 km/s</b>'tir.", 3],
    ["Sola dönmek için sola yanaşmış ve sinyal vermiş bir araç hangi taraftan geçilir?", ["Soldan", "Sağdan", "Geçilemez", "Banketten"], 1, "Sola dönecek araç <b>sağdan</b> geçilebilir; geçmenin istisnasıdır.", 4],
    ["Geçmeye başlamadan önce sürücü neden emin olmalıdır?", ["Arkadan gelen bir aracın kendisini geçmeye başlamadığından", "Radyonun kapalı olduğundan", "Yolcuların uyuduğundan", "Klimanın açık olduğundan"], 0, "Ayna kontrolüyle <b>arkadan geçmeye başlamış araç</b> olmadığından emin olunur.", 4],
    ["Kontrolsüz bir kavşakta geçiş hakkı öncelikle hangi araçlarındır?", ["Kavşağa yaklaşan araçların", "Ağır vasıtaların", "Kavşağa önce girmiş araçların", "Soldan gelen araçların"], 2, "Kavşağa <b>önce girmiş</b> araç önce geçer.", 5],
    ["Kavşakta sola dönecek sürücü kime yol vermelidir?", ["Hiç kimseye", "Arkasındaki araçlara", "Sadece yayalara", "Karşı yönden gelen araçlara"], 3, "Sola dönen sürücü <b>karşıdan gelen</b> araçlara yol verir.", 5],
    ["Gündüz tünelden geçen sürücü hangi ışıkları yakmalıdır?", ["Kısa huzmeli farları", "Hiçbir ışığı", "Uzun huzmeli farları", "Sadece dörtlü flaşörü"], 0, "Tünelde gündüz de <b>kısa huzmeli</b> farlar yakılır.", 6],
    ["Sis farları ne zaman kullanılır?", ["Her gece", "Sis, kar ve yoğun yağmur gibi görüşü azaltan durumlarda", "Şehir içinde sürekli", "Park ederken"], 1, "Sis farı yalnızca <b>görüşü azaltan</b> hava koşullarında yakılır.", 6],
    ["Gece başka bir aracı yakından takip eden sürücü hangi farı kullanmalıdır?", ["Uzun huzmeli far", "Sis farı", "Kısa huzmeli far", "Far yakmamalıdır"], 2, "Uzun far öndeki sürücüyü aynadan <b>kamaştırır</b>; kısa huzme kullanılır.", 6],
    ["B sınıfı sürücü belgesi almak için en az kaç yaşında olmak gerekir?", ["16", "17", "21", "18"], 3, "B sınıfı için en az <b>18 yaş</b>.", 7],
    ["Sürücü belgesini ilk kez alan kişi kaç yıl 'aday sürücü' sayılır?", ["2 yıl", "1 yıl", "5 yıl", "10 yıl"], 0, "İlk <b>2 yıl</b> aday sürücülük dönemidir.", 7],
    ["Emniyet kemeri ile ilgili hangisi doğrudur?", ["Sadece sürücü takar", "Aracın tüm koltuklarında takılmalıdır", "Şehir içinde gerekmez", "Sadece otoyolda takılır"], 1, "Emniyet kemeri <b>tüm koltuklarda</b>, şehir içi ve dışı takılır.", 7],
    ["Sadece maddi hasarlı bir kazada sürücüler ne yapmalıdır?", ["Araçları yolda bırakıp polis beklemelidir", "Tartışmalıdır", "Kaza tespit tutanağını doldurup araçları trafiği aksatmayacak şekilde kenara çekmelidir", "Olay yerinden ayrılmalıdır"], 2, "Maddi hasarlı kazada <b>tutanak</b> tutulur, araçlar <b>kenara</b> çekilir.", 8],
    ["Kaza veya arıza halinde reflektör (yansıtıcı üçgen) neden konur?", ["Aracı süslemek için", "Yaklaşan sürücüleri önceden uyarmak için", "Polisi çağırmak için", "Park yeri ayırmak için"], 1, "Reflektör, gelen sürücüleri <b>önceden uyarır</b>; aracın gerisine konur.", 8],
    ["Aşağıdakilerden hangisi çevreye duyarlı bir davranıştır?", ["Atık motor yağını toplama noktasına bırakmak", "Eski aküyü doğaya atmak", "Camdan çöp atmak", "Gereksiz yere motoru çalışır bırakmak"], 0, "Atık yağ ve aküler <b>toplama noktalarına</b> bırakılmalıdır.", 8]
  ]);

  // ---------- İLK YARDIM: yeni konu notları (6–9) ----------
  M("ilkyardim").lessons.push(
    { t: "Zehirlenme, sıcak ve soğuk", h: `
      <ul><li><b>Ulusal Zehir Danışma Merkezi: 114.</b></li>
      <li>Ağız yoluyla zehirlenmede <b>kusturulmaya çalışılmaz</b>; 112 / 114 aranır.</li>
      <li><b>Karbonmonoksit</b> (soba, kapalı garaj) zehirlenmesinde kendi güvenliğini alarak ortam havalandırılır, kazazede temiz havaya çıkarılır.</li>
      <li><b>Sıcak çarpmasında</b> kazazede serin yere alınır, giysileri gevşetilir, ıslak bezlerle soğutulur.</li>
      <li><b>Donmada</b> donmuş bölge <u>ovulmaz</u>; ılık ortamda yavaş yavaş ısıtılır, kabarcıklar patlatılmaz.</li></ul>` },
    { t: "Bayılma, havale, kalp krizi, şeker düşmesi", h: `
      <ul><li><b>Bayılmada</b> kazazede sırt üstü yatırılır, bacakları yükseltilir, sıkan giysiler gevşetilir.</li>
      <li><b>Havale (sara) nöbetinde</b> ağzına hiçbir şey sokulmaz, kazazede bağlanmaz/tutulmaz; çevredeki zarar verebilecek eşyalar uzaklaştırılır. Nöbet bitince koma pozisyonu verilir.</li>
      <li><b>Kalp krizi</b> belirtisi: göğüste baskı tarzında, <b>sol kola, çeneye</b> yayılan ağrı, terleme. Kazazede <b>yarı oturur</b> pozisyonda dinlendirilir, yürütülmez, 112 aranır.</li>
      <li><b>Şeker düşmesinde</b> bilinci açıksa şekerli içecek/yiyecek verilir. Bilinci kapalı kişiye ağızdan hiçbir şey verilmez.</li></ul>` },
    { t: "Yaralar, ısırık ve sokmalar", h: `
      <ul><li><b>Batan / saplanan cisim</b> (göğüs, karın, göz) çıkarılmaz; etrafı desteklenerek sabitlenir.</li>
      <li><b>Hayvan ısırığında</b> yara bol sabunlu suyla yıkanır; kuduz riski için mutlaka sağlık kuruluşuna gidilir.</li>
      <li><b>Arı sokmasında</b> iğne, kesesi sıkılmadan kartla <b>kazınarak</b> çıkarılır; soğuk uygulama yapılır.</li>
      <li><b>Yılan ısırmasında</b> bölge hareketsiz tutulur; yara kesilmez, ağızla emilmez.</li>
      <li><b>Göze kimyasal</b> kaçtığında göz bol suyla en az 15–20 dakika yıkanır.</li>
      <li><b>Kulaktan kan</b> geliyorsa kulak tıkanmaz.</li>
      <li><b>Açık kırıkta</b> kemik içeri itilmez, yaranın üstü temiz bezle kapatılır, sonra tespit edilir.</li></ul>` },
    { t: "Yaşam bulguları ve yaralı taşıma", h: `
      <table class="tbl"><tr><th>Yetişkinde normal değerler</th><th></th></tr>
      <tr><td>Nabız</td><td><b>60–100</b> / dakika</td></tr>
      <tr><td>Solunum</td><td><b>12–20</b> / dakika</td></tr>
      <tr><td>Nabız alınan yer</td><td>Boyunda <b>şah damarı</b> (bebekte kol iç yüzü)</td></tr></table>
      <h4>Taşıma yöntemleri</h4>
      <ul><li>Tek ilk yardımcı, ağır yaralıyı kısa mesafede <b>sürükleyerek</b> taşır (baş-boyun-gövde ekseni korunur).</li>
      <li>Araç içinden tehlike varsa: <b>Rautek</b>.</li>
      <li>İki ilk yardımcı ile bilinci açık yaralı: <b>altın beşik</b> yöntemi.</li>
      <li>Mümkünse sedye kullanılır; yaralı gereksiz yere taşınmaz.</li></ul>` }
  );

  add("ilkyardim", [
    ["Ulusal Zehir Danışma Merkezinin telefon numarası hangisidir?", ["112", "155", "114", "110"], 2, "Zehir danışma: <b>114</b>. Acil sağlık: 112.", 6],
    ["Ağız yoluyla zehirlenen kazazedeye ne yapılmalıdır?", ["Kusturulmaya çalışılmaz, 112 veya 114 aranır", "Mutlaka kusturulur", "Bol süt içirilir", "Tuzlu su içirilir"], 0, "Kusturmak yemek borusuna <b>ikinci kez zarar</b> verebilir; uzmana danışılır.", 6],
    ["Karbonmonoksit zehirlenmesinde ilk yapılacak nedir?", ["Kazazedeye su içirmek", "Kendi güvenliğini alarak ortamı havalandırıp kazazedeyi temiz havaya çıkarmak", "Kazazedeyi uyutmak", "Sobayı yakmaya devam etmek"], 1, "Önce <b>temiz hava</b>; ilk yardımcı kendini de korur.", 6],
    ["Sıcak çarpmasında ilk yardım nasıl yapılır?", ["Kazazede güneşte bekletilir", "Üstü kalın battaniyeyle örtülür", "Sıcak çay içirilir", "Serin yere alınır, giysileri gevşetilir, ıslak bezle soğutulur"], 3, "Amaç vücut ısısını <b>düşürmektir</b>.", 6],
    ["Donmuş bölgeye ne yapılmamalıdır?", ["Ovulmamalıdır", "Ilık ortamda ısıtılmalıdır", "Islak giysiler çıkarılmalıdır", "Üstü örtülmelidir"], 0, "Donmuş doku <b>ovulursa</b> zarar görür; yavaşça ısıtılır.", 6],
    ["Bayılan kişiye hangi pozisyon verilir?", ["Oturtulur", "Sırt üstü yatırılıp bacakları yükseltilir", "Yüzüstü yatırılır", "Ayağa kaldırılır"], 1, "Bacakları yükseltmek beyne giden <b>kan akışını</b> artırır.", 7],
    ["Havale (sara) nöbeti geçiren kişiye ne yapılmalıdır?", ["Ağzına kaşık sokulmalıdır", "Kolları sıkıca tutulmalıdır", "Çevresindeki zarar verebilecek eşyalar uzaklaştırılmalı, ağzına bir şey sokulmamalıdır", "Yüzüne su çarpılmalıdır"], 2, "Nöbet engellenmez; <b>yaralanması önlenir</b>, sonra koma pozisyonu verilir.", 7],
    ["Aşağıdakilerden hangisi kalp krizi belirtisidir?", ["Göğüste baskı tarzında, sol kola ve çeneye yayılan ağrı", "Kaşıntı", "Burun kanaması", "Diz ağrısı"], 0, "Kalp krizinde ağrı <b>göğüste, sol kola ve çeneye</b> yayılır.", 7],
    ["Kalp krizi geçirdiği düşünülen kazazedeye ne yapılmalıdır?", ["Yürütülmelidir", "Merdiven çıkarılmalıdır", "Bol su içirilmelidir", "Yarı oturur pozisyonda dinlendirilip 112 aranmalıdır"], 3, "Kalbin yükünü azaltmak için <b>yarı oturur</b>, hareketsiz tutulur.", 7],
    ["Bilinci açık, şekeri düşen kişiye ne verilir?", ["Tuzlu su", "Şekerli içecek", "Hiçbir şey", "Ağrı kesici"], 1, "Bilinç açıksa <b>şekerli</b> içecek. Bilinç kapalıysa ağızdan bir şey verilmez.", 7],
    ["Köpek ısırmasında ilk yardım nasıl olmalıdır?", ["Yara kapatılıp unutulur", "Yaraya tuz basılır", "Yara bol sabunlu suyla yıkanır ve sağlık kuruluşuna gidilir", "Yara dikilir"], 2, "Yıkama mikrop yükünü azaltır; <b>kuduz</b> riski için sağlık kuruluşu şarttır.", 8],
    ["Arı sokmasında iğne nasıl çıkarılır?", ["Cımbızla kesesinden sıkılarak", "Kart gibi bir cisimle kazınarak", "Ağızla emilerek", "Çıkarılmaz"], 1, "Kese sıkılırsa <b>daha fazla zehir</b> girer; kazınarak çıkarılır.", 8],
    ["Yılan ısırmasında hangisi yapılmalıdır?", ["Yara kesilir", "Zehir ağızla emilir", "Bölgeye buz basılır ve ovulur", "Isırılan bölge hareketsiz tutulur, 112 aranır"], 3, "Hareket zehrin yayılmasını hızlandırır; <b>hareketsiz</b> tutulur.", 8],
    ["Göğsüne bıçak saplanmış kazazedede bıçağa ne yapılır?", ["Hemen çekilip çıkarılır", "Çıkarılmaz, etrafı desteklenerek sabitlenir", "Döndürülür", "Daha derine itilir"], 1, "Saplanan cisim <b>tıkaç</b> görevi görür; çıkarılırsa kanama artar.", 8],
    ["Göze kimyasal madde kaçtığında ne yapılır?", ["Göz ovulur", "Göze krem sürülür", "Göz bol suyla en az 15–20 dakika yıkanır", "Göz kapatılıp beklenir"], 2, "Kimyasal <b>bol suyla</b> uzun süre yıkanarak uzaklaştırılır.", 8],
    ["Açık kırıkta ilk yardım nasıl yapılır?", ["Kemik içeri itilir", "Yaranın üstü temiz bezle kapatılır, kemik itilmeden tespit edilir", "Kırık yerine oturtulur", "Yara yıkanıp açık bırakılır"], 1, "Kemik <b>içeri itilmez</b>; yara kapatılır, sonra tespit edilir.", 8],
    ["Yetişkinde dakikadaki normal nabız sayısı kaçtır?", ["60–100", "20–40", "120–160", "160–200"], 0, "Yetişkinde normal nabız <b>60–100</b>/dk.", 9],
    ["Yetişkinde dakikadaki normal solunum sayısı kaçtır?", ["4–8", "30–40", "12–20", "40–60"], 2, "Yetişkinde normal solunum <b>12–20</b>/dk.", 9],
    ["Yetişkinde nabız en güvenilir şekilde nereden alınır?", ["Ayak bileğinden", "Kulak memesinden", "Dizden", "Boyundaki şah damarından"], 3, "Yetişkinde <b>şah (karotis)</b> atardamarı; bebekte kol iç yüzü.", 9],
    ["İki ilk yardımcının, bilinci açık yaralıyı elleriyle oluşturdukları oturak üzerinde taşıması hangi yöntemdir?", ["Altın beşik", "Rautek", "Sürükleme", "Heimlich"], 0, "İki kişinin elleriyle oturak yaptığı yöntem: <b>altın beşik</b>.", 9],
    ["Tek ilk yardımcı, ağır yaralıyı tehlikeli bölgeden kısa mesafede nasıl uzaklaştırır?", ["Sırtına alıp koşarak", "Baş-boyun-gövde eksenini koruyarak sürükleyerek", "Ayağından tutup çekerek", "Oturtup yürüterek"], 1, "Kısa mesafede, eksen korunarak <b>sürükleme</b> yöntemi kullanılır.", 9],
    ["Bebekte göğüs basısı nasıl yapılır?", ["İki elle", "Tek elle", "İki parmakla", "Yumrukla"], 2, "Bebekte <b>iki parmak</b>, çocukta tek el, yetişkinde iki el.", 2],
    ["Konuşabilen ve öksürebilen (kısmi tıkanıklık) kazazedeye ne yapılır?", ["Hemen karın baskısı uygulanır", "Sırtına sertçe vurulur", "Su içirilir", "Öksürmeye teşvik edilir"], 3, "Kısmi tıkanıklıkta en etkili yöntem kazazedenin <b>kendi öksürüğüdür</b>.", 3],
    ["İç kanama şüphesi olan kazazedeye ne yapılmalıdır?", ["Şok pozisyonu verilip 112 aranmalı, ağızdan bir şey verilmemelidir", "Bol su içirilmelidir", "Yürütülmelidir", "Ağrı kesici verilmelidir"], 0, "İç kanama <b>şoka</b> yol açar; şok pozisyonu ve hızlı 112.", 4],
    ["Kulağından kan gelen kazazedeye ne yapılmamalıdır?", ["112 aranması", "Kulağın pamukla tıkanması", "Durumunun izlenmesi", "Üstünün örtülmesi"], 1, "Kulak <b>tıkanmaz</b>; kafa içi basıncı artabilir.", 8]
  ]);

  // ---------- MOTOR: yeni konu notları (5–6) ----------
  M("motor").lessons.push(
    { t: "Akü, marş, kayış ve aydınlatma", h: `
      <ul><li><b>Marş motoru</b>, motoru ilk hareketi vererek çalıştırır.</li>
      <li>Akü şarj olurken <b>patlayıcı gaz</b> çıkar; yakınında ateş yakılmaz, sigara içilmez.</li>
      <li><b>Takviye kablosu</b> bağlarken önce <b>artı (+) kutuplar</b> birbirine, sonra eksi (–) kablo bağlanır.</li>
      <li><b>Kayış</b> gevşek veya kopuksa alternatör ve su pompası çalışmaz: şarj zayıflar, hararet yapabilir.</li>
      <li><b>Far ayarı</b> bozuksa yol iyi aydınlanmaz, karşıdan gelen sürücüler kamaşır.</li></ul>` },
    { t: "Fren arızaları, süspansiyon ve ekonomik sürüş", h: `
      <ul><li>Fren pedalı <b>süngerimsi / yumuşak</b> ise sistemde <b>hava</b> vardır.</li>
      <li>Fren hidroliği seviyesi azalıyorsa <b>kaçak</b> veya balata aşınması olabilir; hemen kontrol ettirilir.</li>
      <li><b>Amortisör</b> bozuksa araç yolda zıplar, yol tutuşu azalır, fren mesafesi uzar.</li>
      <li><b>Katalitik konvertör</b> egzozdaki zararlı gazları azaltır.</li>
      <li>Kışın cam suyuna <b>antifrizli</b> cam suyu konur.</li></ul>
      <h4>Ekonomik sürüş</h4>
      <ul><li>Ani hızlanma ve ani frenden kaçın, uygun viteste git.</li>
      <li>Lastik basıncını doğru tut, araçta gereksiz yük taşıma.</li></ul>` }
  );

  add("motor", [
    ["Termostatın görevi nedir?", ["Yakıtı süzmek", "Motorun çabuk ısınmasını sağlamak ve soğutma suyunu sıcaklığa göre radyatöre göndermek", "Aküyü şarj etmek", "Fren hidroliğini soğutmak"], 1, "Termostat motor soğukken suyu radyatöre <b>göndermez</b>, motor çabuk ısınır.", 1],
    ["Su pompasının görevi nedir?", ["Soğutma suyunu motor ve radyatör arasında dolaştırmak", "Yakıtı depoya basmak", "Silecek suyunu püskürtmek", "Lastiklere hava basmak"], 0, "Su pompası soğutma suyunu <b>dolaştırır</b>.", 1],
    ["Aşağıdakilerden hangisi motor yağının görevlerinden değildir?", ["Sürtünmeyi azaltmak", "Parçaları soğutmak", "Yakıtı ateşlemek", "Motoru temizlemek"], 2, "Yakıtı ateşlemek <b>bujinin</b> (dizelde sıkıştırmanın) işidir.", 1],
    ["Motor hararet yaptığında ne yapılmalıdır?", ["Radyatör kapağı hemen açılmalıdır", "Hızlanarak motor soğutulmalıdır", "Motora soğuk su dökülmelidir", "Güvenli yerde durulmalı, motor soğuyunca kontrol edilmelidir"], 3, "Sıcak sistem <b>basınçlıdır</b>; soğuması beklenir.", 1],
    ["Takviye kablosuyla akü bağlarken ilk olarak hangi kutuplar birleştirilir?", ["Artı (+) kutuplar", "Eksi (–) kutuplar", "Artı ile eksi", "Fark etmez"], 0, "Önce <b>artı (+) kutuplar</b>, sonra eksi kablo bağlanır.", 5],
    ["Akü yakınında ateş yakılmamasının nedeni nedir?", ["Akü donabilir", "Aküden patlayıcı gaz çıkabilir", "Akü suyu buharlaşır", "Akü boşalır"], 1, "Şarj sırasında aküden <b>patlayıcı hidrojen gazı</b> çıkar.", 5],
    ["Marş motorunun görevi nedir?", ["Aracı durdurmak", "Aküyü şarj etmek", "Motoru ilk hareketi vererek çalıştırmak", "Farları yakmak"], 2, "Marş motoru motoru <b>ilk harekete</b> geçirir.", 5],
    ["Benzinli motorlarda yakıt-hava karışımını ateşleyen parça hangisidir?", ["Enjektör", "Termostat", "Radyatör", "Buji"], 3, "Benzinli motorda kıvılcımı <b>buji</b> çakar.", 0],
    ["Dizel motorlarda kızdırma bujisinin görevi nedir?", ["Soğuk havada motorun ilk çalışmasını kolaylaştırmak", "Farları yakmak", "Yağı ısıtmak", "Kıvılcım çakmak"], 0, "Kızdırma bujisi yanma odasını <b>ısıtarak</b> soğuk çalıştırmayı kolaylaştırır.", 0],
    ["Egzozdan siyah duman çıkması genellikle neyi gösterir?", ["Motorun yağ yaktığını", "Fazla yakıt püskürtüldüğünü veya hava filtresinin tıkalı olduğunu", "Soğutma suyunun yandığını", "Motorun normal çalıştığını"], 1, "Siyah duman = <b>fazla yakıt</b> / az hava.", 0],
    ["Katalitik konvertörün görevi nedir?", ["Motor gücünü artırmak", "Yakıtı soğutmak", "Egzozdaki zararlı gazları azaltmak", "Aküyü korumak"], 2, "Katalitik konvertör <b>zararlı egzoz gazlarını</b> azaltır.", 6],
    ["Amortisörleri bozuk bir araçta ne olur?", ["Yakıt tüketimi azalır", "Motor daha hızlı ısınır", "Farlar daha iyi aydınlatır", "Araç yolda zıplar, yol tutuşu azalır"], 3, "Amortisör sarsıntıyı sönümler; bozuksa <b>yol tutuşu</b> azalır.", 6],
    ["Fren pedalına basıldığında pedal süngerimsi ve yumuşaksa neden olabilir?", ["Fren sisteminde hava olması", "Lastiklerin yeni olması", "Akünün dolu olması", "Yakıtın az olması"], 0, "Süngerimsi pedal = sistemde <b>hava</b>.", 6],
    ["Fren hidroliği seviyesinin sürekli azalması neyi gösterir?", ["Normal bir durumu", "Kaçak veya balata aşınması olduğunu", "Motor yağının fazla olduğunu", "Lastik basıncının yüksek olduğunu"], 1, "Seviye düşüyorsa <b>kaçak/aşınma</b> vardır; hemen kontrol edilir.", 6],
    ["Sürüş sırasında ayağın sürekli debriyaj pedalında tutulması neye yol açar?", ["Yakıt tasarrufuna", "Fren gücünün artmasına", "Debriyaj balatasının aşınmasına", "Lastiklerin korunmasına"], 2, "Pedala sürekli basmak debriyajı <b>kaydırır ve aşındırır</b>.", 3],
    ["Aşağıdakilerden hangisi ekonomik sürüşe uygundur?", ["Ani hızlanıp ani fren yapmak", "Yüksek devirde düşük viteste gitmek", "Lastik basıncını düşük tutmak", "Ani hızlanma ve frenlerden kaçınıp uygun viteste gitmek"], 3, "Akıcı sürüş ve doğru vites <b>yakıt tasarrufu</b> sağlar.", 6],
    ["Lastik basıncının düşük olması neye yol açar?", ["Yakıt tüketiminin ve lastik aşınmasının artmasına", "Fren mesafesinin kısalmasına", "Motor gücünün artmasına", "Hiçbir şeye"], 0, "Düşük basınç <b>sürtünmeyi</b> artırır: fazla yakıt, hızlı aşınma.", 4],
    ["Rot ayarı bozuk olan araçta ne görülür?", ["Farlar söner", "Araç bir yana çeker, lastikler düzensiz aşınır", "Motor hararet yapar", "Akü boşalır"], 1, "Rot ayarı bozuksa araç <b>bir yana çeker</b>.", 3],
    ["Vites kutusunun görevi nedir?", ["Motoru soğutmak", "Egzoz gazını temizlemek", "Yol ve yük durumuna göre gücü ve hızı ayarlamak", "Aküyü şarj etmek"], 2, "Vites kutusu <b>güç ve hız</b> ayarını sağlar.", 3],
    ["Far ayarı bozuk olan araç için hangisi söylenebilir?", ["Yakıt tüketimi azalır", "Motor daha az ısınır", "Fren mesafesi kısalır", "Yol iyi aydınlanmaz, karşıdan gelenler kamaşabilir"], 3, "Yanlış ayarlı far hem seni hem <b>karşıdakini</b> tehlikeye atar.", 5],
    ["Motor kayışının (V kayışı) gevşek olması neye yol açabilir?", ["Şarjın zayıflamasına ve hararete", "Lastik aşınmasına", "Far ayarının bozulmasına", "Frenlerin sertleşmesine"], 0, "Kayış <b>alternatör ve su pompasını</b> çevirir.", 5],
    ["Kış aylarında cam suyu haznesine ne konmalıdır?", ["Sadece musluk suyu", "Antifrizli cam suyu", "Motor yağı", "Fren hidroliği"], 1, "Düz su <b>donar</b>; antifrizli cam suyu kullanılır.", 6]
  ]);

  // ---------- TRAFİK ADABI: yeni konu notu (2) ----------
  M("adab").lessons.push(
    { t: "Dikkat, öfke kontrolü ve sorumluluk", h: `
      <ul><li>Yola <b>erken çık</b>: acele, kural ihlalinin en büyük sebebidir.</li>
      <li>Araç kullanırken telefonla mesajlaşmak dikkati dağıtır; yapma.</li>
      <li>Öfkelendiğinde derin nefes al, gerekirse güvenli yerde mola ver.</li>
      <li>Aracının bakımını zamanında yaptırmak, diğer insanlara karşı da bir <b>sorumluluktur</b>.</li>
      <li>Karşı tarafta yer yoksa yeşil yansa bile <b>kavşağa girme</b>; kavşağı kilitleme.</li>
      <li>Sana yol verene <b>el işaretiyle teşekkür et</b>; kuyruğu atlayıp araya girme.</li></ul>
      <div class="tip">💡 Trafik kuralları sadece sürücüler için değil; <b>yayalar, yolcular ve tüm yol kullanıcıları</b> için geçerlidir.</div>` }
  );

  add("adab", [
    ["Sol şeritte önündeki araca arkadan sürekli selektör yapmak için ne söylenebilir?", ["Doğru bir uyarıdır", "Saldırgan bir davranıştır, trafik adabına uygun değildir", "Zorunludur", "Trafiği hızlandırır"], 1, "Selektörle baskı kurmak <b>saldırgan</b> bir davranıştır.", 1],
    ["Trafikte acele etmemek için en doğru davranış hangisidir?", ["Yola erken çıkıp zamanı planlamak", "Hız sınırını aşmak", "Sürekli şerit değiştirmek", "Kırmızı ışıkta geçmek"], 0, "<b>Zaman planlaması</b> aceleyi ve riskli davranışı önler.", 2],
    ["Araç kullanırken telefonla mesaj yazmak için ne söylenebilir?", ["Kısa mesajsa sorun olmaz", "Kırmızı ışıkta beklerken şarttır", "Dikkati dağıtır ve kazaya yol açabilir, yapılmamalıdır", "Sadece otoyolda yapılabilir"], 2, "Mesaj yazmak gözü yoldan <b>saniyelerce</b> ayırır.", 2],
    ["Size yol veren sürücüye karşı nazik davranış hangisidir?", ["Korna çalmak", "Görmezden gelmek", "Selektör yapmak", "El işaretiyle teşekkür etmek"], 3, "Küçük bir <b>teşekkür</b> trafikte iletişimi güçlendirir.", 1],
    ["Işık yeşil yandığında kavşağın karşı tarafında araç sıkışıklığı varsa sürücü ne yapmalıdır?", ["Kavşağa girmeyip beklemelidir", "Kavşağa girip ortada beklemelidir", "Korna çalmalıdır", "Karşı şeride geçmelidir"], 0, "Kavşağa girip ortada kalmak <b>kavşağı kilitler</b>.", 1],
    ["Önünüzde yavaş ve dikkatli giden bir öğrenci sürücü varsa ne yapmalısınız?", ["Korna çalıp acele ettirmeli", "Sabırlı ve anlayışlı olmalı, güvenli mesafeyi korumalı", "Çok yakından takip etmeli", "Selektör yapmalı"], 1, "Herkes bir gün <b>acemiydi</b>: sabır ve anlayış.", 0],
    ["Trafikte 'saygı' kavramı neyi ifade eder?", ["Sadece büyük araçlara yol vermek", "Hızlı gitmek", "Diğer yol kullanıcılarının haklarını gözetmek", "Kendi hakkını her koşulda savunmak"], 2, "Saygı, <b>başkalarının haklarını</b> gözetmektir.", 0],
    ["Gece karşıdan gelen sürücüyü düşünen bir sürücü ne yapar?", ["Uzun farla devam eder", "Sis farlarını yakar", "Selektör yapar", "Uygun mesafede kısa fara geçer"], 3, "Kısa fara geçmek karşıdakini <b>kamaştırmamak</b> için bir nezakettir.", 1],
    ["'Hoşgörü' kavramı trafikte nasıl açıklanır?", ["Başkalarının küçük hatalarını anlayışla karşılamak", "Her hatayı cezalandırmak", "Kurallara uymamak", "Sürekli korna çalmak"], 0, "Hoşgörü, <b>anlayışla</b> karşılayabilmektir.", 0],
    ["Sesli ve ışıklı işaret veren ambulansın arkasına takılıp hızla ilerlemek için ne söylenebilir?", ["Akıllıca bir davranıştır", "Kural ihlalidir ve trafik adabına aykırıdır", "Ambulansa yardımcı olur", "Serbesttir"], 1, "Ambulansın açtığı yol <b>sadece ambulans</b> içindir.", 1],
    ["Aracının bakımlarını zamanında yaptırmak hangi değere örnektir?", ["Sorumluluk", "Rekabet", "Bencillik", "Acelecilik"], 0, "Bakımsız araç <b>başkalarını da</b> tehlikeye atar.", 2],
    ["Trafikte öfkelenen bir sürücü ne yapmalıdır?", ["Hızlanarak öfkesini atmalıdır", "Diğer sürücüyle tartışmalıdır", "Derin nefes almalı, gerekirse güvenli yerde mola vermelidir", "Sürekli korna çalmalıdır"], 2, "<b>Öfke kontrolü</b>: sakinleş, gerekirse mola ver.", 2],
    ["Okul önünden geçen bir sürücünün davranışı nasıl olmalıdır?", ["Korna çalarak geçmeli", "Hızını korumalı", "Sol şeride geçip hızlanmalı", "Yavaşlamalı ve çocuklara karşı dikkatli olmalı"], 3, "Çocuklar aniden yola çıkabilir; <b>yavaşla</b>.", 1],
    ["Trafik sırasında araç kuyruğunu atlayıp araya girmek hangi davranışa örnektir?", ["Bencilce bir davranışa", "Saygılı bir davranışa", "Hoşgörülü bir davranışa", "Sorumluluk sahibi bir davranışa"], 0, "Sırayı atlamak <b>bencilce</b>dir ve öfke yaratır.", 1],
    ["Trafik kurallarına kimler uymak zorundadır?", ["Sadece sürücüler", "Sadece yayalar", "Sürücü, yaya, yolcu dahil tüm yol kullanıcıları", "Sadece ticari araç sürücüleri"], 2, "Trafik <b>herkesindir</b>; kurallar tüm yol kullanıcıları için geçerlidir.", 2]
  ]);
})();
