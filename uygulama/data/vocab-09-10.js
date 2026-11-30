(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };

  window.YDS_DATA.vocabModules.push({
    id: 'vocab-09',
    number: 9,
    stage: 'Temel Çekirdek',
    title: 'Modül 09 — Edatla Kullanılan Fiiller ve Sıfatlar',
    shortTitle: 'Modül 09: Edatlı Kalıplar',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Edatlı Fiil ve Sıfat Kalıbı · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Fiil + on / of / from', color: 'emerald' },
      { id: 'B', title: 'Grup B — Fiil + from / to / with', color: 'sky' },
      { id: 'C', title: 'Grup C — Sıfat / Fiil + with / of / for', color: 'amber' },
      { id: 'D', title: 'Grup D — Sıfat + to / with / from', color: 'rose' }
    ],
    words: [
      {
        id: 'depend_on',
        group: 'A',
        word: 'depend on',
        ipa: '/dɪˈpend ɒn/',
        trPron: 'di-pend on',
        pos: 'fiil + edat',
        meaning: '-e bağlı olmak, -e dayanmak, -e güvenmek',
        collocations: ['depend on weather', 'depend on funding', 'depend heavily on'],
        synonyms: ['rely on', 'hinge on', 'count on'],
        tip: 'Resmi metinlerde "on" yerine "upon" da gelebilir; asla "of / from" almaz.',
        example: 'Crop yields heavily depend on timely spring rainfall and soil quality.',
        exampleTr: 'Ürün verimi büyük ölçüde zamanında yağan bahar yağmurlarına ve toprak kalitesine bağlıdır.'
      },
      {
        id: 'insist_on',
        group: 'A',
        word: 'insist on',
        ipa: '/ɪnˈsɪst ɒn/',
        trPron: 'in-sist on',
        pos: 'fiil + edat',
        meaning: '-de ısrar etmek, üzerinde durmak, diretmek',
        collocations: ['insist on accuracy', 'insist on transparency', 'insist on verifying'],
        synonyms: ['persist in', 'demand', 'stand firm on'],
        tip: 'İsim veya V-ing gelirse "on" şarttır; tam cümle gelecekse "insist that..." olur.',
        example: 'Independent auditors always insist on verifying raw financial data before publishing reports.',
        exampleTr: 'Bağımsız denetçiler raporları yayımlamadan önce ham finansal verileri doğrulamakta her zaman ısrar eder.'
      },
      {
        id: 'focus_on',
        group: 'A',
        word: 'focus on',
        ipa: '/ˈfəʊ.kəs ɒn/',
        trPron: 'fou-kıs on',
        pos: 'fiil + edat',
        meaning: '-e odaklanmak, yoğunlaşmak',
        collocations: ['focus on prevention', 'focus on details', 'focus mainly on'],
        synonyms: ['concentrate on', 'center on', 'emphasize'],
        tip: 'Edilgen yapıda (be focused on) da aynı "on" edatını korur.',
        example: 'Recent medical research focuses on preventing memory loss before symptoms appear.',
        exampleTr: 'Son tıbbi araştırmalar belirtiler ortaya çıkmadan önce hafıza kaybını önlemeye odaklanmaktadır.'
      },
      {
        id: 'consist_of',
        group: 'A',
        word: 'consist of',
        ipa: '/kənˈsɪst ɒv/',
        trPron: 'kın-sist ov',
        pos: 'fiil + edat',
        meaning: '-den oluşmak, -i içermek',
        collocations: ['consist of layers', 'consist of water', 'consist mainly of'],
        synonyms: ['be composed of', 'comprise', 'be made up of'],
        tip: 'Asla edilgen (is consisted of) yapılmaz; daima etken biçimde kullanılır.',
        example: 'The solar system consists of the Sun and all celestial bodies orbiting it.',
        exampleTr: 'Güneş sistemi, Güneş ve onun etrafında dönen tüm gök cisimlerinden oluşur.'
      },
      {
        id: 'suffer_from',
        group: 'A',
        word: 'suffer from',
        ipa: '/ˈsʌf.ər frɒm/',
        trPron: 'sa-fır from',
        pos: 'fiil + edat',
        meaning: '-den muzdarip olmak, (hastalık/sorun) çekmek',
        collocations: ['suffer from insomnia', 'suffer from droughts', 'suffer from stress'],
        synonyms: ['experience', 'endure', 'be afflicted with'],
        tip: 'Hastalık, kıtlık veya olumsuz bir koşuldan zarar görmeyi anlatırken "from" edatı şarttır.',
        example: 'Millions of elderly residents suffer from joint pain during cold winter months.',
        exampleTr: 'Milyonlarca yaşlı sakin soğuk kış aylarında eklem ağrısından muzdariptir.'
      },
      {
        id: 'benefit_from',
        group: 'B',
        word: 'benefit from',
        ipa: '/ˈben.ɪ.fɪt frɒm/',
        trPron: 'be-nı-fit from',
        pos: 'fiil + edat',
        meaning: '-den yararlanmak, fayda sağlamak',
        collocations: ['benefit from training', 'benefit from subsidies', 'benefit directly from'],
        synonyms: ['profit from', 'gain from', 'take advantage of'],
        tip: 'Etken halde "fayda görmek" anlamında daima "from" alır.',
        example: 'Small businesses can greatly benefit from digital bookkeeping and online sales tools.',
        exampleTr: 'Küçük işletmeler dijital muhasebe ve çevrimiçi satış araçlarından büyük ölçüde yararlanabilir.'
      },
      {
        id: 'differ_from',
        group: 'B',
        word: 'differ from',
        ipa: '/ˈdɪf.ər frɒm/',
        trPron: 'di-fır from',
        pos: 'fiil + edat',
        meaning: '-den farklı olmak, ayrılmak',
        collocations: ['differ from others', 'differ from region to region', 'differ sharply from'],
        synonyms: ['vary from', 'contrast with', 'diverge from'],
        tip: 'Sıfat hali "different" da çoğunlukla "from" ile eşleşir.',
        example: 'Modern teaching methods differ sharply from the memorization models of the past.',
        exampleTr: 'Modern öğretim yöntemleri geçmişin ezberci modellerinden keskin biçimde farklıdır.'
      },
      {
        id: 'refer_to',
        group: 'B',
        word: 'refer to',
        ipa: '/rɪˈfɜːr tuː/',
        trPron: 'ri-för tu',
        pos: 'fiil + edat',
        meaning: '-e değinmek, atıfta bulunmak; ifade etmek',
        collocations: ['refer to a study', 'refer to the data', 'refer directly to'],
        synonyms: ['mention', 'cite', 'allude to'],
        tip: 'YDS okuma sorularında zamir gönderim sorusu ("...refers to") kökünde sık çıkar.',
        example: 'The term biodiversity refers to the rich variety of living species on Earth.',
        exampleTr: 'Biyoçeşitlilik terimi Dünya üzerindeki canlı türlerinin zengin çeşitliliğini ifade eder.'
      },
      {
        id: 'adhere_to',
        group: 'B',
        word: 'adhere to',
        ipa: '/ədˈhɪər tuː/',
        trPron: 'ıd-hiır tu',
        pos: 'fiil + edat',
        meaning: '(kural, ilke, plana) bağlı kalmak, uymak',
        collocations: ['adhere to rules', 'adhere to standards', 'adhere strictly to'],
        synonyms: ['comply with', 'stick to', 'follow'],
        tip: 'Resmi kurallara, yasalara veya etik ilkelere sadık kalmayı anlatır; edatı daima "to"dur.',
        example: 'All laboratories must adhere strictly to international biosafety guidelines.',
        exampleTr: 'Tüm laboratuvarlar uluslararası biyogüvenlik ilkelerine sıkı sıkıya uymalıdır.'
      },
      {
        id: 'comply_with',
        group: 'B',
        word: 'comply with',
        ipa: '/kəmˈplaɪ wɪð/',
        trPron: 'kım-play vid',
        pos: 'fiil + edat',
        meaning: '(yasa, şart, talebe) uymak, yerine getirmek',
        collocations: ['comply with regulations', 'comply with laws', 'comply fully with'],
        synonyms: ['obey', 'adhere to', 'conform to'],
        tip: 'adhere TO ile anlamdaştır ancak edatı WITH olur: adhere TO vs. comply WITH.',
        example: 'Factories that fail to comply with emissions laws face heavy financial penalties.',
        exampleTr: 'Emisyon yasalarına uymayan fabrikalar ağır mali cezalarla karşılaşır.'
      },
      {
        id: 'associate_with',
        group: 'C',
        word: 'associate with',
        ipa: '/əˈsəʊ.si.eɪt wɪð/',
        trPron: 'ı-sou-şi-eyt vid',
        pos: 'fiil + edat',
        meaning: '-ile ilişkilendirmek, bağdaştırmak',
        collocations: ['associate with risk', 'be associated with', 'associate stress with'],
        synonyms: ['connect with', 'link to', 'relate to'],
        tip: 'YDS’de en sık edilgen "be associated with" (... ile ilişkili olmak) formunda çıkar.',
        example: 'High salt intake is closely associated with elevated blood pressure in adults.',
        exampleTr: 'Yüksek tuz tüketimi yetişkinlerde yüksek tansiyonla yakından ilişkilendirilir.'
      },
      {
        id: 'aware_of',
        group: 'C',
        word: 'aware of',
        ipa: '/əˈweər ɒv/',
        trPron: 'ı-veır ov',
        pos: 'sıfat + edat',
        meaning: '-in farkında olmak, bilincinde olmak',
        collocations: ['aware of the risks', 'become aware of', 'fully aware of'],
        synonyms: ['conscious of', 'mindful of', 'informed about'],
        tip: 'İsim hali "awareness" (farkındalık)dır. Ardından cümle gelirse "aware that..." olur.',
        example: 'Consumers are becoming increasingly aware of how packaging waste harms marine life.',
        exampleTr: 'Tüketiciler ambalaj atıklarının deniz yaşamına nasıl zarar verdiğinin giderek daha fazla farkına varıyor.'
      },
      {
        id: 'capable_of',
        group: 'C',
        word: 'capable of',
        ipa: '/ˈkeɪ.pə.bəl ɒv/',
        trPron: 'key-pı-bıl ov',
        pos: 'sıfat + edat',
        meaning: '-e muktedir, -i yapabilen, yetenekli',
        collocations: ['capable of producing', 'capable of adapting', 'capable of handling'],
        synonyms: ['able to', 'competent in', 'suited for'],
        tip: 'be able to + V1 iken be capable OF + V-ing kullanılır.',
        example: 'Modern wind turbines are capable of generating power even in gentle coastal breezes.',
        exampleTr: 'Modern rüzgâr türbinleri hafif kıyı esintilerinde bile elektrik üretebilme kapasitesine sahiptir.'
      },
      {
        id: 'responsible_for',
        group: 'C',
        word: 'responsible for',
        ipa: '/rɪˈspɒn.sə.bəl fɔːr/',
        trPron: 'ri-spon-sı-bıl for',
        pos: 'sıfat + edat',
        meaning: '-den sorumlu, -in nedeni/müsebbibi',
        collocations: ['responsible for managing', 'responsible for the delay', 'directly responsible for'],
        synonyms: ['accountable for', 'in charge of', 'to blame for'],
        tip: 'Bir işten sorumlu olmanın yanında "bir sorunun nedeni olmak" anlamında da sık kullanılır.',
        example: 'Greenhouse gases are largely responsible for the gradual warming of the oceans.',
        exampleTr: 'Sera gazları okyanusların kademeli ısınmasından büyük ölçüde sorumludur.'
      },
      {
        id: 'prone_to',
        group: 'C',
        word: 'prone to',
        ipa: '/prəʊn tuː/',
        trPron: 'proun tu',
        pos: 'sıfat + edat',
        meaning: '-e yatkın, eğilimli, meyilli',
        collocations: ['prone to errors', 'prone to flooding', 'prone to infections'],
        synonyms: ['susceptible to', 'vulnerable to', 'liable to'],
        tip: 'Genellikle hata, afet veya hastalık gibi olumsuz durumlara yatkınlığı anlatır.',
        example: 'Coastal lowlands are particularly prone to seasonal flooding during heavy monsoons.',
        exampleTr: 'Kıyı ovaları özellikle şiddetli musonlar sırasında mevsimsel sellere yatkındır.'
      },
      {
        id: 'vulnerable_to',
        group: 'D',
        word: 'vulnerable to',
        ipa: '/ˈvʌl.nər.ə.bəl tuː/',
        trPron: 'val-nı-rı-bıl tu',
        pos: 'sıfat + edat',
        meaning: '-e karşı savunmasız, kırılgan, açık',
        collocations: ['vulnerable to attack', 'vulnerable to climate change', 'vulnerable to disease'],
        synonyms: ['susceptible to', 'exposed to', 'defenseless against'],
        tip: 'İsim hali "vulnerability" (savunmasızlık / açık) Modül 10’da yer alır.',
        example: 'Outdated hospital networks are highly vulnerable to sophisticated cyberattacks.',
        exampleTr: 'Güncel olmayan hastane ağları karmaşık siber saldırılara karşı son derece savunmasızdır.'
      },
      {
        id: 'exposed_to',
        group: 'D',
        word: 'exposed to',
        ipa: '/ɪkˈspəʊzd tuː/',
        trPron: 'ik-spouzd tu',
        pos: 'sıfat + edat',
        meaning: '-e maruz kalan, açıkta kalan',
        collocations: ['exposed to radiation', 'exposed to loud noise', 'exposed to risk'],
        synonyms: ['subjected to', 'vulnerable to', 'uncovered to'],
        tip: 'Fiil hali "expose A to B" (maruz bırakmak), isim hali "exposure to" (maruz kalma)dır.',
        example: 'Workers exposed to loud machinery for years may suffer permanent hearing loss.',
        exampleTr: 'Yıllarca gürültülü makinelere maruz kalan işçiler kalıcı işitme kaybı yaşayabilir.'
      },
      {
        id: 'linked_to',
        group: 'D',
        word: 'linked to',
        ipa: '/lɪŋkt tuː/',
        trPron: 'linkt tu',
        pos: 'sıfat / fiil + edat',
        meaning: '-ile bağlantılı, -e bağlı, ilişkili',
        collocations: ['linked to obesity', 'closely linked to', 'linked to genetic factors'],
        synonyms: ['connected to', 'associated with', 'related to'],
        tip: 'Bilimsel korelasyon metinlerinde "associated with" ile kardeş kalıptır.',
        example: 'Poor air quality in industrial zones is directly linked to higher asthma rates.',
        exampleTr: 'Sanayi bölgelerindeki düşük hava kalitesi yüksek astım oranlarıyla doğrudan bağlantılıdır.'
      },
      {
        id: 'compatible_with',
        group: 'D',
        word: 'compatible with',
        ipa: '/kəmˈpæt.ə.bəl wɪð/',
        trPron: 'kım-pe-tı-bıl vid',
        pos: 'sıfat + edat',
        meaning: '-ile uyumlu, bağdaşır, birlikte çalışabilen',
        collocations: ['compatible with older systems', 'compatible with values', 'fully compatible with'],
        synonyms: ['consistent with', 'harmonious with', 'suited to'],
        tip: 'Zıddı "incompatible with" (uyumsuz / bağdaşmayan)dır.',
        example: 'The updated charging cable is compatible with both tablets and laptops.',
        exampleTr: 'Güncellenmiş şarj kablosu hem tabletlerle hem de dizüstü bilgisayarlarla uyumludur.'
      },
      {
        id: 'derived_from',
        group: 'D',
        word: 'derived from',
        ipa: '/dɪˈraɪvd frɒm/',
        trPron: 'di-rayvd from',
        pos: 'sıfat / fiil + edat',
        meaning: '-den türetilmiş, -den elde edilmiş',
        collocations: ['derived from plants', 'derived from fossil fuels', 'derived from Latin'],
        synonyms: ['obtained from', 'extracted from', 'originating from'],
        tip: 'Köken ve kaynak gösterdiği için daima "from" edatıyla kullanılır.',
        example: 'Many eco-friendly plastics are derived from corn starch rather than crude oil.',
        exampleTr: 'Birçok çevre dostu plastik ham petrol yerine mısır nişastasından elde edilir.'
      }
    ],
    nuances: [
      {
        title: 'adhere to vs. comply with',
        body: 'Her ikisi de "kurallara, standartlara veya yasalara uymak" anlamındadır; ancak edatları farklıdır: adhere TO vs. comply WITH.'
      },
      {
        title: 'capable of + V-ing vs. able to + V1',
        body: 'capable sıfatı of edatı aldığı için arkasından isim veya V-ing gelir (capable of solving); able ise to + V1 ile devam eder (able to solve).'
      },
      {
        title: 'associated with / compatible with vs. linked to / prone to',
        body: 'İlişki ve uyum anlatan associated ve compatible with edatını alırken; yönelim, yatkınlık ve maruziyet bildiren linked, prone, vulnerable ve exposed to edatıyla kullanılır.'
      }
    ],
    reading: {
      title: 'Protecting Historic Stone Monuments',
      paragraphs: [
        'Ancient stone monuments {{consist_of|consist of}} porous minerals like limestone and marble, which gradually react with polluted urban air. Because outdoor statues remain constantly {{exposed_to|exposed to}} acid rain and shifting temperatures, their delicate carvings slowly erode. Historians warn that coastal landmarks are especially {{vulnerable_to|vulnerable to}} salty sea winds, while monuments near highways are {{prone_to|prone to}} dark soot stains. Even indoor artifacts can {{suffer_from|suffer from}} hidden moisture damage if ventilation fails. Scientists have shown that rapid stone decay is closely {{linked_to|linked to}} sulfur emissions from nearby factories.',
        'Fortunately, local municipalities are now more {{aware_of|aware of}} these threats than in previous decades. Modern conservation teams {{focus_on|focus on}} preventive care rather than risky chemical cleaning. In technical reports, experts often {{refer_to|refer to}} microscopic cracks that weaken surface layers. Today\'s gentle laser treatments {{differ_from|differ from}} harsh sandblasting, which used to scrape away original details. Conservators also apply protective coatings {{derived_from|derived from}} natural silica compounds that seal tiny pores. Crucially, every new mortar must be chemically {{compatible_with|compatible with}} the original ancient stone.',
        'Long-term preservation projects {{depend_on|depend on}} steady public funding and trained specialists. Heritage boards {{insist_on|insist on}} testing every restoration material in laboratories before field work begins. Contractors must {{adhere_to|adhere to}} strict UNESCO guidelines and {{comply_with|comply with}} national safety standards. Advanced 3D scanners are now {{capable_of|capable of}} recording millimeter-level wear across entire facades. Tourism is no longer {{associate_with|associated with}} unavoidable wear when visitor numbers are carefully managed. Local authorities are {{responsible_for|responsible for}} balancing access with preservation so that future generations can {{benefit_from|benefit from}} these timeless treasures.'
      ],
      translationParagraphs: [
        'Antik taş anıtlar kireç taşı ve mermer gibi gözenekli minerallerden oluşur; bu mineraller kirli şehir havasıyla zamanla tepkimeye girer. Açık alandaki heykeller asit yağmurlarına ve değişen sıcaklıklara sürekli maruz kaldığı için hassas oymaları yavaş yavaş aşınır. Tarihçiler, kıyı anıtlarının özellikle tuzlu deniz rüzgârlarına karşı savunmasız olduğunu, otoyol yakınındaki anıtların ise koyu is lekelerine yatkın olduğunu uyarmaktadır. Havalandırma yetersiz kalırsa kapalı mekânlardaki eserler bile gizli nem hasarından muzdarip olabilir. Bilim insanları hızlı taş bozulmasının yakınlardaki fabrikalardan çıkan kükürt salımlarıyla yakından bağlantılı olduğunu göstermiştir.',
        'Neyse ki yerel belediyeler artık önceki on yıllara kıyasla bu tehditlerin daha fazla farkındadır. Modern koruma ekipleri riskli kimyasal temizlik yerine önleyici bakıma odaklanmaktadır. Teknik raporlarda uzmanlar sık sık yüzey katmanlarını zayıflatan mikroskobik çatlaklara değinir. Günümüzün nazik lazer uygulamaları, eskiden özgün ayrıntıları kazıyıp götüren sert kumlama yönteminden farklıdır. Konservatörler ayrıca küçük gözenekleri kapatan ve doğal silika bileşiklerinden elde edilen koruyucu kaplamalar uygular. En önemlisi, her yeni harç özgün antik taşla kimyasal olarak uyumlu olmalıdır.',
        'Uzun vadeli koruma projeleri istikrarlı kamu finansmanına ve eğitimli uzmanlara bağlıdır. Miras kurulları, saha çalışması başlamadan önce her restorasyon malzemesinin laboratuvarlarda test edilmesinde ısrar eder. Yükleniciler sıkı UNESCO ilkelerine bağlı kalmalı ve ulusal güvenlik standartlarına uymalıdır. Gelişmiş 3 boyutlu tarayıcılar artık tüm cephelerde milimetre düzeyindeki aşınmayı kaydedebilmektedir. Ziyaretçi sayıları dikkatle yönetildiğinde turizm artık kaçınılmaz aşınmayla ilişkilendirilmemektedir. Yerel yönetimler, gelecek nesillerin bu zamansız hazinelerden yararlanabilmesi için erişim ile koruma arasında denge kurmaktan sorumludur.'
      ],
      grammarNotes: [
        {
          title: 'Edattan Sonra Fiil Gelirse V-ing (insist on testing, capable of recording, responsible for balancing)',
          detail: 'İngilizcede on, of, for, from, to gibi edatların ardından bir eylem gelecekse fiil mutlaka -ing eki alır. Metindeki üç örneği yan yana görmek bu kuralı kalıcı kılar.'
        },
        {
          title: 'consist of Asla Edilgen Olmaz',
          detail: '"Ancient stone monuments consist of porous minerals" cümlesinde consist of daima etken yapıda kullanılır (is consisted of yanlıştır).'
        },
        {
          title: 'so that + can (Amaç Bağlacı)',
          detail: 'Son cümledeki "...so that future generations can benefit from..." yapısı "-ebilsin diye / -mesi amacıyla" anlamı verir ve çoğunlukla can / may / could alır.'
        }
      ],
      questions: [
        {
          id: 'm9-r1',
          prompt: 'Why do outdoor historic statues gradually lose their delicate surface details?',
          options: [
            'Because tourists touch the porous limestone during guided visits',
            'Because they are constantly exposed to acid rain and changing temperatures',
            'Because natural silica coatings scrape away original carvings',
            'Because indoor ventilation systems blow moist air over stone facades',
            'Because 3D scanners damage microscopic layers while measuring wear'
          ],
          answer: 1,
          explanation: 'İlk paragrafta açık alandaki heykellerin asit yağmurlarına ve değişen sıcaklıklara sürekli maruz kaldığı için aşındığı belirtilir.'
        },
        {
          id: 'm9-r2',
          prompt: 'According to the second paragraph, why have conservation teams replaced harsh sandblasting with laser treatments?',
          options: [
            'Laser treatments are much cheaper than laboratory testing of mortar.',
            'Harsh sandblasting failed to remove sulfur emissions from factory roofs.',
            'Sandblasting used to strip away original details on the stone surface.',
            'Laser treatments eliminate the need to inspect microscopic cracks.',
            'Silica compounds cannot adhere to stone unless lasers heat the surface.'
          ],
          answer: 2,
          explanation: 'İkinci paragrafta sert kumlama yönteminin eskiden özgün ayrıntıları kazıyıp götürdüğü ("used to scrape away original details") ifade edilir.'
        },
        {
          id: 'm9-r3',
          prompt: 'What does the final paragraph suggest about tourism at historic monuments?',
          options: [
            'All visitor access should be banned to prevent irreversible stone erosion.',
            'Tourism inevitably destroys ancient facades regardless of management rules.',
            'National safety standards forbid using 3D scanners near visiting crowds.',
            'Carefully regulating visitor numbers allows access without unavoidable damage.',
            'UNESCO funds cover every restoration cost without local public budgets.'
          ],
          answer: 3,
          explanation: 'Son paragrafta ziyaretçi sayıları dikkatle yönetildiğinde turizmin artık kaçınılmaz aşınmayla ilişkilendirilmediği vurgulanır.'
        }
      ]
    },
    quiz: [
      {
        id: 'm9-q1',
        type: 'mcq',
        targetWordId: 'comply_with',
        prompt: 'All construction firms working on the bridge must comply ---- national earthquake safety codes.',
        options: ['to', 'from', 'of', 'with', 'for'],
        answer: 3,
        explanation: '"comply" fiili her zaman "with" edatıyla kullanılır: comply with codes.'
      },
      {
        id: 'm9-q2',
        type: 'mcq',
        targetWordId: 'consist_of',
        prompt: 'The human brain consists ---- billions of specialized cells that communicate through electrical signals.',
        options: ['from', 'of', 'with', 'on', 'to'],
        answer: 1,
        explanation: '"consist of" (-den oluşmak) kalıbı daima "of" alır.'
      },
      {
        id: 'm9-q3',
        type: 'mcq',
        targetWordId: 'vulnerable_to',
        prompt: 'Regions without coastal defenses are particularly vulnerable ---- rising sea levels and storm surges.',
        options: ['with', 'from', 'to', 'of', 'for'],
        answer: 2,
        explanation: '"vulnerable" sıfatı her zaman "to" edatıyla eşleşir (vulnerable to rising sea levels).'
      },
      {
        id: 'm9-q4',
        type: 'mcq',
        targetWordId: 'derived_from',
        prompt: 'Many modern painkillers are originally derived ---- chemical compounds discovered in willow bark.',
        options: ['from', 'to', 'with', 'on', 'for'],
        answer: 0,
        explanation: 'Köken ve kaynak bildirirken "derived from" (-den elde edilmiş/türetilmiş) kullanılır.'
      },
      {
        id: 'm9-q5',
        type: 'mcq',
        targetWordId: 'capable_of',
        prompt: 'Early childhood vaccines are capable ---- preventing several life-threatening infectious diseases.',
        options: ['to', 'with', 'for', 'from', 'of'],
        answer: 4,
        explanation: 'Boşluktan sonra V-ing ("preventing") gelmesi ve "capable" sıfatı birlikte "capable of" yapısını zorunlu kılar.'
      },
      {
        id: 'm9-q6',
        type: 'mcq',
        targetWordId: 'adhere_to',
        prompt: 'Eş Anlamlı: All hospital staff are required to ADHERE TO strict hygiene protocols inside surgical units.',
        options: ['differ from', 'suffer from', 'comply with', 'depend on', 'benefit from'],
        answer: 2,
        explanation: '"adhere to" (kurallara uymak) = "comply with".'
      },
      {
        id: 'm9-q7',
        type: 'mcq',
        targetWordId: 'prone_to',
        prompt: 'Eş Anlamlı: Residents near dense highways are often PRONE TO respiratory problems caused by fine dust.',
        options: ['aware of', 'compatible with', 'responsible for', 'susceptible to', 'derived from'],
        answer: 3,
        explanation: '"prone to" (-e yatkın, eğilimli) sıfatının en yakın eş anlamlısı "susceptible to"dur.'
      },
      {
        id: 'm9-q8',
        type: 'mcq',
        targetWordId: 'associate_with',
        prompt: 'Eş Anlamlı: Chronic stress at work is frequently ASSOCIATED WITH disrupted sleep patterns and fatigue.',
        options: ['linked to', 'exposed to', 'capable of', 'insisted on', 'differed from'],
        answer: 0,
        explanation: '"associated with" (-ile ilişkili/bağlantılı) = "linked to".'
      },
      {
        id: 'm9-q9',
        type: 'text',
        targetWordId: 'depend_on',
        prompt: 'Long-term recovery plans heavily ---- steady international support.',
        trCue: 'bağlıdır / dayanır',
        acceptedAnswers: ['depend on', 'rely on'],
        displayAnswer: 'depend on',
        explanation: 'Çoğul özne (plans) nedeniyle geniş zamanda "depend on" gelir.'
      },
      {
        id: 'm9-q10',
        type: 'text',
        targetWordId: 'aware_of',
        prompt: 'The report warns that citizens are still not fully ---- the privacy risks of public Wi-Fi.',
        trCue: 'farkında',
        acceptedAnswers: ['aware of'],
        displayAnswer: 'aware of',
        explanation: '"be aware of" (-in farkında olmak) kalıbı "the privacy risks" isim grubunu bağlar.'
      }
    ]
  });

  window.YDS_DATA.vocabModules.push({
    id: 'vocab-10',
    number: 10,
    stage: 'Temel Çekirdek',
    title: 'Modül 10 — Çelişki, Sorun ve Çözüm Kelimeleri',
    shortTitle: 'Modül 10: Sorun & Çözüm',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Sorun, Engel ve Çözüm Kelimesi · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Sorun & Engel İsimleri', color: 'emerald' },
      { id: 'B', title: 'Grup B — Kusur, Eksiklik & Tehdit', color: 'sky' },
      { id: 'C', title: 'Grup C — Çözüm & Strateji İsimleri', color: 'amber' },
      { id: 'D', title: 'Grup D — Çözüm Fiilleri', color: 'rose' }
    ],
    words: [
      {
        id: 'obstacle',
        group: 'A',
        word: 'obstacle',
        ipa: '/ˈɒb.stə.kəl/',
        trPron: 'ob-stı-kıl',
        pos: 'isim',
        meaning: 'engel, mâni, pürüz',
        collocations: ['major obstacle to', 'overcome an obstacle', 'remove an obstacle'],
        synonyms: ['barrier', 'hindrance', 'hurdle'],
        tip: 'Genellikle "to" edatıyla kullanılır: an obstacle to growth (büyümenin önündeki engel).',
        example: 'High upfront installation cost remains the main obstacle to solar adoption in rural towns.',
        exampleTr: 'Yüksek ilk kurulum maliyeti kırsal kasabalarda güneş enerjisi kullanımının önündeki ana engel olmaya devam ediyor.'
      },
      {
        id: 'barrier',
        group: 'A',
        word: 'barrier',
        ipa: '/ˈbær.i.ər/',
        trPron: 'be-ri-yır',
        pos: 'isim',
        meaning: 'engel, bariyer, set, sınır',
        collocations: ['language barrier', 'trade barrier', 'break down a barrier'],
        synonyms: ['obstacle', 'blockade', 'hurdle'],
        tip: 'Fiziksel bir set (flood barrier) olabileceği gibi soyut engel (language/trade barrier) de olabilir.',
        example: 'Online translation tools have lowered the language barrier for international researchers.',
        exampleTr: 'Çevrimiçi çeviri araçları uluslararası araştırmacılar için dil engelini azaltmıştır.'
      },
      {
        id: 'dilemma',
        group: 'A',
        word: 'dilemma',
        ipa: '/daɪˈlem.ə/',
        trPron: 'day-le-ma',
        pos: 'isim',
        meaning: 'ikilem, çıkmaz, iki zor seçenek arası kararsızlık',
        collocations: ['ethical dilemma', 'face a dilemma', 'solve a dilemma'],
        synonyms: ['predicament', 'quandary', 'deadlock'],
        tip: 'İçindeki di- (iki) kökünden iki güç seçenek arasında kalmayı hatırla.',
        example: 'Doctors often face an ethical dilemma when balancing patient privacy with public safety.',
        exampleTr: 'Doktorlar hasta mahremiyeti ile kamu güvenliğini dengelerken sık sık etik bir ikilemle karşılaşır.'
      },
      {
        id: 'controversy',
        group: 'A',
        word: 'controversy',
        ipa: '/ˈkɒn.trə.vɜː.si/',
        trPron: 'kon-trı-vör-si',
        pos: 'isim',
        meaning: 'tartışma, anlaşmazlık, kamuoyu ihtilafı',
        collocations: ['spark controversy', 'political controversy', 'amid controversy'],
        synonyms: ['dispute', 'debate', 'disagreement'],
        tip: 'Toplumda sert görüş ayrılığı yaratan hararetli tartışmaları ifade eder.',
        example: 'The proposal to build a highway through the forest sparked fierce public controversy.',
        exampleTr: 'Ormanın içinden otoyol geçirme önerisi şiddetli bir kamuoyu tartışması başlattı.'
      },
      {
        id: 'discrepancy',
        group: 'A',
        word: 'discrepancy',
        ipa: '/dɪˈskrep.ən.si/',
        trPron: 'di-skre-pın-si',
        pos: 'isim',
        meaning: 'tutarsızlık, çelişki, uyuşmazlık',
        collocations: ['discrepancy between', 'notice a discrepancy', 'explain a discrepancy'],
        synonyms: ['inconsistency', 'mismatch', 'gap'],
        tip: 'Genellikle iki veri, rapor veya rakam arasındaki farkı (discrepancy between A and B) anlatır.',
        example: 'Auditors noticed a sharp discrepancy between reported profits and bank records.',
        exampleTr: 'Denetçiler bildirilen kârlar ile banka kayıtları arasında keskin bir tutarsızlık fark etti.'
      },
      {
        id: 'flaw',
        group: 'B',
        word: 'flaw',
        ipa: '/flɔː/',
        trPron: 'flo',
        pos: 'isim',
        meaning: 'kusur, hata, açık, defo',
        collocations: ['design flaw', 'fatal flaw', 'fundamental flaw'],
        synonyms: ['defect', 'fault', 'weakness'],
        tip: 'Bir plan, teori veya sistemdeki yapısal hatayı anlatır; sıfatı "flawed" (kusurlu)dur.',
        example: 'Engineers discovered a minor design flaw in the aircraft wing during wind tunnel tests.',
        exampleTr: 'Mühendisler rüzgâr tüneli testleri sırasında uçak kanadında küçük bir tasarım kusuru keşfetti.'
      },
      {
        id: 'shortage',
        group: 'B',
        word: 'shortage',
        ipa: '/ˈʃɔː.tɪdʒ/',
        trPron: 'şor-tıc',
        pos: 'isim',
        meaning: 'kıtlık, eksiklik, yetersizlik, darlık',
        collocations: ['water shortage', 'labor shortage', 'severe shortage of'],
        synonyms: ['scarcity', 'deficit', 'lack'],
        tip: 'short (kısa/eksik) kökünden gelir; "a shortage of + isim" kalıbı çok sık kullanılır.',
        example: 'A prolonged drought caused an acute shortage of drinking water across the island.',
        exampleTr: 'Uzun süren bir kuraklık ada genelinde ciddi bir içme suyu kıtlığına yol açtı.'
      },
      {
        id: 'threat',
        group: 'B',
        word: 'threat',
        ipa: '/θret/',
        trPron: 'tret',
        pos: 'isim',
        meaning: 'tehdit, tehlike, gözdağı',
        collocations: ['pose a threat to', 'serious threat', 'face a threat'],
        synonyms: ['danger', 'hazard', 'menace'],
        tip: 'YDS’de en sık "pose a threat to..." (... için tehdit oluşturmak) kalıbıyla çıkar.',
        example: 'Plastic pollution poses a growing threat to sea turtles and coastal seabirds.',
        exampleTr: 'Plastik kirliliği deniz kaplumbağaları ve kıyı deniz kuşları için büyüyen bir tehdit oluşturmaktadır.'
      },
      {
        id: 'vulnerability',
        group: 'B',
        word: 'vulnerability',
        ipa: '/ˌvʌl.nər.əˈbɪl.ə.ti/',
        trPron: 'val-nı-rı-bi-li-ti',
        pos: 'isim',
        meaning: 'kırılganlık, savunmasızlık, güvenlik açığı',
        collocations: ['security vulnerability', 'economic vulnerability', 'reduce vulnerability'],
        synonyms: ['weakness', 'susceptibility', 'fragility'],
        tip: 'Modül 09’daki "vulnerable to" sıfatının isim halidir; siber güvenlik ve ekonomi metinlerinde yaygındır.',
        example: 'Heavy reliance on a single crop increases a region\'s vulnerability to plant diseases.',
        exampleTr: 'Tek bir ürüne aşırı bağımlılık, bir bölgenin bitki hastalıklarına karşı kırılganlığını artırır.'
      },
      {
        id: 'constraint',
        group: 'B',
        word: 'constraint',
        ipa: '/kənˈstreɪnt/',
        trPron: 'kın-streynt',
        pos: 'isim',
        meaning: 'kısıtlama, sınırlandırma, baskı, darlık',
        collocations: ['budget constraint', 'time constraint', 'financial constraint'],
        synonyms: ['limitation', 'restriction', 'restraint'],
        tip: 'Özellikle bütçe, zaman veya kaynak darlığı anlamında çoğul (constraints) olarak çok sık geçer.',
        example: 'Due to strict budget constraints, the laboratory delayed purchasing new microscopes.',
        exampleTr: 'Sıkı bütçe kısıtlamaları nedeniyle laboratuvar yeni mikroskoplar satın almayı erteledi.'
      },
      {
        id: 'remedy',
        group: 'C',
        word: 'remedy',
        ipa: '/ˈrem.ə.di/',
        trPron: 're-mı-di',
        pos: 'isim',
        meaning: 'çare, çözüm, tedavi, deva',
        collocations: ['effective remedy', 'herbal remedy', 'remedy for'],
        synonyms: ['cure', 'solution', 'treatment'],
        tip: 'Hem tıbbi tedavi hem de toplumsal bir soruna çare (remedy for) anlamında kullanılır.',
        example: 'Expanding vocational training is considered a practical remedy for youth unemployment.',
        exampleTr: 'Mesleki eğitimi yaygınlaştırmak genç işsizliğine pratik bir çare olarak görülmektedir.'
      },
      {
        id: 'measure',
        group: 'C',
        word: 'measure',
        ipa: '/ˈmeʒ.ər/',
        trPron: 'me-jır',
        pos: 'isim',
        meaning: 'önlem, tedbir; ölçü, ölçüt',
        collocations: ['preventive measure', 'take measures', 'safety measure'],
        synonyms: ['precaution', 'step', 'action'],
        tip: 'Fiil olarak "ölçmek" iken, isim olarak "take measures" (önlem almak) kalıbında çok sık çıkar.',
        example: 'Authorities introduced strict safety measures to prevent overcrowding in subway stations.',
        exampleTr: 'Yetkililer metro istasyonlarında aşırı kalabalığı önlemek için sıkı güvenlik önlemleri getirdi.'
      },
      {
        id: 'initiative',
        group: 'C',
        word: 'initiative',
        ipa: '/ɪˈnɪʃ.ə.tɪv/',
        trPron: 'i-ni-şı-tiv',
        pos: 'isim',
        meaning: 'girişim, inisiyatif, öncü proje',
        collocations: ['launch an initiative', 'green initiative', 'take the initiative'],
        synonyms: ['program', 'campaign', 'enterprise'],
        tip: 'Bir sorunu çözmek için başlatılan yeni hamle veya projeyi anlatır.',
        example: 'The city launched a neighborhood recycling initiative to cut landfill waste in half.',
        exampleTr: 'Şehir, çöp sahası atıklarını yarıya indirmek için mahalle geri dönüşüm girişimi başlattı.'
      },
      {
        id: 'approach',
        group: 'C',
        word: 'approach',
        ipa: '/əˈprəʊtʃ/',
        trPron: 'ı-prouç',
        pos: 'isim',
        meaning: 'yaklaşım, yöntem, tutum',
        collocations: ['innovative approach', 'holistic approach', 'approach to'],
        synonyms: ['method', 'technique', 'attitude'],
        tip: 'İsim olduğunda mutlaka "to" edatıyla bağlanır: approach to + isim.',
        example: 'Researchers need an interdisciplinary approach to understand complex brain disorders.',
        exampleTr: 'Araştırmacıların karmaşık beyin bozukluklarını anlamak için disiplinler arası bir yaklaşıma ihtiyacı vardır.'
      },
      {
        id: 'strategy',
        group: 'C',
        word: 'strategy',
        ipa: '/ˈstræt.ə.dʒi/',
        trPron: 'stre-tı-ci',
        pos: 'isim',
        meaning: 'strateji, uzun vadeli plan',
        collocations: ['long-term strategy', 'develop a strategy', 'effective strategy'],
        synonyms: ['plan', 'policy', 'blueprint'],
        tip: 'Uzun erimli hedeflere ulaşmak için kurulan kapsamlı yol haritasıdır.',
        example: 'Diversifying energy sources is the smartest strategy to ensure national energy security.',
        exampleTr: 'Enerji kaynaklarını çeşitlendirmek ulusal enerji güvenliğini sağlamanın en akıllı stratejisidir.'
      },
      {
        id: 'resolve',
        group: 'D',
        word: 'resolve',
        ipa: '/rɪˈzɒlv/',
        trPron: 'ri-zolv',
        pos: 'fiil',
        meaning: 'çözmek, çözüme kavuşturmak, karara bağlamak',
        collocations: ['resolve a conflict', 'resolve a dispute', 'resolve an issue'],
        synonyms: ['settle', 'solve', 'reconcile'],
        tip: 'Anlaşmazlık, çatışma veya sorunu kesin sonuca bağlamak için kullanılır.',
        example: 'Diplomatic mediators worked for weeks to resolve the border trade dispute peacefully.',
        exampleTr: 'Diplomatik arabulucular sınır ticaret anlaşmazlığını barışçıl biçimde çözmek için haftalarca çalıştı.'
      },
      {
        id: 'tackle',
        group: 'D',
        word: 'tackle',
        ipa: '/ˈtæk.əl/',
        trPron: 'te-kıl',
        pos: 'fiil',
        meaning: 'ele almak, mücadele etmek, üzerine gitmek',
        collocations: ['tackle a problem', 'tackle climate change', 'tackle poverty'],
        synonyms: ['address', 'confront', 'handle'],
        tip: 'Büyük ve zorlu bir soruna kararlılıkla müdahale etmeyi anlatır.',
        example: 'Governments must cooperate globally to tackle plastic pollution in international waters.',
        exampleTr: 'Hükümetler uluslararası sulardaki plastik kirliliğiyle mücadele etmek için küresel iş birliği yapmalıdır.'
      },
      {
        id: 'overcome',
        group: 'D',
        word: 'overcome',
        ipa: '/ˌəʊ.vəˈkʌm/',
        trPron: 'ou-vır-kam',
        pos: 'fiil',
        meaning: 'üstesinden gelmek, yenmek, aşmak',
        collocations: ['overcome an obstacle', 'overcome fear', 'overcome difficulties'],
        synonyms: ['conquer', 'surmount', 'defeat'],
        tip: 'Düzensiz fiildir: overcome – overcame – overcome. En sık obstacle/barrier/challenge ile gelir.',
        example: 'With steady support from mentors, the young team overcame every technical obstacle.',
        exampleTr: 'Mentörlerin istikrarlı desteğiyle genç ekip her teknik engelin üstesinden geldi.'
      },
      {
        id: 'address',
        group: 'D',
        word: 'address',
        ipa: '/əˈdres/',
        trPron: 'ı-dres',
        pos: 'fiil',
        meaning: '(sorunu) ele almak, ilgilenmek, çözüm üretmek',
        collocations: ['address a concern', 'address an issue', 'address the root cause'],
        synonyms: ['tackle', 'deal with', 'attend to'],
        tip: 'YDS’de "adres" değil "bir meseleyi ele alıp çözüm aramak" anlamıyla çıkar.',
        example: 'The new housing policy aims to address growing concerns about affordable rent.',
        exampleTr: 'Yeni konut politikası uygun fiyatlı kira konusundaki artan endişeleri ele almayı amaçlıyor.'
      },
      {
        id: 'implement',
        group: 'D',
        word: 'implement',
        ipa: '/ˈɪm.plɪ.ment/',
        trPron: 'im-plı-ment',
        pos: 'fiil',
        meaning: 'uygulamak, yürürlüğe koymak, hayata geçirmek',
        collocations: ['implement a policy', 'implement reforms', 'implement a strategy'],
        synonyms: ['execute', 'apply', 'enforce'],
        tip: 'Kâğıt üzerindeki plan, strateji veya yasayı fiilen hayata geçirmektir.',
        example: 'Schools will implement new digital literacy standards starting next autumn.',
        exampleTr: 'Okullar gelecek sonbahardan itibaren yeni dijital okuryazarlık standartlarını uygulayacaktır.'
      }
    ],
    nuances: [
      {
        title: 'obstacle vs. barrier vs. constraint',
        body: 'obstacle ve barrier ilerlemeyi durduran somut veya soyut engellerdir (language barrier, obstacle to growth); constraint ise çoğunlukla bütçe, zaman veya kaynak gibi eldeki imkânları daraltan kısıtlamayı anlatır (budget constraints).'
      },
      {
        title: 'discrepancy vs. controversy',
        body: 'discrepancy iki veri, rapor veya kayıt arasındaki tutarsızlık/uyuşmazlıktır; controversy ise bir karar veya konu etrafında kopan kamuoyu tartışmasıdır.'
      },
      {
        title: 'tackle / address vs. resolve vs. implement',
        body: 'tackle ve address bir sorunu ele alıp üzerine gitmek; resolve bir anlaşmazlığı veya sorunu kesin biçimde çözüme kavuşturmak; implement ise hazırlanan plan, strateji veya önlemi yürürlüğe koymaktır.'
      }
    ],
    reading: {
      title: 'Fixing Rural Healthcare Supply Gaps',
      paragraphs: [
        'Providing reliable medical care in remote mountain towns remains difficult due to a persistent {{shortage|shortage}} of trained specialists. Poor winter roads create another serious {{obstacle|obstacle}}, while limited broadband access acts as a digital {{barrier|barrier}} between rural clinics and central hospitals. Audits often reveal a wide {{discrepancy|discrepancy}} between emergency response times in capital cities and distant villages. Together, these gaps deepen the {{vulnerability|vulnerability}} of elderly patients and pose a direct {{threat|threat}} to community health.',
        'Local administrators also struggle with severe financial {{constraint|constraints}} when trying to upgrade aging diagnostic equipment. Officials frequently face a painful {{dilemma|dilemma}}: should they spend scarce funds on mobile ambulances or permanent clinic buildings? When a small district proposed closing two rural wards to save money, the plan sparked intense local {{controversy|controversy}}. Health policy analysts quickly pointed out a major {{flaw|flaw}} in that budget cut, warning that delayed emergency travel costs more lives and money.',
        'To {{address|address}} these urgent challenges, a regional alliance designed a unified {{strategy|strategy}} for rural health. Instead of relying on single clinics, their new {{approach|approach}} combines telemedicine with shared mobile labs. Under a national {{initiative|initiative}}, doctors now consult village nurses through secure video links. Authorities also introduced practical {{measure|measures}} such as solar-powered vaccine fridges to {{overcome|overcome}} seasonal power outages. While no single {{remedy|remedy}} eliminates geography, officials who {{tackle|tackle}} transport gaps and {{implement|implement}} digital triage steadily {{resolve|resolve}} rural care delays.'
      ],
      translationParagraphs: [
        'Uzak dağ kasabalarında güvenilir tıbbi bakım sağlamak, eğitimli uzmanların süregelen kıtlığı nedeniyle hâlâ zordur. Kötü kış yolları bir başka ciddi engel oluştururken, sınırlı geniş bant erişimi kırsal klinikler ile merkez hastaneler arasında dijital bir bariyer işlevi görür. Denetimler sık sık başkentlerdeki acil müdahale süreleri ile uzak köylerdekiler arasında geniş bir tutarsızlık ortaya koymaktadır. Birlikte bu açıklar yaşlı hastaların kırılganlığını derinleştirmekte ve toplum sağlığı için doğrudan bir tehdit oluşturmaktadır.',
        'Yerel yöneticiler ayrıca eskiyen tanı ekipmanlarını yenilemeye çalışırken ciddi mali kısıtlamalarla mücadele etmektedir. Yetkililer sık sık acı verici bir ikilemle karşılaşır: kıt fonları gezici ambulanslara mı yoksa kalıcı klinik binalarına mı harcamalılar? Küçük bir ilçe tasarruf etmek için iki kırsal servisi kapatmayı önerdiğinde, plan yoğun bir yerel tartışma başlattı. Sağlık politikası analistleri bu bütçe kesintisindeki büyük bir kusura hızla dikkat çekerek geciken acil ulaşımın daha fazla cana ve paraya mal olduğu konusunda uyardı.',
        'Bu acil zorlukları ele almak için bölgesel bir ittifak kırsal sağlık için birleşik bir strateji tasarladı. Tekil kliniklere bel bağlamak yerine, yeni yaklaşımları teletıbbı ortak gezici laboratuvarlarla birleştirmektedir. Ulusal bir girişim kapsamında doktorlar artık güvenli video bağlantıları aracılığıyla köy hemşirelerine danışmanlık vermektedir. Yetkililer ayrıca mevsimsel elektrik kesintilerinin üstesinden gelmek için güneş enerjili aşı buzdolapları gibi pratik önlemler getirdi. Tek bir çare coğrafyayı ortadan kaldırmasa da ulaşım açıklarıyla mücadele eden ve dijital triyajı uygulayan yetkililer kırsal bakım gecikmelerini istikrarlı biçimde çözmektedir.'
      ],
      grammarNotes: [
        {
          title: 'due to + İsim Grubu (Sebep Edatı)',
          detail: '"...remains difficult due to a persistent shortage of trained specialists" cümlesinde due to ("-den dolayı") edat olduğu için arkasından tam cümle değil isim tamlaması gelmiştir.'
        },
        {
          title: 'İki Nokta (:) ile Açılan Seçenek Sorusu (face a dilemma: ...)',
          detail: '"Officials frequently face a painful dilemma: should they spend..." cümlesinde iki nokta üst üste işareti dilemma kelimesinin içindeki iki zıt seçeneği doğrudan örneklendirir.'
        },
        {
          title: 'İlgi Zamiri who ile Niteleme (officials who tackle ... and implement ...)',
          detail: 'Son cümlede officials öznesi who sıfat cümleciğiyle genişletilmiş, ardından ana yüklem (steadily resolve) gelmiştir. Uzun YDS cümlelerinde özne ile ana fiil arasındaki yan cümleciği parantez içine almak anlamı netleştirir.'
        }
      ],
      questions: [
        {
          id: 'm10-r1',
          prompt: 'What causes the wide gap in emergency response times between capital cities and distant villages?',
          options: [
            'Excessive spending on solar-powered vaccine refrigerators',
            'Specialists refusing to use secure video links with village nurses',
            'A shortage of trained specialists, poor winter roads, and weak broadband access',
            'Too many mobile laboratories operating without central supervision',
            'Patients traveling to central hospitals for minor seasonal checkups'
          ],
          answer: 2,
          explanation: 'İlk paragrafta eğitimli uzman kıtlığı (shortage), kötü kış yolları (obstacle) ve sınırlı geniş bant erişiminin (digital barrier) bu tutarsızlığa yol açtığı açıklanır.'
        },
        {
          id: 'm10-r2',
          prompt: 'Why did health policy analysts criticize the proposal to close two rural hospital wards?',
          options: [
            'It relied too heavily on telemedicine rather than permanent ambulances.',
            'Delaying emergency travel would ultimately cost more lives and money.',
            'Central hospitals did not have enough broadband capacity to handle video calls.',
            'Local administrators refused to audit existing diagnostic equipment.',
            'Solar power outages made closing the wards impossible during winter.'
          ],
          answer: 1,
          explanation: 'İkinci paragrafta analistlerin geciken acil ulaşımın daha fazla cana ve paraya mal olacağı uyarısıyla bütçe kesintisindeki kusura dikkat çektiği belirtilir.'
        },
        {
          id: 'm10-r3',
          prompt: 'What is the main idea of the third paragraph?',
          options: [
            'Geography makes every rural healthcare reform impossible to implement.',
            'Closing small clinics is the most effective financial remedy for budget deficits.',
            'Village nurses prefer working without guidance from central hospital doctors.',
            'Telemedicine, shared mobile labs, and practical measures work together to cut rural care delays.',
            'National initiatives should replace all mountain roads with solar infrastructure.'
          ],
          answer: 3,
          explanation: 'Üçüncü paragrafta teletıp, ortak gezici laboratuvarlar ve güneş enerjili aşı buzdolapları gibi önlemlerin kırsal bakım gecikmelerini nasıl çözdüğü anlatılır.'
        }
      ]
    },
    quiz: [
      {
        id: 'm10-q1',
        type: 'mcq',
        targetWordId: 'constraint',
        prompt: 'Strict financial ---- forced the museum to postpone restoring the eastern gallery until next year.',
        options: ['remedies', 'constraints', 'initiatives', 'approaches', 'strategies'],
        answer: 1,
        explanation: 'Restorasyonu ertelemeye zorlayan sebep "sıkı mali kısıtlamalar"dır: financial constraints.'
      },
      {
        id: 'm10-q2',
        type: 'mcq',
        targetWordId: 'discrepancy',
        prompt: 'Independent accountants noticed a troubling ---- between the sales report and actual warehouse receipts.',
        options: ['discrepancy', 'threat', 'remedy', 'measure', 'barrier'],
        answer: 0,
        explanation: 'Satış raporu ile depo makbuzları arasındaki farkı/uyuşmazlığı "discrepancy between A and B" anlatır.'
      },
      {
        id: 'm10-q3',
        type: 'mcq',
        targetWordId: 'threat',
        prompt: 'Rising ocean temperatures pose a direct ---- to coral reefs and the marine species that depend on them.',
        options: ['flaw', 'dilemma', 'approach', 'threat', 'strategy'],
        answer: 3,
        explanation: '"pose a threat to" (... için tehdit oluşturmak) standart YDS eşdizimidir.'
      },
      {
        id: 'm10-q4',
        type: 'mcq',
        targetWordId: 'remedy',
        prompt: 'Expanding urban bike-sharing programs is a practical ---- for reducing short-distance car traffic.',
        options: ['shortage', 'flaw', 'obstacle', 'controversy', 'remedy'],
        answer: 4,
        explanation: 'Kısa mesafe araç trafiğini azaltmaya yönelik "pratik çare": practical remedy for.'
      },
      {
        id: 'm10-q5',
        type: 'mcq',
        targetWordId: 'resolve',
        prompt: 'Regional leaders met for three days to ---- the water-sharing dispute before the planting season began.',
        options: ['suffer', 'expose', 'resolve', 'consist', 'differ'],
        answer: 2,
        explanation: '"resolve a dispute" (anlaşmazlığı çözüme kavuşturmak) kalıbı tam uyar.'
      },
      {
        id: 'm10-q6',
        type: 'mcq',
        targetWordId: 'flaw',
        prompt: 'Eş Anlamlı: Engineers fixed a minor software FLAW before releasing the navigation system to commercial airlines.',
        options: ['defect', 'shortage', 'strategy', 'measure', 'initiative'],
        answer: 0,
        explanation: '"flaw" (tasarım/yazılım kusuru, hata) = "defect".'
      },
      {
        id: 'm10-q7',
        type: 'mcq',
        targetWordId: 'initiative',
        prompt: 'Eş Anlamlı: The municipality launched an ambitious recycling INITIATIVE across forty public schools.',
        options: ['barrier', 'dilemma', 'program', 'discrepancy', 'vulnerability'],
        answer: 2,
        explanation: '"initiative" (öncü girişim, proje) = "program".'
      },
      {
        id: 'm10-q8',
        type: 'mcq',
        targetWordId: 'implement',
        prompt: 'Eş Anlamlı: Local clinics must IMPLEMENT stricter sterilization rules to prevent hospital infections.',
        options: ['overcome', 'dispute', 'execute', 'expose', 'hinder'],
        answer: 2,
        explanation: '"implement" (kuralı/politikayı uygulamak, yürürlüğe koymak) = "execute".'
      },
      {
        id: 'm10-q9',
        type: 'text',
        targetWordId: 'overcome',
        prompt: 'With strong community support, the small town managed to ---- every financial obstacle.',
        trCue: 'üstesinden gelmek / aşmak',
        acceptedAnswers: ['overcome'],
        displayAnswer: 'overcome',
        explanation: '"managed to + V1" yapısından sonra "obstacle" ile en sık kullanılan fiil "overcome" gelir (overcome an obstacle).'
      },
      {
        id: 'm10-q10',
        type: 'text',
        targetWordId: 'tackle',
        prompt: 'Governments need a long-term strategy to ---- youth unemployment across rural provinces.',
        trCue: 'ele almak / mücadele etmek',
        acceptedAnswers: ['tackle', 'address'],
        displayAnswer: 'tackle',
        explanation: '"to + V1" mastar yapısında "youth unemployment" (genç işsizliği) ile "tackle" kullanılır.'
      }
    ]
  });
})();
