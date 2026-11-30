(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };
  window.YDS_DATA.vocabModules.push(
    {
      id: 'vocab-05',
      number: 5,
      stage: 'Temel Çekirdek',
      title: 'Modül 05 — Sık Çıkan Akademik Zarflar 1',
      shortTitle: 'Modül 05: Akademik Zarflar 1',
      level: 'A2–B1 -> YDS 75+',
      description: '20 Çekirdek Akademik Zarf · 4 Anlam Grubu',
      groups: [
        { id: 'A', title: 'Grup A — Değişim Derecesi', color: 'emerald' },
        { id: 'B', title: 'Grup B — Hız ve Ağırlık', color: 'sky' },
        { id: 'C', title: 'Grup C — Sınırlama ve Yaklaşıklık', color: 'amber' },
        { id: 'D', title: 'Grup D — Sonuç, Zaman ve Etki', color: 'rose' }
      ],
      words: [
        {
          id: 'significantly',
          group: 'A',
          word: 'significantly',
          ipa: '/sɪɡˈnɪf.ɪ.kənt.li/',
          trPron: 'sig-ni-fi-kınt-li',
          pos: 'zarf',
          meaning: 'önemli ölçüde, kayda değer biçimde',
          collocations: ['significantly higher', 'increase significantly', 'significantly reduce'],
          synonyms: ['notably', 'markedly', 'meaningfully'],
          tip: 'Karşılaştırma sıfatlarıyla (significantly higher/better) ve fiillerle çok sık kullanılır.',
          example: 'Solar panel prices are significantly lower today than they were ten years ago.',
          exampleTr: 'Güneş paneli fiyatları bugün on yıl öncesine göre önemli ölçüde daha düşüktür.'
        },
        {
          id: 'substantially',
          group: 'A',
          word: 'substantially',
          ipa: '/səbˈstæn.ʃəl.i/',
          trPron: 'sıb-sten-şıl-i',
          pos: 'zarf',
          meaning: 'büyük ölçüde, ciddi oranda, esaslı biçimde',
          collocations: ['substantially different', 'grow substantially', 'substantially improve'],
          synonyms: ['greatly', 'considerably', 'vastly'],
          tip: 'Büyük miktar veya orandaki artış, azalış ve farkları vurgular.',
          example: 'Improved insulation can substantially reduce winter heating bills.',
          exampleTr: 'Geliştirilmiş yalıtım, kış ısınma faturalarını büyük ölçüde azaltabilir.'
        },
        {
          id: 'considerably',
          group: 'A',
          word: 'considerably',
          ipa: '/kənˈsɪd.ər.ə.bli/',
          trPron: 'kın-si-dı-rıb-li',
          pos: 'zarf',
          meaning: 'hayli, epeyce, oldukça fazla',
          collocations: ['vary considerably', 'considerably larger', 'delay considerably'],
          synonyms: ['significantly', 'substantially', 'greatly'],
          tip: 'Özellikle "vary considerably" (epeyce farklılık göstermek) YDS klasiğidir.',
          example: 'Housing costs vary considerably from one neighborhood to another.',
          exampleTr: 'Konut maliyetleri bir mahalleden diğerine hayli farklılık gösterir.'
        },
        {
          id: 'dramatically',
          group: 'A',
          word: 'dramatically',
          ipa: '/drəˈmæt.ɪ.kəl.i/',
          trPron: 'drı-me-tik-li',
          pos: 'zarf',
          meaning: 'çarpıcı biçimde, aşırı derecede, birdenbire',
          collocations: ['rise dramatically', 'change dramatically', 'drop dramatically'],
          synonyms: ['sharply', 'drastically', 'strikingly'],
          tip: 'Grafiklerde veya okuma parçalarında ani ve çok büyük sıçrama/düşüşü anlatır.',
          example: 'Remote work rose dramatically after high-speed internet reached rural towns.',
          exampleTr: 'Yüksek hızlı internet kırsal kasabalara ulaştıktan sonra uzaktan çalışma çarpıcı biçimde arttı.'
        },
        {
          id: 'steadily',
          group: 'A',
          word: 'steadily',
          ipa: '/ˈsted.əl.i/',
          trPron: 'ste-dı-li',
          pos: 'zarf',
          meaning: 'istikrarlı biçimde, düzenli olarak, durmadan',
          collocations: ['climb steadily', 'decline steadily', 'improve steadily'],
          synonyms: ['consistently', 'regularly', 'continuously'],
          tip: 'Ani zıplama (dramatically) değil, aynı yönde dengeli ve sürekli bir gidişi anlatır.',
          example: 'Life expectancy has climbed steadily in many countries over the past century.',
          exampleTr: 'Beklenen yaşam süresi geçen yüzyıl boyunca birçok ülkede istikrarlı biçimde yükseldi.'
        },
        {
          id: 'gradually',
          group: 'B',
          word: 'gradually',
          ipa: '/ˈɡrædʒ.u.ə.li/',
          trPron: 'gre-cu-ı-li',
          pos: 'zarf',
          meaning: 'kademeli olarak, yavaş yavaş, azar azar',
          collocations: ['gradually shift', 'increase gradually', 'adapt gradually'],
          synonyms: ['slowly', 'step by step', 'progressively'],
          tip: 'Bir gecede değil, aşama aşama gerçekleşen değişimleri anlatır; zıttı rapidly.',
          example: 'Patients should gradually return to heavy exercise after knee surgery.',
          exampleTr: 'Hastalar diz ameliyatından sonra ağır egzersize kademeli olarak dönmelidir.'
        },
        {
          id: 'rapidly',
          group: 'B',
          word: 'rapidly',
          ipa: '/ˈræp.ɪd.li/',
          trPron: 're-pid-li',
          pos: 'zarf',
          meaning: 'hızla, süratle, çabucak',
          collocations: ['spread rapidly', 'expand rapidly', 'grow rapidly'],
          synonyms: ['quickly', 'swiftly', 'fast'],
          tip: 'Teknoloji, hastalık veya nüfus gibi şeylerin çok kısa sürede büyümesini niteler.',
          example: 'Wildfires can spread rapidly during hot, windy afternoons.',
          exampleTr: 'Orman yangınları sıcak ve rüzgârlı öğleden sonralarda hızla yayılabilir.'
        },
        {
          id: 'predominantly',
          group: 'B',
          word: 'predominantly',
          ipa: '/prɪˈdɒm.ɪ.nənt.li/',
          trPron: 'pri-do-mi-nınt-li',
          pos: 'zarf',
          meaning: 'ağırlıklı olarak, çoğunlukla, başlıca',
          collocations: ['predominantly urban', 'predominantly composed of', 'predominantly rely on'],
          synonyms: ['mainly', 'mostly', 'largely'],
          tip: 'Bir grubun veya sistemin büyük çoğunluğunun neden oluştuğunu anlatır.',
          example: "The region's economy relies predominantly on agriculture and eco-tourism.",
          exampleTr: 'Bölgenin ekonomisi ağırlıklı olarak tarıma ve eko-turizme dayanmaktadır.'
        },
        {
          id: 'primarily',
          group: 'B',
          word: 'primarily',
          ipa: '/praɪˈmer.əl.i/',
          trPron: 'pray-me-ri-li',
          pos: 'zarf',
          meaning: 'öncelikle, başlıca, esas olarak',
          collocations: ['primarily responsible for', 'aimed primarily at', 'primarily used for'],
          synonyms: ['mainly', 'chiefly', 'principally'],
          tip: 'Bir durumun ana sebebini veya bir aracın temel amacını belirtirken sık kullanılır.',
          example: 'The new training program is aimed primarily at young engineers.',
          exampleTr: 'Yeni eğitim programı öncelikle genç mühendisleri hedeflemektedir.'
        },
        {
          id: 'merely',
          group: 'B',
          word: 'merely',
          ipa: '/ˈmɪə.li/',
          trPron: 'miı-li',
          pos: 'zarf',
          meaning: 'yalnızca, sadece, sırf',
          collocations: ['merely a symptom', 'not merely', 'merely because'],
          synonyms: ['only', 'simply', 'just'],
          tip: 'YDS’de "not merely ... but also ..." (sadece ... değil, aynı zamanda ...) kalıbında çok çıkar.',
          example: 'True education is not merely memorizing facts for a weekend exam.',
          exampleTr: 'Gerçek eğitim yalnızca hafta sonu sınavı için bilgi ezberlemek değildir.'
        },
        {
          id: 'solely',
          group: 'C',
          word: 'solely',
          ipa: '/ˈsəʊl.li/',
          trPron: 'soul-li',
          pos: 'zarf',
          meaning: 'tek başına, yalnızca, münhasıran',
          collocations: ['rely solely on', 'solely responsible', 'based solely on'],
          synonyms: ['exclusively', 'only', 'entirely'],
          tip: 'İkinci bir etken olmadan "tek başına ona bağlı" anlamı verir; YDS çeldiricilerinde sık test edilir.',
          example: 'Final grades should not depend solely on a single written test.',
          exampleTr: 'Dönem sonu notları yalnızca tek bir yazılı sınava bağlı olmamalıdır.'
        },
        {
          id: 'virtually',
          group: 'C',
          word: 'virtually',
          ipa: '/ˈvɜː.tʃu.ə.li/',
          trPron: 'vör-çu-ı-li',
          pos: 'zarf',
          meaning: 'neredeyse, hemen hemen, adeta',
          collocations: ['virtually impossible', 'virtually identical', 'virtually every'],
          synonyms: ['practically', 'nearly', 'almost'],
          tip: 'Akademik metinde "sanal" değil, "neredeyse tamamen" (almost) anlamındadır!',
          example: 'Without specialized maps, crossing the dense jungle was virtually impossible.',
          exampleTr: 'Özel haritalar olmadan sık ormanı geçmek neredeyse imkânsızdı.'
        },
        {
          id: 'approximately',
          group: 'C',
          word: 'approximately',
          ipa: '/əˈprɒk.sɪ.mət.li/',
          trPron: 'ı-prok-sı-mıt-li',
          pos: 'zarf',
          meaning: 'yaklaşık olarak, aşağı yukarı',
          collocations: ['approximately half', 'last approximately', 'approximately two hours'],
          synonyms: ['roughly', 'about', 'nearly'],
          tip: 'Sayı, yüzde ve sürelerden hemen önce gelir; resmi ve bilimsel raporların favorisidir.',
          example: "Approximately seventy percent of the Earth's surface is covered by water.",
          exampleTr: 'Dünya yüzeyinin yaklaşık yüzde yetmişi sularla kaplıdır.'
        },
        {
          id: 'roughly',
          group: 'C',
          word: 'roughly',
          ipa: '/ˈrʌf.li/',
          trPron: 'raf-li',
          pos: 'zarf',
          meaning: 'kabaca, yaklaşık olarak; sertçe',
          collocations: ['roughly equal', 'roughly double', 'roughly speaking'],
          synonyms: ['approximately', 'around', 'nearly'],
          tip: 'YDS istatistik cümlelerinde "roughly 30 percent" (yaklaşık %30) şeklinde sıkça görülür.',
          example: 'The two cities have roughly equal populations despite their different sizes.',
          exampleTr: 'İki şehir farklı yüzölçümlerine rağmen kabaca eşit nüfuslara sahiptir.'
        },
        {
          id: 'inevitably',
          group: 'C',
          word: 'inevitably',
          ipa: '/ɪnˈev.ɪ.tə.bli/',
          trPron: 'i-ne-vi-tıb-li',
          pos: 'zarf',
          meaning: 'kaçınılmaz olarak, ister istemez',
          collocations: ['inevitably lead to', 'inevitably face', 'inevitably increase'],
          synonyms: ['unavoidably', 'necessarily', 'certainly'],
          tip: 'inevitable (kaçınılmaz) sıfatının zarfıdır; "bir sebebin kaçınılmaz sonucu" cümlelerinde çıkar.',
          example: 'Unchecked urban sprawl inevitably leads to longer daily commutes.',
          exampleTr: 'Kontrolsüz kentsel yayılma kaçınılmaz olarak daha uzun günlük yolculuklara yol açar.'
        },
        {
          id: 'consequently',
          group: 'D',
          word: 'consequently',
          ipa: '/ˈkɒn.sɪ.kwənt.li/',
          trPron: 'kon-sı-kvınt-li',
          pos: 'zarf',
          meaning: 'sonuç olarak, bunun neticesinde, dolayısıyla',
          collocations: ['consequently suffer', 'consequently, many', 'fail and consequently'],
          synonyms: ['therefore', 'as a result', 'thus'],
          tip: 'İki cümleyi sebep-sonuç ilişkisiyle bağlar; zaman sırası anlatan subsequently ile karıştırma.',
          example: 'The region received little snow in winter; consequently, summer rivers ran low.',
          exampleTr: 'Bölge kışın çok az kar aldı; sonuç olarak yazın nehirlerin suyu azaldı.'
        },
        {
          id: 'subsequently',
          group: 'D',
          word: 'subsequently',
          ipa: '/ˈsʌb.sɪ.kwənt.li/',
          trPron: 'sab-sı-kvınt-li',
          pos: 'zarf',
          meaning: 'sonradan, bunun ardından, akabinde',
          collocations: ['subsequently discovered', 'subsequently published', 'subsequently become'],
          synonyms: ['afterward', 'later', 'following that'],
          tip: 'KRİTİK FARK: consequently "sonuç olarak" (sebep-sonuç), subsequently ise "daha sonra" (zaman sırası) demektir!',
          example: 'The vaccine was tested in mice and subsequently approved for human trials.',
          exampleTr: 'Aşı farelerde test edildi ve ardından insan deneyleri için onaylandı.'
        },
        {
          id: 'simultaneously',
          group: 'D',
          word: 'simultaneously',
          ipa: '/ˌsɪm.əlˈteɪ.ni.əs.li/',
          trPron: 'si-mıl-tey-ni-ıs-li',
          pos: 'zarf',
          meaning: 'aynı anda, eş zamanlı olarak',
          collocations: ['occur simultaneously', 'simultaneously monitor', 'run simultaneously'],
          synonyms: ['concurrently', 'at the same time', 'together'],
          tip: 'İki olayın tam olarak aynı zaman diliminde gerçekleştiğini vurgular.',
          example: 'Modern satellites can simultaneously monitor forest fires and ocean winds.',
          exampleTr: 'Modern uydular orman yangınlarını ve okyanus rüzgârlarını aynı anda izleyebilir.'
        },
        {
          id: 'adversely',
          group: 'D',
          word: 'adversely',
          ipa: '/ˈæd.vɜːs.li/',
          trPron: 'ed-vörs-li',
          pos: 'zarf',
          meaning: 'olumsuz yönde, zararlı biçimde, tersine',
          collocations: ['adversely affect', 'adversely impact', 'react adversely'],
          synonyms: ['negatively', 'harmfully', 'unfavorably'],
          tip: 'YDS’de neredeyse her zaman "adversely affect" (olumsuz etkilemek) eşdizimiyle test edilir.',
          example: "Chronic noise pollution can adversely affect children's reading comprehension.",
          exampleTr: 'Kronik gürültü kirliliği çocukların okuduğunu anlama becerisini olumsuz yönde etkileyebilir.'
        },
        {
          id: 'remarkably',
          group: 'D',
          word: 'remarkably',
          ipa: '/rɪˈmɑː.kə.bli/',
          trPron: 'ri-mar-kıb-li',
          pos: 'zarf',
          meaning: 'dikkat çekici ölçüde, olağanüstü biçimde',
          collocations: ['remarkably similar', 'remarkably well', 'remarkably accurate'],
          synonyms: ['notably', 'extraordinarily', 'strikingly'],
          tip: 'Sıfat veya başka bir zarftan önce gelerek beklenenden çok daha iyi/ilginç olduğunu gösterir.',
          example: 'Despite their distance, the two coastal dialects remain remarkably similar.',
          exampleTr: 'Aralarındaki mesafeye rağmen iki kıyı lehçesi dikkat çekici ölçüde benzer kalmaktadır.'
        }
      ],
      nuances: [
        {
          title: 'consequently vs. subsequently',
          body: 'consequently "bunun sonucunda, dolayısıyla" (sebep-sonuç); subsequently ise "ardından, daha sonra" (zaman sırası) anlamındadır. YDS şıklarında birbirine çeldirici olarak sıkça konur.'
        },
        {
          title: 'virtually vs. merely vs. solely',
          body: 'virtually akademik metinde "neredeyse tamamen" (almost), merely "yalnızca / sadece" (küçümseme veya sınırlama tonuyla), solely ise "tek başına, başka hiçbir şey olmadan" (exclusively) anlamına gelir.'
        },
        {
          title: 'steadily vs. gradually vs. dramatically',
          body: 'steadily aynı hız ve yönde düzenli biçimde devam etmeyi; gradually zamanla ve adım adım olmayı; dramatically ise çok hızlı ve çarpıcı boyutlarda değişmeyi ifade eder.'
        }
      ],
      reading: {
        title: 'How Remote Work Changed Modern Cities',
        paragraphs: [
          'Over the past five years, office culture has changed {{dramatically|dramatically}} across major cities. What seemed {{virtually|virtually}} impossible twenty years ago—running global teams from home—is now common practice. Previously, knowledge workers commuted {{predominantly|predominantly}} to crowded downtown towers, and city centers were built {{primarily|primarily}} around morning and evening rush hours. When affordable video tools spread {{rapidly|rapidly}}, companies realized employees could {{simultaneously|simultaneously}} stay productive and save hours of travel time.',
          'Recent surveys suggest that {{approximately|approximately}} one third of tech employees work from home at least two days a week, while hybrid schedules cover {{roughly|roughly}} half of many service firms. As a result, commuter habits vary {{considerably|considerably}} between industrial hubs and digital cities. Empty office floors have {{substantially|substantially}} lowered demand for downtown cafes, yet suburban neighborhoods have seen local spending grow {{significantly|significantly}}. Home-delivery services have expanded {{steadily|steadily}}, and town planners are {{gradually|gradually}} converting vacant office buildings into affordable apartments.',
          'Of course, modern workplace policy does not depend {{solely|solely}} on convenience. Working from home is not {{merely|merely}} a personal perk; poor home setups can {{adversely|adversely}} affect posture and team spirit. Older transit networks {{inevitably|inevitably}} lose ticket revenue when fewer commuters buy monthly passes; {{consequently|consequently}}, several municipalities raised parking fees and {{subsequently|subsequently}} redesigned bus routes around residential zones. Despite early fears of isolation, overall team output has remained {{remarkably|remarkably}} strong in flexible workplaces.'
        ],
        translationParagraphs: [
          'Son beş yılda büyük şehirlerde ofis kültürü çarpıcı biçimde değişti. Yirmi yıl önce neredeyse imkânsız görünen — küresel ekipleri evden yönetmek — artık yaygın bir uygulamadır. Eskiden bilgi çalışanları ağırlıklı olarak kalabalık şehir merkezindeki kulelere gidip gelirdi ve şehir merkezleri öncelikle sabah ve akşam yoğun saatlerine göre kurulmuştu. Uygun fiyatlı video araçları hızla yayıldığında şirketler, çalışanların aynı anda hem üretken kalabileceğini hem de saatlerce süren yol zamanından tasarruf edebileceğini fark etti.',
          'Son anketler teknoloji çalışanlarının yaklaşık üçte birinin haftada en az iki gün evden çalıştığını, hibrit programların ise birçok hizmet firmasının kabaca yarısını kapsadığını göstermektedir. Sonuç olarak işe gidiş geliş alışkanlıkları sanayi merkezleri ile dijital şehirler arasında hayli farklılık göstermektedir. Boş ofis katları şehir merkezindeki kafelere olan talebi büyük ölçüde düşürdü; ancak banliyö mahalleleri yerel harcamaların önemli ölçüde arttığını gördü. Eve teslimat hizmetleri istikrarlı biçimde büyüdü ve şehir plancıları boş ofis binalarını kademeli olarak uygun fiyatlı dairelere dönüştürüyor.',
          'Elbette modern iş yeri politikası yalnızca rahatlığa bağlı değildir. Evden çalışmak sadece kişisel bir ayrıcalık değildir; kötü ev düzenekleri duruşu ve ekip ruhunu olumsuz yönde etkileyebilir. Daha az yolcu aylık kart aldığında eski toplu taşıma ağları kaçınılmaz olarak bilet geliri kaybeder; sonuç olarak birkaç belediye park ücretlerini artırdı ve ardından otobüs hatlarını yerleşim bölgeleri etrafında yeniden düzenledi. Başlangıçtaki yalnızlık korkularına rağmen esnek iş yerlerinde genel ekip verimi dikkat çekici ölçüde güçlü kalmıştır.'
        ],
        grammarNotes: [
          {
            title: 'Zarfın Cümledeki Yeri',
            detail: 'Zarflar fiilleri (grow significantly), sıfatları (remarkably strong) veya tüm cümleyi (Consequently, ...) niteler; yardımcı fiille ana fiil arasında da sık görülür (have substantially lowered).'
          },
          {
            title: 'not merely ... ve not solely on ...',
            detail: '"does not depend solely on" ve "is not merely a personal perk" yapıları "yalnızca buna bağlı değil / sadece bundan ibaret değil" anlamıyla dengeli argüman kurar.'
          },
          {
            title: 'Noktalı Virgül + Zarf Bağlaç (; consequently, ...)',
            detail: 'İki bağımsız cümleyi bağlayan consequently, öncesinde noktalı virgül (veya nokta) ve sonrasında virgül alarak doğru noktalanır.'
          }
        ],
        questions: [
          {
            id: 'm5-r1',
            prompt: 'According to the second paragraph, how has remote work affected different parts of cities?',
            options: [
              'Both downtown cafes and suburban shops have lost all customers.',
              'Downtown cafe demand has dropped, while local spending in suburbs has risen.',
              'Suburban towns have converted every apartment into tech offices.',
              'Home-delivery services have declined steadily in industrial hubs.',
              'Commuter habits are identical across all digital and industrial cities.'
            ],
            answer: 1,
            explanation: 'İkinci paragrafta boş ofis katlarının şehir merkezindeki kafelere talebi düşürdüğü, buna karşın banliyölerde yerel harcamaların arttığı belirtilir.'
          },
          {
            id: 'm5-r2',
            prompt: 'Why did several municipalities redesign bus routes around residential zones?',
            options: [
              'Because remote workers refused to pay for home internet',
              'Because empty transit networks lost ticket revenue from commuters',
              'Because suburban residents demanded longer morning rush hours',
              'Because affordable apartments were banned in downtown districts',
              'Because video tools prevented employees from working at home'
            ],
            answer: 1,
            explanation: 'Son paragrafta daha az yolcu aylık kart aldığında eski ulaşım ağlarının bilet geliri kaybettiği, bunun sonucunda belediyelerin park ücretlerini artırıp ardından otobüs hatlarını yeniden düzenlediği anlatılır.'
          },
          {
            id: 'm5-r3',
            prompt: 'What does the passage conclude about overall team output in flexible workplaces?',
            options: [
              'It collapsed completely due to widespread isolation.',
              'It improved only in downtown towers with strict rules.',
              'It stayed surprisingly strong despite early concerns about isolation.',
              'It fell sharply whenever employees saved travel time.',
              'It depended entirely on building more vacant office floors.'
            ],
            answer: 2,
            explanation: 'Son cümlede erken dönem izolasyon korkularına rağmen esnek iş yerlerinde genel ekip veriminin dikkat çekici ölçüde güçlü kaldığı ("remained remarkably strong") vurgulanır.'
          }
        ]
      },
      quiz: [
        {
          id: 'm5-q1',
          type: 'mcq',
          targetWordId: 'adversely',
          prompt: 'Prolonged lack of rainfall will ---- affect grain harvests across the southern plains.',
          options: ['remarkably', 'adversely', 'roughly', 'merely', 'simultaneously'],
          answer: 1,
          explanation: '"adversely affect" (olumsuz yönde etkilemek) YDS’nin en bilinen zarf-fiil eşdizimlerindendir.'
        },
        {
          id: 'm5-q2',
          type: 'mcq',
          targetWordId: 'subsequently',
          prompt: 'The young physicist published her first paper in 2018 and ---- won a national research award two years later.',
          options: ['subsequently', 'solely', 'virtually', 'roughly', 'adversely'],
          answer: 0,
          explanation: '2018’de makale yayımladı ve "ardından / iki yıl sonra" ("subsequently") ödül kazandı; zaman sırası vardır.'
        },
        {
          id: 'm5-q3',
          type: 'mcq',
          targetWordId: 'solely',
          prompt: 'Long-term weight control should not rely ---- on strict dieting; daily movement is equally important.',
          options: ['roughly', 'dramatically', 'solely', 'subsequently', 'simultaneously'],
          answer: 2,
          explanation: '"rely solely on" (yalnızca tek bir şeye bel bağlamak) kalıbı ikinci cümledeki eşit önem vurgusuyla tamamlanır.'
        },
        {
          id: 'm5-q4',
          type: 'mcq',
          targetWordId: 'virtually',
          prompt: 'Because every bridge had been damaged by the flood, reaching the island by road was ---- impossible.',
          options: ['merely', 'primarily', 'steadily', 'virtually', 'consequently'],
          answer: 3,
          explanation: '"virtually impossible" (neredeyse imkânsız) standart akademik eşdizimdir.'
        },
        {
          id: 'm5-q5',
          type: 'mcq',
          targetWordId: 'simultaneously',
          prompt: 'Skilled air-traffic controllers must track dozens of incoming flights ---- without losing focus.',
          options: ['gradually', 'roughly', 'merely', 'adversely', 'simultaneously'],
          answer: 4,
          explanation: 'Hava trafik kontrolörleri onlarca uçağı odak kaybetmeden "aynı anda" ("simultaneously") takip etmelidir.'
        },
        {
          id: 'm5-q6',
          type: 'mcq',
          targetWordId: 'substantially',
          prompt: 'Eş Anlamlı: Better battery design has SUBSTANTIALLY extended the driving range of electric cars.',
          options: ['greatly', 'barely', 'roughly', 'merely', 'adversely'],
          answer: 0,
          explanation: '"substantially" (büyük ölçüde, ciddi oranda) = "greatly".'
        },
        {
          id: 'm5-q7',
          type: 'mcq',
          targetWordId: 'predominantly',
          prompt: "Eş Anlamlı: The island's winter visitors are PREDOMINANTLY retired couples seeking mild weather.",
          options: ['barely', 'mainly', 'hardly', 'merely', 'roughly'],
          answer: 1,
          explanation: '"predominantly" (ağırlıklı olarak, çoğunlukla) = "mainly".'
        },
        {
          id: 'm5-q8',
          type: 'mcq',
          targetWordId: 'approximately',
          prompt: 'Eş Anlamlı: The train journey from Ankara to Eskişehir takes APPROXIMATELY ninety minutes.',
          options: ['solely', 'rarely', 'about', 'steadily', 'adversely'],
          answer: 2,
          explanation: '"approximately" (yaklaşık olarak) = "about".'
        },
        {
          id: 'm5-q9',
          type: 'text',
          targetWordId: 'dramatically',
          prompt: 'Energy consumption fell ---- after the factory installed modern LED lighting.',
          trCue: 'çarpıcı biçimde / aşırı derecede',
          acceptedAnswers: ['dramatically'],
          displayAnswer: 'dramatically',
          explanation: 'Hızlı ve büyük bir düşüşü vurgulamak için "fell dramatically" kullanılır.'
        },
        {
          id: 'm5-q10',
          type: 'text',
          targetWordId: 'gradually',
          prompt: "Over several months, the patient's strength ---- returned through light physical therapy.",
          trCue: 'kademeli olarak / yavaş yavaş',
          acceptedAnswers: ['gradually'],
          displayAnswer: 'gradually',
          explanation: '"Birkaç ay boyunca yavaş yavaş / kademeli olarak" anlamı için "gradually" gerekir.'
        }
      ]
    },
    {
      id: 'vocab-06',
      number: 6,
      stage: 'Temel Çekirdek',
      title: 'Modül 06 — Zıtlık ve Sebep-Sonuç Bağlaçları',
      shortTitle: 'Modül 06: Zıtlık & Sebep-Sonuç',
      level: 'A2–B1 -> YDS 75+',
      description: '20 Çekirdek Zıtlık & Sebep-Sonuç Bağlacı · 4 Anlam Grubu',
      groups: [
        { id: 'A', title: 'Grup A — Zıtlık (Cümle Alanlar)', color: 'emerald' },
        { id: 'B', title: 'Grup B — Zıtlık (İsim Alan & Geçiş)', color: 'sky' },
        { id: 'C', title: 'Grup C — Zıtlık & Sebep (Edatlar)', color: 'amber' },
        { id: 'D', title: 'Grup D — Sonuç Geçişleri', color: 'rose' }
      ],
      words: [
        {
          id: 'although',
          group: 'A',
          word: 'although',
          ipa: '/ɔːlˈðəʊ/',
          trPron: 'ol-zou',
          pos: 'bağlaç',
          meaning: '-e rağmen, -se de (arkasından Özne + Fiil alır)',
          collocations: ['although it was raining', 'although costs rose', 'although evidence is limited'],
          synonyms: ['though', 'even though', 'despite the fact that'],
          tip: 'Arkasından mutlaka tam cümle (Özne + Fiil) gelir! Aynı cümlede hem although hem but kullanılmaz.',
          example: 'Although the software was expensive, the clinic bought it to save staff time.',
          exampleTr: 'Yazılım pahalı olmasına rağmen klinik personel zamanından tasarruf etmek için onu satın aldı.'
        },
        {
          id: 'even_though',
          group: 'A',
          word: 'even though',
          ipa: '/ˈiː.vən ðəʊ/',
          trPron: 'ii-vın zou',
          pos: 'bağlaç',
          meaning: '-mesine rağmen, olduğu halde (güçlü vurgu)',
          collocations: ['even though prices fell', 'even though he tried', 'even though data showed'],
          synonyms: ['although', 'though', 'much as'],
          tip: 'although ile aynı yapıyı (Özne + Fiil) alır, ama zıtlığı ve şaşkınlığı daha güçlü vurgular.',
          example: 'Even though the warning came early, many drivers stayed on the icy highway.',
          exampleTr: 'Uyarı erken gelmesine rağmen birçok sürücü buzlu otoyolda kaldı.'
        },
        {
          id: 'whereas',
          group: 'A',
          word: 'whereas',
          ipa: '/weərˈæz/',
          trPron: 'veer-ez',
          pos: 'bağlaç',
          meaning: 'oysa, hâlbuki, iken (doğrudan kıyaslama)',
          collocations: ['whereas urban areas grew', 'whereas older models', 'whereas men preferred'],
          synonyms: ['while', 'in contrast to', 'on the other hand'],
          tip: 'İki farklı grup, dönem veya özellik arasında doğrudan kıyaslama yaparken neredeyse hep ortada gelir.',
          example: 'Solar energy is clean and renewable, whereas coal releases heavy carbon emissions.',
          exampleTr: 'Güneş enerjisi temiz ve yenilenebilirdir, oysa kömür yoğun karbon salınımı yapar.'
        },
        {
          id: 'while_contrast',
          group: 'A',
          word: 'while',
          ipa: '/waɪl/',
          trPron: 'vayl',
          pos: 'bağlaç',
          meaning: '-e rağmen; oysa, iken (kıyaslama ve zıtlık)',
          collocations: ['while some experts agree', 'while others argue', 'while costs remain high'],
          synonyms: ['whereas', 'although', 'even though'],
          tip: 'YDS’de zaman anlamı ("-iken") dışında çok sık "oysa / -e rağmen" anlamında zıtlık kurar!',
          example: 'While the first treatment worked fast, the second caused fewer side effects.',
          exampleTr: 'İlk tedavi hızlı etki ederken, ikincisi daha az yan etkiye yol açtı.'
        },
        {
          id: 'despite',
          group: 'A',
          word: 'despite',
          ipa: '/dɪˈspaɪt/',
          trPron: 'dis-payt',
          pos: 'edat',
          meaning: '-e rağmen (İsim, Zamir veya V-ing alır)',
          collocations: ['despite the heavy rain', 'despite high expectations', 'despite having little money'],
          synonyms: ['in spite of', 'notwithstanding', 'regardless of'],
          tip: 'KRİTİK KURAL: "despite of" DİYE BİR ŞEY YOKTUR! Doğrudan cümle almaz, isim öbeği veya V-ing ister.',
          example: 'Despite the heavy rain, thousands of runners completed the city marathon.',
          exampleTr: 'Şiddetli yağmura rağmen binlerce koşucu şehir maratonunu tamamladı.'
        },
        {
          id: 'in_spite_of',
          group: 'B',
          word: 'in spite of',
          ipa: '/ɪn spaɪt əv/',
          trPron: 'in spayt ov',
          pos: 'edat öbeği',
          meaning: '-e rağmen (İsim, Zamir veya V-ing alır)',
          collocations: ['in spite of high costs', 'in spite of warnings', 'in spite of being tired'],
          synonyms: ['despite', 'regardless of', 'for all'],
          tip: 'despite ile birebir eş anlamlıdır! Araya mutlaka "of" gelir ve cümle değil isim öbeği/V-ing alır.',
          example: 'In spite of strict regulations, illegal logging continued in the remote valley.',
          exampleTr: 'Sıkı düzenlemelere rağmen uzak vadide yasa dışı ağaç kesimi devam etti.'
        },
        {
          id: 'however',
          group: 'B',
          word: 'however',
          ipa: '/haʊˈev.ər/',
          trPron: 'hau-e-vır',
          pos: 'geçiş zarfı',
          meaning: 'ancak, ne var ki, buna karşın',
          collocations: ['however, the results differed', 'however, recent studies', 'however, costs remained high'],
          synonyms: ['nevertheless', 'nonetheless', 'yet'],
          tip: 'Nokta veya noktalı virgülden sonra gelir ve virgülle devam eder; cümle ortasında iki virgül arasında da yer alabilir.',
          example: 'The new battery charges fast; however, it still weighs more than older models.',
          exampleTr: 'Yeni batarya hızlı şarj oluyor; ancak hâlâ eski modellerden daha ağır.'
        },
        {
          id: 'nevertheless',
          group: 'B',
          word: 'nevertheless',
          ipa: '/ˌnev.ə.ðəˈles/',
          trPron: 'ne-vır-zı-les',
          pos: 'geçiş zarfı',
          meaning: 'yine de, buna rağmen, bununla birlikte',
          collocations: ['nevertheless, progress continued', 'nevertheless, experts warn', 'nevertheless, the team succeeded'],
          synonyms: ['nonetheless', 'however', 'even so'],
          tip: 'Olumsuz veya zor bir durumdan sonra beklenmedik olumlu/kararlı sonucu bağlar.',
          example: 'The mountain trail was steep and rocky; nevertheless, the team reached the summit.',
          exampleTr: 'Dağ patikası dik ve kayalıktı; yine de ekip zirveye ulaştı.'
        },
        {
          id: 'nonetheless',
          group: 'B',
          word: 'nonetheless',
          ipa: '/ˌnʌn.ðəˈles/',
          trPron: 'nan-zı-les',
          pos: 'geçiş zarfı',
          meaning: 'bununla birlikte, buna karşın, yine de',
          collocations: ['nonetheless, the plan succeeded', 'nonetheless, risks remain', 'nonetheless, output increased'],
          synonyms: ['nevertheless', 'however', 'still'],
          tip: 'nevertheless ile anlam ve kullanım bakımından neredeyse tamamen aynıdır; ikisi birbirinin eş anlamlısıdır.',
          example: 'The sample size was small; nonetheless, the findings offered useful clues for doctors.',
          exampleTr: 'Örneklem küçüktü; buna karşın bulgular doktorlar için faydalı ipuçları sundu.'
        },
        {
          id: 'conversely',
          group: 'B',
          word: 'conversely',
          ipa: '/ˈkɒn.vɜːs.li/',
          trPron: 'kon-vörs-li',
          pos: 'geçiş zarfı',
          meaning: 'tersine, buna karşılık, tam aksine',
          collocations: ['conversely, rural areas declined', 'conversely, women preferred', 'conversely, lower rates help'],
          synonyms: ['on the other hand', 'by contrast', 'in contrast'],
          tip: 'İki farklı grup veya durum arasındaki ters yönlü kıyaslamada kullanılır.',
          example: 'Cold drinks slow digestion slightly; conversely, warm water helps relax stomach muscles.',
          exampleTr: 'Soğuk içecekler sindirimi hafifçe yavaşlatır; buna karşılık ılık su mide kaslarını gevşetir.'
        },
        {
          id: 'on_the_contrary',
          group: 'C',
          word: 'on the contrary',
          ipa: '/ɒn ðə ˈkɒn.trə.ri/',
          trPron: 'on zı kon-trı-ri',
          pos: 'geçiş zarfı',
          meaning: 'tam aksine, bilakis',
          collocations: ['on the contrary, sales increased', 'on the contrary, evidence shows', 'quite the contrary'],
          synonyms: ['quite the opposite', 'rather', 'instead'],
          tip: 'YDS TUZAĞI: "by contrast" kıyaslama yapar; "on the contrary" ise önceki olumsuz ifadeyi reddedip tam aksini söyler!',
          example: 'The new policy did not hurt exports; on the contrary, foreign sales increased sharply.',
          exampleTr: 'Yeni politika ihracata zarar vermedi; tam aksine dış satışlar keskin biçimde arttı.'
        },
        {
          id: 'because_of',
          group: 'C',
          word: 'because of',
          ipa: '/bɪˈkɒz əv/',
          trPron: 'bi-koz ov',
          pos: 'edat öbeği',
          meaning: '-den dolayı, nedeniyle (İsim veya V-ing alır)',
          collocations: ['because of severe drought', 'because of traffic delays', 'because of its cost'],
          synonyms: ['due to', 'owing to', 'on account of'],
          tip: 'Tek başına "because" cümle alır; "because of" ise mutlaka isim öbeği veya V-ing alır!',
          example: 'Several coastal flights were canceled because of thick morning fog.',
          exampleTr: 'Yoğun sabah sisi nedeniyle birkaç kıyı uçuşu iptal edildi.'
        },
        {
          id: 'due_to',
          group: 'C',
          word: 'due to',
          ipa: '/djuː tuː/',
          trPron: 'dyuu tuu',
          pos: 'edat öbeği',
          meaning: '-den dolayı, -e bağlı olarak (İsim veya V-ing alır)',
          collocations: ['due to climate change', 'largely due to', 'due to human error'],
          synonyms: ['because of', 'owing to', 'caused by'],
          tip: '"be due to + isim" (to be fiilinden sonra) yapısında da çok sık sorulur; cümle için "due to the fact that" gerekir.',
          example: 'Rising sea levels are largely due to melting glaciers and warmer oceans.',
          exampleTr: 'Yükselen deniz seviyeleri büyük ölçüde eriyen buzullara ve ısınan okyanuslara bağlıdır.'
        },
        {
          id: 'owing_to',
          group: 'C',
          word: 'owing to',
          ipa: '/ˈəʊ.ɪŋ tuː/',
          trPron: 'ou-ing tuu',
          pos: 'edat öbeği',
          meaning: '-den ötürü, nedeniyle (İsim veya V-ing alır)',
          collocations: ['owing to lack of funding', 'owing to bad weather', 'owing to rapid growth'],
          synonyms: ['because of', 'due to', 'as a result of'],
          tip: 'due to ve because of gibi arkasından isim öbeği alır; cümle başında sık görülür.',
          example: 'Owing to a lack of funding, the archaeological dig was postponed until autumn.',
          exampleTr: 'Finansman eksikliğinden ötürü arkeolojik kazı sonbahara ertelendi.'
        },
        {
          id: 'since_reason',
          group: 'C',
          word: 'since',
          ipa: '/sɪns/',
          trPron: 'sins',
          pos: 'bağlaç',
          meaning: '-dığı için, madem ki (sebep bağlacı, Özne + Fiil)',
          collocations: ['since demand is rising', 'since time is short', 'since data were missing'],
          synonyms: ['because', 'as', 'given that'],
          tip: 'YDS’de "since" sadece "-den beri" (zaman) değildir! Cümle başında ve Present/Future zamanlarla sıkça "-dığı için" (sebep) anlamı verir.',
          example: 'Since demand for electric buses is rising, the factory hired fifty new technicians.',
          exampleTr: 'Elektrikli otobüslere talep arttığı için fabrika elli yeni teknisyen işe aldı.'
        },
        {
          id: 'therefore',
          group: 'D',
          word: 'therefore',
          ipa: '/ˈðeə.fɔːr/',
          trPron: 'zeır-for',
          pos: 'geçiş zarfı',
          meaning: 'bu nedenle, dolayısıyla, bu yüzden',
          collocations: ['therefore, new laws are needed', 'therefore, we must act', 'and therefore effective'],
          synonyms: ['thus', 'hence', 'consequently'],
          tip: 'Mantıksal çıkarım veya sonuç cümlesini başlatır; "and therefore" şeklinde de sık gelir.',
          example: 'Freshwater reserves are shrinking; therefore, cities must reduce water waste immediately.',
          exampleTr: 'Tatlı su rezervleri küçülüyor; bu nedenle şehirler su israfını derhal azaltmalıdır.'
        },
        {
          id: 'thus',
          group: 'D',
          word: 'thus',
          ipa: '/ðʌs/',
          trPron: 'zas',
          pos: 'geçiş zarfı',
          meaning: 'böylece, bu sayede, dolayısıyla',
          collocations: ['thus, costs fell sharply', 'thus reducing waste', 'and thus safer'],
          synonyms: ['therefore', 'hence', 'consequently'],
          tip: 'YDS’de ", thus + V-ing" ("böylece ... yaparak") kısaltmasıyla sık sık karşımıza çıkar!',
          example: 'The library digitized old newspapers, thus making rare archives easy to search.',
          exampleTr: 'Kütüphane eski gazeteleri dijitalleştirdi, böylece nadir arşivleri aramayı kolaylaştırdı.'
        },
        {
          id: 'hence',
          group: 'D',
          word: 'hence',
          ipa: '/hens/',
          trPron: 'hens',
          pos: 'geçiş zarfı',
          meaning: 'bu yüzden, bundan dolayı, dolayısıyla',
          collocations: ['hence, further study is vital', 'hence the delay', 'hence the need for'],
          synonyms: ['therefore', 'thus', 'consequently'],
          tip: 'Resmi akademik dilde sıkça "hence + isim öbeği" (hence the delay) kalıbıyla fiilsiz de gelebilir.',
          example: 'The alloy resists extreme heat; hence, engineers use it inside jet engines.',
          exampleTr: 'Alaşım aşırı ısıya dayanır; bu yüzden mühendisler onu jet motorlarının içinde kullanır.'
        },
        {
          id: 'accordingly',
          group: 'D',
          word: 'accordingly',
          ipa: '/əˈkɔː.dɪŋ.li/',
          trPron: 'ı-kor-ding-li',
          pos: 'geçiş zarfı',
          meaning: 'buna göre, bu doğrultuda, dolayısıyla',
          collocations: ['accordingly, the budget was cut', 'act accordingly', 'adjust plans accordingly'],
          synonyms: ['therefore', 'consequently', 'correspondingly'],
          tip: 'Mevcut duruma veya kurala uygun adım atıldığını vurgular ("act accordingly" = gereğini yapmak).',
          example: 'Winter temperatures dropped below freezing; accordingly, farmers covered delicate fruit trees.',
          exampleTr: 'Kış sıcaklıkları donma noktasının altına düştü; buna göre çiftçiler hassas meyve ağaçlarını örttü.'
        },
        {
          id: 'as_a_result',
          group: 'D',
          word: 'as a result',
          ipa: '/æz ə rɪˈzʌlt/',
          trPron: 'ez ı ri-zalt',
          pos: 'geçiş zarfı',
          meaning: 'sonuç olarak, bunun sonucunda',
          collocations: ['as a result, prices dropped', 'as a result of delays', 'and as a result'],
          synonyms: ['consequently', 'therefore', 'thus'],
          tip: 'Tek başına virgülle cümle bağlar; arkasına isim alacaksa mutlaka "as a result OF + isim" olmalıdır.',
          example: 'New bike paths connected suburban stations; as a result, car traffic declined noticeably.',
          exampleTr: 'Yeni bisiklet yolları banliyö istasyonlarını birbirine bağladı; sonuç olarak araba trafiği belirgin biçimde azaldı.'
        }
      ],
      nuances: [
        {
          title: 'although / even though / while vs. despite / in spite of',
          body: 'although, even though ve while arkalarından mutlaka tam cümle (Özne + Fiil) alır. despite ve in spite of ise edattır; arkalarından yalnızca isim, zamir veya V-ing alırlar (ASLA "despite of" denmez).'
        },
        {
          title: 'because / since vs. because of / due to / owing to',
          body: 'since (sebep anlamıyla) ve because tam cümle (Özne + Fiil) ile kullanılır. because of, due to ve owing to ise edat öbeğidir ve yalnızca isim öbeği veya V-ing ile kullanılır.'
        },
        {
          title: 'conversely vs. on the contrary',
          body: 'conversely iki farklı durum veya grubu kıyaslayarak zıtlık kurar ("A artarken buna karşılık B azaldı"). on the contrary ise önceki olumsuz ifadeyi reddedip düzeltir ("İhracata zarar vermedi; tam aksine satışları artırdı").'
        }
      ],
      reading: {
        title: 'Why Renewable Energy Transition Takes Careful Planning',
        paragraphs: [
          '{{since_reason|Since}} global electricity demand continues to grow every decade, nations are investing heavily in wind and solar power. Much of this urgency exists {{because_of|because of}} rising carbon levels, as well as power grid stress {{due_to|due to}} extreme summer heatwaves. {{although|Although}} clean energy costs have dropped sharply in recent years, replacing fossil fuels overnight remains difficult. {{despite|Despite}} rapid progress in battery design, storing power for cloudy winter weeks is still costly, and {{in_spite_of|in spite of}} generous public subsidies, older transmission lines often limit how much green electricity can reach big cities.',
          'Energy transitions also look very different across regions. Coastal nations capture strong ocean winds, {{whereas|whereas}} sunny desert countries rely mainly on vast solar farms. {{while_contrast|While}} modern wind turbines produce zero direct emissions, building giant concrete bases still requires heavy machinery. {{however|However}}, life-cycle studies show that wind power pays back its carbon footprint within months. Early critics claimed green grids would collapse; {{nevertheless|nevertheless}}, several European networks ran smoothly on high shares of wind power. Small islands face higher equipment shipping costs; {{nonetheless|nonetheless}}, solar microgrids still save money compared with imported diesel. {{conversely|Conversely}}, regions dependent on old coal plants struggle with rising fuel bills. Clean power has not slowed industrial growth; {{on_the_contrary|on the contrary}}, green tech sectors have created millions of skilled jobs {{owing_to|owing to}} steady private investment.',
          '{{even_though|Even though}} political debates occasionally delay new projects, long-term economic trends favor clean technology. Planners must {{therefore|therefore}} upgrade national power lines alongside new solar parks, {{thus|thus}} preventing clean electricity from going to waste. Smart meters allow households to shift appliance use to sunny midday hours; {{hence|hence}}, peak evening demand drops smoothly. Energy ministries are updating safety standards and training engineers {{accordingly|accordingly}}. {{as_a_result|As a result}}, future cities can enjoy cleaner air, stable power prices, and greater energy independence.'
        ],
        translationParagraphs: [
          'Küresel elektrik talebi her on yılda bir büyümeye devam ettiği için, ülkeler rüzgâr ve güneş enerjisine yoğun yatırım yapmaktadır. Bu aciliyetin büyük kısmı artan karbon seviyeleri nedeniyle ve ayrıca aşırı yaz sıcak dalgalarına bağlı elektrik şebekesi baskısı yüzünden ortaya çıkmaktadır. Son yıllarda temiz enerji maliyetleri keskin biçimde düşmüş olsa da, fosil yakıtları bir gecede değiştirmek hâlâ zordur. Batarya tasarımındaki hızlı ilerlemeye rağmen bulutlu kış haftaları için enerji depolamak hâlâ pahalıdır ve cömert kamu desteklerine rağmen eski iletim hatları büyük şehirlere ne kadar yeşil elektrik ulaşabileceğini çoğu zaman sınırlar.',
          'Enerji dönüşümleri bölgeler arasında da çok farklı görünür. Kıyı ülkeleri güçlü okyanus rüzgârlarını yakalarken, güneşli çöl ülkeleri ise başlıca geniş güneş tarlalarına dayanır. Modern rüzgâr türbinleri sıfır doğrudan emisyon üretse de, dev beton temeller inşa etmek hâlâ ağır iş makineleri gerektirir. Ancak yaşam döngüsü çalışmaları rüzgâr enerjisinin karbon ayak izini aylar içinde telafi ettiğini göstermektedir. İlk dönem eleştirmenleri yeşil şebekelerin çökeceğini iddia etmişti; yine de birkaç Avrupa ağı yüksek rüzgâr paylarıyla sorunsuz çalıştı. Küçük adalar daha yüksek ekipman nakliye maliyetleriyle karşılaşır; buna karşın güneş mikro şebekeleri ithal dizele kıyasla hâlâ tasarruf sağlar. Buna karşılık eski kömür santrallerine bağımlı bölgeler artan yakıt faturalarıyla mücadele etmektedir. Temiz enerji sanayi büyümesini yavaşlatmamıştır; tam aksine yeşil teknoloji sektörleri istikrarlı özel yatırımlar sayesinde milyonlarca nitelikli iş yaratmıştır.',
          'Siyasi tartışmalar ara sıra yeni projeleri geciktirse de, uzun vadeli ekonomik eğilimler temiz teknolojiyi desteklemektedir. Planlamacılar bu nedenle yeni güneş parklarının yanında ulusal elektrik hatlarını da yenilemeli, böylece temiz elektriğin boşa gitmesini önlemelidir. Akıllı sayaçlar hanelerin cihaz kullanımını güneşli öğle saatlerine kaydırmasına olanak tanır; bu yüzden yoğun akşam talebi yumuşakça düşer. Enerji bakanlıkları güvenlik standartlarını güncellemekte ve mühendisleri buna göre eğitmektedir. Sonuç olarak gelecekteki şehirler daha temiz havanın, istikrarlı enerji fiyatlarının ve daha büyük enerji bağımsızlığının keyfini çıkarabilir.'
        ],
        grammarNotes: [
          {
            title: 'Cümle Alanlar vs. İsim Alanlar (Clause vs. Noun Phrase)',
            detail: '"Although clean energy costs have dropped..." (Özne + Fiil) ile "Despite rapid progress..." (İsim öbeği) arasındaki yapısal fark YDS bağlaç sorularının yarısını doğrudan çözdürür.'
          },
          {
            title: 'Noktalama İpucu (; Transition, ...)',
            detail: '"; nevertheless, ...", "; nonetheless, ..." ve "; hence, ..." yapılarında geçiş zarfları bağımsız cümleleri ayırır; önlerinde noktalı virgül (veya nokta), arkalarında mutlaka virgül bulunur.'
          },
          {
            title: ', thus + V-ing Kısaltması',
            detail: '"...upgrade national power lines alongside new solar parks, thus preventing clean electricity..." cümlesinde thus ardından gelen V-ing yapısı "böylece ... önleyerek" anlamında akıcı bir sonuç kısaltması kurar.'
          }
        ],
        questions: [
          {
            id: 'm6-r1',
            prompt: 'According to the first paragraph, why is replacing fossil fuels overnight still difficult?',
            options: [
              'Because clean energy prices have risen sharply over the past decade',
              'Because battery storage for winter remains expensive and old power lines limit delivery',
              'Because governments refuse to offer any public subsidies for solar power',
              'Because global electricity demand has stopped growing in big cities',
              'Because solar panels cannot operate anywhere outside desert regions'
            ],
            answer: 1,
            explanation: 'İlk paragrafta bulutlu kış haftaları için elektrik depolamanın hâlâ pahalı olduğu ve eski iletim hatlarının şehirlere ulaşan yeşil elektriği sınırladığı anlatılır.'
          },
          {
            id: 'm6-r2',
            prompt: 'What does the second paragraph say about early claims that green grids would collapse?',
            options: [
              'They proved accurate on small islands with solar microgrids.',
              'They forced coastal nations to return completely to coal plants.',
              'They were contradicted by European networks running smoothly on high wind shares.',
              'They caused millions of job losses across industrial green tech sectors.',
              'They showed that wind turbines never recover their initial carbon footprint.'
            ],
            answer: 2,
            explanation: 'İkinci paragrafta eski eleştirmenlerin yeşil şebekelerin çökeceğini iddia ettiği, yine de ("nevertheless") birkaç Avrupa ağının yüksek rüzgâr payıyla sorunsuz çalıştığı belirtilir.'
          },
          {
            id: 'm6-r3',
            prompt: 'According to the final paragraph, how do smart meters help national power grids?',
            options: [
              'They eliminate the need to upgrade older national power lines.',
              'They increase peak evening demand during cloudy winter weeks.',
              'They allow households to shift appliance use to sunny midday hours, lowering evening peaks.',
              'They prevent energy ministries from updating engineering safety standards.',
              'They force factories to shut down during political debates over clean energy.'
            ],
            answer: 2,
            explanation: 'Son paragrafta akıllı sayaçların hanelerin cihaz kullanımını güneşli öğle saatlerine kaydırmasına izin verdiği ve bu sayede akşam yoğun talebinin düştüğü ifade edilir.'
          }
        ]
      },
      quiz: [
        {
          id: 'm6-q1',
          type: 'mcq',
          targetWordId: 'despite',
          prompt: '---- the sudden snowstorm in April, all regional flights departed on schedule.',
          options: ['Although', 'Even though', 'Whereas', 'Despite', 'Since'],
          answer: 3,
          explanation: 'Boşluktan sonra "the sudden snowstorm" (isim öbeği) geldiği için cümle alan bağlaçlar elenir; edat olan "Despite" seçilir.'
        },
        {
          id: 'm6-q2',
          type: 'mcq',
          targetWordId: 'although',
          prompt: '---- the new library looks modern from the outside, its reading rooms lack natural light.',
          options: ['Despite', 'In spite of', 'Because of', 'Due to', 'Although'],
          answer: 4,
          explanation: 'Boşluktan sonra tam cümle (the new library looks...) vardır ve iki cümle arasında zıtlık bulunur; "Although" doğrudur.'
        },
        {
          id: 'm6-q3',
          type: 'mcq',
          targetWordId: 'owing_to',
          prompt: 'Several coastal highways remained closed for two days ---- severe flooding and fallen trees.',
          options: ['since', 'whereas', 'owing to', 'although', 'therefore'],
          answer: 2,
          explanation: 'Boşluktan sonra "severe flooding and fallen trees" (isim öbeği) olduğu için edat öbeği "owing to" ("nedeniyle") doğrudur.'
        },
        {
          id: 'm6-q4',
          type: 'mcq',
          targetWordId: 'whereas',
          prompt: 'Northern provinces receive heavy winter snow, ---- southern coastal towns enjoy mild rain all year.',
          options: ['due to', 'whereas', 'despite', 'therefore', 'owing to'],
          answer: 1,
          explanation: 'Kuzey ve güney bölgelerinin iklimleri arasında doğrudan kıyaslama yapıldığı için "whereas" ("oysa") kullanılır.'
        },
        {
          id: 'm6-q5',
          type: 'mcq',
          targetWordId: 'on_the_contrary',
          prompt: 'The strict safety rules did not slow production; ----, factory efficiency rose by twelve percent.',
          options: ['on the contrary', 'due to', 'in spite of', 'because of', 'whereas'],
          answer: 0,
          explanation: 'İlk cümledeki olumsuz iddiayı ("did not slow production") reddedip tam aksini ("efficiency rose") ifade ettiği için "on the contrary" doğrudur.'
        },
        {
          id: 'm6-q6',
          type: 'mcq',
          targetWordId: 'nonetheless',
          prompt: 'Eşdeğer Bağlaç: The laboratory lacked expensive equipment; NEVERTHELESS, the young team won first prize.',
          options: ['consequently', 'due to', 'nonetheless', 'whereas', 'therefore'],
          answer: 2,
          explanation: '"nevertheless" (yine de, buna rağmen) geçiş zarfının birebir eş anlamlısı "nonetheless"dir.'
        },
        {
          id: 'm6-q7',
          type: 'mcq',
          targetWordId: 'due_to',
          prompt: 'Eşdeğer Bağlaç: The match was postponed BECAUSE OF heavy fog across the stadium.',
          options: ['although', 'therefore', 'while', 'due to', 'conversely'],
          answer: 3,
          explanation: 'İsim öbeği alan sebep edatı "because of" = "due to".'
        },
        {
          id: 'm6-q8',
          type: 'mcq',
          targetWordId: 'hence',
          prompt: 'Eşdeğer Bağlaç: The road crosses an active landslide zone; THEREFORE, engineers built protective walls.',
          options: ['however', 'hence', 'whereas', 'despite', 'even though'],
          answer: 1,
          explanation: '"therefore" (bu nedenle, dolayısıyla) sonuç geçiş zarfının eş anlamlısı "hence"tir.'
        },
        {
          id: 'm6-q9',
          type: 'text',
          targetWordId: 'in_spite_of',
          prompt: 'The elderly athlete finished the race ---- his painful knee injury.',
          trCue: '-e rağmen [3 kelimelik kalıp]',
          acceptedAnswers: ['in spite of'],
          displayAnswer: 'in spite of',
          explanation: 'Arkasından "his painful knee injury" isim öbeği geldiği ve 3 kelimelik edat öbeği istendiği için "in spite of" kullanılır.'
        },
        {
          id: 'm6-q10',
          type: 'text',
          targetWordId: 'as_a_result',
          prompt: 'Rainfall remained low for six months; ----, local reservoirs fell to record lows.',
          trCue: 'sonuç olarak [3 kelimelik kalıp]',
          acceptedAnswers: ['as a result'],
          displayAnswer: 'as a result',
          explanation: 'Noktalı virgülden sonra virgülle sonuç cümlesine bağlanan 3 kelimelik ifade "as a result"tır.'
        }
      ]
    }
  );
})();
