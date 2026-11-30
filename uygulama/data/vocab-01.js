(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };
  window.YDS_DATA.vocabModules.push({
    id: 'vocab-01',
    number: 1,
    stage: 'Temel Çekirdek',
    title: 'Modül 01 — Artırmak, Azaltmak ve Değiştirmek Fiilleri',
    shortTitle: 'Modül 01: Artırmak & Azaltmak',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Akademik Fiil · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Artırmak / Güçlendirmek', color: 'emerald' },
      { id: 'B', title: 'Grup B — Azaltmak / Hafifletmek', color: 'sky' },
      { id: 'C', title: 'Grup C — Kötüleştirmek / Zayıflatmak', color: 'rose' },
      { id: 'D', title: 'Grup D — Değiştirmek / Dengelemek / Sürdürmek', color: 'amber' }
    ],
    words: [
      {
        id: 'boost',
        group: 'A',
        word: 'boost',
        ipa: '/buːst/',
        trPron: 'buust',
        pos: 'fiil',
        meaning: 'artırmak, güçlendirmek, canlandırmak',
        collocations: ['boost the economy', 'boost confidence', 'boost productivity'],
        synonyms: ['increase', 'strengthen', 'promote'],
        tip: 'Bir şeyi yukarı itip hızla güçlendirmek; isim olarak "artış/destek" anlamı da vardır.',
        example: 'Lower interest rates often boost consumer spending.',
        exampleTr: 'Düşük faiz oranları genellikle tüketici harcamalarını artırır.'
      },
      {
        id: 'enhance',
        group: 'A',
        word: 'enhance',
        ipa: '/ɪnˈhæns/',
        trPron: 'in-hens',
        pos: 'fiil',
        meaning: 'geliştirmek, niteliğini/kalitesini artırmak, iyileştirmek',
        collocations: ['enhance the quality', 'enhance performance', 'enhance security'],
        synonyms: ['improve', 'upgrade', 'enrich'],
        tip: 'Sayıdan çok kalite ve değeri yükseltmede kullanılır.',
        example: 'Regular reading will significantly enhance your vocabulary.',
        exampleTr: 'Düzenli okuma, kelime dağarcığını önemli ölçüde geliştirecektir.'
      },
      {
        id: 'expand',
        group: 'A',
        word: 'expand',
        ipa: '/ɪkˈspænd/',
        trPron: 'ik-spend',
        pos: 'fiil',
        meaning: 'genişlemek, genişletmek, yayılmak',
        collocations: ['expand rapidly', 'expand a business', 'expand access to'],
        synonyms: ['extend', 'broaden', 'enlarge'],
        tip: 'Zıt anlamlıları: shrink, contract (küçülmek, daralmak).',
        example: "The municipality plans to expand the city's public transport network.",
        exampleTr: 'Belediye, şehrin toplu taşıma ağını genişletmeyi planlıyor.'
      },
      {
        id: 'accelerate',
        group: 'A',
        word: 'accelerate',
        ipa: '/əkˈsel.ə.reɪt/',
        trPron: 'ık-se-lı-reyt',
        pos: 'fiil',
        meaning: 'hızlandırmak, hızlanmak, ivme kazandırmak',
        collocations: ['accelerate growth', 'accelerate the process', 'accelerate climate change'],
        synonyms: ['speed up', 'hasten', 'quicken'],
        tip: 'Arabadaki gaz pedalı (accelerator) aynı kökten gelir.',
        example: 'New digital tools can accelerate the learning process.',
        exampleTr: 'Yeni dijital araçlar öğrenme sürecini hızlandırabilir.'
      },
      {
        id: 'foster',
        group: 'A',
        word: 'foster',
        ipa: '/ˈfɒs.tər/',
        trPron: 'fos-tır',
        pos: 'fiil',
        meaning: 'teşvik etmek, desteklemek, gelişmesine ortam hazırlamak',
        collocations: ['foster innovation', 'foster cooperation', 'foster a sense of'],
        synonyms: ['encourage', 'nurture', 'cultivate'],
        tip: 'Özellikle iş birliği, yenilik ve güven gibi soyut kavramları besleyip büyütmede kullanılır.',
        example: 'Team projects foster cooperation among students.',
        exampleTr: 'Takım projeleri öğrenciler arasında iş birliğini teşvik eder.'
      },
      {
        id: 'decline',
        group: 'B',
        word: 'decline',
        ipa: '/dɪˈklaɪn/',
        trPron: 'di-klayn',
        pos: 'fiil',
        meaning: 'azalmak, düşmek; (teklifi) nazikçe reddetmek',
        collocations: ['decline sharply', 'decline steadily', 'decline an offer'],
        synonyms: ['decrease', 'drop', 'fall', 'reject'],
        tip: 'İsim hali "a sharp decline in ..." (...da keskin bir düşüş) kalıbıyla sık gelir.',
        example: 'Air pollution in the region has declined over the past five years.',
        exampleTr: 'Bölgedeki hava kirliliği son beş yılda azaldı.'
      },
      {
        id: 'diminish',
        group: 'B',
        word: 'diminish',
        ipa: '/dɪˈmɪn.ɪʃ/',
        trPron: 'di-mi-niş',
        pos: 'fiil',
        meaning: 'azalmak, azaltmak, eksiltmek, önemini yitirmek',
        collocations: ['diminish over time', 'diminish the importance of', 'diminish the risk'],
        synonyms: ['reduce', 'lessen', 'decrease'],
        tip: 'İçindeki "mini" (küçük) kökünden yavaş yavaş küçülmeyi hatırla.',
        example: 'Wait-and-see policies did not diminish public concern.',
        exampleTr: 'Bekle-gör politikaları halkın endişesini azaltmadı.'
      },
      {
        id: 'alleviate',
        group: 'B',
        word: 'alleviate',
        ipa: '/əˈliː.vi.eɪt/',
        trPron: 'ı-lii-vi-eyt',
        pos: 'fiil',
        meaning: '(acı, sıkıntı, yoksulluk vb.) hafifletmek, dindirmek',
        collocations: ['alleviate pain', 'alleviate poverty', 'alleviate traffic congestion'],
        synonyms: ['ease', 'relieve', 'soothe'],
        tip: 'Sorunu tamamen yok etmez, ağırlığını ve acısını hafifletir.',
        example: 'Building wider bike lanes can alleviate traffic congestion.',
        exampleTr: 'Daha geniş bisiklet yolları yapmak trafik sıkışıklığını hafifletebilir.'
      },
      {
        id: 'mitigate',
        group: 'B',
        word: 'mitigate',
        ipa: '/ˈmɪt.ɪ.ɡeɪt/',
        trPron: 'mi-ti-geyt',
        pos: 'fiil',
        meaning: '(zarar, risk, olumsuz etki) hafifletmek, azaltmak',
        collocations: ['mitigate the effects of', 'mitigate risks', 'mitigate climate change'],
        synonyms: ['lessen', 'reduce', 'moderate'],
        tip: 'YDS’de neredeyse her zaman risk, damage, impact, effects kelimeleriyle eşleşir.',
        example: 'Coastal forests help mitigate the impact of strong storms.',
        exampleTr: 'Kıyı ormanları şiddetli fırtınaların etkisini azaltmaya yardımcı olur.'
      },
      {
        id: 'curb',
        group: 'B',
        word: 'curb',
        ipa: '/kɜːb/',
        trPron: 'körb',
        pos: 'fiil',
        meaning: 'dizginlemek, sınırlamak, kontrol altına almak',
        collocations: ['curb inflation', 'curb emissions', 'curb spending'],
        synonyms: ['restrain', 'control', 'limit'],
        tip: 'İstenmeyen ve kontrolden çıkma eğilimi olan şeyleri frenlemekte kullanılır.',
        example: 'The government introduced new rules to curb carbon emissions.',
        exampleTr: 'Hükümet karbon salınımını kontrol altına almak için yeni kurallar getirdi.'
      },
      {
        id: 'deteriorate',
        group: 'C',
        word: 'deteriorate',
        ipa: '/dɪˈtɪə.ri.ə.reɪt/',
        trPron: 'di-tiı-ri-ı-reyt',
        pos: 'fiil',
        meaning: 'kötüleşmek, bozulmak, gerilemek',
        collocations: ['deteriorate rapidly', 'health deteriorates', 'conditions deteriorate'],
        synonyms: ['worsen', 'decline', 'degrade'],
        tip: 'Çoğunlukla nesne almaz (geçişsizdir): Conditions deteriorated.',
        example: 'Without regular maintenance, old bridges begin to deteriorate.',
        exampleTr: 'Düzenli bakım olmadan eski köprüler bozulmaya başlar.'
      },
      {
        id: 'exacerbate',
        group: 'C',
        word: 'exacerbate',
        ipa: '/ɪɡˈzæs.ə.beɪt/',
        trPron: 'ig-ze-sır-beyt',
        pos: 'fiil',
        meaning: '(mevcut bir sorunu) daha da kötüleştirmek, ağırlaştırmak',
        collocations: ['exacerbate the problem', 'exacerbate a crisis', 'exacerbate inequality'],
        synonyms: ['worsen', 'aggravate', 'intensify'],
        tip: 'Geçişlidir (nesne alır). Zıttı: alleviate, mitigate.',
        example: 'Rising food prices have exacerbated economic hardship for low-income families.',
        exampleTr: 'Artan gıda fiyatları düşük gelirli ailelerin ekonomik sıkıntısını daha da ağırlaştırdı.'
      },
      {
        id: 'undermine',
        group: 'C',
        word: 'undermine',
        ipa: '/ˌʌn.dəˈmaɪn/',
        trPron: 'an-dır-mayn',
        pos: 'fiil',
        meaning: 'altını oymak, baltalamak, giderek zayıflatmak',
        collocations: ['undermine trust', 'undermine confidence', 'undermine efforts'],
        synonyms: ['weaken', 'sabotage', 'erode'],
        tip: 'under (alt) + mine (kazmak): güveni veya çabayı içeriden zayıflatmak.',
        example: 'Spreading false information can undermine public trust in science.',
        exampleTr: 'Yanlış bilgi yaymak halkın bilime olan güvenini zayıflatabilir.'
      },
      {
        id: 'deplete',
        group: 'C',
        word: 'deplete',
        ipa: '/dɪˈpliːt/',
        trPron: 'di-pliit',
        pos: 'fiil',
        meaning: 'tüketmek, bitirmek, (kaynakları) azaltıp kurutmak',
        collocations: ['deplete natural resources', 'deplete energy reserves', 'severely depleted'],
        synonyms: ['exhaust', 'drain', 'use up'],
        tip: 'Zıt anlamı: replenish (yenilemek, doldurmak).',
        example: 'Overfishing has depleted fish populations in many seas.',
        exampleTr: 'Aşırı avlanma birçok denizdeki balık popülasyonunu tüketmiştir.'
      },
      {
        id: 'hinder',
        group: 'C',
        word: 'hinder',
        ipa: '/ˈhɪn.dər/',
        trPron: 'hin-dır',
        pos: 'fiil',
        meaning: 'engellemek, aksatmak, zorlaştırmak',
        collocations: ['hinder progress', 'hinder development', 'hinder efforts to'],
        synonyms: ['impede', 'obstruct', 'hamper'],
        tip: 'Tamamen yasaklamaktan çok ilerlemeyi yavaşlatıp zorlaştırmak anlamındadır.',
        example: 'Lack of funding may hinder medical research in the region.',
        exampleTr: 'Finansman eksikliği bölgedeki tıbbi araştırmaları aksatabilir.'
      },
      {
        id: 'alter',
        group: 'D',
        word: 'alter',
        ipa: '/ˈɔːl.tər/',
        trPron: 'ol-tır',
        pos: 'fiil',
        meaning: '(kısmen) değiştirmek, tadil etmek',
        collocations: ['alter habits', 'alter the course of', 'significantly alter'],
        synonyms: ['modify', 'adjust', 'change'],
        tip: '"alternative" kelimesiyle aynı kökten gelir; özünü koruyarak değişiklik yapmaktır.',
        example: 'Even small changes in temperature can alter local ecosystems.',
        exampleTr: 'Sıcaklıktaki küçük değişiklikler bile yerel ekosistemleri değiştirebilir.'
      },
      {
        id: 'transform',
        group: 'D',
        word: 'transform',
        ipa: '/trænsˈfɔːm/',
        trPron: 'trens-form',
        pos: 'fiil',
        meaning: 'tamamen dönüştürmek, bambaşka bir biçime sokmak',
        collocations: ['transform into', 'transform society', 'completely transform'],
        synonyms: ['convert', 'revolutionize', 'reshape'],
        tip: 'Sıklıkla "transform A into B" kalıbıyla karşımıza çıkar.',
        example: 'Solar energy has transformed remote villages into self-sufficient communities.',
        exampleTr: 'Güneş enerjisi uzak köyleri kendi kendine yeten topluluklara dönüştürdü.'
      },
      {
        id: 'fluctuate',
        group: 'D',
        word: 'fluctuate',
        ipa: '/ˈflʌk.tʃu.eɪt/',
        trPron: 'flak-çu-eyt',
        pos: 'fiil',
        meaning: 'dalgalanmak, iniş çıkış göstermek',
        collocations: ['fluctuate between ... and ...', 'fluctuate wildly', 'prices fluctuate'],
        synonyms: ['vary', 'shift', 'swing'],
        tip: 'Grafiklerde bir inip bir çıkan değerleri anlatır (fluctuation = dalgalanma).',
        example: 'Oil prices often fluctuate between 60 and 90 dollars a barrel.',
        exampleTr: 'Petrol fiyatları sık sık varil başına 60 ile 90 dolar arasında dalgalanır.'
      },
      {
        id: 'stabilize',
        group: 'D',
        word: 'stabilize',
        ipa: '/ˈsteɪ.bə.laɪz/',
        trPron: 'stey-bı-layz',
        pos: 'fiil',
        meaning: 'istikrara kavuşturmak, dengelemek; dengelenmek',
        collocations: ['stabilize the economy', 'stabilize prices', 'condition stabilizes'],
        synonyms: ['steady', 'balance', 'level off'],
        tip: 'Zıt anlamlıları: fluctuate, destabilize.',
        example: 'Central banks use interest rates to stabilize inflation.',
        exampleTr: 'Merkez bankaları enflasyonu istikrara kavuşturmak için faiz oranlarını kullanır.'
      },
      {
        id: 'sustain',
        group: 'D',
        word: 'sustain',
        ipa: '/səˈsteɪn/',
        trPron: 'sı-steyn',
        pos: 'fiil',
        meaning: 'sürdürmek, devam ettirmek, ayakta tutmak',
        collocations: ['sustain growth', 'sustain life', 'sustain an effort'],
        synonyms: ['maintain', 'uphold', 'continue'],
        tip: 'YDS’de çok sık çıkan "sustainable" (sürdürülebilir) sıfatının köküdür.',
        example: 'Clean water is essential to sustain human life and agriculture.',
        exampleTr: 'Temiz su, insan yaşamını ve tarımı sürdürmek için hayati önem taşır.'
      }
    ],
    nuances: [
      {
        title: 'alleviate vs. mitigate vs. curb',
        body: 'alleviate insanı etkileyen acı, yoksulluk ve sıkıntıyı hafifletmede (alleviate pain/poverty); mitigate zarar, risk ve olumsuz etkiyi azaltmada (mitigate risks/effects); curb ise istenmeyen ve artma eğilimli şeyleri dizginlemede (curb inflation/emissions) kullanılır.'
      },
      {
        title: 'deteriorate vs. exacerbate',
        body: 'deteriorate çoğunlukla nesne almadan "kendi kendine kötüleşmek" demektir (Conditions deteriorated). exacerbate ise mutlaka nesne alır ve mevcut bir sorunu başka bir etkenin "daha da ağırlaştırması" anlamına gelir (High costs exacerbated the crisis).'
      },
      {
        title: 'alter vs. transform',
        body: 'alter bir şeyin özünü koruyarak onu kısmen değiştirmektir (alter habits); transform ise köklü biçimde bambaşka bir hale dönüştürmektir (transform A into B).'
      }
    ],
    reading: {
      title: 'Green Transformation in Modern Cities',
      paragraphs: [
        'Today, many fast-growing cities face serious environmental pressure. Heavy traffic and outdated factories not only {{deplete|deplete}} local energy reserves, but also {{accelerate|accelerate}} air pollution. Over the last decade, living standards in crowded neighborhoods have begun to {{deteriorate|deteriorate}}, and extreme summer heat has {{exacerbate|exacerbated}} public health problems. Moreover, sudden fuel shortages often make electricity prices {{fluctuate|fluctuate}}, which can {{undermine|undermine}} household budgets and {{hinder|hinder}} economic progress.',
        'To address these challenges, city planners aim to {{transform|transform}} urban areas into cleaner, greener spaces. First, governments are investing in electric buses to {{curb|curb}} harmful emissions and {{alleviate|alleviate}} traffic noise. When green parks are created and public transport is improved, stress levels among residents naturally {{diminish|diminish}}, while air quality is steadily {{enhance|enhanced}}. In addition, solar panels help {{stabilize|stabilize}} power grids and {{mitigate|mitigate}} the risk of blackouts during peak hours.',
        'Although fossil fuel use has gradually {{decline|declined}} in leading cities, experts warn that isolated projects are not enough. Municipalities must {{expand|expand}} recycling programs and {{foster|foster}} cooperation between businesses and citizens. Even small policies that {{alter|alter}} daily commuting habits can {{boost|boost}} long-term environmental gains and help {{sustain|sustain}} healthy cities for future generations.'
      ],
      translationParagraphs: [
        'Günümüzde hızla büyüyen birçok şehir ciddi çevresel baskılarla karşı karşıyadır. Yoğun trafik ve eski fabrikalar yalnızca yerel enerji rezervlerini tüketmekle kalmaz, aynı zamanda hava kirliliğini de hızlandırır. Son on yılda kalabalık mahallelerdeki yaşam standartları kötüleşmeye başlamış ve aşırı yaz sıcakları halk sağlığı sorunlarını daha da ağırlaştırmıştır. Dahası, ani yakıt kıtlıkları sık sık elektrik fiyatlarının dalgalanmasına yol açar; bu durum hane bütçelerini zayıflatabilir ve ekonomik ilerlemeyi aksatabilir.',
        'Bu sorunları çözmek için şehir plancıları kentsel alanları daha temiz ve yeşil mekânlara dönüştürmeyi amaçlamaktadır. İlk olarak hükümetler zararlı emisyonları kontrol altına almak ve trafik gürültüsünü hafifletmek için elektrikli otobüslere yatırım yapmaktadır. Yeşil parklar oluşturulduğunda ve toplu taşıma iyileştirildiğinde, şehir sakinlerinin stres düzeyleri doğal olarak azalırken hava kalitesi de istikrarlı biçimde geliştirilir. Ek olarak güneş panelleri elektrik şebekelerini dengelemeye ve yoğun saatlerde elektrik kesintisi riskini azaltmaya yardımcı olur.',
        'Öncü şehirlerde fosil yakıt kullanımı kademeli olarak azalmış olsa da uzmanlar tekil projelerin yeterli olmadığı konusunda uyarmaktadır. Belediyeler geri dönüşüm programlarını genişletmeli ve işletmeler ile vatandaşlar arasında iş birliğini teşvik etmelidir. Günlük işe gidiş geliş alışkanlıklarını değiştiren küçük politikalar bile uzun vadeli çevresel kazanımları artırabilir ve gelecek nesiller için sağlıklı şehirleri sürdürmeye yardımcı olabilir.'
      ],
      grammarNotes: [
        {
          title: 'aim to + V1 ve help (to) + V1',
          detail: '"aim to transform" yapısında aim ardından to + yalın fiil gelir. "help stabilize" ve "help sustain" yapılarında ise help doğrudan yalın fiil (V1) alabilir (to isteğe bağlıdır).'
        },
        {
          title: 'Present Perfect Tense (have / has + V3)',
          detail: '"have begun", "has exacerbated" ve "has gradually declined" yapıları geçmişte başlayıp etkisi günümüze uzanan süreçleri anlatır ("Over the last decade" en güçlü ipucudur).'
        },
        {
          title: 'Passive Voice — Edilgen Çatı (is / are + V3)',
          detail: '"green parks are created", "public transport is improved" ve "air quality is steadily enhanced" ifadelerinde işi yapan değil, işlemden etkilenen özne öne çıkar.'
        }
      ],
      questions: [
        {
          id: 'm1-rq1',
          prompt: 'According to the passage, what is one result of sudden fuel shortages?',
          options: [
            'They permanently eliminate air pollution in crowded neighborhoods.',
            'They cause electricity prices to fluctuate and weaken household budgets.',
            'They automatically increase cooperation between businesses and citizens.',
            'They completely replace fossil fuels with solar power in leading cities.',
            'They lower stress levels among urban residents during peak hours.'
          ],
          answer: 1,
          explanation: 'İlk paragrafta ani yakıt kıtlıklarının elektrik fiyatlarını dalgalandırıp hane bütçelerini zayıflatabileceği ("make electricity prices fluctuate, which can undermine household budgets") belirtilir.'
        },
        {
          id: 'm1-rq2',
          prompt: 'Why are city governments investing in electric buses and solar panels?',
          options: [
            'To accelerate the construction of outdated factories.',
            'To make oil prices drop below sixty dollars a barrel.',
            'To curb harmful emissions, reduce noise, and stabilize power grids.',
            'To stop citizens from using public transport in city centers.',
            'To increase fossil fuel consumption during summer heatwaves.'
          ],
          answer: 2,
          explanation: 'İkinci paragrafta elektrikli otobüslerin emisyonu ve gürültüyü azaltmak, güneş panellerinin ise elektrik şebekelerini dengelemek ve kesinti riskini azaltmak için kullanıldığı anlatılır.'
        },
        {
          id: 'm1-rq3',
          prompt: 'What do experts emphasize in the final paragraph?',
          options: [
            'Isolated projects are already enough to protect every neighborhood.',
            'Recycling programs have no effect on long-term environmental gains.',
            'Only private companies should control public transportation.',
            'Cooperation, expanded recycling, and daily habit changes are all needed.',
            'Fossil fuel use has started rising rapidly in leading cities.'
          ],
          answer: 3,
          explanation: 'Son paragrafta tekil projelerin yeterli olmadığı; belediyelerin geri dönüşümü genişletmesi, iş birliğini teşvik etmesi ve günlük ulaşım alışkanlıklarını değiştiren politikaların gerektiği vurgulanır.'
        }
      ]
    },
    quiz: [
      {
        id: 'm1-q1',
        type: 'mcq',
        targetWordId: 'mitigate',
        prompt: 'To ---- the negative effects of heavy rainfall, the city built new underground drainage systems.',
        options: ['exacerbate', 'mitigate', 'deplete', 'fluctuate', 'undermine'],
        answer: 1,
        explanation: '"mitigate the negative effects" (olumsuz etkileri hafifletmek) kalıbı tam uyar.'
      },
      {
        id: 'm1-q2',
        type: 'mcq',
        targetWordId: 'undermine',
        prompt: 'Lack of clear communication between departments can ---- team trust and slow down the entire project.',
        options: ['foster', 'boost', 'stabilize', 'undermine', 'enhance'],
        answer: 3,
        explanation: 'Devamındaki "slow down the entire project" olumsuz bir fiil gerektirir; "undermine trust" (güveni zayıflatmak) kalıbı oturur.'
      },
      {
        id: 'm1-q3',
        type: 'mcq',
        targetWordId: 'decline',
        prompt: 'As renewable energy becomes cheaper, the cost of producing electricity is expected to ---- steadily over the next decade.',
        options: ['accelerate', 'expand', 'decline', 'deteriorate', 'exacerbate'],
        answer: 2,
        explanation: 'Maliyet (cost) düşerken "decline" (azalmak/düşmek) kullanılır; "deteriorate" kalite/durum bozulması içindir.'
      },
      {
        id: 'm1-q4',
        type: 'mcq',
        targetWordId: 'foster',
        prompt: 'Strong partnerships between universities and tech firms help ---- innovation across the country.',
        options: ['curb', 'deplete', 'hinder', 'fluctuate', 'foster'],
        answer: 4,
        explanation: '"foster innovation" (yeniliği teşvik etmek/beslemek) standart akademik kalıptır.'
      },
      {
        id: 'm1-q5',
        type: 'mcq',
        targetWordId: 'deplete',
        prompt: 'Overuse of groundwater for agriculture will eventually ---- underground reserves if no limits are set.',
        options: ['deplete', 'alleviate', 'transform', 'stabilize', 'sustain'],
        answer: 0,
        explanation: 'Aşırı kullanım yeraltı rezervlerini (underground reserves) zamanla tüketir: "deplete reserves".'
      },
      {
        id: 'm1-q6',
        type: 'mcq',
        targetWordId: 'alleviate',
        prompt: 'Eş Anlamlı: The new medicine was designed to ALLEVIATE chronic back pain without causing side effects.',
        options: ['worsen', 'ease', 'expand', 'alter', 'accelerate'],
        answer: 1,
        explanation: '"alleviate" (acı/sıkıntı hafifletmek) fiilinin eş anlamlısı "ease"dir.'
      },
      {
        id: 'm1-q7',
        type: 'mcq',
        targetWordId: 'hinder',
        prompt: 'Eş Anlamlı: Bad weather conditions HINDERED the rescue team\'s efforts to reach the mountain village.',
        options: ['encouraged', 'transformed', 'impeded', 'stabilized', 'boosted'],
        answer: 2,
        explanation: '"hinder" (engellemek, aksatmak) = "impede".'
      },
      {
        id: 'm1-q8',
        type: 'mcq',
        targetWordId: 'curb',
        prompt: 'Eş Anlamlı: Strict regulations were introduced to CURB inflation before food prices rose even higher.',
        options: ['control', 'increase', 'undermine', 'deplete', 'worsen'],
        answer: 0,
        explanation: '"curb" (dizginlemek, kontrol altına almak) burada "control" anlamındadır.'
      },
      {
        id: 'm1-q9',
        type: 'text',
        targetWordId: 'transform',
        prompt: 'Digital technology has completely ---- the way people communicate.',
        trCue: 'tamamen dönüştürdü',
        acceptedAnswers: ['transformed', 'transform'],
        displayAnswer: 'transformed (kök: transform)',
        explanation: 'Cümledeki "has" yardımcı fiili Present Perfect (has + V3) gerektirdiği için "transformed" kullanılır.'
      },
      {
        id: 'm1-q10',
        type: 'text',
        targetWordId: 'deteriorate',
        prompt: 'Without proper care, the patient\'s health may ---- rapidly.',
        trCue: 'hızla kötüleşebilir',
        acceptedAnswers: ['deteriorate'],
        displayAnswer: 'deteriorate',
        explanation: '"may" modalından sonra yalın fiil gelir; nesne olmadığı için geçişsiz olan "deteriorate" kullanılır.'
      }
    ]
  });
})();
