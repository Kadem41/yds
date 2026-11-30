(function () {
  window.YDS_DATA = window.YDS_DATA || {};
  window.YDS_DATA.mockExams = window.YDS_DATA.mockExams || [];

  window.YDS_DATA.mockExams.push({
    id: 'exam-mini-01',
    number: 1,
    kind: 'mini',
    title: 'Mini YDS Denemesi 01 (25 Soru · 45 Dk)',
    shortTitle: 'Mini Deneme 01',
    durationMin: 45,
    description: 'Gerçek YDS dağılımının yoğunlaştırılmış 25 soruluk provası',
    passages: {
      cloze1: {
        title: 'Vertical Forests and Urban Green Architecture',
        text: 'As metropolitan populations continue to expand, architects are searching for creative ways to bring nature back into dense city centers. One promising approach is the "vertical forest," a residential or office tower covered with hundreds of trees and shrubs planted directly onto reinforced balconies. These living facades absorb carbon dioxide and filter fine dust particles (11) ---- the air, improving local air quality for nearby residents. (12) ----, the thick layer of vegetation provides natural shade that keeps apartments noticeably cooler during summer heatwaves. Although constructing such buildings requires specialized irrigation systems and stronger structural support, urban planners argue that the long-term environmental benefits (13) ---- the initial expenses. Designers must carefully choose plant species (14) ---- can withstand strong winds at high altitudes. When properly maintained, vertical forests (15) ---- concrete skylines into thriving habitats for urban birds and insects.'
      },
      read1: {
        title: 'How City Noise Reshapes Songbird Communication',
        text: 'For many songbirds, vocal communication is vital for defending territory, warning neighbors of predators, and attracting mates. However, life in bustling cities presents an unusual acoustic challenge: constant low-frequency noise from heavy traffic, construction sites, and industrial machinery can easily mask bird calls across busy neighborhoods. Rather than abandoning urban areas altogether, several songbird species have demonstrated remarkable behavioral flexibility by adjusting the way they sing.\n\nField recordings conducted across major European and North American cities show that urban blackbirds and great tits frequently sing at higher minimum frequencies than their forest-dwelling relatives. Because urban background noise is concentrated mainly in lower frequency bands, raising the pitch helps city birds keep their songs audible over distant traffic. In addition, some urban birds have altered their daily schedules, beginning their morning chorus earlier in quiet dawn hours before rush-hour traffic reaches its peak.\n\nYet these adaptations come with hidden costs. Producing higher-pitched notes requires extra energy, and modified songs may sound less attractive to potential mates that prefer traditional melodies. Furthermore, researchers observe that young birds raised in noisy neighborhoods sometimes struggle to learn complex vocal patterns accurately from adult tutors, which may weaken social bonding over time. Thus, while acoustic adjustments allow songbirds to survive alongside humans in rapidly expanding cities, reducing excessive urban noise remains crucial for preserving healthy bird populations.'
      }
    },
    questions: [
      {
        id: 'm1-q1',
        num: 1,
        section: 'Kelime',
        passageRef: null,
        prompt: 'Due to a prolonged ---- of rainfall across the region, local reservoirs dropped to their lowest levels in thirty years.',
        options: ['surplus', 'shortage', 'benefit', 'progress', 'discovery'],
        answer: 1,
        explanation: 'Barajların son otuz yılın en düşük seviyesine inmesi, uzun süreli bir yağış "kıtlığı/eksikliği" ("shortage") nedeniyle olur. "surplus" (fazlalık) anlamca zıttır.'
      },
      {
        id: 'm1-q2',
        num: 2,
        section: 'Kelime',
        passageRef: null,
        prompt: 'Coastal communities in low-lying islands are particularly ---- to rising sea levels and extreme tropical storms.',
        options: ['indifferent', 'resistant', 'vulnerable', 'sufficient', 'reluctant'],
        answer: 2,
        explanation: 'Alçak adalardaki kıyı toplulukları yükselen deniz seviyelerine ve şiddetli fırtınalara karşı "savunmasız / kırılgan" ("vulnerable to") durumdadır.'
      },
      {
        id: 'm1-q3',
        num: 3,
        section: 'Kelime',
        passageRef: null,
        prompt: 'With the introduction of automated satellite sensors, meteorologists can now predict severe hurricanes far more ---- than in the past.',
        options: ['vaguely', 'reluctantly', 'temporarily', 'accurately', 'harshly'],
        answer: 3,
        explanation: 'Otomatik uydu sensörleri sayesinde meteorologlar şiddetli kasırgaları geçmişe göre çok daha "doğru / isabetli şekilde" ("accurately") tahmin edebilmektedir.'
      },
      {
        id: 'm1-q4',
        num: 4,
        section: 'Kelime',
        passageRef: null,
        prompt: 'Increasing green spaces and shaded walkways in crowded districts can help ---- the health risks caused by extreme summer heat.',
        options: ['alleviate', 'trigger', 'exaggerate', 'neglect', 'complicate'],
        answer: 0,
        explanation: 'Kalabalık bölgelerde yeşil alanları ve gölgeli yürüyüş yollarını artırmak, aşırı yaz sıcağının yol açtığı sağlık risklerini "hafifletmeye / azaltmaya" ("alleviate") yardımcı olur.'
      },
      {
        id: 'm1-q5',
        num: 5,
        section: 'Kelime',
        passageRef: null,
        prompt: 'Many sleep disorders ---- irregular work schedules and excessive exposure to bright screens late at night.',
        options: ['turn down', 'put off', 'carry out', 'stem from', 'give up'],
        answer: 3,
        explanation: 'Birçok uyku bozukluğu düzensiz çalışma programlarından ve gece geç saatte parlak ekranlara maruz kalmaktan "kaynaklanır" ("stem from").'
      },
      {
        id: 'm1-q6',
        num: 6,
        section: 'Gramer',
        passageRef: null,
        prompt: 'Over the past two decades, solar panel efficiency ---- steadily while manufacturing costs have fallen sharply.',
        options: ['had improved', 'was improving', 'will improve', 'improved', 'has improved'],
        answer: 4,
        explanation: '"Over the past two decades" (son yirmi yıl boyunca) geçmişten günümüze uzanan bir süreç bildirir ve cümlenin devamındaki "have fallen" ile uyumlu olarak Present Perfect ("has improved") ister.'
      },
      {
        id: 'm1-q7',
        num: 7,
        section: 'Gramer',
        passageRef: null,
        prompt: 'If the engineering team had noticed the small crack in the bridge support earlier, the costly emergency repair ---- avoided.',
        options: ['can be', 'could have been', 'will be', 'would avoid', 'must be'],
        answer: 1,
        explanation: 'Koşul cümlesi "had noticed" (Type 3 — geçmiş gerçek dışı koşul) yapısındadır. Özne "the costly emergency repair" kendi kendini önleyemeyeceği için edilgen Type 3 modalı "could have been" (önlenebilirdi) gerekir.'
      },
      {
        id: 'm1-q8',
        num: 8,
        section: 'Gramer',
        passageRef: null,
        prompt: 'Public trust ---- scientific institutions grows when researchers share their experimental data openly ---- the public.',
        options: ['at / for', 'from / into', 'in / with', 'on / among', 'by / through'],
        answer: 2,
        explanation: '"trust in ..." (-e güven) ve "share something with someone" (bir şeyi biriyle paylaşmak) sabit edat eşdizimleridir; bu nedenle C seçeneği ("in / with") doğrudur.'
      },
      {
        id: 'm1-q9',
        num: 9,
        section: 'Gramer',
        passageRef: null,
        prompt: '---- electric buses have a higher upfront purchase price than diesel models, their lower fuel and maintenance expenses make them cheaper over time.',
        options: ['Because', 'Despite', 'Unless', 'Although', 'Therefore'],
        answer: 3,
        explanation: 'İlk cümledeki yüksek peşin fiyat ile ikinci cümledeki zamanla daha ucuz olma durumu arasında zıtlık vardır. Boşluktan sonra tam cümle ("electric buses have...") geldiği için "Although" seçilir; "Despite" yalnızca isim öbeği alır.'
      },
      {
        id: 'm1-q10',
        num: 10,
        section: 'Gramer',
        passageRef: null,
        prompt: 'Languages ---- by fewer than a thousand elderly speakers are at serious risk of disappearing within a single generation.',
        options: ['speaking', 'spoken', 'to speak', 'were spoken', 'have spoken'],
        answer: 1,
        explanation: 'Cümlenin ana yüklemi "are at serious risk" zaten mevcuttur. "Languages [which are] spoken by fewer than a thousand..." edilgen sıfat cümleciği kısaltıldığında V3 ("spoken") kullanılır.'
      },
      {
        id: 'm1-q11',
        num: 11,
        section: 'Cloze Test',
        passageRef: 'cloze1',
        prompt: 'Parçadaki (11) numaralı boşluk için en uygun seçeneği bulunuz.',
        options: ['from', 'onto', 'between', 'toward', 'without'],
        answer: 0,
        explanation: 'Bitki örtüsüyle kaplı cepheler havadaki ince toz parçacıklarını havadan süzüp temizler; "filter ... from the air" (-den süzmek) kalıbı A seçeneğindeki "from" edatını gerektirir.'
      },
      {
        id: 'm1-q12',
        num: 12,
        section: 'Cloze Test',
        passageRef: 'cloze1',
        prompt: 'Parçadaki (12) numaralı boşluk için en uygun seçeneği bulunuz.',
        options: ['However', 'Otherwise', 'For instance', 'Instead', 'Moreover'],
        answer: 4,
        explanation: 'Önceki cümle dikey ormanların hava kalitesini iyileştirdiğini söylemektedir; bu cümle ise yaz sıcaklarında daireleri serin tutan doğal gölge sağladığını eklemektedir. Ek bilgi geçişi olarak "Moreover" (Dahası / Ayrıca) uygundur.'
      },
      {
        id: 'm1-q13',
        num: 13,
        section: 'Cloze Test',
        passageRef: 'cloze1',
        prompt: 'Parçadaki (13) numaralı boşluk için en uygun seçeneği bulunuz.',
        options: ['neglect', 'prohibit', 'outweigh', 'imitate', 'postpone'],
        answer: 2,
        explanation: '"Although" zıtlığından sonra şehir plancıları uzun vadeli çevresel faydaların başlangıç maliyetlerinden "daha ağır bastığını" ("outweigh the initial expenses") savunmaktadır.'
      },
      {
        id: 'm1-q14',
        num: 14,
        section: 'Cloze Test',
        passageRef: 'cloze1',
        prompt: 'Parçadaki (14) numaralı boşluk için en uygun seçeneği bulunuz.',
        options: ['where', 'whose', 'whom', 'which', 'what'],
        answer: 3,
        explanation: 'Cansız/insan dışı bir isim olan "plant species"i niteleyen ve boşluktan hemen sonra fiil ("can withstand") alan özne konumlu ilgi zamiri "which"tir.'
      },
      {
        id: 'm1-q15',
        num: 15,
        section: 'Cloze Test',
        passageRef: 'cloze1',
        prompt: 'Parçadaki (15) numaralı boşluk için en uygun seçeneği bulunuz.',
        options: ['divide', 'transform', 'abandon', 'restrict', 'prevent'],
        answer: 1,
        explanation: 'Cümle sonundaki "into thriving habitats" kalıbı bir dönüşümü anlatır: "transform A into B" (beton şehir siluetlerini gelişen yaşam alanlarına dönüştürür).'
      },
      {
        id: 'm1-q16',
        num: 16,
        section: 'Cümle Tamamlama',
        passageRef: null,
        prompt: 'Even though early electric cars had a limited driving range and took hours to recharge, ----.',
        options: [
          'few drivers were willing to replace their gasoline vehicles back then',
          'charging stations were completely unavailable along major highways',
          'therefore, manufacturers decided to stop developing electric motors',
          'many engineers believed that solar panels could not power heavy trucks',
          'rapid advances in battery chemistry have since made them practical for daily commuting'
        ],
        answer: 4,
        explanation: '"Even though" zıtlık bağlacı ilk kısımdaki eski batarya sınırlamalarına karşılık bugün veya sonrasında yaşanan olumlu bir gelişme bekler. E seçeneği batarya kimyasındaki hızlı ilerlemelerin elektrikli araçları günlük ulaşım için pratik hale getirdiğini belirterek doğru tamamlar.'
      },
      {
        id: 'm1-q17',
        num: 17,
        section: 'Cümle Tamamlama',
        passageRef: null,
        prompt: '----, small coastal towns often struggle to maintain water supplies and road networks during the peak summer season.',
        options: [
          'Because tourism brings welcome economic income to local shops and restaurants',
          'Unless local residents agree to close historic beaches to foreign visitors',
          'Whereas large metropolitan airports handle millions of international passengers smoothly',
          'When seasonal visitors suddenly double or triple the local population',
          'Before coastal ferries started connecting nearby islands in the nineteenth century'
        ],
        answer: 3,
        explanation: 'Küçük kıyı kasabalarının yazın en yoğun döneminde su kaynaklarını ve yol ağlarını sürdürmekte zorlanmasının doğrudan nedeni D seçeneğinde verilmiştir: "Mevsimlik ziyaretçiler yerel nüfusu aniden iki veya üç katına çıkardığında".'
      },
      {
        id: 'm1-q18',
        num: 18,
        section: 'Cümle Tamamlama',
        passageRef: null,
        prompt: 'Agricultural scientists are developing drought-resistant grain varieties so that ----.',
        options: [
          'farmers in dry regions can protect their harvests during unpredictable weather',
          'soil erosion had destroyed nearly half of the farmland by last autumn',
          'global food prices rose sharply across several continents last year',
          'traditional irrigation canals were built out of stone thousands of years ago',
          'consumers would stop purchasing fresh vegetables at local markets'
        ],
        answer: 0,
        explanation: '"so that" amaç bağlacıdır ve şimdiki zamanlı ana cümleyle ("are developing") birlikte genellikle "can/may/will" ister. Kuraklığa dayanıklı tahıl çeşitleri geliştirme amacı A seçeneğinde ("kurak bölgelerdeki çiftçiler öngörülemeyen hava koşullarında hasatlarını koruyabilsin diye") doğru verilmiştir.'
      },
      {
        id: 'm1-q19',
        num: 19,
        section: 'Çeviri',
        passageRef: null,
        prompt: 'Verilen İngilizce cümleye anlamca en yakın Türkçe cümleyi bulunuz:\n"Although recycling reduces the amount of waste sent to landfills, lowering overall consumption remains the most effective way to protect natural resources."',
        options: [
          'Doğal kaynakları korumanın en etkili yolu olan genel tüketimi azaltma çabaları, düzenli depolama alanlarına gönderilen atık miktarını da düşürür.',
          'Geri dönüşüm düzenli depolama alanlarına gönderilen atık miktarını azaltmadıkça, genel tüketimi düşürerek doğal kaynakları korumak imkânsız kalacaktır.',
          'Geri dönüşüm düzenli depolama alanlarına gönderilen atık miktarını azaltsa da, genel tüketimi düşürmek doğal kaynakları korumanın en etkili yolu olmaya devam etmektedir.',
          'Düzenli depolama alanlarına gönderilen atık miktarı yalnızca geri dönüşümle değil, aynı zamanda genel tüketimin azaltılmasıyla da kontrol altına alınabilir.',
          'Doğal kaynakları korumak için genel tüketimi düşürmeye çalışsak bile, geri dönüşüm düzenli depolama alanlarına giden atıkları tek başına azaltamaz.'
        ],
        answer: 2,
        explanation: '"Although recycling reduces..." (-sa da / azaltmasına rağmen), "lowering overall consumption" (genel tüketimi düşürmek) ve "remains the most effective way" (en etkili yolu olmaya devam etmektedir) yapılarının tamamı yalnızca C seçeneğinde eksiksiz eşleşmektedir.'
      },
      {
        id: 'm1-q20',
        num: 20,
        section: 'Çeviri',
        passageRef: null,
        prompt: 'Verilen Türkçe cümleye anlamca en yakın İngilizce cümleyi bulunuz:\n"Uzmanlar, erken çocukluk döneminde ikinci bir dil öğrenmenin ilerleyen yıllarda bilişsel esnekliği önemli ölçüde artırabileceğini belirtmektedir."',
        options: [
          'Experts stated that children who learn two languages at school always show higher cognitive flexibility than adults.',
          'Experts point out that learning a second language in early childhood can significantly enhance cognitive flexibility in later years.',
          'Cognitive flexibility in later years is essential for young children who wish to learn a second language early.',
          'According to experts, adults must learn a second language if they want to preserve cognitive flexibility in early childhood.',
          'Experts point out that learning a second language in early childhood rarely improves cognitive flexibility unless practiced daily.'
        ],
        answer: 1,
        explanation: '"Uzmanlar ... belirtmektedir" (Experts point out that — Simple Present), "erken çocukluk döneminde ikinci bir dil öğrenmenin" (learning a second language in early childhood) ve "ilerleyen yıllarda bilişsel esnekliği önemli ölçüde artırabileceğini" (can significantly enhance cognitive flexibility in later years) ögeleri B seçeneğinde birebir çevrilmiştir.'
      },
      {
        id: 'm1-q21',
        num: 21,
        section: 'Okuma Parçası',
        passageRef: 'read1',
        prompt: 'According to the passage, why do urban blackbirds and great tits often sing at higher frequencies than forest birds?',
        options: [
          'To attract predators away from their nests during rush hour',
          'To save energy while defending larger territories in parks',
          'To copy the sounds made by construction sites and machinery',
          'To communicate exclusively with young birds raised in nearby forests',
          'To prevent their songs from being drowned out by low-frequency city noise'
        ],
        answer: 4,
        explanation: 'İkinci paragrafta şehir arka plan gürültüsünün esasen düşük frekanslı bantlarda yoğunlaştığı, bu nedenle perdeyi yükseltmenin kuşların şarkılarını uzak trafik gürültüsünün üzerinde duyulabilir tutmasına ("keep their songs audible over distant traffic") yardımcı olduğu açıklanır.'
      },
      {
        id: 'm1-q22',
        num: 22,
        section: 'Okuma Parçası',
        passageRef: 'read1',
        prompt: 'It can be understood from the passage that adjusting to urban noise ----.',
        options: [
          'causes all songbird species to abandon city parks permanently',
          'eliminates the need for birds to sing during early morning hours',
          'carries biological drawbacks such as higher energy use and reduced appeal to mates',
          'makes young urban birds learn complex songs faster than rural birds',
          'happens only in European cities with heavy rush-hour traffic'
        ],
        answer: 2,
        explanation: 'Üçüncü paragrafta bu uyumların gizli maliyetleri olduğu ("come with hidden costs"), tiz notalar üretmenin fazladan enerji gerektirdiği ve değişmiş şarkıların potansiyel eşlere daha az çekici gelebildiği belirtilir.'
      },
      {
        id: 'm1-q23',
        num: 23,
        section: 'Okuma Parçası',
        passageRef: 'read1',
        prompt: 'What is the main purpose of the passage?',
        options: [
          'To explain how urban songbirds adapt to traffic noise and why these changes still pose risks',
          'To compare the migration routes of European and North American forest birds',
          'To prove that construction machinery causes more hearing loss in humans than in birds',
          'To argue that young birds cannot survive outside quiet rural forests',
          'To describe new engineering methods for designing quieter city buses'
        ],
        answer: 0,
        explanation: 'Parça boyunca şehirdeki ötücü kuşların gürültüye nasıl uyum sağladığı (frekans yükseltme, sabah daha erken ötme) ve bu uyumların enerji maliyeti ile öğrenme zorluğu gibi hangi gizli riskleri barındırdığı anlatılmaktadır.'
      },
      {
        id: 'm1-q24',
        num: 24,
        section: 'Yakın Anlam',
        passageRef: null,
        prompt: 'Verilen cümleye anlamca en yakın seçeneği bulunuz:\n"No matter how advanced a translation app becomes, it still struggles to capture cultural humor and subtle emotional tones as naturally as a skilled human translator."',
        options: [
          'Even if a translation application reaches a very high level of technology, it cannot convey cultural humor and delicate emotional nuances as naturally as an experienced human translator.',
          'As soon as translation software becomes sufficiently advanced, human translators will no longer be needed to handle emotional nuances.',
          'Skilled human translators often rely on advanced translation apps to understand cultural humor in foreign texts.',
          'Because translation apps lack cultural knowledge, they are completely useless for translating everyday business emails.',
          'Human translators struggle just as much as translation software when dealing with subtle emotional tones across cultures.'
        ],
        answer: 0,
        explanation: '"No matter how advanced..." (ne kadar gelişmiş olursa olsun -> Even if it reaches a very high level of technology) ve "still struggles to capture ... as naturally as" (hâlâ ... kadar doğal aktaramıyor -> cannot convey ... as naturally as) yapıları A seçeneğinde tam anlam eşdeğerliğiyle verilmiştir.'
      },
      {
        id: 'm1-q25',
        num: 25,
        section: 'Anlam Bozan Cümle',
        passageRef: null,
        prompt: 'Numaralanmış cümlelerden hangisi parçanın anlam bütünlüğünü bozmaktadır?\n(I) Honeybees play a crucial role in global agriculture by pollinating roughly one-third of the crops humans consume. (II) In recent years, however, bee colonies in many countries have suffered alarming declines due to pesticides, habitat loss, and parasites. (III) Because fewer bees mean lower fruit and vegetable yields, agricultural scientists are testing safer farming practices to protect pollinators. (IV) Meanwhile, international coffee prices reached a five-year high after heavy rains delayed cargo ships at major ports. (V) Planting wildflower strips around farm borders, for instance, offers bees reliable food sources throughout the growing season.',
        options: ['I', 'II', 'III', 'IV', 'V'],
        answer: 3,
        explanation: 'Parça bal arılarının tarımdaki rolünü, koloni azalmalarını ve onları korumak için test edilen güvenli tarım uygulamalarını anlatmaktadır. (III) numaralı cümledeki "safer farming practices" doğrudan (V) numaralı cümledeki "for instance" örneğine bağlanır; aradaki (IV) numaralı kahve fiyatları ve kargo gemileri cümlesi akışı bozar.'
      }
    ]
  });
})();
