(function () {
  window.YDS_DATA = window.YDS_DATA || {};
  window.YDS_DATA.grammarTests = window.YDS_DATA.grammarTests || [];

  window.YDS_DATA.grammarTests.push(
    {
      id: 'grammar-01',
      number: 1,
      kind: 'topic',
      title: 'Modül 01 — Tenses ve Zaman Uyumu (15 Soru)',
      shortTitle: '01: Tenses & Zaman Uyumu',
      subtitle: 'YDS Zaman İpuçları · Since/For · By + Future/Past · Zaman Uyumu Kuralı',
      summary: [
        {
          heading: '1. Simple Present vs. Present Continuous (Genel Doğrular ve Güncel Süreçler)',
          body: 'Bilimsel gerçekler, doğa yasaları ve genel geçer tanımlar daima Simple Present (V1 / V-s) alır. "currently, nowadays, increasingly" gibi güncel eğilim ipuçları Present Continuous (am/is/are + V-ing) gerektirir. Ancak consist of, contain, belong to, know, seem gibi durum fiilleri (stative verbs) asla -ing almaz.',
          examples: [
            'Water absorbs heat more slowly than land surfaces do. (Su, ısıyı kara yüzeylerinden daha yavaş emer.)',
            'Many universities are currently integrating digital tools into their curricula. (Birçok üniversite şu sıralar müfredatına dijital araçları entegre ediyor.)'
          ]
        },
        {
          heading: '2. Present Perfect vs. Past Simple (Since/For ve Kesin Geçmiş)',
          body: 'Geçmişte başlayıp bugüne kadar süren veya etkisi devam eden olaylarda Present Perfect (have/has + V3) kullanılır; since + geçmiş zaman, over the past decade, in recent years, so far başlıca ipuçlarıdır. Since yan cümlesi Past Simple (V2), ana cümle Present Perfect alır. Kesin geçmiş tarihler (in 2003, ago, last century) ise yalnızca Past Simple (V2) ile kullanılır.',
          examples: [
            'Since the city introduced bike lanes in 2019, air pollution has declined noticeably. (Şehir 2019\'da bisiklet yollarını başlattığından beri hava kirliliği belirgin şekilde azaldı.)',
            'Researchers discovered the ancient harbor in 2004. (Araştırmacılar antik limanı 2004\'te keşfetti.)'
          ]
        },
        {
          heading: '3. Past Perfect ve Geçmişte Öncelik–Sonralık (Past Before Past)',
          body: 'Geçmişteki iki eylemden daha önce olanı Past Perfect (had + V3), daha sonra olanı Past Simple (V2) alır. By the time + V2, by + geçmiş yıl (by 1995) ve before/after geçmiş bağlamları en sık ipuçlarıdır. Geçmişte devam eden bir eylem (was/were + V-ing) ani bir olayla kesilirse kesen olay V2 olur.',
          examples: [
            'By the time the rescue team arrived, local volunteers had already evacuated the village. (Kurtarma ekibi vardığında yerel gönüllüler köyü çoktan tahliye etmişti.)',
            'The biologist was observing the reef when an unexpected storm hit the coast. (Biyolog resifi gözlemlerken beklenmedik bir fırtına kıyıyı vurdu.)'
          ]
        },
        {
          heading: '4. Future Perfect (by + gelecek) ve Zaman Uyumu (Tense Harmony)',
          body: '"by + gelecek yıl / by the end of the decade" kalıpları o tarihe kadar tamamlanmış olacak eylemlerde Future Perfect (will have + V3) gerektirir. Zaman bağlaçlarının (when, while, before, after, until, as soon as, once) bulunduğu yan cümleye ASLA will veya would konmaz; gelecek anlamı için Present Simple (V1/V-s) seçilir. Ana fiil geçmişse yan cümleler de geçmiş uyumlu olur.',
          examples: [
            'By 2040, renewable sources will have replaced a major share of coal power. (2040\'a gelindiğinde yenilenebilir kaynaklar kömür enerjisinin büyük kısmının yerini almış olacak.)',
            'Once the new satellite enters orbit next month, engineers will begin calibration. (Yeni uydu gelecek ay yörüngeye girdiğinde mühendisler kalibrasyona başlayacak.)'
          ]
        }
      ],
      traps: [
        {
          title: 'Since + have V3 Tuzağı',
          detail: 'Since kelimesinin hemen içindeki yan cümle V2 (Past Simple) alır; have/has V3 ise daima ana cümlede kullanılır.'
        },
        {
          title: 'Zaman Bağlacı İçinde Will Tuzağı',
          detail: 'when, until, once, as soon as boşluklarında cümle geleceği anlatsa bile şıklardaki will/would elenir, Present Simple seçilir.'
        },
        {
          title: 'Over the last decade vs. In the 1990s',
          detail: 'over/for the last ... bugüne uzandığı için have/has V3 ister; in the 1990s geçmişte kapandığı için V2 ister.'
        },
        {
          title: 'By + Geçmiş vs. By + Gelecek',
          detail: 'By 1995 gibi geçmiş tarihlerde had V3 (Past Perfect), by 2035 gibi gelecek tarihlerde will have V3 (Future Perfect) aranır.'
        }
      ],
      topics: [
        { id: 'Present & General Truths', label: 'Present Simple, Continuous & Genel Doğrular', advice: 'Bilimsel gerçeklerde Simple Present, "increasingly/currently" ipuçlarında Continuous ve stative fiil istisnalarını gözden geçir.' },
        { id: 'Present Perfect & Since/For', label: 'Present Perfect, Since / For & Past Simple Farkı', advice: 'Since + V2 -> have/has V3 kuralını ve kesin geçmiş tarihlerde (in 2003) V2 zorunluluğunu pekiştir.' },
        { id: 'Past Perfect & By + Past', label: 'Past Perfect & Geçmişte Öncelik-Sonralık', advice: 'By the time + V2, before + V2 ve by + geçmiş yıl ipuçlarında daha eski eyleme had V3 ver.' },
        { id: 'Future Perfect & Zaman Uyumu', label: 'Future Perfect & Zaman Uyumu (Tense Harmony)', advice: 'Zaman bağlaçlarında will kullanılmadığını, by + gelecek tarihlerde will have V3 ve ana fiil V2 iken yan cümle uyumunu koru.' }
      ],
      questions: [
        {
          id: 'g1-q1',
          topic: 'Present & General Truths',
          stem: 'Because water has a high specific heat capacity, the oceans ---- solar energy much more slowly than land surfaces do.',
          options: ['absorbed', 'absorb', 'were absorbing', 'had absorbed', 'will have absorbed'],
          answer: 1,
          explanation: 'Okyanusların güneş enerjisini karadan daha yavaş emmesi değişmez bir bilimsel gerçektir; bu nedenle Simple Present ("absorb") seçilir.'
        },
        {
          id: 'g1-q2',
          topic: 'Present & General Truths',
          stem: 'Due to rising housing costs in major cities, young professionals ---- increasingly to smaller satellite towns where remote work is practical.',
          options: ['moved', 'had moved', 'are moving', 'will have moved', 'were moving'],
          answer: 2,
          explanation: '"increasingly" (giderek artan şekilde) günümüzde devam eden güncel bir eğilimi gösterir; Present Continuous ("are moving") gerekir.'
        },
        {
          id: 'g1-q3',
          topic: 'Present & General Truths',
          stem: 'Although the new training program looks complex on paper, it actually ---- of only three practical modules that anyone can follow.',
          options: ['is consisting', 'consisted', 'has been consisting', 'consists', 'will be consisting'],
          answer: 3,
          explanation: '"consist of" (-den oluşmak) bir durum fiilidir (stative verb) ve -ing takısı almaz; genel tanım olduğu için Simple Present ("consists") kullanılır.'
        },
        {
          id: 'g1-q4',
          topic: 'Present Perfect & Since/For',
          stem: 'Since the invention of high-resolution telescopes in the twentieth century, astronomers ---- thousands of planets orbiting distant stars.',
          options: ['discover', 'discovered', 'had discovered', 'have discovered', 'are discovering'],
          answer: 3,
          explanation: '"Since the invention of..." geçmişten bugüne uzanan süreci ifade eder; ana cümlede Present Perfect ("have discovered") gerekir.'
        },
        {
          id: 'g1-q5',
          topic: 'Present Perfect & Since/For',
          stem: 'Over the past two decades, coastal wetlands in the Mediterranean basin ---- severe pressure from rapid tourism development.',
          options: ['have faced', 'face', 'faced', 'had faced', 'will face'],
          answer: 0,
          explanation: '"Over the past two decades" (son yirmi yıldır) geçmişten bugüne süren zaman dilimidir; Present Perfect ("have faced") ister.'
        },
        {
          id: 'g1-q6',
          topic: 'Present Perfect & Since/For',
          stem: 'The World Health Organization ---- its first global framework on tobacco control in 2003 to reduce smoking-related diseases.',
          options: ['has adopted', 'adopts', 'adopted', 'had adopted', 'is adopting'],
          answer: 2,
          explanation: '"in 2003" geçmişte kalmış kesin bir tarih olduğu için Present Perfect kullanılamaz; Past Simple ("adopted") seçilir.'
        },
        {
          id: 'g1-q7',
          topic: 'Present Perfect & Since/For',
          stem: 'Since the municipality ---- strict speed limits in school zones four years ago, pedestrian accidents ---- by nearly forty percent.',
          options: ['introduced / have dropped', 'has introduced / dropped', 'introduces / will drop', 'had introduced / drop', 'was introducing / dropped'],
          answer: 0,
          explanation: 'Since yan cümlesinde "four years ago" nedeniyle Past Simple ("introduced"), ana cümlede bugüne uzanan sonuç için Present Perfect ("have dropped") gelir.'
        },
        {
          id: 'g1-q8',
          topic: 'Past Perfect & By + Past',
          stem: 'By the time the expedition team reached the mountain pass before dawn, heavy snow ---- the only access road.',
          options: ['blocks', 'has blocked', 'will block', 'had already blocked', 'is blocking'],
          answer: 3,
          explanation: 'Ekip geçide vardığında ("reached" - V2), kar yolu daha önceden zaten kapatmıştı (past before past -> Past Perfect: "had already blocked").'
        },
        {
          id: 'g1-q9',
          topic: 'Past Perfect & By + Past',
          stem: 'Before the pharmaceutical company released the clinical report last Tuesday, independent reviewers ---- every dataset twice.',
          options: ['verify', 'have verified', 'will verify', 'are verifying', 'had verified'],
          answer: 4,
          explanation: 'Rapor geçen Salı yayımlanmadan ("released" - V2) önce hakemler verileri iki kez doğrulamıştı -> Past Perfect ("had verified").'
        },
        {
          id: 'g1-q10',
          topic: 'Past Perfect & By + Past',
          stem: 'The marine biologists ---- coral samples near the reef when a sudden underwater current forced them to return to the boat.',
          options: ['collect', 'were collecting', 'have collected', 'will collect', 'had been collected'],
          answer: 1,
          explanation: 'Geçmişte devam eden bir eylem ("were collecting") ani bir olayla ("forced" - V2) kesildiği için Past Continuous kullanılır.'
        },
        {
          id: 'g1-q11',
          topic: 'Past Perfect & By + Past',
          stem: 'By 1995, Dr. Demir ---- at three international research institutes, which later helped her establish her own laboratory in Ankara.',
          options: ['has worked', 'works', 'had worked', 'will have worked', 'is working'],
          answer: 2,
          explanation: '"By 1995" geçmişte belirli bir tarihten önce tamamlanmış deneyimi anlatır -> Past Perfect ("had worked").'
        },
        {
          id: 'g1-q12',
          topic: 'Future Perfect & Zaman Uyumu',
          stem: "According to energy analysts, solar and wind power ---- more than half of the region's electricity demand by 2035.",
          options: ['supplied', 'had supplied', 'were supplying', 'will have supplied', 'have been supplying'],
          answer: 3,
          explanation: '"by 2035" gelecekte bir bitiş noktası verdiği için o tarihe kadar tamamlanmış olacak oran Future Perfect ("will have supplied") ister.'
        },
        {
          id: 'g1-q13',
          topic: 'Future Perfect & Zaman Uyumu',
          stem: 'Once the construction crew ---- the final steel arch next month, engineers will begin testing the bridge under heavy loads.',
          options: ['completes', 'will complete', 'completed', 'had completed', 'would complete'],
          answer: 0,
          explanation: '"Once" zaman bağlacının içinde will veya would kullanılmaz; gelecek anlamı için Simple Present ("completes") seçilir.'
        },
        {
          id: 'g1-q14',
          topic: 'Future Perfect & Zaman Uyumu',
          stem: 'Early economists predicted that automated factories ---- consumer prices significantly as soon as mass production ---- across Europe.',
          options: ['will lower / spreads', 'lowered / has spread', 'would lower / spread', 'have lowered / will spread', 'lower / had spread'],
          answer: 2,
          explanation: 'Ana fiil "predicted" (geçmiş) olduğu için zaman uyumu gereği iki yan cümlede de geçmiş uyumlu yapılar ("would lower / spread") kullanılır.'
        },
        {
          id: 'g1-q15',
          topic: 'Future Perfect & Zaman Uyumu',
          stem: 'Researchers note that if current conservation policies remain effective, several endangered bird species ---- stable population sizes by the end of the decade.',
          options: ['reached', 'had reached', 'were reaching', 'will have reached', 'have been reaching'],
          answer: 3,
          explanation: '"by the end of the decade" gelecekte bir bitiş noktası sunduğu için Future Perfect ("will have reached") gerekir.'
        }
      ]
    },

    {
      id: 'grammar-02',
      number: 2,
      kind: 'topic',
      title: 'Modül 02 — Passive Voice ve Causatives (15 Soru)',
      shortTitle: '02: Passive & Causatives',
      subtitle: 'be + V3 · Modal Passive · Infinitive/Gerund Passive · Ettirgen Yapılar (have/get/make/let)',
      summary: [
        {
          heading: '1. Zamanlara Göre Edilgen Yapı (be + V3)',
          body: 'Özne eylemi yapıyor değil, eylemden etkileniyorsa Passive Voice kullanılır. Fiilden sonra doğrudan nesne olmaması ve "by + fail" ifadesi önemli ipuçlarıdır. Yardımcı be fiili cümlenin zamanına göre çekimlenir (was/were V3, is being V3, has been V3, had been V3, will be V3).',
          examples: [
            'Several medieval coins were uncovered during the excavation last autumn. (Geçen sonbahardaki kazıda birkaç orta çağ sikkesi ortaya çıkarıldı.)',
            'Personal user data has been protected more strictly since 2018. (Kişisel kullanıcı verileri 2018\'den beri daha sıkı korunmaktadır.)'
          ]
        },
        {
          heading: '2. Modal, Infinitive, Gerund ve Reporting Passive',
          body: 'Modallar "modal + be + V3" (geçmişte modal + have been + V3) biçiminde edilgen yapılır. Mastar yapılarda "to be + V3" veya geçmiş zaman farkı varsa "to have been + V3" kullanılır. Edatlardan ve avoid/risk gibi fiillerden sonra pasif gerekiyorsa "being + V3" gelir.',
          examples: [
            'Sensitive patient records must be encrypted before transmission. (Hassas hasta kayıtları aktarımdan önce şifrelenmelidir.)',
            'The temple is widely believed to have been built four thousand years ago. (Tapınağın dört bin yıl önce inşa edildiğine inanılmaktadır.)'
          ]
        },
        {
          heading: '3. Ettirgen Yapı — Cansız Nesne (have / get + something + V3)',
          body: 'Bir işi başkasına yaptırdığımızda veya kontrolümüz dışında bir durum yaşadığımızda have veya get fiillerinden sonra nesne ve hemen ardından V3 (Past Participle) kullanılır.',
          examples: [
            'The institute had its old microscopes calibrated before the semester began. (Enstitü dönem başlamadan önce eski mikroskoplarını kalibre ettirdi.)',
            'Tourists should get their vaccinations updated before traveling. (Turistler seyahatten önce aşılarını güncelletmelidir.)'
          ]
        },
        {
          heading: '4. Ettirgen Yapı — Kişi (make / let / have sb V1 vs. get sb to V1)',
          body: 'Kişiye iş yaptırırken make / let / have yapılarında fiil yalın (V1) gelir; ancak get + kişi yapısında "to V1" zorunludur. Make fiili edilgen (passive) yapıldığında ise "to" geri döner: be made to V1!',
          examples: [
            'The architect had the designers revise the blueprints. (Mimar tasarımcılara planları revize ettirdi.)',
            'Visiting journalists were made to leave their devices at reception. (Ziyaretçi gazetecilere cihazlarını resepsiyonda bıraktırıldı.)'
          ]
        }
      ],
      traps: [
        {
          title: 'Geçişsiz Fiiller Passive Olmaz',
          detail: 'occur, happen, exist, emerge, arrive, remain, consist, belong gibi nesne almayan fiiller asla "was occurred / is happened" biçiminde edilgen yapılmaz.'
        },
        {
          title: 'has developed vs. has been developed',
          detail: 'İki şık da Present Perfect görünür; öznenin işi yapan mı yoksa yapılan ürün mü olduğunu mutlaka kontrol et.'
        },
        {
          title: 'get sb to V1 vs. have sb V1',
          detail: 'Kişi geldiğinde have/make/let yalın V1 isterken get mutlaka "to V1" ister. Nesne geldiğinde ise hepsi V3 alır.'
        },
        {
          title: 'be made to V1 Tuzağı',
          detail: 'make active cümlede "to" almaz (made them wait), ama passive olduğunda mutlaka "were made to wait" olur.'
        }
      ],
      topics: [
        { id: 'Tense Passive', label: 'Zamanlara Göre Edilgen Yapı (be + V3)', advice: 'Özne-fiil ilişkisini, nesne eksikliğini ve zaman ipuçlarını (last month, since, at this moment, before) birlikte kontrol et.' },
        { id: 'Modal & Special Passive', label: 'Modal, Gerund, Infinitive & Reporting Passive', advice: 'modal + be + V3, edat + being V3, fail + to be V3 ve is believed + to have been V3 yapılarını çalış.' },
        { id: 'Causatives (Thing)', label: 'Ettirgen Yapı — Nesne + V3 (have/get sth done)', advice: 'have/get + cansız nesne + V3 söz dizimine dikkat et.' },
        { id: 'Causatives (Person)', label: 'Ettirgen Yapı — Kişi (make/let/have/get)', advice: 'have/let + kişi + V1 ile get + kişi + to V1 ve passive be made + to V1 kurallarını ayır.' }
      ],
      questions: [
        {
          id: 'g2-q1',
          topic: 'Tense Passive',
          stem: 'A major earthquake relief fund ---- by international donors within forty-eight hours of the disaster last month.',
          options: ['establishes', 'was established', 'has established', 'had establishing', 'established'],
          answer: 1,
          explanation: 'Fon kendi kendini kuramaz (edilgen); "by international donors" ve "last month" ipuçları Past Simple Passive ("was established") gerektirir.'
        },
        {
          id: 'g2-q2',
          topic: 'Tense Passive',
          stem: 'Since the new privacy regulation came into effect, personal user data ---- much more strictly across European platforms.',
          options: ['protects', 'protected', 'is protecting', 'has been protected', 'had protected'],
          answer: 3,
          explanation: '"Since + V2" kuralı ana cümlede Present Perfect ister; "personal user data" korunan nesne olduğu için "has been protected" seçilir.'
        },
        {
          id: 'g2-q3',
          topic: 'Tense Passive',
          stem: 'At this very moment, the historic wooden bridge ---- by structural engineers to ensure pedestrian safety.',
          options: ['is being inspected', 'inspects', 'is inspecting', 'has inspected', 'was inspecting'],
          answer: 0,
          explanation: '"At this very moment" şu anda süren eylem bildirir; köprü denetlendiği için Present Continuous Passive ("is being inspected") kullanılır.'
        },
        {
          id: 'g2-q4',
          topic: 'Tense Passive',
          stem: 'Before the museum reopened its eastern wing in 2022, over three hundred fragile artifacts ---- by conservation specialists.',
          options: ['have restored', 'were restoring', 'had been restored', 'restore', 'are restored'],
          answer: 2,
          explanation: 'Müze 2022\'de açılmadan ("reopened" - V2) önce eserler restore edilmişti -> Past Perfect Passive ("had been restored").'
        },
        {
          id: 'g2-q5',
          topic: 'Modal & Special Passive',
          stem: 'Industrial chemical waste must ---- carefully so that underground water reserves do not become contaminated.',
          options: ['dispose', 'be disposed of', 'have disposed', 'disposing of', 'to be disposed'],
          answer: 1,
          explanation: 'Atıklar bertaraf edilir; "must" modalı "be + V3" ile pasif yapılır ve "dispose of" edatını korur ("be disposed of").'
        },
        {
          id: 'g2-q6',
          topic: 'Modal & Special Passive',
          stem: 'Many laboratory accidents occur because safety guidelines fail ---- consistently during busy shifts.',
          options: ['to follow', 'following', 'to be followed', 'follow', 'been followed'],
          answer: 2,
          explanation: '"fail" fiili "to V1" alır; güvenlik kuralları takip edilmediği için pasif mastar ("to be followed") gerekir.'
        },
        {
          id: 'g2-q7',
          topic: 'Modal & Special Passive',
          stem: 'Without ---- adequate funding, even the most promising medical research projects often stall before clinical trials begin.',
          options: ['granting', 'granted', 'to grant', 'being granted', 'having grant'],
          answer: 3,
          explanation: '"Without" edatından sonra Gerund (V-ing) gelir; projelere fon sağlandığı için pasif gerund ("being granted") seçilir.'
        },
        {
          id: 'g2-q8',
          topic: 'Modal & Special Passive',
          stem: 'The ancient temple complex is widely believed ---- as an astronomical observatory nearly four thousand years ago.',
          options: ['to build', 'to have been built', 'building', 'having built', 'to be building'],
          answer: 1,
          explanation: 'Ana yüklem şimdiki zaman ("is believed"), inşa eylemi ise geçmişte ("four thousand years ago") ve edilgen olduğu için "to have been built" gelir.'
        },
        {
          id: 'g2-q9',
          topic: 'Causatives (Thing)',
          stem: "Because the laboratory's air filtration system was outdated, the university decided to ---- immediately before winter.",
          options: ['have replaced it', 'have it replaced', 'get it replace', 'have it replacing', 'got replaced it'],
          answer: 1,
          explanation: '"have + nesne (it) + V3 (replaced)" ettirgen yapı kalıbıdır: "onu değiştirtmek".'
        },
        {
          id: 'g2-q10',
          topic: 'Causatives (Thing)',
          stem: 'Tourists traveling to high-risk tropical regions are advised to get their vaccinations ---- at least three weeks prior to departure.',
          options: ['update', 'updating', 'updated', 'to update', 'been updated'],
          answer: 2,
          explanation: '"get + nesne (their vaccinations) + V3 (updated)" aşılarını güncellemiş/yaptırmış olmak anlamına gelir.'
        },
        {
          id: 'g2-q11',
          topic: 'Causatives (Thing)',
          stem: 'While moving delicate equipment to the new campus, the physics department unfortunately had two glass sensors ----.',
          options: ['break', 'broke', 'breaking', 'to break', 'broken'],
          answer: 4,
          explanation: '"have + nesne + V3" bazen istenmeyen kaza anlatır: "had two glass sensors broken" (iki cam sensörü kırıldı).'
        },
        {
          id: 'g2-q12',
          topic: 'Causatives (Person)',
          stem: 'The lead architect had the junior designers ---- the facade blueprints three times until all safety margins were met.',
          options: ['revise', 'to revise', 'revised', 'revising', 'to revising'],
          answer: 0,
          explanation: '"have + kişi (the junior designers) + V1" yapısında fiil yalın ("revise") gelir, to almaz.'
        },
        {
          id: 'g2-q13',
          topic: 'Causatives (Person)',
          stem: 'After hours of negotiation, the project coordinator finally got the local contractor ---- extra noise barriers around the school.',
          options: ['install', 'installing', 'installed', 'to install', 'to installing'],
          answer: 3,
          explanation: '"get + kişi (the local contractor) + to V1" kalıbında "to" zorunludur ("to install").'
        },
        {
          id: 'g2-q14',
          topic: 'Causatives (Person)',
          stem: 'During the strict security audit, all visiting journalists were made ---- their electronic devices at the main reception desk.',
          options: ['leave', 'leaving', 'left', 'to leave', 'to leaving'],
          answer: 3,
          explanation: '"make" fiili edilgen yapıda ("were made") kullanıldığında kendisinden sonra mutlaka "to V1" ("to leave") alır.'
        },
        {
          id: 'g2-q15',
          topic: 'Causatives (Person)',
          stem: 'Modern data-protection rules do not let private companies ---- biometric profiles without explicit customer consent.',
          options: ['to collect', 'collecting', 'collected', 'to be collected', 'collect'],
          answer: 4,
          explanation: '"let + kişi/kurum + V1" yapısında fiil daima yalın ("collect") kullanılır.'
        }
      ]
    },

    {
      id: 'grammar-03',
      number: 3,
      kind: 'topic',
      title: 'Modül 03 — Modals ve Perfect Modals (15 Soru)',
      shortTitle: '03: Modals & Perfect Modals',
      subtitle: 'Zorunluluk & Yasak · Olasılık · Geçmiş Çıkarım & Pişmanlık (modal + have + V3) · Used to vs Be Used to',
      summary: [
        {
          heading: '1. Zorunluluk, Gereksizlik ve Yasaklama',
          body: 'must ve have to zorunluluk bildirir; ancak olumsuzda must not (yasak!) ile don\'t have to / needn\'t (gerek yok) anlamları tamamen farklıdır. Geçmişte gereksiz yere yapılan işler için needn\'t have V3, yapılmayan gereksiz işler için didn\'t need to V1 kullanılır.',
          examples: [
            'Passengers must not carry flammable liquids inside cabin luggage. (Yolcular kabin bagajında yanıcı sıvı taşımamalıdır — yasak.)',
            'You needn\'t have printed all fifty pages; the committee only checks the digital file. (Elli sayfayı boşuna bastırmışsın; komite sadece dijital dosyaya bakıyor.)'
          ]
        },
        {
          heading: '2. Olasılık ve Mantıksal Çıkarım (Present vs. Past Deduction)',
          body: 'Şu anki çıkarımda must V1 (kesin öyle olmalı), can\'t V1 (olamaz) ve may/might/could V1 (olabilir) kullanılır. Geçmiş olaylar hakkındaki çıkarımda ise yapı "modal + have + V3" olur: must have V3 (kesin yapmış olmalı), can\'t/couldn\'t have V3 (yapmış olamaz), may/might/could have V3 (yapmış olabilir).',
          examples: [
            'The lab is locked and dark; everyone must have gone home. (Laboratuvar kilitli ve karanlık; herkes eve gitmiş olmalı.)',
            'He can\'t have written that complex report alone. (Bu karmaşık raporu tek başına yazmış olamaz.)'
          ]
        },
        {
          heading: '3. Geçmiş Eleştiri, Pişmanlık ve Gerçekleşmemiş Yetenek',
          body: 'should have V3 / ought to have V3 geçmişte yapılması gerektiği halde yapılmayan bir işi eleştirir; shouldn\'t have V3 yapılmaması gereken bir hatayı vurgular. could have V3 ise geçmişte imkânı olduğu halde yapılmayan veya kıl payı kaçan eylemi anlatır.',
          examples: [
            'Engineers should have inspected the drainage pipes before the autumn rains. (Mühendisler sonbahar yağmurlarından önce drenaj borularını kontrol etmeliydi.)',
            'We could have caught the train if we had walked faster. (Daha hızlı yürüseydik treni yakalayabilirdik.)'
          ]
        },
        {
          heading: '4. Used to vs. Be/Get Used to ve Tercih Kalıpları',
          body: 'used to + V1 geçmişteki eski alışkanlıkları ifade eder. be/get used to + V-ing / isim ise "bir şeye alışkın olmak / alışmak" demektir; burada "to" edat olduğu için V-ing alır! would rather + V1 (+ than + V1) tercih, had better + V1 güçlü uyarı bildirir.',
          examples: [
            'People used to rely on paper maps, whereas drivers today are used to following GPS apps. (İnsanlar eskiden kâğıt haritalara güvenirlerdi; oysa bugün sürücüler GPS takip etmeye alışkındır.)',
            'The committee would rather test the existing prototype than build a new one. (Komite yeni bir tane yapmaktansa mevcut prototipi test etmeyi tercih eder.)'
          ]
        }
      ],
      traps: [
        {
          title: 'must not vs. don\'t have to',
          detail: '"prohibited / forbidden" (yasak) ipucunda must not; "zaten ücretsiz / gerek yok" ipucunda don\'t have to / needn\'t seçilir.'
        },
        {
          title: 'mustn\'t have V3 Yoktur!',
          detail: 'Geçmişe dair "olamaz / yapmış olamaz" çıkarımında mustn\'t have V3 kullanılmaz; mutlaka can\'t have V3 veya couldn\'t have V3 seçilir.'
        },
        {
          title: 'must have V3 vs. should have V3',
          detail: 'Kanıta bakıp mantıksal tahmin yapıyorsan must have V3; "yapmalıydı ama yapmadı" eleştirisi yapıyorsan should have V3 gerekir.'
        },
        {
          title: 'be/get used to + V-ing Tuzağı',
          detail: 'used to önünde am/is/are/get varsa ardından yalın fiil değil mutlaka V-ing veya isim gelir.'
        }
      ],
      topics: [
        { id: 'Obligation & Prohibition', label: 'Zorunluluk, Gereksizlik ve Yasaklama', advice: 'mustn\'t (yasak) ile don\'t have to (gerek yok) ve gereksiz yapılmış geçmiş iş için needn\'t have V3 kalıbını ayırt et.' },
        { id: 'Deduction & Possibility', label: 'Olasılık ve Mantıksal Çıkarım (Present vs Past)', advice: 'Delile dayalı geçmiş çıkarımda must have V3, imkânsızlıkta can\'t have V3, belirsiz olasılıkta might kullan.' },
        { id: 'Criticism & Regret', label: 'Geçmiş Eleştiri, Pişmanlık & Gerçekleşmemiş Yetenek', advice: 'should(n\'t) have V3 (hata/eleştiri) ve could have V3 (yapabilirdi ama yapmadı) farkına odaklan.' },
        { id: 'Used to & Semi-Modals', label: 'Used to vs Be/Get Used to & Tercih Kalıpları', advice: 'used to + V1 ile be/get used to + V-ing ayrımını ve would rather ... than ... yapısını unutma.' }
      ],
      questions: [
        {
          id: 'g3-q1',
          topic: 'Obligation & Prohibition',
          stem: 'Visitors ---- touch the fragile Renaissance paintings inside the gallery; security sensors trigger an alarm immediately.',
          options: ["don't have to", "needn't", 'might not', 'must not', 'used to'],
          answer: 3,
          explanation: '"Alarm hemen çalar" uyarısı kesin bir yasaklama bildirir; yasak için "must not" kullanılır.'
        },
        {
          id: 'g3-q2',
          topic: 'Obligation & Prohibition',
          stem: 'Since all conference materials are already uploaded to the mobile app, participants ---- bring printed handouts to the workshop.',
          options: ["mustn't", "don't have to", "can't", "shouldn't have", "wouldn't"],
          answer: 1,
          explanation: 'Materyaller zaten uygulamada mevcut olduğundan basılı kopya getirmeye gerek yoktur -> "don\'t have to".'
        },
        {
          id: 'g3-q3',
          topic: 'Obligation & Prohibition',
          stem: 'You ---- such an expensive dictionary yesterday; the university library already provides free digital access to every student.',
          options: ['must have bought', "couldn't buy", "needn't have bought", 'may have bought', 'had better buy'],
          answer: 2,
          explanation: 'Kütüphane zaten ücretsiz erişim sunduğu için dün o pahalı sözlüğü gereksiz yere almışsın -> "needn\'t have bought".'
        },
        {
          id: 'g3-q4',
          topic: 'Obligation & Prohibition',
          stem: 'In many countries, medical graduates ---- complete a practical residency period before they are licensed to practice independently.',
          options: ['have to', 'could have', 'might not', 'would rather', "can't have"],
          answer: 0,
          explanation: 'Bağımsız hekimlik ruhsatı öncesindeki yasal/mesleki zorunluluk "have to" ile ifade edilir.'
        },
        {
          id: 'g3-q5',
          topic: 'Deduction & Possibility',
          stem: "The archaeologist's notebook is covered in red dust and still smells of pine smoke; he ---- inside the ancient cave all morning.",
          options: ['should work', "can't work", 'must have been working', "needn't have worked", 'would rather work'],
          answer: 2,
          explanation: 'Toz ve duman kokusu gibi somut kanıtlara dayanan geçmiş çıkarım: tüm sabah mağarada çalışıyor olmalı -> "must have been working".'
        },
        {
          id: 'g3-q6',
          topic: 'Deduction & Possibility',
          stem: 'No footprints were found near the locked vault and the motion cameras recorded nothing; the missing document ---- stolen from outside.',
          options: ['must have been', 'should have been', 'used to be', "can't have been", 'had better be'],
          answer: 3,
          explanation: 'Ne ayak izi ne kamera kaydı var; yani belgenin dışarıdan çalınmış olması imkânsız -> "can\'t have been (stolen)".'
        },
        {
          id: 'g3-q7',
          topic: 'Deduction & Possibility',
          stem: 'Researchers are still debating the cause of the sudden amphibian decline; climate warming ---- one of several contributing factors, though proof remains incomplete.',
          options: ['must have', 'might be', "can't be", 'should have been', 'had to be'],
          answer: 1,
          explanation: '"Kanıt hâlâ eksik" (proof remains incomplete) ifadesi kesinlik değil zayıf/orta olasılık ister -> "might be".'
        },
        {
          id: 'g3-q8',
          topic: 'Deduction & Possibility',
          stem: 'Look at how fluently Dr. Aksoy answers every technical question without checking notes—she ---- for this panel for weeks.',
          options: ['must have prepared', "couldn't prepare", "shouldn't have prepared", "didn't need to prepare", 'might not prepare'],
          answer: 0,
          explanation: 'Notlara bakmadan akıcı biçimde yanıtlaması, haftalardır hazırlanmış olduğuna dair güçlü geçmiş çıkarımıdır -> "must have prepared".'
        },
        {
          id: 'g3-q9',
          topic: 'Criticism & Regret',
          stem: 'The software firm ---- a thorough backup before launching the server update; neglecting that step caused hours of data loss.',
          options: ["can't have made", "needn't have made", 'may not make', 'should have made', 'is used to making'],
          answer: 3,
          explanation: 'İhmal yüzünden veri kaybı yaşandığı için geçmişe dönük eleştiri: "yedek almalıydı (ama almadı)" -> "should have made".'
        },
        {
          id: 'g3-q10',
          topic: 'Criticism & Regret',
          stem: 'With a slightly larger research grant last year, our team ---- the coastal sampling across two additional islands as well.',
          options: ['must complete', 'could have completed', "shouldn't have completed", 'has to complete', 'used to complete'],
          answer: 1,
          explanation: 'Geçen yıl daha büyük bütçe olsaydı örneklemi tamamlayabilirdik (gerçekleşmemiş geçmiş potansiyel) -> "could have completed".'
        },
        {
          id: 'g3-q11',
          topic: 'Criticism & Regret',
          stem: 'Local authorities ---- those wetlands to private developers ten years ago, because the region now faces severe seasonal flooding.',
          options: ['must have sold', 'could sell', "shouldn't have sold", 'are used to selling', "don't have to sell"],
          answer: 2,
          explanation: 'Bugün sel yaşanması geçmişteki kararın yanlış olduğunu gösterir: "sulak alanları satmamalıydılar" -> "shouldn\'t have sold".'
        },
        {
          id: 'g3-q12',
          topic: 'Criticism & Regret',
          stem: "We ---- the train if we hadn't stopped for coffee on the way, as it pulled out of the station just twenty seconds before we arrived.",
          options: ['could have caught', 'must catch', "shouldn't catch", "needn't have caught", 'used to catch'],
          answer: 0,
          explanation: 'Yirmi saniye ile kaçırılan tren için geçmişte gerçekleşmemiş olasılık: "yakalayabilirdik" -> "could have caught".'
        },
        {
          id: 'g3-q13',
          topic: 'Used to & Semi-Modals',
          stem: 'Field biologists stationed in the Arctic quickly get used to ---- in freezing winds for hours while tracking polar wildlife.',
          options: ['work', 'worked', 'working', 'have worked', 'be worked'],
          answer: 2,
          explanation: '"get used to" kalıbındaki "to" edat olduğundan ardından mutlaka Gerund ("working") gelir.'
        },
        {
          id: 'g3-q14',
          topic: 'Used to & Semi-Modals',
          stem: 'Decades ago, rural clinics ---- rely heavily on handwritten paper charts, whereas today almost every file is synchronized digitally.',
          options: ['are used to', 'used to', 'got used to', 'must have', 'had better'],
          answer: 1,
          explanation: '"Decades ago" ve hemen ardındaki yalın "rely" fiili geçmişteki eski alışkanlığı anlatan "used to" kalıbını gerektirir.'
        },
        {
          id: 'g3-q15',
          topic: 'Used to & Semi-Modals',
          stem: 'Given the tight deadline and limited budget, the engineering committee ---- test the existing prototype than design a new model from scratch.',
          options: ['had better to', 'is used to', 'must have', 'would rather', 'ought to'],
          answer: 3,
          explanation: 'Cümle devamındaki "than design" karşılaştırma yapısı, "would rather + V1 + than + V1" kalıbının açık ipucudur.'
        }
      ]
    },

    {
      id: 'grammar-04',
      number: 4,
      kind: 'topic',
      title: 'Modül 04 — Bağlaçlar 1: Zıtlık ve Sebep-Sonuç (15 Soru)',
      shortTitle: '04: Zıtlık & Sebep-Sonuç',
      subtitle: 'Cümle Alan vs İsim Öbeği Alan Ayrımı · Transition Zarfları · YDS En Yüksek Puan Alanı',
      summary: [
        {
          heading: '1. Altın Kural: Tam Cümle mi, İsim Öbeği mi?',
          body: 'Bağlaç sorularında ilk adım boşluktan hemen sonrasını incelemektir. Özne + çekimli fiil varsa (tam cümle) although, even though, because, since, whereas seçilir. Sadece isim öbeği veya V-ing varsa (çekimli fiil yoksa) despite, in spite of, due to, owing to, because of gibi edat yapıları seçilir.',
          examples: [
            'Although the soil was dry, the saplings survived. (Toprak kuru olmasına rağmen fidanlar hayatta kaldı — was çekimli fiil!)',
            'Despite the dry soil, the saplings survived. (Kuru toprağa rağmen fidanlar hayatta kaldı — çekimli fiil yok!)'
          ]
        },
        {
          heading: '2. Zıtlık Bağlaçları (Beklenmedik Sonuç vs. Doğrudan Kıyaslama)',
          body: 'although / even though / though beklenmedik sonuç bildirir. despite / in spite of isim öbeği alır; ancak "the fact that" eklenirse despite the fact that + tam cümle şeklinde kullanılabilir. whereas ve while ise iki farklı grup, dönem veya bölgeyi doğrudan kıyaslar.',
          examples: [
            'Northern provinces receive heavy snow, whereas southern valleys stay mild. (Kuzey illeri yoğun kar alırken güney vadileri ılıman kalır.)',
            'Ridership grew despite the fact that ticket prices rose slightly. (Bilet fiyatlarının biraz artmasına rağmen yolcu sayısı arttı.)'
          ]
        },
        {
          heading: '3. Sebep ve Sonuç Bağlaçları',
          body: 'Tam cümle alan sebep bağlaçları because, since, as, now that (mademki/artık) iken; isim öbeği alanlar because of, due to, owing to, on account of ve olumlu sebeplerde sık kullanılan thanks to (... sayesinde) kalıplarıdır.',
          examples: [
            'Due to prolonged drought, grain exports fell sharply. (Uzayan kuraklık nedeniyle tahıl ihracatı keskin düştü.)',
            'Now that solar panels are affordable, rural clinics use them widely. (Güneş panelleri artık uygun fiyatlı olduğuna göre kırsal klinikler onları yaygın kullanıyor.)'
          ]
        },
        {
          heading: '4. Geçiş Zarfları (Transitions: However vs. Therefore)',
          body: 'however, nevertheless, nonetheless, on the other hand (zıtlık) ve therefore, thus, hence, consequently, as a result (sonuç) iki ayrı tam cümleyi nokta veya noktalı virgül üzerinden bağlar ve çoğunlukla virgülle takip edilir.',
          examples: [
            'Electric buses require high initial investment; however, they cut fuel costs dramatically. (Elektrikli otobüsler yüksek ilk yatırım gerektirir; ancak yakıt giderlerini çarpıcı biçimde azaltır.)',
            'Groundwater reserves were depleted; consequently, farmers switched to drip irrigation. (Yeraltı suları tükendi; sonuç olarak çiftçiler damla sulamaya geçti.)'
          ]
        }
      ],
      traps: [
        {
          title: 'Despite of Tuzağı',
          detail: 'İngilizcede "despite of" diye bir kalıp YOKTUR! Ya tek başına "despite" ya da "in spite of" kullanılır.'
        },
        {
          title: 'Although ... but ... Hatası',
          detail: 'Although ile but aynı cümle içinde birlikte asla kullanılmaz; ikisinden biri yeterlidir.'
        },
        {
          title: 'V3 Kısaltmayı Çekimli Fiil Sanma Tuzağı',
          detail: '"Despite strict laws introduced in 1990..." cümlesinde "introduced" pasif kısaltmadır, çekimli fiil değildir; boşluktan sonraki öbek hâlâ isim öbeğidir!'
        },
        {
          title: 'Because + İsim Öbeği Hatası',
          detail: 'Boşluktan sonra sadece sıfat+isim öbeği ("the severe storm") varsa because değil, because of / due to / owing to seçilir.'
        }
      ],
      topics: [
        { id: 'Contrast Clauses', label: 'Cümle Alan Zıtlık Bağlaçları (Although, Whereas, While)', advice: 'Beklenmedik sonuç (although/even though) ile iki tarafı kıyaslama (whereas/while) farkını kontrol et.' },
        { id: 'Contrast Prepositions', label: 'İsim Öbeği Alan Zıtlık Edatları (Despite, In spite of)', advice: 'Çekimli fiil yoksa Despite/In spite of seç; "the fact that" ile tam cümle alabildiğini unutma.' },
        { id: 'Cause & Effect', label: 'Sebep ve Sonuç Bağlaçları (Because vs Due to / Owing to)', advice: 'Because/Since/Now that + cümle ile Due to/Owing to/Thanks to + isim öbeği ayrımını otomatikleştir.' },
        { id: 'Transitions', label: 'Geçiş Zarfları (However, Therefore, Consequently)', advice: 'Noktalı virgül sonrası zıtlık (however/nevertheless) ve sonuç (therefore/consequently) yönünü cümle anlamından çıkar.' }
      ],
      questions: [
        {
          id: 'g4-q1',
          topic: 'Contrast Clauses',
          stem: '---- early astronomers lacked modern optical instruments, they calculated the length of the solar year with remarkable accuracy.',
          options: ['Because', 'Although', 'Despite', 'Therefore', 'Due to'],
          answer: 1,
          explanation: 'Modern aletlerden yoksun olmalarına (olumsuz) karşın yılı şaşırtıcı doğrulukla hesaplamaları (olumlu) beklenmedik zıtlıktır ve tam cümle olduğu için "Although" seçilir.'
        },
        {
          id: 'g4-q2',
          topic: 'Contrast Clauses',
          stem: 'Renewable energy accounts for nearly eighty percent of electricity in Norway, ---- coal and gas still dominate energy grids in many neighboring countries.',
          options: ['whereas', 'because', 'unless', 'in spite of', 'as a result'],
          answer: 0,
          explanation: 'Norveç (%80 yenilenebilir) ile komşu ülkeler (kömür ve gaz) arasında iki yönlü doğrudan karşılaştırma yapıldığı için "whereas" kullanılır.'
        },
        {
          id: 'g4-q3',
          topic: 'Contrast Clauses',
          stem: '---- the new blood test detects biomarkers hours earlier than traditional scans, hospitals still verify positive cases with imaging.',
          options: ['Owing to', 'Despite', 'Even though', 'Consequently', 'Because of'],
          answer: 2,
          explanation: 'Tam cümle ("the new blood test detects...") ve "daha erken tespit etmesine rağmen hâlâ doğruluyor" zıtlığı için "Even though" seçilir.'
        },
        {
          id: 'g4-q4',
          topic: 'Contrast Clauses',
          stem: 'Urban parks lower air temperatures and filter fine dust, ---- densely paved neighborhoods trap heat well into the night.',
          options: ['since', 'due to', 'therefore', 'while', 'regardless of'],
          answer: 3,
          explanation: 'Şehir parkları havayı serinletirken yoğun asfaltlı mahallelerin ısıyı hapsetmesi karşılaştırıldığı için "while" kullanılır.'
        },
        {
          id: 'g4-q5',
          topic: 'Contrast Prepositions',
          stem: '---- strict conservation laws introduced in the 1990s, illegal logging continues to threaten several tropical forest corridors.',
          options: ['Although', 'Even though', 'Despite', 'Because', 'Whereas'],
          answer: 2,
          explanation: '"strict conservation laws introduced in the 1990s" içinde çekimli ana fiil olmayan bir isim öbeğidir ("introduced" kısaltmadır). Zıtlık edatı "Despite" gelir.'
        },
        {
          id: 'g4-q6',
          topic: 'Contrast Prepositions',
          stem: 'The alpine research station remained operational throughout January ---- sub-zero blizzards and limited supply flights.',
          options: ['in spite of', 'although', 'since', 'however', 'as though'],
          answer: 0,
          explanation: '"sub-zero blizzards and limited supply flights" isim öbeğidir; fırtınalara rağmen açık kalma zıtlığı "in spite of" gerektirir.'
        },
        {
          id: 'g4-q7',
          topic: 'Contrast Prepositions',
          stem: 'Public transit ridership grew steadily last year ---- the fact that ticket prices were adjusted slightly for inflation.',
          options: ['because of', 'despite', 'whereas', 'therefore', 'owing to'],
          answer: 1,
          explanation: '"despite the fact that + tam cümle" kalıbı bilet zamlarına rağmen yolcu artışını anlatır.'
        },
        {
          id: 'g4-q8',
          topic: 'Cause & Effect',
          stem: 'Several regional airlines canceled evening flights yesterday ---- dense fog along the coastline reduced visibility below safety minimums.',
          options: ['due to', 'despite', 'because', 'however', 'in spite of'],
          answer: 2,
          explanation: 'Boşluktan sonra "dense fog ... reduced" tam cümlesi geldiği ve uçuşların iptal edilme sebebini açıkladığı için "because" seçilir.'
        },
        {
          id: 'g4-q9',
          topic: 'Cause & Effect',
          stem: 'Hundreds of historic bridges suffered structural wear ---- decades of heavy truck traffic and seasonal river flooding.',
          options: ['although', 'since', 'while', 'owing to', 'nevertheless'],
          answer: 3,
          explanation: '"decades of heavy truck traffic and seasonal river flooding" isim öbeği olduğundan sebep edatı "owing to" (-den dolayı) gerekir.'
        },
        {
          id: 'g4-q10',
          topic: 'Cause & Effect',
          stem: '---- portable water filters have become widely affordable, rural clinics can now prevent many waterborne infections before outbreaks begin.',
          options: ['Despite', 'Due to', 'Now that', 'Whereas', 'In spite of'],
          answer: 2,
          explanation: '"Artık su filtreleri uygun fiyatlı hale geldiğine göre..." anlamıyla güncel yeni durumu sebep yapan "Now that + tam cümle" seçilir.'
        },
        {
          id: 'g4-q11',
          topic: 'Cause & Effect',
          stem: '---- coordinated international vaccination campaigns, smallpox was officially declared eradicated in 1980.',
          options: ['Thanks to', 'Although', 'Because', 'Even though', 'Whereas'],
          answer: 0,
          explanation: 'Olumlu bir başarının ardındaki sebep isim öbeğiyle verildiğinde "Thanks to" (... sayesinde) tercih edilir.'
        },
        {
          id: 'g4-q12',
          topic: 'Transitions',
          stem: 'The prototype battery charges in less than ten minutes; ----, its manufacturing cost remains too high for budget smartphones.',
          options: ['therefore', 'consequently', 'moreover', 'however', 'as a result'],
          answer: 3,
          explanation: 'Hızlı şarj olma (olumlu) ile yüksek maliyet (olumsuz) arasında noktalı virgül sonrası zıtlık geçişi "however" ister.'
        },
        {
          id: 'g4-q13',
          topic: 'Transitions',
          stem: 'Fresh groundwater reserves were depleted faster than rainfall could replenish them; ----, farmers had to switch to drip irrigation.',
          options: ['however', 'nevertheless', 'consequently', 'on the other hand', 'even so'],
          answer: 2,
          explanation: 'Suların tükenmesi (sebep) ve çiftçilerin damla sulamaya geçmesi (sonuç) arasında "consequently" (sonuç olarak) kullanılır.'
        },
        {
          id: 'g4-q14',
          topic: 'Transitions',
          stem: 'Reading academic articles daily builds passive recognition of formal vocabulary; ----, active speaking practice is still necessary to achieve oral fluency.',
          options: ['thus', 'therefore', 'hence', 'nevertheless', 'accordingly'],
          answer: 3,
          explanation: 'Okuma kelime tanımayı geliştirse de akıcı konuşma için aktif pratik hâlâ şarttır -> zıtlık geçiş zarfı "nevertheless" (buna rağmen).'
        },
        {
          id: 'g4-q15',
          topic: 'Transitions',
          stem: 'The coastal highway suffered severe landslide damage overnight; ----, freight trucks were redirected onto the mountain bypass for three days.',
          options: ['however', 'therefore', 'nonetheless', 'on the contrary', 'despite'],
          answer: 1,
          explanation: 'Heyelan hasarı (sebep) nedeniyle kamyonların çevre yoluna yönlendirilmesi (sonuç) "therefore" (bu nedenle) ister.'
        }
      ]
    },

    {
      id: 'grammar-05',
      number: 5,
      kind: 'topic',
      title: 'Modül 05 — Relative Clauses ve Kısaltmalar (15 Soru)',
      shortTitle: '05: Relative Clauses & Reduction',
      subtitle: 'who/which/that/whose/where/when · Preposition + which · V-ing / V3 / to-V1 Kısaltmaları',
      summary: [
        {
          heading: '1. Temel İlgi Zamirleri (who, which, that, whose)',
          body: 'who insanları, which nesne ve kavramları, that ise virgülsüz tanımlayıcı cümlelerde her ikisini de niteler. İki virgül arasında veya virgülden sonra (non-defining) ASLA "that" kullanılmaz. whose hem insanlar hem kurum/nesneler için sahiplik bildirir ve ardından hemen artikelsiz isim alır.',
          examples: [
            'We interviewed a biologist whose research focuses on coral reefs. (Araştırması mercan resiflerine odaklanan bir biyologla görüştük.)',
            'The Baltic Sea, which is relatively shallow, warms quickly in summer. (Görece sığ olan Baltık Denizi yazın hızla ısınır.)'
          ]
        },
        {
          heading: '2. Where, When ve Preposition + which / whom',
          body: 'Yer isminden sonra öznesi ve nesnesi eksiksiz bir tam cümle varsa where (= in/at/on which), boşluktan sonra özne veya nesne eksikse which/that kullanılır. Edat doğrudan ilgi zamirinin önüne çekildiğinde edattan hemen sonra ASLA "that" veya "who" gelmez; sadece which veya whom kullanılır.',
          examples: [
            'The valley where the station was established experiences strong winds. (Cümle tam -> where)',
            'The precision with which the robot performs surgery has lowered complications. (Edat + which -> with which)'
          ]
        },
        {
          heading: '3. Sıfat Cümleciği Kısaltmaları (V-ing vs. V3)',
          body: 'İlgi zamiri ve yardımcı fiil atılarak kısaltma yapılır. Nitelenen isim eylemi kendi yapıyorsa (active) V-ing; eylemden etkileniyorsa (passive) V3 kullanılır. Böylece cümledeki tek ana fiille çakışma önlenir.',
          examples: [
            'Policies focusing solely on short-term gains often overlook environmental costs. (= that focus -> etken: V-ing)',
            'Microplastics released into coastal waters are entering the food chain. (= which are released -> edilgen: V3)'
          ]
        },
        {
          heading: '4. to-V1 / to be V3 Kısaltmaları ve Miktar Kalıpları (most of which)',
          body: 'Nitelenen ismin önünde the first, the second, the last, the only veya superlative (the lightest, the best) varsa kısaltma etken anlamda "to V1", edilgen anlamda "to be V3" olur. Virgül sonrasında many of which, most of whom gibi yapılar iki cümleyi bağlar (many of them bağlaçsız kullanılamaz).',
          examples: [
            'Marie Curie was the first scientist to win two Nobel Prizes in two fields. (the first + isim -> to win)',
            'The archive houses ten thousand letters, many of which offer rare insights. (virgül sonrası bağlaçlı miktar -> many of which)'
          ]
        }
      ],
      traps: [
        {
          title: 'where vs. which Tuzağı',
          detail: 'Önünde "district, city, lab" görünce hemen where seçme! Arkasında "preserve traditional architecture" gibi öznesi eksik bir fiil varsa cevap which\'tir.'
        },
        {
          title: 'Edat + that / who Yasağı',
          detail: 'with that, by who, for that gibi yapılar ilgi cümleciğinde yanlıştır; edatın arkasına mutlaka which veya whom gelir.'
        },
        {
          title: 'Virgül Sonrası "that" Yasağı',
          detail: 'İki virgül arasında veya virgülden sonra gelen non-defining cümleciklerde asla "that" kullanılmaz.'
        },
        {
          title: 'Çift Yüklem ve ", most of them" Hatası',
          detail: 'Cümlede zaten ana fiil varsa ikinci çekimli fiil yerine V-ing/V3 kısaltma seç; iki tam cümleyi sadece virgülle ayırırken "most of them" yerine "most of which/whom" kullan.'
        }
      ],
      topics: [
        { id: 'Basic Pronouns', label: 'Temel İlgi Zamirleri (who, which, that, whose)', advice: 'whose + artikelsiz isim kuralını ve virgül sonrası "that" kullanılmadığını pekiştir.' },
        { id: 'Where, When & Prep+Which', label: 'Where / When ve Preposition + which / whom', advice: 'Yer isminden sonra tam cümle varsa where, eksik özne/nesne varsa which; edattan sonra yalnızca which/whom seç.' },
        { id: 'Active & Passive Reduction', label: 'Participle Kısaltmaları (V-ing vs V3)', advice: 'Nitelenen isim eylemi yapıyorsa V-ing (active), etkileniyorsa V3 (passive) kullan ve çift yüklem tuzağından kaçın.' },
        { id: 'To-Infinitive Reduction & Quantifiers', label: 'to-V1 Kısaltmaları ve most of which Kalıpları', advice: 'the first/superlative sonrası to V1 ve virgül sonrası many/most of which kalıplarını incele.' }
      ],
      questions: [
        {
          id: 'g5-q1',
          topic: 'Basic Pronouns',
          stem: 'Archaeologists recently excavated an ancient settlement ---- walls were built from volcanic stone rather than mud brick.',
          options: ['which', 'who', 'whose', 'where', 'whom'],
          answer: 2,
          explanation: '"settlement whose walls" (duvarları ... olan yerleşim) sahiplik ilişkisi kurar ve ardından artikelsiz isim ("walls") geldiği için "whose" kullanılır.'
        },
        {
          id: 'g5-q2',
          topic: 'Basic Pronouns',
          stem: "The Great Barrier Reef, ---- stretches over two thousand kilometers along Australia's coast, supports extraordinary marine biodiversity.",
          options: ['that', 'where', 'whose', 'which', 'what'],
          answer: 3,
          explanation: 'Virgülden sonra (non-defining) "that" kullanılamaz! Özne konumunda yer/nesne niteleyen "which" seçilir.'
        },
        {
          id: 'g5-q3',
          topic: 'Basic Pronouns',
          stem: 'Researchers ---- study bilingual children have observed remarkable flexibility in attention control and problem solving.',
          options: ['which', 'whom', 'whose', 'where', 'who'],
          answer: 4,
          explanation: 'Nitelenen isim insan ("Researchers") ve hemen ardından fiil ("study") geldiği için özne konumunda "who" kullanılır.'
        },
        {
          id: 'g5-q4',
          topic: 'Basic Pronouns',
          stem: 'One major challenge ---- urban planners face today is providing affordable housing without destroying green belts.',
          options: ['that', 'where', 'whose', 'whom', 'what'],
          answer: 0,
          explanation: '"challenge" cansız kavramdır ve "urban planners face" fiilinin nesnesi eksiktir; tanımlayıcı cümlecikte "that" (veya which) kullanılır.'
        },
        {
          id: 'g5-q5',
          topic: 'Where, When & Prep+Which',
          stem: 'The mountain valley ---- the meteorological station was established experiences sudden wind shifts throughout winter.',
          options: ['which', 'where', 'whose', 'that', 'whom'],
          answer: 1,
          explanation: 'Yer isminden sonra "the meteorological station was established" tam ve eksiksiz cümlesi bulunduğu için "where" (= in which) seçilir.'
        },
        {
          id: 'g5-q6',
          topic: 'Where, When & Prep+Which',
          stem: 'Tourists are often drawn to historic districts ---- preserve traditional wooden architecture alongside modern cafes.',
          options: ['where', 'in which', 'which', 'whose', 'when'],
          answer: 2,
          explanation: '"districts" yer ismi olsa da boşluktan hemen sonra fiil ("preserve") geldiği için özne eksiktir -> "which" seçilir.'
        },
        {
          id: 'g5-q7',
          topic: 'Where, When & Prep+Which',
          stem: 'The precision ---- the new robotic arm performs microsurgery has significantly lowered post-operative complication rates.',
          options: ['with which', 'with that', 'by whom', 'where', 'which'],
          answer: 0,
          explanation: '"perform with precision" eşdiziminden ötürü "with which" kullanılır; "with that" bu yapıda yanlıştır.'
        },
        {
          id: 'g5-q8',
          topic: 'Where, When & Prep+Which',
          stem: 'The twentieth century was an era ---- rapid medical discoveries dramatically doubled average human life expectancy.',
          options: ['which', 'whom', 'whose', 'when', 'what'],
          answer: 3,
          explanation: 'Zaman ismi ("an era") ve arkasından tam cümle geldiği için zaman ilgi zarfı "when" (= in which) gerekir.'
        },
        {
          id: 'g5-q9',
          topic: 'Active & Passive Reduction',
          stem: 'Policies ---- solely on short-term economic gains often overlook serious long-term environmental costs.',
          options: ['focusing', 'focused', 'focus', 'to focusing', 'have focused'],
          answer: 0,
          explanation: '"Policies that focus solely on..." etken sıfat cümleciğinin kısaltılmış hali "focusing" (V-ing) olur.'
        },
        {
          id: 'g5-q10',
          topic: 'Active & Passive Reduction',
          stem: 'Microplastics ---- into coastal waters from synthetic textiles are increasingly entering the marine food chain.',
          options: ['releasing', 'release', 'released', 'to release', 'were released'],
          answer: 2,
          explanation: 'Mikroplastikler kıyı sularına salındığı için ("which are released") edilgen kısaltma "released" (V3) seçilir.'
        },
        {
          id: 'g5-q11',
          topic: 'Active & Passive Reduction',
          stem: 'Anyone ---- to apply for the international research fellowship must submit two reference letters before Friday.',
          options: ['wished', 'wishes', 'wish', 'wishing', 'been wishing'],
          answer: 3,
          explanation: '"Anyone who wishes to apply..." etken yapısının kısaltması "wishing" olur.'
        },
        {
          id: 'g5-q12',
          topic: 'Active & Passive Reduction',
          stem: 'The solar panels ---- on the roof of the hospital last spring now generate nearly a third of its daytime electricity.',
          options: ['installing', 'installed', 'install', 'were installed', 'to installing'],
          answer: 1,
          explanation: 'Güneş panelleri geçen bahar monte edilmiştir ("which were installed" -> kısaltma "installed"). Ana fiil "now generate" olduğu için "were installed" çift yüklem hatası yapar.'
        },
        {
          id: 'g5-q13',
          topic: 'To-Infinitive Reduction & Quantifiers',
          stem: 'Marie Curie was the first scientist ---- two Nobel Prizes in two distinct scientific fields, physics and chemistry.',
          options: ['winning', 'won', 'to win', 'win', 'to be won'],
          answer: 2,
          explanation: '"the first scientist" (the first + isim) kalıbı etken anlamda "to win" ile kısaltılır.'
        },
        {
          id: 'g5-q14',
          topic: 'To-Infinitive Reduction & Quantifiers',
          stem: 'The university archive houses over ten thousand handwritten letters, many ---- offer rare insights into nineteenth-century diplomacy.',
          options: ['of them', 'of whom', 'of which', 'of that', 'of what'],
          answer: 2,
          explanation: 'Virgül sonrası iki cümleyi bağlamak için bağlaç görevi gören "many of which" kullanılır ("of them" bağlaçsız iki cümleyi bağlayamaz).'
        },
        {
          id: 'g5-q15',
          topic: 'To-Infinitive Reduction & Quantifiers',
          stem: 'The updated solar glider became the lightest aircraft ---- continuously across the Pacific without fossil fuel.',
          options: ['flying', 'flown', 'to be flown', 'to fly', 'fly'],
          answer: 3,
          explanation: '"the lightest aircraft" (superlative + isim) kalıbından sonra etken eylem "to fly" ile kısaltılır.'
        }
      ]
    }
  );
})();
