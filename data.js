// Ehliyet sınavı hazırlık – konu anlatımları ve soru bankası
// Sorular MEB e-sınav formatında (4 şık) hazırlanmıştır.

const SIGN = {
  dur: `<svg viewBox="0 0 100 100" class="sign"><polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#d32f2f" stroke="#fff" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-size="27" font-weight="800" fill="#fff" font-family="Arial">DUR</text></svg>`,
  yolver: `<svg viewBox="0 0 100 100" class="sign"><polygon points="4,8 96,8 50,94" fill="#fff" stroke="#d32f2f" stroke-width="9" stroke-linejoin="round"/></svg>`,
  tehlike: `<svg viewBox="0 0 100 100" class="sign"><polygon points="50,6 96,90 4,90" fill="#fff" stroke="#d32f2f" stroke-width="9" stroke-linejoin="round"/><rect x="46" y="36" width="8" height="30" rx="3" fill="#111"/><circle cx="50" cy="76" r="5" fill="#111"/></svg>`,
  girisyok: `<svg viewBox="0 0 100 100" class="sign"><circle cx="50" cy="50" r="46" fill="#d32f2f"/><rect x="18" y="42" width="64" height="16" fill="#fff"/></svg>`,
  hiz50: `<svg viewBox="0 0 100 100" class="sign"><circle cx="50" cy="50" r="44" fill="#fff" stroke="#d32f2f" stroke-width="9"/><text x="50" y="63" text-anchor="middle" font-size="36" font-weight="800" fill="#111" font-family="Arial">50</text></svg>`,
  sagamecburi: `<svg viewBox="0 0 100 100" class="sign"><circle cx="50" cy="50" r="46" fill="#1565c0"/><path d="M30 72 V50 Q30 40 40 40 H62" fill="none" stroke="#fff" stroke-width="9"/><polygon points="60,26 80,40 60,54" fill="#fff"/></svg>`,
  park: `<svg viewBox="0 0 100 100" class="sign"><rect x="6" y="6" width="88" height="88" rx="10" fill="#1565c0"/><text x="50" y="72" text-anchor="middle" font-size="62" font-weight="800" fill="#fff" font-family="Arial">P</text></svg>`,
  parkyasak: `<svg viewBox="0 0 100 100" class="sign"><circle cx="50" cy="50" r="44" fill="#1565c0" stroke="#d32f2f" stroke-width="9"/><line x1="20" y1="20" x2="80" y2="80" stroke="#d32f2f" stroke-width="9"/></svg>`,
  isik: `<svg viewBox="0 0 60 150" class="sign tall"><rect x="5" y="5" width="50" height="140" rx="12" fill="#263238"/><circle cx="30" cy="32" r="16" fill="#e53935"/><circle cx="30" cy="75" r="16" fill="#fbc02d"/><circle cx="30" cy="118" r="16" fill="#43a047"/></svg>`
};

const MODULES = [
  {
    id: "trafik",
    title: "Trafik ve Çevre Bilgisi",
    short: "Trafik",
    icon: "🚦",
    color: "#f5b400",
    examCount: 23,
    desc: "İşaretler, hız sınırları, geçme, kavşaklar, ışıklar, cezalar ve çevre.",
    lessons: [
      {
        t: "Temel kavramlar",
        h: `<p>Sınavda en çok karıştırılan kavramlar <b>durma, duraklama ve park etme</b>dir. Önce bunları netleştirelim:</p>
        <div class="grid3">
          <div class="mini"><b>Durma</b><span>Trafiğin gereği (kırmızı ışık, görevli, sıkışıklık) aracın zorunlu olarak durdurulması.</span></div>
          <div class="mini"><b>Duraklama</b><span>Yolcu indirip bindirmek ya da yük alıp boşaltmak için aracın <u>kısa süre</u> durdurulması.</span></div>
          <div class="mini"><b>Park etme</b><span>Duraklama dışında aracın bırakılması; sürücü araçtan ayrılabilir.</span></div>
        </div>
        <ul>
          <li><b>Taşıt yolu:</b> Karayolunun taşıtların gidiş gelişi için kullanılan kısmı.</li>
          <li><b>Şerit:</b> Taşıt yolunun, bir sıra aracın güvenle gidebileceği genişlikte, çizgiyle ayrılmış bölümü.</li>
          <li><b>Banket:</b> Taşıt yolunun hemen yanındaki, yayaların ve gerekince araçların durabileceği kısım.</li>
          <li><b>Geçiş hakkı:</b> Bir aracın, diğerine göre önce geçme hakkı (ör. ana yoldaki araç).</li>
          <li><b>Geçiş üstünlüğü:</b> Ambulans, itfaiye, polis gibi araçların görev sırasında <u>sesli ve ışıklı işaret</u> vererek önce geçme ayrıcalığı.</li>
        </ul>
        <div class="tip">💡 <b>Akılda tut:</b> "Kısa süre + yolcu/yük" gördüğün an cevap <b>duraklama</b>dır.</div>`
      },
      {
        t: "Trafik işaretleri",
        h: `<p>Levhaların <b>şekli ve rengi</b> sana anlamını önceden söyler. Şekli öğrenirsen bilmediğin levhayı bile tahmin edersin.</p>
        <div class="signs">
          <figure>${SIGN.tehlike}<figcaption><b>Üçgen, kırmızı çerçeve</b><br>Tehlike uyarı işareti</figcaption></figure>
          <figure>${SIGN.hiz50}<figcaption><b>Yuvarlak, kırmızı çerçeve</b><br>Yasaklayıcı / kısıtlayıcı</figcaption></figure>
          <figure>${SIGN.sagamecburi}<figcaption><b>Yuvarlak, mavi zemin</b><br>Mecburi işaret (sağa mecburi yön)</figcaption></figure>
          <figure>${SIGN.park}<figcaption><b>Kare / dikdörtgen</b><br>Bilgi işareti (park yeri)</figcaption></figure>
          <figure>${SIGN.dur}<figcaption><b>Sekizgen DUR</b><br>Mutlaka dur, yol uygunsa geç</figcaption></figure>
          <figure>${SIGN.yolver}<figcaption><b>Ters üçgen</b><br>Yol ver</figcaption></figure>
          <figure>${SIGN.girisyok}<figcaption><b>Taşıt giremez</b><br>Bu yöne giriş yok</figcaption></figure>
          <figure>${SIGN.parkyasak}<figcaption><b>Park etmek yasaktır</b><br>(Duraklama serbest)</figcaption></figure>
        </div>
        <h4>Yer (yol çizgisi) işaretleri</h4>
        <ul>
          <li><b>Düz (devamlı) çizgi:</b> Üzerine basılmaz, geçilmez.</li>
          <li><b>Kesik çizgi:</b> Gerektiğinde geçilebilir, şerit değiştirilebilir.</li>
          <li><b>Zebra çizgileri:</b> Yaya geçidi – yaya varsa durulur.</li>
        </ul>
        <div class="tip">💡 <b>Akılda tut:</b> Üçgen = <b>uyarı</b>, kırmızı yuvarlak = <b>yasak</b>, mavi yuvarlak = <b>mecburi</b>, kare = <b>bilgi</b>.</div>`
      },
      {
        t: "Işıklı işaretler ve trafik görevlisi",
        h: `<div class="side">${SIGN.isik}<div>
        <ul>
          <li><b>Kırmızı:</b> Dur.</li>
          <li><b>Kırmızı + sarı birlikte:</b> Yeşil yanacak, harekete <u>hazırlan</u> (ama yeşil yanmadan geçme).</li>
          <li><b>Sarı (tek başına):</b> Kırmızı yanacak, durmaya hazırlan.</li>
          <li><b>Yeşil:</b> Yol uygunsa geç.</li>
          <li><b>Yanıp sönen sarı:</b> Yavaşla, dikkatli geç.</li>
          <li><b>Yanıp sönen kırmızı:</b> Dur, yol uygunsa geç.</li>
        </ul></div></div>
        <h4>Trafik görevlisinin işaretleri</h4>
        <ul>
          <li>Kollar yana açık veya görevli dik duruyorsa: <b>göğsünü ve sırtını gören</b> sürücüler <b>durur</b>, yan tarafını görenler geçer.</li>
          <li>Kol yukarı kaldırılmışsa: Tüm yönler durur (kavşak içindeki araçlar geçişini tamamlar).</li>
        </ul>
        <div class="tip">💡 <b>Öncelik sırası:</b> Trafik görevlisi &gt; ışıklı işaretler &gt; levhalar &gt; yer işaretleri. Görevli ile ışık çelişirse <b>görevliye</b> uyulur.</div>`
      },
      {
        t: "Hız sınırları ve takip mesafesi",
        h: `<p>Levha ile aksi belirtilmedikçe <b>otomobil</b> için azami hızlar:</p>
        <table class="tbl"><tr><th>Yol</th><th>Azami hız</th></tr>
        <tr><td>Yerleşim yeri (şehir) içi</td><td><b>50 km/s</b></td></tr>
        <tr><td>Şehirlerarası çift yönlü yol</td><td><b>90 km/s</b></td></tr>
        <tr><td>Bölünmüş yol</td><td><b>110 km/s</b></td></tr>
        <tr><td>Otoyol</td><td><b>120 km/s</b></td></tr></table>
        <h4>Takip mesafesi</h4>
        <p>Önündeki araçla aranda en az <b>hızının yarısı kadar metre</b> mesafe bırak. 90 km/s hızla giderken en az <b>45 metre</b>. Yağmur, kar ve siste bu mesafe artırılmalıdır.</p>
        <div class="tip">💡 Pratik yol: Öndeki araç bir direği geçtiğinde "bin bir, bin iki" say; sen o direğe 2 saniyeden önce ulaşıyorsan çok yakınsın.</div>`
      },
      {
        t: "Geçme (sollama) kuralları",
        h: `<ul>
          <li>Geçme <b>soldan</b> yapılır. Sola dönmek için sola yanaşmış ve sinyal vermiş araç <b>sağdan</b> geçilebilir.</li>
          <li>Geçmeden önce: ayna kontrolü, sinyal, yolun yeterince uzun mesafede boş olduğundan emin olma.</li>
          <li><b>Geçilen aracın sürücüsü</b> sağa yanaşır ve <u>hızını artırmaz</u>.</li>
        </ul>
        <h4>Geçmenin yasak olduğu yerler</h4>
        <div class="chips"><span>Tepe üstleri</span><span>Virajlar</span><span>Kavşaklar</span><span>Yaya geçitleri</span><span>Demiryolu geçitleri</span><span>Tüneller ve dar köprüler</span><span>Görüşün yetersiz olduğu yerler</span><span>Devamlı çizgili yerler</span></div>
        <div class="tip">💡 Ortak nokta: <b>Görüşün kısıtlı olduğu ya da yolun daraldığı her yerde</b> geçmek yasaktır.</div>`
      },
      {
        t: "Kavşaklar ve geçiş hakkı",
        h: `<p>Işıksız ve görevlisiz (kontrolsüz) kavşaklarda geçiş hakkı şöyle belirlenir:</p>
        <ol>
          <li><b>Kavşağa önce girmiş</b> araç önce geçer.</li>
          <li><b>Dönel kavşakta</b>, kavşağın <u>içinde dönmekte olan</u> araçlar önceliklidir.</li>
          <li><b>Tali yoldan ana yola</b> çıkan, ana yoldaki araçlara yol verir.</li>
          <li>Yollar eşitse <b>sağdan gelen</b> araca yol verilir.</li>
          <li>Sola dönecek sürücü <b>karşıdan gelen</b> araçlara yol verir.</li>
        </ol>
        <h4>Geçiş üstünlüğü olan araçlar</h4>
        <p>Ambulans, itfaiye, polis gibi araçlar <b>sesli ve ışıklı</b> işaret verdiğinde sağa yanaşılır, yavaşlanır, gerekirse durulur ve yol açılır.</p>
        <div class="tip">💡 Demiryolu geçidinde ışıklı/sesli uyarı veya bariyer iniyorsa <b>kesinlikle durulur</b>; tren her zaman önceliklidir.</div>`
      },
      {
        t: "Işıklar, gece ve kötü hava",
        h: `<ul>
          <li>Karşıdan gelen araçla karşılaşırken uzun huzmeli far, yaklaşık <b>150 metre</b> kala kısa huzmeye çevrilir.</li>
          <li>Bir aracı yakından takip ederken de <b>kısa huzmeli</b> far kullanılır.</li>
          <li>Tünellerde, gündüz bile <b>kısa huzmeli</b> farlar yakılır.</li>
          <li><b>Sis farı</b> yalnızca sis, kar, yoğun yağmur gibi görüşü azaltan durumlarda kullanılır.</li>
          <li>Islak ve buzlu yolda fren mesafesi uzar: hız düşürülür, takip mesafesi artırılır, ani direksiyon ve fren hareketinden kaçınılır.</li>
        </ul>`
      },
      {
        t: "Sürücü belgesi, alkol ve ceza puanı",
        h: `<ul>
          <li><b>B sınıfı</b> belge ile otomobil ve kamyonet kullanılabilir. B sınıfı için en az <b>18 yaş</b> gerekir.</li>
          <li><b>Hususi otomobil</b> sürücüleri için alkol sınırı <b>0,50 promil</b>dir; ticari araç sürücüleri gibi diğer sürücüler için alkollü araç kullanmak hiç serbest değildir.</li>
          <li>Bir yıl içinde <b>100 ceza puanı</b> dolduran sürücünün belgesi ilk seferde <b>2 ay</b> süreyle geri alınır.</li>
          <li>Belgeyi ilk kez alanlar ilk 2 yıl <b>aday sürücü</b> sayılır.</li>
          <li>Emniyet kemeri <b>tüm koltuklarda</b> takılmalıdır; araç kullanırken elde cep telefonuyla konuşmak yasaktır.</li>
        </ul>`
      },
      {
        t: "Kaza anında ve çevre",
        h: `<h4>Kaza olursa</h4>
        <ol>
          <li>Aracını güvenli şekilde durdur, dörtlü flaşörü yak, reflektörü (yansıtıcı üçgen) koy.</li>
          <li><b>Ölümlü veya yaralanmalı</b> kazada 112'yi ara; araçların yerini <u>değiştirme</u>, ilk yardım yap.</li>
          <li>Sadece <b>maddi hasarlı</b> kazada tutanak tutulur, araçlar trafiği aksatmayacak şekilde kenara çekilir.</li>
        </ol>
        <h4>Trafik ve çevre</h4>
        <ul>
          <li>Motoru gereksiz yere rölantide çalıştırma, aşırı gaz verme.</li>
          <li>Egzoz emisyon ölçümünü zamanında yaptır.</li>
          <li>Gereksiz korna çalma (gürültü kirliliği), camdan çöp atma.</li>
          <li>Atık yağ, akü ve lastikleri toplama noktalarına bırak.</li>
        </ul>`
      }
    ],
    questions: [
      { q: "Aracın, trafiğin gereği zorunlu durumlar dışında, yolcu indirip bindirmek veya yük alıp boşaltmak için kısa bir süre durdurulmasına ne denir?", o: ["Park etme", "Duraklama", "Durma", "Bekleme"], a: 1, e: "Yolcu/yük için kısa süreli durdurma <b>duraklama</b>dır. Zorunlu durdurma 'durma', aracın bırakılması 'park etme'dir." },
      { q: "Sekizgen biçimli, kırmızı zeminli 'DUR' levhasını gören sürücü ne yapmalıdır?", o: ["Yavaşlayıp kavşağa girmelidir", "Yalnızca yaya varsa durmalıdır", "Mutlaka durmalı, yol durumu uygunsa geçmelidir", "Korna çalarak geçmelidir"], a: 2, e: "DUR levhasında yol boş olsa bile <b>tam durulur</b>, ardından yol uygunsa geçilir." },
      { q: "Kırmızı çerçeveli ters üçgen biçimli levha neyi bildirir?", o: ["Ana yoldaki araçlara yol verilmesini", "Okul geçidini", "Tehlikeli virajı", "Durma yasağını"], a: 0, e: "Ters üçgen <b>'Yol ver'</b> levhasıdır; ana yoldaki araçlara yol verilir." },
      { q: "Tehlike uyarı işaretleri genellikle hangi şekildedir?", o: ["Mavi zeminli daire", "Kırmızı çerçeveli eşkenar üçgen", "Yeşil dikdörtgen", "Sekizgen"], a: 1, e: "Tehlike uyarı işaretleri <b>kırmızı çerçeveli üçgen</b> biçimindedir." },
      { q: "Mavi zeminli, yuvarlak trafik işaretleri genellikle hangi gruptadır?", o: ["Tehlike uyarı işaretleri", "Bilgi işaretleri", "Mecburi işaretler", "Yasaklayıcı işaretler"], a: 2, e: "Mavi zeminli yuvarlak levhalar <b>mecburiyet</b> bildirir (ör. sağa mecburi yön)." },
      { q: "Trafik ışıklarında kırmızı ve sarı ışığın birlikte yanması ne anlama gelir?", o: ["Geçmek serbesttir", "Kırmızı yanacak, durulmalıdır", "Işıklar arızalıdır", "Yeşil yanacak, harekete hazırlanılmalıdır"], a: 3, e: "Kırmızı+sarı birlikte: <b>yeşil yanacak, hazırlan</b>. Ama yeşil yanmadan hareket edilmez." },
      { q: "Yanıp sönen sarı ışık sürücüye ne bildirir?", o: ["Yavaşlayıp dikkatli geçmesini", "Mutlaka durmasını", "Hızlanmasını", "Geri dönmesini"], a: 0, e: "Yanıp sönen sarı ışıkta <b>yavaşlanır ve dikkatle geçilir</b>." },
      { q: "Kollarını yana açmış trafik görevlisinin göğsünü veya sırtını gören sürücüler ne yapmalıdır?", o: ["Geçmelidir", "Sağa dönmelidir", "Durmalıdır", "Hızlanmalıdır"], a: 2, e: "Görevlinin <b>göğsünü veya sırtını</b> görenler durur; yanını görenler geçer." },
      { q: "Trafik görevlisinin işareti ile trafik ışığı farklı bir şey gösteriyorsa sürücü hangisine uymalıdır?", o: ["Trafik ışığına", "Trafik görevlisinin işaretine", "Levhaya", "Kendi kararına"], a: 1, e: "Öncelik sırasında <b>trafik görevlisi</b> en üsttedir." },
      { q: "Taşıt yolunu şeritlere ayıran devamlı (düz) çizgi ne anlama gelir?", o: ["Gerektiğinde geçilebilir", "Yalnızca gece geçilebilir", "Park yeri sınırıdır", "Üzerine basılamaz ve geçilemez"], a: 3, e: "Düz çizgi <b>geçilmez</b>; kesik çizgi gerektiğinde geçilebilir." },
      { q: "Taşıt yolu üzerindeki kesik çizgiler ne anlama gelir?", o: ["Gerektiğinde şerit değiştirilebilir", "Hiçbir şekilde geçilemez", "Yaya geçidi başlar", "Durmak zorunludur"], a: 0, e: "Kesik çizgi, güvenli olduğunda <b>geçilebileceğini</b> gösterir." },
      { q: "Aksine bir işaret yoksa, otomobiller için yerleşim yeri içindeki azami hız kaçtır?", o: ["30 km/s", "50 km/s", "70 km/s", "90 km/s"], a: 1, e: "Şehir içinde otomobil için azami hız <b>50 km/s</b>'tir." },
      { q: "Aksine bir işaret yoksa, otomobillerin otoyoldaki azami hızı kaçtır?", o: ["90 km/s", "100 km/s", "110 km/s", "120 km/s"], a: 3, e: "Otoyolda otomobil için azami hız <b>120 km/s</b>'tir." },
      { q: "Aksine bir işaret yoksa, otomobillerin bölünmüş yoldaki azami hızı kaçtır?", o: ["110 km/s", "90 km/s", "120 km/s", "130 km/s"], a: 0, e: "Bölünmüş yolda otomobil için azami hız <b>110 km/s</b>'tir." },
      { q: "90 km/s hızla giden bir otomobil, önündeki araçla en az ne kadar takip mesafesi bırakmalıdır?", o: ["20 metre", "30 metre", "45 metre", "90 metre"], a: 2, e: "Takip mesafesi en az <b>hızın yarısı</b> kadar metredir: 90 ÷ 2 = <b>45 m</b>." },
      { q: "Öndeki aracı geçme (sollama) kural olarak hangi taraftan yapılır?", o: ["Sağdan", "Soldan", "Banketten", "Her iki taraftan"], a: 1, e: "Geçme <b>soldan</b> yapılır. Sola dönmek için yanaşmış araç ise sağdan geçilebilir." },
      { q: "Aşağıdakilerden hangisi geçmenin yasak olduğu yerlerdendir?", o: ["Görüşün açık olduğu düz yol", "Kesik çizgili yol", "Tepe üstleri ve virajlar", "Çok şeritli otoyol"], a: 2, e: "<b>Tepe üstü ve virajlar</b> görüşün kısıtlı olduğu yerlerdir; geçmek yasaktır." },
      { q: "Geçilmekte olan aracın sürücüsü ne yapmalıdır?", o: ["Hızını artırmalıdır", "Sola yanaşmalıdır", "Ani fren yapmalıdır", "Sağa yanaşmalı ve hızını artırmamalıdır"], a: 3, e: "Geçilen sürücü <b>sağa yanaşır, hızını artırmaz</b>; geçişi kolaylaştırır." },
      { q: "Işıksız ve görevlisiz bir kavşağa, eşit genişlikteki yollardan aynı anda gelen araçlarda geçiş hakkı kimindir?", o: ["Sağdan gelen aracın", "Soldan gelen aracın", "Hızlı olan aracın", "Büyük olan aracın"], a: 0, e: "Yollar eşitse <b>sağdan gelen</b> araca yol verilir." },
      { q: "Dönel kavşaklarda geçiş hakkı hangi araçlarındır?", o: ["Kavşağa girmek isteyen araçların", "Kavşak içinde dönmekte olan araçların", "Ağır taşıtların", "Sağdan gelen araçların"], a: 1, e: "Dönel kavşakta <b>kavşak içindeki</b> araçlar önceliklidir." },
      { q: "Tali yoldan ana yola çıkan sürücü ne yapmalıdır?", o: ["Korna çalıp çıkmalıdır", "Ana yoldaki araçların durmasını beklemelidir", "Ana yoldaki araçlara yol vermelidir", "Hızını artırarak çıkmalıdır"], a: 2, e: "Tali yoldan gelen, <b>ana yoldaki araçlara</b> yol verir." },
      { q: "Arkadan sesli ve ışıklı işaret vererek gelen ambulansa karşı sürücü ne yapmalıdır?", o: ["Hızlanarak önünden kaçmalıdır", "Olduğu şeritte yavaşlamadan devam etmelidir", "Sola yanaşmalıdır", "Sağa yanaşıp yavaşlamalı, gerekirse durmalıdır"], a: 3, e: "Geçiş üstünlüğü olan araca <b>sağa yanaşıp yavaşlayarak</b> yol açılır." },
      { q: "Gece karşıdan gelen bir araçla karşılaşan sürücü, uzun huzmeli farlarını yaklaşık kaç metre kala kısa huzmeye çevirmelidir?", o: ["50 metre", "150 metre", "300 metre", "500 metre"], a: 1, e: "Karşılaşmalarda yaklaşık <b>150 metre</b> kala kısa hüzmeye geçilir." },
      { q: "Hususi otomobil sürücüleri için kanunda belirtilen alkol sınırı kaç promildir?", o: ["0,20 promil", "0,50 promil", "1,00 promil", "1,50 promil"], a: 1, e: "Hususi otomobil sürücüleri için sınır <b>0,50 promil</b>dir." },
      { q: "Bir yıl içinde 100 ceza puanını ilk kez dolduran sürücüye ne yapılır?", o: ["Sürücü belgesi 2 ay süreyle geri alınır", "Sürücü belgesi iptal edilir", "Sadece uyarılır", "Aracı trafikten men edilir"], a: 0, e: "İlk seferinde belge <b>2 ay</b> süreyle geri alınır." },
      { q: "B sınıfı sürücü belgesi ile aşağıdakilerden hangisi kullanılabilir?", o: ["Otobüs", "Çekici", "Otomobil ve kamyonet", "Kamyon"], a: 2, e: "B sınıfı belge <b>otomobil ve kamyonet</b> içindir." },
      { q: "Ölümlü veya yaralanmalı bir trafik kazasına karışan sürücü ne yapmalıdır?", o: ["Araçları hemen yol kenarına çekmelidir", "Olay yerinden ayrılmalıdır", "Yalnızca sigortayı aramalıdır", "112'yi aramalı, araçların yerini değiştirmemeli ve ilk yardım yapmalıdır"], a: 3, e: "Ölümlü/yaralanmalı kazada araçların yeri <b>değiştirilmez</b>; 112 aranır, ilk yardım yapılır." },
      { q: "Yaya geçidinde karşıya geçmekte olan bir yaya varsa sürücü ne yapmalıdır?", o: ["Yavaşlamalı, gerekirse durup yayaya yol vermelidir", "Korna çalarak yayayı uyarmalıdır", "Yayanın önünden hızla geçmelidir", "Selektör yapmalıdır"], a: 0, e: "Yaya geçidinde öncelik <b>yayanındır</b>." },
      { q: "Otoyollardaki emniyet şeridi ne amaçla kullanılabilir?", o: ["Trafik sıkışınca hızlı ilerlemek için", "Sollama yapmak için", "Arıza ve acil durumlarda ve geçiş üstünlüğü olan araçlar için", "Mola vermek için"], a: 2, e: "Emniyet şeridi yalnızca <b>arıza, acil durum ve geçiş üstünlüğü</b> olan araçlar içindir." },
      { q: "Demiryolu geçidinde ışıklı ve sesli uyarı çalışıyor, bariyer iniyorsa sürücü ne yapmalıdır?", o: ["Bariyer inmeden hızla geçmelidir", "Durmalı ve geçmemelidir", "Korna çalarak geçmelidir", "Bariyerin altından geçmelidir"], a: 1, e: "Uyarı varken <b>durulur, geçilmez</b>. Tren her zaman önceliklidir." },
      { q: "Aşağıdakilerden hangisi çevre kirliliğini azaltan bir sürücü davranışıdır?", o: ["Motoru gereksiz yere rölantide çalıştırmamak", "Sık sık gereksiz korna çalmak", "Egzoz muayenesini ertelemek", "Atık yağı toprağa dökmek"], a: 0, e: "Gereksiz rölanti <b>yakıt israfı ve hava kirliliği</b> demektir." }
    ]
  },
  {
    id: "ilkyardim",
    title: "İlk Yardım Bilgisi",
    short: "İlk Yardım",
    icon: "⛑️",
    color: "#e53935",
    examCount: 12,
    desc: "Olay yeri, temel yaşam desteği, kanama, şok, yanık, kırık ve taşıma.",
    lessons: [
      {
        t: "İlk yardımın temelleri",
        h: `<p><b>İlk yardım</b>, hastalık veya kaza durumunda sağlık ekipleri gelene kadar, ilaçsız ve olay yerindeki imkânlarla yapılan müdahaledir.</p>
        <h4>Amaçları</h4>
        <ul><li>Hayati tehlikeyi ortadan kaldırmak</li><li>Yaşamsal fonksiyonları sürdürmek</li><li>Durumun kötüleşmesini önlemek</li><li>İyileşmeyi kolaylaştırmak</li></ul>
        <h4>Olay yerinde sıra: K-B-K</h4>
        <div class="grid3">
          <div class="mini"><b>1. Koruma</b><span>Önce kendini, sonra kazazedeyi ve çevreyi güvenceye al.</span></div>
          <div class="mini"><b>2. Bildirme</b><span>112'yi ara.</span></div>
          <div class="mini"><b>3. Kurtarma</b><span>Kazazedeye ilk yardım uygula.</span></div>
        </div>
        <div class="tip">💡 <b>112 aranırken:</b> sakin ol, <b>kesin adresi</b>, olayın ne olduğunu, yaralı sayısını ve durumunu söyle. <b>Telefonu görevli kapatmadan kapatma.</b></div>`
      },
      {
        t: "Bilinç ve solunum kontrolü (ABC)",
        h: `<p>İlk yardımın <b>ABC</b>'si: <b>A</b>irway – Hava yolu, <b>B</b>reathing – Solunum, <b>C</b>irculation – Dolaşım.</p>
        <ol>
          <li><b>Bilinç kontrolü:</b> Omzuna hafifçe dokun, "İyi misiniz?" diye seslen.</li>
          <li><b>Hava yolunu aç:</b> Baş geri – çene yukarı pozisyonu.</li>
          <li><b>Solunum kontrolü:</b> 10 saniye boyunca <b>Bak – Dinle – Hisset</b>.</li>
        </ol>
        <div class="tip">💡 Bilinci kapalı ama solunumu olan kazazede <b>koma (derlenme / yan yatış) pozisyonuna</b> getirilir. Böylece dil geriye kaçmaz, kusmuk hava yolunu tıkamaz.</div>`
      },
      {
        t: "Temel yaşam desteği (kalp masajı)",
        h: `<p>Bilinci kapalı ve <b>solunumu yoksa</b> 112'yi arat ve hemen temel yaşam desteğine başla.</p>
        <table class="tbl"><tr><th>Yetişkinde</th><th></th></tr>
        <tr><td>Bası yeri</td><td>Göğüs kemiğinin alt yarısı</td></tr>
        <tr><td>Derinlik</td><td><b>5–6 cm</b></td></tr>
        <tr><td>Hız</td><td>Dakikada <b>100–120</b> bası</td></tr>
        <tr><td>Oran</td><td><b>30 bası : 2 solunum</b></td></tr></table>
        <ul><li>Kollar dik, omuzlar göğsün tam üstünde; vücut ağırlığıyla bas.</li>
        <li>Çocukta tek el, bebekte iki parmakla bası yapılır.</li></ul>
        <div class="tip">💡 Sınavın klasiği: <b>30'a 2</b>.</div>`
      },
      {
        t: "Hava yolu tıkanıklığı",
        h: `<ul>
          <li><b>Kısmi tıkanıklık</b> (konuşabiliyor, öksürebiliyor): Müdahale etme, <b>öksürmeye teşvik et</b>.</li>
          <li><b>Tam tıkanıklık</b> (konuşamıyor, elleri boğazında): <b>5 sırt vuruşu</b>, ardından <b>5 karın baskısı (Heimlich)</b>. Cisim çıkana veya bilinç kaybolana kadar sürdür.</li>
          <li>Bebeklerde karın baskısı uygulanmaz; sırt vuruşu ve göğüs baskısı yapılır.</li>
          <li>Bilinci kaybolursa temel yaşam desteğine geçilir.</li>
        </ul>`
      },
      {
        t: "Kanamalar ve şok",
        h: `<h4>Dış kanamada</h4>
        <ol><li><b>Doğrudan baskı:</b> Temiz bir bezle kanayan yere bastır (ilk yöntem).</li>
        <li>Gerekirse <b>basınç noktasına</b> baskı uygula.</li>
        <li><b>Turnike</b> son çaredir; uygulama saati not edilir ve sağlık ekibine bildirilir.</li></ol>
        <p><b>Burun kanaması:</b> Baş hafif <u>öne</u> eğilir, burun kanatları yaklaşık 5 dakika sıkılır. Baş geriye yatırılmaz!</p>
        <h4>Şok</h4>
        <p>Belirtiler: <b>soluk, soğuk ve nemli deri</b>, hızlı ve zayıf nabız, huzursuzluk, susuzluk.</p>
        <ul><li>Sırt üstü yatır, <b>bacakları yaklaşık 30 cm yükselt</b>.</li><li>Üstünü örterek ısı kaybını önle.</li><li>Ağızdan yiyecek-içecek verme.</li></ul>`
      },
      {
        t: "Yanık, kırık ve özel yaralanmalar",
        h: `<h4>Yanık</h4>
        <ul><li>Yanık bölgeyi <b>en az 20 dakika</b> çeşme suyuyla soğut.</li><li>Kabarcıkları patlatma, yapışan giysiyi çekme.</li><li>Diş macunu, yoğurt, salça gibi maddeler sürme.</li></ul>
        <h4>Kırık ve çıkık</h4>
        <ul><li>Bölgeyi <b>hareket ettirme</b>, olduğu gibi tespit et.</li><li>Tespit, kırığın <b>bir üst ve bir alt eklemini</b> içine almalı.</li><li><b>Omurga yaralanması</b> şüphesinde baş-boyun-gövde ekseni korunur; zorunlu değilse kazazede hareket ettirilmez.</li></ul>
        <h4>Diğerleri</h4>
        <ul><li><b>Göze batan cisim</b> çıkarılmaz, sabitlenir, iki göz birden kapatılır.</li>
        <li><b>Elektrik çarpmasında</b> önce akım kesilir.</li>
        <li>Araç içinde tehlikedeki yaralı <b>Rautek manevrası</b> ile çıkarılır.</li></ul>`
      }
    ],
    questions: [
      { q: "İlk yardımın ABC'sinde 'A' harfi neyi ifade eder?", o: ["Solunum", "Dolaşım", "Hava yolu", "Bilinç"], a: 2, e: "A: Airway – <b>hava yolu</b>, B: solunum, C: dolaşım." },
      { q: "Kaza yerine ulaşan ilk yardımcının ilk yapması gereken nedir?", o: ["Olay yerini değerlendirip güvenliği sağlamak", "Yaralıyı hemen araçtan çıkarmak", "Yaralıya su içirmek", "Fotoğraf çekmek"], a: 0, e: "Sıra <b>Koruma – Bildirme – Kurtarma</b>'dır; önce güvenlik." },
      { q: "112 aranırken aşağıdakilerden hangisi doğrudur?", o: ["Kısaca 'kaza var' deyip kapatılmalıdır", "Adres verilmesine gerek yoktur", "Görevli kapatmadan telefon kapatılmamalıdır", "Sadece yaralının adı söylenmelidir"], a: 2, e: "Kesin adres, olay, yaralı sayısı ve durumu bildirilir; <b>görevli kapatmadan kapatılmaz</b>." },
      { q: "Yetişkinde temel yaşam desteğinde göğüs basısı ve suni solunum oranı nedir?", o: ["15:2", "30:2", "5:1", "30:5"], a: 1, e: "Yetişkinde <b>30 bası : 2 solunum</b>." },
      { q: "Yetişkinde göğüs basısı kaç cm derinlikte yapılmalıdır?", o: ["1–2 cm", "2–3 cm", "8–10 cm", "5–6 cm"], a: 3, e: "Yetişkinde bası derinliği <b>5–6 cm</b>'dir." },
      { q: "Göğüs basısı dakikada kaç kez yapılmalıdır?", o: ["100–120", "40–60", "60–80", "150–180"], a: 0, e: "Bası hızı dakikada <b>100–120</b>'dir." },
      { q: "Bilinci kapalı, solunumu olan kazazedeye hangi pozisyon verilir?", o: ["Yarı oturuş", "Sırt üstü, baş yüksek", "Koma (derlenme) pozisyonu", "Yüzüstü"], a: 2, e: "Solunumu olan bilinçsiz kazazede <b>koma pozisyonu</b>na alınır." },
      { q: "Aşağıdakilerden hangisi şok belirtisidir?", o: ["Kırmızı ve sıcak deri", "Soluk, soğuk ve nemli deri; hızlı ve zayıf nabız", "Yavaş ve güçlü nabız", "Yüksek ateş"], a: 1, e: "Şokta deri <b>soluk, soğuk, nemli</b>; nabız hızlı ve zayıftır." },
      { q: "Şoktaki kazazedeye yapılacak uygulama hangisidir?", o: ["Bol su içirmek", "Oturtup yürütmek", "Soğuk duş aldırmak", "Bacaklarını yaklaşık 30 cm yükseltip üstünü örtmek"], a: 3, e: "Bacaklar <b>30 cm</b> yükseltilir, üstü örtülür, ağızdan bir şey verilmez." },
      { q: "Burun kanamasında doğru uygulama hangisidir?", o: ["Baş geriye yatırılır", "Baş hafif öne eğilir, burun kanatları yaklaşık 5 dakika sıkılır", "Kazazede sırt üstü yatırılır", "Burna pamuk tıkıştırılıp yürütülür"], a: 1, e: "Baş <b>öne</b> eğilir; geriye yatırılırsa kan yutulur." },
      { q: "Dış kanamada ilk uygulanması gereken yöntem hangisidir?", o: ["Turnike", "Kanayan yere doğrudan baskı", "Yarayı yıkamak", "Basınç noktasına baskı"], a: 1, e: "İlk yöntem <b>doğrudan baskı</b>dır; turnike son çaredir." },
      { q: "Turnike uygulaması ile ilgili hangisi doğrudur?", o: ["Her kanamada ilk tercih edilir", "Eklem üzerine uygulanır", "Son çare olarak uygulanır ve uygulama saati not edilir", "İnce ip ile yapılır"], a: 2, e: "Turnike <b>son çare</b>dir; saati not edilip sağlık ekibine bildirilir." },
      { q: "Isı yanığında ilk yardım olarak ne yapılır?", o: ["Yanık bölge en az 20 dakika soğuk suyla soğutulur", "Kabarcıklar patlatılır", "Diş macunu sürülür", "Yanığa buz konur"], a: 0, e: "Yanık bölge <b>20 dakika</b> çeşme suyuyla soğutulur; buz ve krem gibi maddeler kullanılmaz." },
      { q: "Konuşamayan, elleri boğazında olan (tam tıkanıklık) yetişkine ne yapılır?", o: ["Su içirilir", "Öksürmesi beklenir", "Sırt üstü yatırılır", "5 sırt vuruşu ve ardından 5 karın baskısı uygulanır"], a: 3, e: "Tam tıkanıklıkta <b>5 sırt vuruşu + 5 karın baskısı (Heimlich)</b>." },
      { q: "Kırıklarda tespit nasıl yapılmalıdır?", o: ["Kırık yerine oturtularak", "Kırık olduğu gibi, bir üst ve bir alt eklemi içine alacak şekilde", "Sadece kırık bölge sarılarak", "Kazazede yürütülerek"], a: 1, e: "Kırık <b>düzeltilmeden</b>, bir üst ve bir alt eklemle birlikte tespit edilir." },
      { q: "Omurga yaralanması şüphesi olan kazazedeye nasıl davranılmalıdır?", o: ["Baş-boyun-gövde ekseni korunarak, zorunlu değilse hareket ettirilmemeli", "Hemen oturtulmalı", "Yürüyüp yürüyemediği denenmeli", "Başı yastıkla yükseltilmeli"], a: 0, e: "Omurga şüphesinde eksen korunur, gereksiz hareketten kaçınılır." },
      { q: "Tehlike altındaki araç içinden yaralıyı çıkarmak için hangi yöntem kullanılır?", o: ["Heimlich manevrası", "Koma pozisyonu", "Rautek manevrası", "Şok pozisyonu"], a: 2, e: "Araç içinden çıkarma yöntemi <b>Rautek manevrası</b>dır." },
      { q: "Göze yabancı bir cisim batmışsa ne yapılır?", o: ["Cisim hemen çekilip çıkarılır", "Göz ovuşturulur", "Göze damla damlatılır", "Cisim çıkarılmaz, sabitlenir, iki göz birden kapatılır"], a: 3, e: "Batan cisim <b>çıkarılmaz</b>; göz hareketini azaltmak için iki göz kapatılır." },
      { q: "Kazazedenin bilinç kontrolü nasıl yapılır?", o: ["Yüzüne su çarpılarak", "Omzuna hafifçe dokunup 'İyi misiniz?' diye seslenilerek", "Sertçe sarsılarak", "Tokat atılarak"], a: 1, e: "Omza hafifçe dokunup <b>seslenilir</b>; sarsılmaz." },
      { q: "Elektrik çarpmasında ilk yapılması gereken nedir?", o: ["Kazazedeye çıplak elle dokunmak", "Su dökmek", "Elektrik akımını kesmek", "Kalp masajına başlamak"], a: 2, e: "Önce <b>akım kesilir</b>, yoksa ilk yardımcı da çarpılır." }
    ]
  },
  {
    id: "motor",
    title: "Araç Tekniği (Motor)",
    short: "Motor",
    icon: "🔧",
    color: "#1e88e5",
    examCount: 9,
    desc: "Motor, soğutma, yağlama, şarj, fren, lastik ve ikaz lambaları.",
    lessons: [
      {
        t: "Motor nasıl çalışır?",
        h: `<p>Otomobillerde genelde <b>dört zamanlı</b> motor kullanılır. Zamanların sırası:</p>
        <div class="steps"><span>1. Emme</span><span>2. Sıkıştırma</span><span>3. Ateşleme (iş)</span><span>4. Egzoz</span></div>
        <ul>
          <li><b>Benzinli</b> motorda yakıt-hava karışımı <b>buji</b> kıvılcımıyla ateşlenir.</li>
          <li><b>Dizel</b> motorda buji yoktur; yakıt, <b>sıkıştırılmış ve ısınmış havanın</b> içine püskürtülünce kendiliğinden yanar. Soğuk çalıştırmayı <b>kızdırma bujisi</b> kolaylaştırır.</li>
          <li>Tıkalı <b>hava filtresi</b> yakıt tüketimini artırır, motor güç kaybeder.</li>
        </ul>
        <h4>Egzoz dumanının rengi</h4>
        <table class="tbl"><tr><td>🔵 Mavi</td><td>Motor <b>yağ yakıyor</b></td></tr><tr><td>⚫ Siyah</td><td>Fazla yakıt / hava filtresi tıkalı</td></tr><tr><td>⚪ Beyaz (yoğun)</td><td>Soğutma suyu yanma odasına karışıyor</td></tr></table>`
      },
      {
        t: "Soğutma ve yağlama",
        h: `<h4>Soğutma sistemi</h4>
        <ul><li>Parçaları: radyatör, su pompası, termostat, fan.</li>
        <li><b>Antifriz</b> soğutma suyunun <b>donmasını</b> ve sistemin <b>paslanmasını</b> önler.</li>
        <li>Motor sıcakken <b>radyatör kapağı açılmaz</b> (basınçlı sıcak su yakar).</li>
        <li>Hararet göstergesi yükselirse güvenli yerde durulur.</li></ul>
        <h4>Yağlama sistemi</h4>
        <ul><li>Motor yağı sürtünmeyi azaltır, soğutur, temizler.</li>
        <li>Yağ seviyesi, araç <b>düz zemindeyken</b>, motor durdurulduktan bir süre sonra <b>yağ çubuğuyla</b> kontrol edilir; seviye MIN–MAX arasında olmalıdır.</li>
        <li>Seyir halinde <b>yağ basıncı ikaz lambası</b> yanarsa güvenli yerde durup <b>motoru hemen durdur</b>.</li></ul>`
      },
      {
        t: "Elektrik ve şarj sistemi",
        h: `<ul>
          <li><b>Akü</b> motoru çalıştırmak için gereken elektriği sağlar.</li>
          <li><b>Alternatör</b> motor çalışırken elektrik üretir ve aküyü şarj eder.</li>
          <li>Motor çalışırken <b>şarj ikaz lambası</b> yanıyorsa şarj yapılmıyordur: alternatör veya kayışı arızalı olabilir.</li>
          <li>Akü kutup başlarındaki oksitlenme temizlenmelidir.</li>
        </ul>
        <div class="tip">💡 Gösterge panelinde <b>kırmızı</b> ikaz = ciddi tehlike, güvenle dur. <b>Sarı/turuncu</b> ikaz = kontrol et, servise götür.</div>`
      },
      {
        t: "Güç aktarma, fren ve direksiyon",
        h: `<ul>
          <li><b>Debriyaj:</b> Motorun gücünü vites kutusuna iletir veya keser.</li>
          <li><b>Vites kutusu:</b> Yola göre güç ve hız ayarlanmasını sağlar.</li>
          <li><b>Diferansiyel:</b> Virajlarda iç ve dış tekerleklerin <b>farklı hızda</b> dönmesini sağlar.</li>
          <li><b>ABS:</b> Ani frenlemede tekerleklerin <b>kilitlenmesini önler</b>, direksiyon hâkimiyeti sürer.</li>
          <li>Uzun yokuş inerken <b>küçük vitesle motor freni</b> kullanılır; sürekli fren balataları ısıtır, fren tutmaz hâle gelebilir.</li>
          <li><b>Rot ayarı</b> bozuksa araç bir yana çeker, lastikler düzensiz aşınır; <b>balans</b> bozuksa belli hızlarda direksiyon titrer.</li>
        </ul>`
      },
      {
        t: "Lastikler ve periyodik kontrol",
        h: `<ul>
          <li>Lastik diş derinliği yasal olarak en az <b>1,6 mm</b> olmalıdır.</li>
          <li>Lastik basıncı lastikler <b>soğukken</b> ölçülür. Düşük basınç yakıt tüketimini ve aşınmayı artırır.</li>
          <li>Kış koşullarında kış lastiği kullanılır.</li>
          <li>Düzenli kontrol listesi: motor yağı, soğutma suyu, fren hidroliği, cam suyu, lastik basıncı, farlar.</li>
          <li><b>Triger kayışı</b> değişim zamanı geçerse kopabilir ve motor ciddi hasar görür.</li>
        </ul>`
      }
    ],
    questions: [
      { q: "Dört zamanlı bir motorda zamanların doğru sırası hangisidir?", o: ["Emme – sıkıştırma – ateşleme (iş) – egzoz", "Sıkıştırma – emme – egzoz – ateşleme", "Emme – ateşleme – sıkıştırma – egzoz", "Egzoz – emme – ateşleme – sıkıştırma"], a: 0, e: "Sıra: <b>Emme → Sıkıştırma → Ateşleme (iş) → Egzoz</b>." },
      { q: "Dizel motorlarda yakıt nasıl ateşlenir?", o: ["Buji kıvılcımıyla", "Sıkıştırılmış ve ısınmış havanın sıcaklığıyla", "Akü ile doğrudan", "Distribütör ile"], a: 1, e: "Dizelde buji yoktur; yakıt <b>sıkıştırılmış sıcak havada</b> kendiliğinden yanar." },
      { q: "Antifrizin görevi nedir?", o: ["Yakıt tasarrufu sağlamak", "Fren gücünü artırmak", "Soğutma suyunun donmasını ve paslanmayı önlemek", "Motor yağını inceltmek"], a: 2, e: "Antifriz <b>donmayı ve paslanmayı</b> önler." },
      { q: "Motor sıcakken radyatör kapağı ile ilgili hangisi doğrudur?", o: ["Hemen açılıp su eklenmelidir", "Açılmamalı, motorun soğuması beklenmelidir", "Açılıp soğuk su dökülmelidir", "Kapak çıkarılıp sürüşe devam edilmelidir"], a: 1, e: "Sistem basınçlıdır; sıcakken açılırsa <b>kaynar su fışkırır</b>." },
      { q: "Motor yağ seviyesi nasıl kontrol edilir?", o: ["Motor çalışırken, yokuşta", "Gösterge panelinden", "Yağ deposunun kapağına bakarak", "Araç düz zemindeyken, motor durdurulduktan bir süre sonra yağ çubuğuyla"], a: 3, e: "Doğru ölçüm için <b>düz zemin</b> ve motor durmuş olmalıdır." },
      { q: "Seyir halinde yağ basıncı ikaz lambası yanarsa ne yapılmalıdır?", o: ["Güvenli bir yerde durup motoru hemen durdurmak", "Hızı artırmak", "Lambayı görmezden gelmek", "Klimayı kapatmak"], a: 0, e: "Yağsız çalışan motor kısa sürede <b>hasar görür</b>; hemen durdurulur." },
      { q: "Motor çalışırken şarj ikaz lambasının yanması neyi gösterir?", o: ["Yakıtın bittiğini", "Lastik basıncının düştüğünü", "Aküye şarj yapılmadığını (alternatör/kayış arızası)", "Fren balatasının bittiğini"], a: 2, e: "Şarj lambası: <b>alternatör veya kayışında</b> sorun." },
      { q: "Egzozdan mavi duman çıkması neyi gösterir?", o: ["Motorun yağ yaktığını", "Hava filtresinin temiz olduğunu", "Yakıtın az olduğunu", "Antifrizin fazla olduğunu"], a: 0, e: "Mavi duman = <b>yağ yakma</b> (segman/supap arızası)." },
      { q: "Diferansiyelin görevi nedir?", o: ["Motoru soğutmak", "Virajlarda iç ve dış tekerleklerin farklı hızda dönmesini sağlamak", "Aküyü şarj etmek", "Yakıtı püskürtmek"], a: 1, e: "Virajda dış teker daha fazla yol alır; <b>diferansiyel</b> bunu sağlar." },
      { q: "ABS fren sisteminin temel faydası nedir?", o: ["Yakıt tüketimini azaltmak", "Motor gücünü artırmak", "Lastik basıncını ölçmek", "Ani frenlemede tekerleklerin kilitlenmesini önlemek"], a: 3, e: "ABS kilitlenmeyi önler, <b>direksiyon hâkimiyeti</b> korunur." },
      { q: "Lastiklerde yasal en az diş derinliği ne kadardır?", o: ["0,5 mm", "1,6 mm", "3 mm", "5 mm"], a: 1, e: "Yasal sınır <b>1,6 mm</b>'dir." },
      { q: "Belli hızlarda direksiyonda titreme olması genellikle neyin bozuk olduğunu gösterir?", o: ["Balans ayarının", "Far ayarının", "Akünün", "Silecek motorunun"], a: 0, e: "Direksiyonda titreme = <b>balans</b> bozukluğu." },
      { q: "Uzun bir yokuş aşağı inerken doğru davranış hangisidir?", o: ["Vitesi boşa almak", "Kontağı kapatmak", "Küçük vitesle motor freninden yararlanmak", "Sürekli frene basmak"], a: 2, e: "<b>Motor freni</b> kullanılır; sürekli fren balataları ısıtır." },
      { q: "Hava filtresinin tıkalı olması ne sonuç doğurur?", o: ["Fren mesafesi kısalır", "Yakıt tüketimi artar, motor güç kaybeder", "Lastikler daha geç aşınır", "Akü daha hızlı dolar"], a: 1, e: "Motor yeterli hava alamaz: <b>güç kaybı ve fazla tüketim</b>." },
      { q: "Gösterge panelinde kırmızı renkli bir ikaz lambası yanarsa ne anlaşılır?", o: ["Her şeyin normal olduğu", "Sadece bilgi verildiği", "Bir sonraki bakımda bakılması gerektiği", "Ciddi bir arıza/tehlike olduğu, güvenli şekilde durulması gerektiği"], a: 3, e: "Kırmızı ikaz = <b>ciddi tehlike</b>; güvenle durulur." }
    ]
  },
  {
    id: "adab",
    title: "Trafik Adabı",
    short: "Adap",
    icon: "🤝",
    color: "#43a047",
    examCount: 6,
    desc: "Saygı, empati, sabır, öfke kontrolü ve diğer yol kullanıcılarına özen.",
    lessons: [
      {
        t: "Trafik adabı nedir?",
        h: `<p><b>Trafik adabı</b>, trafikte yalnızca kurallara uymak değil; <b>saygı, hoşgörü, sabır, empati ve sorumluluk</b> ile davranmaktır.</p>
        <div class="grid3">
          <div class="mini"><b>Empati</b><span>Kendini başkasının yerine koyup onun duygu ve düşüncelerini anlamak.</span></div>
          <div class="mini"><b>Sabır</b><span>Yavaş giden yaşlı yayayı, öğrenci sürücüyü beklemek.</span></div>
          <div class="mini"><b>Sorumluluk</b><span>Davranışlarının sonucunu üstlenmek, başkalarını tehlikeye atmamak.</span></div>
        </div>
        <div class="tip">💡 Sınavda trafik adabı sorularında <b>en nazik, en sakin ve en güvenli</b> seçenek neredeyse her zaman doğru cevaptır.</div>`
      },
      {
        t: "Doğru ve yanlış davranışlar",
        h: `<table class="tbl"><tr><th>✅ Yap</th><th>❌ Yapma</th></tr>
        <tr><td>Yayaya yol ver</td><td>Yayayı korna ile acele ettir</td></tr>
        <tr><td>Yağmurda su birikintisinde yavaşla</td><td>Yayaya su sıçrat</td></tr>
        <tr><td>Ambulansa yol aç</td><td>Ambulansın arkasına takılıp hızlı git</td></tr>
        <tr><td>Sinyal vererek niyetini bildir</td><td>Aniden şerit değiştir</td></tr>
        <tr><td>Hata yapana sakin kal</td><td>Selektör, el hareketi, tartışma</td></tr>
        <tr><td>Yorgunsan mola ver</td><td>Uykulu araç kullan</td></tr>
        <tr><td>Engelli park yerini boş bırak</td><td>"Bir dakikalığına" engelli yerine park et</td></tr>
        <tr><td>Sıkışıklıkta sıranı bekle</td><td>Emniyet şeridinden ilerle</td></tr></table>
        <p><b>Korna</b> yalnızca tehlikeyi önlemek için kullanılır. Sinyal ve el işaretleri, diğer sürücülerle kurulan bir <b>iletişim</b> biçimidir.</p>`
      }
    ],
    questions: [
      { q: "Trafik adabı en doğru şekilde nasıl tanımlanır?", o: ["Sadece hız sınırlarına uymak", "Trafikte saygı, hoşgörü ve sorumlulukla davranmak", "Her zaman sol şeridi kullanmak", "Korna ile diğer sürücüleri uyarmak"], a: 1, e: "Trafik adabı; <b>saygı, hoşgörü, sabır ve sorumluluk</b>tur." },
      { q: "'Empati' kavramı neyi ifade eder?", o: ["Kendini başkasının yerine koyarak onun duygu ve düşüncelerini anlamayı", "Hızlı karar vermeyi", "Kurallara körü körüne uymayı", "Rekabet etmeyi"], a: 0, e: "Empati, <b>karşındakinin yerine kendini koymak</b>tır." },
      { q: "Yağmurlu havada, kenarda su birikintisi ve yaya varsa sürücü ne yapmalıdır?", o: ["Hızını koruyarak geçmelidir", "Korna çalmalıdır", "Yavaşlayıp yayaya su sıçratmadan geçmelidir", "Selektör yapmalıdır"], a: 2, e: "Yavaşlayıp <b>su sıçratmamak</b> trafik adabının gereğidir." },
      { q: "Engelli olmayan bir sürücü, engelliler için ayrılmış park yerine ne zaman park edebilir?", o: ["Kısa süreliğine", "Gece saatlerinde", "Başka yer yoksa", "Hiçbir zaman"], a: 3, e: "Engelli park yeri <b>kısa süreliğine bile</b> kullanılmaz." },
      { q: "Trafik sıkışıklığında emniyet şeridinden ilerleyen sürücü için ne söylenebilir?", o: ["Akıllıca davranmıştır", "Hem kurala hem trafik adabına aykırı davranmıştır", "Zamanı iyi kullanmıştır", "Trafiği rahatlatmıştır"], a: 1, e: "Emniyet şeridi acil durumlar içindir; işgal etmek <b>ambulansın yolunu kapatır</b>." },
      { q: "Başka bir sürücü hatalı davranıp size tehlike yarattığında en doğru tutum hangisidir?", o: ["Sakin kalmak ve tartışmaya girmemek", "Peşine takılıp uyarmak", "Önüne kırıp fren yapmak", "Selektör ve korna ile tepki vermek"], a: 0, e: "<b>Öfke kontrolü</b>: sakin kal, tartışmaya girme." },
      { q: "Korna hangi durumda kullanılmalıdır?", o: ["Işık yeşile döndüğünde öndekini uyarmak için", "Selamlaşmak için", "Yalnızca tehlikeyi önlemek için", "Düğün konvoylarında"], a: 2, e: "Korna <b>sadece tehlikeyi önlemek</b> içindir." },
      { q: "Yaya geçidinde yaşlı bir yaya yavaş geçiyorsa sürücü ne yapmalıdır?", o: ["Korna çalıp acele ettirmeli", "Yayanın arkasından geçmeli", "Selektör yapmalı", "Sabırla beklemeli"], a: 3, e: "<b>Sabır ve saygı</b>: yaya karşıya geçene kadar beklenir." },
      { q: "Uzun yolda uykusu gelen sürücü ne yapmalıdır?", o: ["Camı açıp hızlanmalı", "Güvenli bir yerde durup dinlenmeli", "Müziğin sesini açmalı", "Hedefe bir an önce varmaya çalışmalı"], a: 1, e: "Yorgunluk kaza riskini artırır; <b>mola verilir</b>." },
      { q: "Şerit değiştirmeden önce sinyal vermek trafik adabı açısından neyi sağlar?", o: ["Diğer yol kullanıcılarına niyetini önceden bildirerek iletişim kurmayı", "Geçiş üstünlüğü kazanmayı", "Hız sınırını aşabilmeyi", "Ceza puanını silmeyi"], a: 0, e: "Sinyal, diğer sürücülerle kurulan bir <b>iletişim</b>dir." }
    ]
  }
];

// Her sorunun ilgili konu notu (yanlış cevapta "doğrusunu öğrenelim" olarak gösterilir)
const KONU = {
  trafik:    [0,1,1,1,1,2,2,2,2,1,1,3,3,3,3,4,4,4,5,5,5,5,6,7,7,7,8,1,5,5,8],
  ilkyardim: [1,0,0,2,2,2,1,4,4,4,4,4,5,3,5,5,5,5,1,5],
  motor:     [0,0,1,1,1,1,2,0,3,3,4,3,3,0,2],
  adab:      [0,0,1,1,1,1,1,0,1,1]
};
MODULES.forEach(m => m.questions.forEach((q, i) => q.l = KONU[m.id][i]));
