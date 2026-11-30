(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };
  window.YDS_DATA.vocabModules.push(
    {
      id: 'vocab-03',
      number: 3,
      stage: 'Temel Çekirdek',
      title: 'Modül 03 — İnceleme, Kanıtlama ve İfade Fiilleri',
      shortTitle: 'Modül 03: İnceleme & Kanıt',
      level: 'A2–B1 -> YDS 75+',
      description: '20 Çekirdek Akademik Fiil · 4 Anlam Grubu',
      groups: [
        { id: 'A', title: 'Grup A — Araştırmak / İncelemek', color: 'emerald' },
        { id: 'B', title: 'Grup B — Göstermek / Doğrulamak', color: 'sky' },
        { id: 'C', title: 'Grup C — Vurgulamak / İma Etmek', color: 'amber' },
        { id: 'D', title: 'Grup D — Açıklamak / Çürütmek', color: 'rose' }
      ],
      words: [
        {
          id: 'investigate',
          group: 'A',
          word: 'investigate',
          ipa: '/ɪnˈves.tɪ.ɡeɪt/',
          trPron: 'in-ves-ti-geyt',
          pos: 'fiil',
          meaning: 'araştırmak, soruşturmak, incelemek',
          collocations: ['investigate the cause', 'investigate a crime', 'investigate claims'],
          synonyms: ['probe', 'explore', 'look into'],
          tip: 'Bir olayın veya sorunun arkasındaki gerçeği sistematik biçimde araştırmak; isim hali investigation.',
          example: 'Scientists are working to investigate the cause of the sudden drop in bee populations.',
          exampleTr: 'Bilim insanları arı popülasyonlarındaki ani düşüşün nedenini araştırmak için çalışıyor.'
        },
        {
          id: 'examine',
          group: 'A',
          word: 'examine',
          ipa: '/ɪɡˈzæm.ɪn/',
          trPron: 'ig-ze-min',
          pos: 'fiil',
          meaning: 'dikkatle incelemek, muayene etmek, gözden geçirmek',
          collocations: ['examine evidence', 'examine a patient', 'examine closely'],
          synonyms: ['inspect', 'scrutinize', 'study'],
          tip: 'Bir nesneyi, belgeyi veya hastayı yakından incelemek; exam (sınav) aynı köktendir.',
          example: 'Researchers will examine fossil samples under a powerful microscope.',
          exampleTr: 'Araştırmacılar fosil örneklerini güçlü bir mikroskop altında dikkatle inceleyecek.'
        },
        {
          id: 'analyze',
          group: 'A',
          word: 'analyze',
          ipa: '/ˈæn.ə.laɪz/',
          trPron: 'e-nı-layz',
          pos: 'fiil',
          meaning: 'analiz etmek, çözümlemek, parçalara ayırıp incelemek',
          collocations: ['analyze data', 'analyze results', 'analyze trends'],
          synonyms: ['evaluate', 'assess', 'break down'],
          tip: 'Veri veya metni parçalara ayırıp yorumlamak; İngiliz İngilizcesinde analyse yazımı da vardır.',
          example: 'Economists analyze employment data before making predictions about growth.',
          exampleTr: 'Ekonomistler büyüme hakkında tahmin yapmadan önce istihdam verilerini analiz eder.'
        },
        {
          id: 'verify',
          group: 'A',
          word: 'verify',
          ipa: '/ˈver.ɪ.faɪ/',
          trPron: 've-ri-fay',
          pos: 'fiil',
          meaning: 'doğrulamak, gerçekliğini kontrol etmek, teyit etmek',
          collocations: ['verify information', 'verify a claim', 'verify identity'],
          synonyms: ['validate', 'check', 'authenticate'],
          tip: 'Latince verus (gerçek) kökünden gelir; bir bilginin doğru olup olmadığını kanıtla kontrol etmektir.',
          example: 'Journalists must verify information from at least two independent sources.',
          exampleTr: 'Gazeteciler bilgiyi en az iki bağımsız kaynaktan doğrulamalıdır.'
        },
        {
          id: 'demonstrate',
          group: 'A',
          word: 'demonstrate',
          ipa: '/ˈdem.ən.streɪt/',
          trPron: 'de-mın-streyt',
          pos: 'fiil',
          meaning: 'kanıtlamak, göstermek, uygulamalı olarak sergilemek',
          collocations: ['demonstrate clearly', 'demonstrate a link', 'demonstrate how'],
          synonyms: ['prove', 'show', 'illustrate'],
          tip: 'Sadece söylemek değil, deney veya örnekle açıkça göstermek/kanıtlamaktır.',
          example: 'Clinical trials clearly demonstrate that regular exercise lowers blood pressure.',
          exampleTr: 'Klinik deneyler düzenli egzersizin tansiyonu düşürdüğünü açıkça göstermektedir.'
        },
        {
          id: 'confirm',
          group: 'B',
          word: 'confirm',
          ipa: '/kənˈfɜːm/',
          trPron: 'kın-förm',
          pos: 'fiil',
          meaning: 'onaylamak, doğrulamak, kesinleştirmek',
          collocations: ['confirm a hypothesis', 'confirm a suspicion', 'officially confirm'],
          synonyms: ['verify', 'corroborate', 'validate'],
          tip: 'Önceden var olan bir şüpheyi, tahmini veya teşhisi kesinleştirmek için kullanılır.',
          example: "New blood tests helped confirm the doctor's initial diagnosis.",
          exampleTr: 'Yeni kan testleri doktorun ilk teşhisini doğrulamaya yardımcı oldu.'
        },
        {
          id: 'indicate',
          group: 'B',
          word: 'indicate',
          ipa: '/ˈɪn.dɪ.keɪt/',
          trPron: 'in-di-keyt',
          pos: 'fiil',
          meaning: 'göstermek, işaret etmek, belirtmek',
          collocations: ['indicate a trend', 'studies indicate that', 'clearly indicate'],
          synonyms: ['show', 'suggest', 'point to'],
          tip: 'YDS okuma parçalarında "Studies indicate that..." (Çalışmalar ... olduğunu gösteriyor) kalıbı çok sıktır.',
          example: 'Early survey results indicate a strong shift toward online shopping.',
          exampleTr: 'İlk anket sonuçları çevrim içi alışverişe doğru güçlü bir yönelime işaret ediyor.'
        },
        {
          id: 'reveal',
          group: 'B',
          word: 'reveal',
          ipa: '/rɪˈviːl/',
          trPron: 'ri-viil',
          pos: 'fiil',
          meaning: 'ortaya çıkarmak, açığa vurmak, gözler önüne sermek',
          collocations: ['reveal a secret', 'reveal details', 'studies reveal that'],
          synonyms: ['uncover', 'disclose', 'expose'],
          tip: 'Daha önce gizli veya bilinmeyen bir gerçeği ortaya çıkarmaktır; zıt anlamlısı conceal (gizlemek).',
          example: 'Archaeological excavations revealed ancient tools buried beneath the desert.',
          exampleTr: 'Arkeolojik kazılar çölün altına gömülü antik aletleri ortaya çıkardı.'
        },
        {
          id: 'assert',
          group: 'B',
          word: 'assert',
          ipa: '/əˈsɜːt/',
          trPron: 'ı-sört',
          pos: 'fiil',
          meaning: 'kesin bir dille ifade etmek, savunmak, ileri sürmek',
          collocations: ['assert authority', 'assert strongly', 'assert that'],
          synonyms: ['declare', 'maintain', 'state'],
          tip: 'Bir görüşü veya hakkı kendinden emin ve güçlü bir tonda ileri sürmek anlamına gelir.',
          example: 'The report asserts that early education reduces future unemployment.',
          exampleTr: 'Rapor, erken eğitimin gelecekteki işsizliği azalttığını güçlü biçimde ileri sürüyor.'
        },
        {
          id: 'claim',
          group: 'B',
          word: 'claim',
          ipa: '/kleɪm/',
          trPron: 'kleym',
          pos: 'fiil',
          meaning: 'iddia etmek, öne sürmek; hak talep etmek',
          collocations: ['claim responsibility', 'falsely claim', 'claim that'],
          synonyms: ['allege', 'state', 'argue'],
          tip: 'Henüz kesinleşmemiş bir durumu doğruymuş gibi iddia etmektir; isim hali de claim (iddia).',
          example: 'Several companies claim that their products are completely plastic-free.',
          exampleTr: 'Birkaç şirket ürünlerinin tamamen plastiksiz olduğunu iddia ediyor.'
        },
        {
          id: 'contend',
          group: 'C',
          word: 'contend',
          ipa: '/kənˈtend/',
          trPron: 'kın-tend',
          pos: 'fiil',
          meaning: 'ileri sürmek, savunmak; mücadele etmek (with ile)',
          collocations: ['contend with difficulties', 'critics contend that', 'strongly contend'],
          synonyms: ['argue', 'maintain', 'assert'],
          tip: 'Özellikle karşıt görüşe rağmen bir tezi savunurken "contend that..." kalıbıyla gelir.',
          example: 'Some historians contend that climate shifts weakened the ancient empire.',
          exampleTr: 'Bazı tarihçiler iklim değişimlerinin antik imparatorluğu zayıflattığını ileri sürmektedir.'
        },
        {
          id: 'emphasize',
          group: 'C',
          word: 'emphasize',
          ipa: '/ˈem.fə.saɪz/',
          trPron: 'em-fı-sayz',
          pos: 'fiil',
          meaning: 'vurgulamak, önemle üzerinde durmak',
          collocations: ['emphasize the importance of', 'strongly emphasize', 'emphasize the need for'],
          synonyms: ['stress', 'underline', 'highlight'],
          tip: 'Fiil olarak arkasına on edatı almaz! İsim hali emphasis on şeklindedir.',
          example: 'Teachers always emphasize the importance of consistent daily practice.',
          exampleTr: 'Öğretmenler her zaman düzenli günlük pratiğin önemini vurgular.'
        },
        {
          id: 'highlight',
          group: 'C',
          word: 'highlight',
          ipa: '/ˈhaɪ.laɪt/',
          trPron: 'hay-layt',
          pos: 'fiil',
          meaning: 'öne çıkarmak, dikkat çekmek, altını çizmek',
          collocations: ['highlight key findings', 'highlight a problem', 'highlight the role of'],
          synonyms: ['spotlight', 'emphasize', 'underscore'],
          tip: 'İşaret kalemi (highlighter) buradan gelir; önemli bir noktayı görünür kılmaktır.',
          example: 'The documentary highlights the daily challenges faced by coastal farmers.',
          exampleTr: 'Belgesel, kıyı çiftçilerinin karşılaştığı günlük zorluklara dikkat çekiyor.'
        },
        {
          id: 'imply',
          group: 'C',
          word: 'imply',
          ipa: '/ɪmˈplaɪ/',
          trPron: 'im-play',
          pos: 'fiil',
          meaning: 'ima etmek, dolaylı olarak anlatmak',
          collocations: ['imply a connection', 'strongly imply', 'imply that'],
          synonyms: ['suggest', 'hint', 'insinuate'],
          tip: 'Doğrudan söylemeden satır arasında anlatmaktır; konuşan/metin imply eder, okuyucu infer eder.',
          example: 'His cautious tone seemed to imply that the project needed more funding.',
          exampleTr: 'Temkinli ses tonu, projenin daha fazla finansmana ihtiyacı olduğunu ima ediyor gibiydi.'
        },
        {
          id: 'infer',
          group: 'C',
          word: 'infer',
          ipa: '/ɪnˈfɜːr/',
          trPron: 'in-för',
          pos: 'fiil',
          meaning: 'çıkarım yapmak, sonuç çıkarmak (from ile)',
          collocations: ['infer from data', 'reasonably infer', 'infer the meaning'],
          synonyms: ['deduce', 'conclude', 'gather'],
          tip: 'YDS okuma sorularında "It can be inferred from the passage that..." kalıbının vazgeçilmez fiilidir.',
          example: "From the scattered footprints, researchers could infer the animal's size.",
          exampleTr: 'Dağınık ayak izlerinden araştırmacılar hayvanın boyutunu çıkarabildi.'
        },
        {
          id: 'cite',
          group: 'D',
          word: 'cite',
          ipa: '/saɪt/',
          trPron: 'sayt',
          pos: 'fiil',
          meaning: 'alıntı yapmak, kaynak göstermek, örnek olarak anmak',
          collocations: ['cite a study', 'cite examples', 'widely cited'],
          synonyms: ['quote', 'reference', 'mention'],
          tip: 'Akademik yazıda bir araştırmayı kanıt olarak anmaktır; site (alan) ile karıştırma.',
          example: 'The author cites three recent medical studies to support her argument.',
          exampleTr: 'Yazar, tezini desteklemek için yakın tarihli üç tıp çalışmasını kaynak gösteriyor.'
        },
        {
          id: 'clarify',
          group: 'D',
          word: 'clarify',
          ipa: '/ˈklær.ɪ.faɪ/',
          trPron: 'kle-ri-fay',
          pos: 'fiil',
          meaning: 'açıklığa kavuşturmak, netleştirmek, aydınlatmak',
          collocations: ['clarify a point', 'clarify the rules', 'help clarify'],
          synonyms: ['explain', 'elucidate', 'clear up'],
          tip: 'clear (açık) sıfatıyla akrabadır; kafa karışıklığını giderip anlaşılır hale getirmektir.',
          example: 'The manager held a short meeting to clarify the new safety rules.',
          exampleTr: 'Müdür, yeni güvenlik kurallarını netleştirmek için kısa bir toplantı düzenledi.'
        },
        {
          id: 'justify',
          group: 'D',
          word: 'justify',
          ipa: '/ˈdʒʌs.tɪ.faɪ/',
          trPron: 'cas-ti-fay',
          pos: 'fiil',
          meaning: 'haklı çıkarmak, gerekçelendirmek, meşru kılmak',
          collocations: ['justify a decision', 'justify the cost', 'hard to justify'],
          synonyms: ['defend', 'warrant', 'rationalize'],
          tip: 'just (adil, haklı) kökünden gelir; bir kararın veya harcamanın mantıklı sebebini sunmaktır.',
          example: 'High energy savings help justify the initial cost of insulating older homes.',
          exampleTr: 'Yüksek enerji tasarrufu, eski evleri yalıtmanın başlangıç maliyetini haklı çıkarmaya yardımcı olur.'
        },
        {
          id: 'dispute',
          group: 'D',
          word: 'dispute',
          ipa: '/dɪˈspjuːt/',
          trPron: 'dis-pyuut',
          pos: 'fiil',
          meaning: 'tartışmak, itiraz etmek, doğruluğundan şüphe etmek',
          collocations: ['dispute a finding', 'bitterly dispute', 'dispute the accuracy of'],
          synonyms: ['challenge', 'question', 'contest'],
          tip: 'Kesin olarak çürütmekten önce bir iddiaya itiraz edip sorgulamaktır; isim hali "anlaşmazlık".',
          example: 'Several independent economists dispute the accuracy of the official inflation figures.',
          exampleTr: 'Birkaç bağımsız ekonomist resmi enflasyon rakamlarının doğruluğuna itiraz ediyor.'
        },
        {
          id: 'refute',
          group: 'D',
          word: 'refute',
          ipa: '/rɪˈfjuːt/',
          trPron: 'ri-fyuut',
          pos: 'fiil',
          meaning: 'çürütmek, aksini kanıtlamak, yalanlamak',
          collocations: ['refute an argument', 'completely refute', 'refute a theory'],
          synonyms: ['disprove', 'rebut', 'debunk'],
          tip: 'Sadece itiraz etmek (dispute) değil, kanıt sunarak bir tezin yanlış olduğunu göstermektir.',
          example: 'Fresh laboratory data helped refute the outdated theory about sleep loss.',
          exampleTr: 'Yeni laboratuvar verileri uyku kaybına dair eski teoriyi çürütmeye yardımcı oldu.'
        }
      ],
      nuances: [
        {
          title: 'imply vs. infer (Yön Farkı)',
          body: 'imply konuşanın veya metnin bir mesajı dolaylı olarak vermesidir (The data imply a link). infer ise dinleyenin veya okuyucunun eldeki ipuçlarından çıkarım yapmasıdır (Readers can infer from the data that...).'
        },
        {
          title: 'dispute vs. refute',
          body: 'dispute bir sonuca veya rakama itiraz edip doğruluğunu sorgulamaktır. refute ise karşı kanıt sunarak bir iddiayı tamamen çürütmek ve aksini ispatlamaktır.'
        },
        {
          title: 'verify vs. confirm vs. demonstrate',
          body: 'verify bir bilginin doğruluğunu kaynaklarla kontrol edip teyit etmektir; confirm var olan bir tahmin veya teşhisi kesinleştirmektir; demonstrate ise bir gerçeği deney, grafik veya örnekle açıkça göstermektir.'
        }
      ],
      reading: {
        title: 'How Scientists Verify New Discoveries',
        paragraphs: [
          'Scientific progress begins when curious researchers {{investigate|investigate}} unexplained events in nature. Before accepting any exciting discovery, teams carefully {{examine|examine}} physical samples and {{analyze|analyze}} thousands of measurements. Sometimes an early lab report may {{claim|claim}} that a new compound cures a disease, yet rival experts quickly {{dispute|dispute}} the conclusion if the sample size is too small. Therefore, authors must {{cite|cite}} earlier studies accurately and allow independent labs to {{verify|verify}} their results under identical conditions.',
          'When repeated experiments {{confirm|confirm}} the same pattern, scientists gain confidence in their findings. Detailed graphs often {{indicate|indicate}} how quickly a reaction happens, while advanced imaging tools {{reveal|reveal}} tiny details invisible to the human eye. To convince the wider community, researchers must clearly {{demonstrate|demonstrate}} a cause-and-effect link rather than rely on luck. In conference talks, speakers {{emphasize|emphasize}} the limits of their methods and {{highlight|highlight}} practical applications, while peer reviewers ask tough questions to {{clarify|clarify}} any confusing charts.',
          'Even when strong evidence exists, debate remains healthy in academia. Some scholars {{assert|assert}} that new technologies will transform medicine within a decade, whereas cautious critics {{contend|contend}} that high costs slow real adoption. Careful readers must notice what data actually {{imply|imply}} and avoid rushing to {{infer|infer}} broad rules from a single case. Ultimately, solid proof is needed to {{justify|justify}} expensive public policies, and open criticism ensures that fresh evidence can swiftly {{refute|refute}} outdated beliefs.'
        ],
        translationParagraphs: [
          'Bilimsel ilerleme, meraklı araştırmacıların doğadaki açıklanamayan olayları araştırmasıyla başlar. Heyecan verici herhangi bir keşfi kabul etmeden önce ekipler fiziksel örnekleri dikkatle inceler ve binlerce ölçümü analiz eder. Bazen erken bir laboratuvar raporu yeni bir bileşiğin bir hastalığı iyileştirdiğini iddia edebilir, ancak örneklem büyüklüğü çok küçükse rakip uzmanlar bu sonuca hızla itiraz eder. Bu nedenle yazarlar önceki çalışmaları doğru biçimde kaynak göstermeli ve bağımsız laboratuvarların aynı koşullar altında sonuçlarını doğrulamasına izin vermelidir.',
          'Tekrarlanan deneyler aynı örüntüyü onayladığında bilim insanları bulgularına güven duyar. Ayrıntılı grafikler çoğu zaman bir tepkimenin ne kadar hızlı gerçekleştiğine işaret eder, gelişmiş görüntüleme araçları ise insan gözünün göremediği küçücük ayrıntıları ortaya çıkarır. Daha geniş topluluğu ikna etmek için araştırmacılar şansa bel bağlamak yerine bir neden-sonuç bağlantısını açıkça kanıtlamalıdır. Konferans konuşmalarında konuşmacılar yöntemlerinin sınırlarını vurgular ve pratik uygulamalara dikkat çeker, hakemler ise kafa karıştırıcı grafikleri netleştirmek için zor sorular sorar.',
          'Güçlü kanıtlar mevcut olduğunda bile akademide tartışma sağlıklı kalır. Bazı akademisyenler yeni teknolojilerin on yıl içinde tıbbı dönüştüreceğini kesin bir dille ileri sürerken, temkinli eleştirmenler yüksek maliyetlerin gerçek benimsenmeyi yavaşlattığını savunur. Dikkatli okuyucular verilerin gerçekte neyi ima ettiğini fark etmeli ve tek bir vakadan geniş kurallar çıkarmak için acele etmekten kaçınmalıdır. Sonuç olarak pahalı kamu politikalarını haklı çıkarmak için sağlam kanıt gerekir ve açık eleştiri, yeni kanıtların eski inançları hızla çürütebilmesini sağlar.'
        ],
        grammarNotes: [
          {
            title: 'Noun Clause Bağlacı that (claim / indicate / assert that...)',
            detail: '"claim that a new compound cures..." ve "assert that new technologies will transform..." ifadelerinde that, arkasından tam bir cümle alarak fiilin nesnesi olur ("...olduğunu iddia etmek").'
          },
          {
            title: 'Zıtlık Bağlaçları (yet ve whereas)',
            detail: 'İki bağımsız cümle arasında ", yet ..." (ama / buna karşın) ve iki karşıt görüşü kıyaslarken ", whereas ..." (oysa / hâlbuki) kullanılmıştır.'
          },
          {
            title: 'Koşul ve Amaç Yapıları (if ... ve To + V1)',
            detail: '"To convince the wider community..." ifadesi cümle başında amaç bildirir ("Topluluğu ikna etmek için"); "if the sample size is too small" ise koşul bildirir.'
          }
        ],
        questions: [
          {
            id: 'm3-r1',
            prompt: 'According to the passage, why do rival experts sometimes dispute an early laboratory report?',
            options: [
              'Because the authors cited too many earlier studies',
              'Because the sample size used in the research may be too small',
              'Because independent laboratories refuse to examine physical samples',
              'Because advanced imaging tools cannot show tiny details',
              'Because peer reviewers rarely ask questions about confusing charts'
            ],
            answer: 1,
            explanation: 'İlk paragrafta örneklem büyüklüğü çok küçük olduğunda ("if the sample size is too small") rakip uzmanların sonuca hızla itiraz ettiği belirtilir.'
          },
          {
            id: 'm3-r2',
            prompt: 'What is the purpose of asking independent laboratories to repeat an experiment?',
            options: [
              'To increase the financial cost of public health policies',
              'To replace peer reviewers at international science conferences',
              "To hide the limitations of the researchers' experimental methods",
              'To verify the findings under identical conditions and build confidence',
              'To prove that earlier scientific studies were completely false'
            ],
            answer: 3,
            explanation: 'İlk ve ikinci paragraflarda bağımsız laboratuvarların aynı koşullarda sonuçları doğrulamasının ("verify their results under identical conditions") ve tekrarlanan deneylerin bulgulara güven kazandırdığı anlatılır.'
          },
          {
            id: 'm3-r3',
            prompt: 'What warning does the passage give to careful readers in the final paragraph?',
            options: [
              'They should not draw overly broad conclusions from a single case.',
              'They should ignore critics who question expensive technologies.',
              'They should accept every scientific assertion without checking data.',
              'They should avoid reading conference reports with practical applications.',
              'They should reject all new medical discoveries for at least a decade.'
            ],
            answer: 0,
            explanation: 'Son paragrafta dikkatli okuyucuların tek bir vakadan geniş kurallar çıkarmaktan kaçınması ("avoid rushing to infer broad rules from a single case") gerektiği vurgulanır.'
          }
        ]
      },
      quiz: [
        {
          id: 'm3-q1',
          type: 'mcq',
          targetWordId: 'investigate',
          prompt: 'Police and safety engineers arrived at the factory to ---- the exact cause of the fire.',
          options: ['investigate', 'refute', 'imply', 'dispute', 'cite'],
          answer: 0,
          explanation: '"investigate the exact cause" (kesin nedenini araştırmak) kalıbı tam uyar.'
        },
        {
          id: 'm3-q2',
          type: 'mcq',
          targetWordId: 'infer',
          prompt: 'From the high levels of salt in the ancient soil, scientists can ---- that a sea once covered the valley.',
          options: ['justify', 'infer', 'refute', 'clarify', 'assert'],
          answer: 1,
          explanation: '"From + kanıt" yapısıyla birlikte gelen "infer that..." (eldeki veriden çıkarım yapmak) kalıbı YDS klasiğidir.'
        },
        {
          id: 'm3-q3',
          type: 'mcq',
          targetWordId: 'emphasize',
          prompt: 'During the safety briefing, the director wanted to ---- the importance of wearing protective gear at all times.',
          options: ['dispute', 'refute', 'emphasize', 'claim', 'imply'],
          answer: 2,
          explanation: '"emphasize the importance of" (önemini vurgulamak) kalıbı doğrudan nesne alır.'
        },
        {
          id: 'm3-q4',
          type: 'mcq',
          targetWordId: 'refute',
          prompt: 'New DNA evidence helped the defense team ---- the false accusation made against their client.',
          options: ['infer', 'imply', 'cite', 'refute', 'assert'],
          answer: 3,
          explanation: 'Yeni DNA kanıtı yanlış suçlamayı çürütmeye ("refute the false accusation") yardımcı oldu.'
        },
        {
          id: 'm3-q5',
          type: 'mcq',
          targetWordId: 'justify',
          prompt: 'Rising maintenance expenses made it difficult for the city to ---- keeping the old railway line open.',
          options: ['clarify', 'examine', 'dispute', 'imply', 'justify'],
          answer: 4,
          explanation: 'Artan bakım giderleri yüzünden eski hattı açık tutmayı gerekçelendirmek ("justify") zorlaştı.'
        },
        {
          id: 'm3-q6',
          type: 'mcq',
          targetWordId: 'reveal',
          prompt: 'Eş Anlamlı: Recent satellite images REVEALED hidden riverbeds beneath the dry desert sand.',
          options: ['concealed', 'uncovered', 'disputed', 'refuted', 'implied'],
          answer: 1,
          explanation: '"reveal" (ortaya çıkarmak) fiilinin eş anlamlısı "uncover"dır.'
        },
        {
          id: 'm3-q7',
          type: 'mcq',
          targetWordId: 'verify',
          prompt: 'Eş Anlamlı: Before publishing the article, editors must VERIFY every statistic in the report.',
          options: ['ignore', 'exaggerate', 'validate', 'reject', 'guess'],
          answer: 2,
          explanation: '"verify" (doğrulamak, teyit etmek) = "validate".'
        },
        {
          id: 'm3-q8',
          type: 'mcq',
          targetWordId: 'cite',
          prompt: 'Eş Anlamlı: In her essay, the student CITED two classic studies on memory loss.',
          options: ['referenced', 'refuted', 'disputed', 'clarified', 'inferred'],
          answer: 0,
          explanation: '"cite" (kaynak göstermek, alıntı yapmak) = "reference".'
        },
        {
          id: 'm3-q9',
          type: 'text',
          targetWordId: 'analyze',
          prompt: 'The research team will carefully ---- the survey data next week.',
          trCue: 'anket verilerini dikkatle analiz edecek',
          acceptedAnswers: ['analyze', 'analyse'],
          displayAnswer: 'analyze',
          explanation: '"will + V1" yapısında yalın fiil gelir: "analyze the survey data".'
        },
        {
          id: 'm3-q10',
          type: 'text',
          targetWordId: 'clarify',
          prompt: 'Could you please ---- the third requirement in the application form?',
          trCue: 'açıklığa kavuşturabilir misiniz',
          acceptedAnswers: ['clarify'],
          displayAnswer: 'clarify',
          explanation: '"Could you please + V1" yapısında "netleştirmek, açıklığa kavuşturmak" anlamında "clarify" kullanılır.'
        }
      ]
    },
    {
      id: 'vocab-04',
      number: 4,
      stage: 'Temel Çekirdek',
      title: 'Modül 04 — Sık Çıkan Akademik Sıfatlar 1',
      shortTitle: 'Modül 04: Akademik Sıfatlar 1',
      level: 'A2–B1 -> YDS 75+',
      description: '20 Çekirdek Akademik Sıfat · 4 Anlam Grubu',
      groups: [
        { id: 'A', title: 'Grup A — Önem ve Büyüklük', color: 'emerald' },
        { id: 'B', title: 'Grup B — Yaygınlık ve Miktar', color: 'sky' },
        { id: 'C', title: 'Grup C — Yeterlilik ve Geçerlilik', color: 'amber' },
        { id: 'D', title: 'Grup D — Uygulanabilirlik ve Azlık', color: 'rose' }
      ],
      words: [
        {
          id: 'crucial',
          group: 'A',
          word: 'crucial',
          ipa: '/ˈkruː.ʃəl/',
          trPron: 'kruu-şıl',
          pos: 'sıfat',
          meaning: 'çok önemli, kritik, belirleyici',
          collocations: ['crucial factor', 'play a crucial role', 'crucial for success'],
          synonyms: ['essential', 'critical', 'key'],
          tip: 'Bir sonucun gerçekleşmesi için vazgeçilmez öneme sahip şeylerde kullanılır.',
          example: 'Early detection is a crucial factor in treating many chronic illnesses.',
          exampleTr: 'Erken teşhis, birçok kronik hastalığın tedavisinde kritik bir faktördür.'
        },
        {
          id: 'vital',
          group: 'A',
          word: 'vital',
          ipa: '/ˈvaɪ.təl/',
          trPron: 'vay-tıl',
          pos: 'sıfat',
          meaning: 'hayati, yaşamsal, elzem',
          collocations: ['vital organ', 'vital importance', 'vital to survival'],
          synonyms: ['indispensable', 'essential', 'crucial'],
          tip: 'Latince vita (yaşam) kökünden gelir; onsuz yaşam veya sistem yürümez.',
          example: 'Access to clean drinking water is vital to human survival.',
          exampleTr: 'Temiz içme suyuna erişim insanın hayatta kalması için hayati önem taşır.'
        },
        {
          id: 'substantial',
          group: 'A',
          word: 'substantial',
          ipa: '/səbˈstæn.ʃəl/',
          trPron: 'sıb-sten-şıl',
          pos: 'sıfat',
          meaning: 'önemli ölçüde, büyük, kayda değer',
          collocations: ['substantial amount', 'substantial progress', 'substantial increase'],
          synonyms: ['considerable', 'significant', 'sizable'],
          tip: 'Özellikle miktar, yatırım, kanıt ve ilerleme gibi büyüklüklerde sık kullanılır.',
          example: 'Building the new metro line required a substantial amount of public funding.',
          exampleTr: 'Yeni metro hattını inşa etmek büyük miktarda kamu kaynağı gerektirdi.'
        },
        {
          id: 'significant',
          group: 'A',
          word: 'significant',
          ipa: '/sɪɡˈnɪf.ɪ.kənt/',
          trPron: 'sig-ni-fi-kınt',
          pos: 'sıfat',
          meaning: 'önemli, anlamlı, dikkat çekici',
          collocations: ['significant difference', 'statistically significant', 'significant impact'],
          synonyms: ['notable', 'major', 'meaningful'],
          tip: 'Bilimsel metinlerde tesadüf olmayacak kadar belirgin farkları anlatır.',
          example: 'There is a significant difference between the two test groups.',
          exampleTr: 'İki test grubu arasında anlamlı ve belirgin bir fark bulunmaktadır.'
        },
        {
          id: 'considerable',
          group: 'A',
          word: 'considerable',
          ipa: '/kənˈsɪd.ər.ə.bəl/',
          trPron: 'kın-si-dı-rı-bıl',
          pos: 'sıfat',
          meaning: 'hatırı sayılır, epeyce, büyük',
          collocations: ['considerable effort', 'considerable time', 'considerable debate'],
          synonyms: ['substantial', 'extensive', 'marked'],
          tip: 'considerate (düşünceli, nazik) sıfatıyla karıştırma! considerable "büyük/hatırı sayılır" demektir.',
          example: 'Learning to play a musical instrument takes considerable effort and patience.',
          exampleTr: 'Bir müzik aleti çalmayı öğrenmek hatırı sayılır bir çaba ve sabır gerektirir.'
        },
        {
          id: 'prominent',
          group: 'B',
          word: 'prominent',
          ipa: '/ˈprɒm.ɪ.nənt/',
          trPron: 'pro-mi-nınt',
          pos: 'sıfat',
          meaning: 'öne çıkan, tanınmış, göze çarpan',
          collocations: ['prominent scientist', 'prominent feature', 'play a prominent role'],
          synonyms: ['notable', 'leading', 'eminent'],
          tip: 'Alanında önde gelen kişileri veya hemen göze çarpan özellikleri niteler.',
          example: 'Several prominent scientists attended the international climate summit.',
          exampleTr: 'Birkaç önde gelen bilim insanı uluslararası iklim zirvesine katıldı.'
        },
        {
          id: 'prevalent',
          group: 'B',
          word: 'prevalent',
          ipa: '/ˈprev.əl.ənt/',
          trPron: 'pre-vı-lınt',
          pos: 'sıfat',
          meaning: 'yaygın, sık görülen, hâkim',
          collocations: ['prevalent disease', 'increasingly prevalent', 'prevalent among'],
          synonyms: ['common', 'widespread', 'prevailing'],
          tip: 'Özellikle hastalık, sorun veya alışkanlıkların bir toplumdaki yaygınlığını anlatır.',
          example: 'Seasonal allergies are more prevalent among children living in polluted cities.',
          exampleTr: 'Mevsimsel alerjiler kirli şehirlerde yaşayan çocuklar arasında daha yaygındır.'
        },
        {
          id: 'widespread',
          group: 'B',
          word: 'widespread',
          ipa: '/ˈwaɪd.spred/',
          trPron: 'wayd-spred',
          pos: 'sıfat',
          meaning: 'geniş alana yayılmış, yaygın, genel',
          collocations: ['widespread use', 'widespread support', 'widespread damage'],
          synonyms: ['extensive', 'universal', 'prevalent'],
          tip: 'wide (geniş) + spread (yayılmış): çok geniş coğrafyaya veya kitleye yayılmış.',
          example: 'The widespread use of smartphones has changed how people read news.',
          exampleTr: 'Akıllı telefonların yaygın kullanımı insanların haber okuma biçimini değiştirdi.'
        },
        {
          id: 'abundant',
          group: 'B',
          word: 'abundant',
          ipa: '/əˈbʌn.dənt/',
          trPron: 'ı-ban-dınt',
          pos: 'sıfat',
          meaning: 'bol, bereketli, çok miktarda bulunan',
          collocations: ['abundant supply', 'abundant resources', 'abundant in'],
          synonyms: ['plentiful', 'ample', 'copious'],
          tip: 'İhtiyaçtan bile fazla miktarda bulunmayı anlatır; zıt anlamlısı scarce (kıt).',
          example: 'Coastal regions often enjoy an abundant supply of fresh seafood.',
          exampleTr: 'Kıyı bölgeleri genellikle bol miktarda taze deniz ürünü kaynağına sahiptir.'
        },
        {
          id: 'scarce',
          group: 'B',
          word: 'scarce',
          ipa: '/skeəs/',
          trPron: 'skeıs',
          pos: 'sıfat',
          meaning: 'kıt, nadir, zor bulunan, yetersiz',
          collocations: ['scarce resources', 'become scarce', 'scarce water'],
          synonyms: ['rare', 'limited', 'insufficient'],
          tip: 'scarcity (kıtlık) isminin sıfatıdır; zarfı scarcely neredeyse "hiç" (olumsuz) anlamındadır.',
          example: 'During dry summers, clean water becomes a scarce resource in farming towns.',
          exampleTr: 'Kurak yaz aylarında temiz su tarım kasabalarında kıt bir kaynak haline gelir.'
        },
        {
          id: 'adequate',
          group: 'C',
          word: 'adequate',
          ipa: '/ˈæd.ə.kwət/',
          trPron: 'e-dı-kvıt',
          pos: 'sıfat',
          meaning: 'yeterli, ihtiyacı karşılayacak düzeyde, uygun',
          collocations: ['adequate funding', 'adequate sleep', 'adequate for'],
          synonyms: ['sufficient', 'satisfactory', 'enough'],
          tip: 'Bir iş için tam yeterli/uygun düzey; zıt anlamlısı inadequate (yetersiz).',
          example: 'Without adequate funding, rural schools struggle to buy lab equipment.',
          exampleTr: 'Yeterli finansman olmadan kırsal okullar laboratuvar ekipmanı almakta zorlanır.'
        },
        {
          id: 'sufficient',
          group: 'C',
          word: 'sufficient',
          ipa: '/səˈfɪʃ.ənt/',
          trPron: 'sı-fi-şınt',
          pos: 'sıfat',
          meaning: 'yeterli, kâfi (sayı veya miktar olarak)',
          collocations: ['sufficient evidence', 'sufficient time', 'sufficient to'],
          synonyms: ['adequate', 'enough', 'ample'],
          tip: 'Özellikle "sufficient evidence / data / time" kalıplarıyla sık çıkar; zıttı insufficient.',
          example: 'The committee did not find sufficient evidence to support the accusation.',
          exampleTr: 'Komite suçlamayı destekleyecek yeterli kanıt bulamadı.'
        },
        {
          id: 'valid',
          group: 'C',
          word: 'valid',
          ipa: '/ˈvæl.ɪd/',
          trPron: 've-lid',
          pos: 'sıfat',
          meaning: 'geçerli, mantıklı, sağlam',
          collocations: ['valid argument', 'valid passport', 'scientifically valid'],
          synonyms: ['sound', 'legitimate', 'well-founded'],
          tip: 'Hem belge hem fikir/kanıt için kullanılır; zıt anlamlısı invalid.',
          example: 'She raised a valid argument about the high cost of the project.',
          exampleTr: 'Projenin yüksek maliyeti hakkında geçerli bir argüman öne sürdü.'
        },
        {
          id: 'reliable',
          group: 'C',
          word: 'reliable',
          ipa: '/rɪˈlaɪ.ə.bəl/',
          trPron: 'ri-la-yı-bıl',
          pos: 'sıfat',
          meaning: 'güvenilir, sağlam, tutarlı',
          collocations: ['reliable source', 'reliable data', 'highly reliable'],
          synonyms: ['trustworthy', 'dependable', 'accurate'],
          tip: 'rely on (güvenmek) fiilinden türer; YDS metinlerinde source ve data ile çok sık gelir.',
          example: 'Peer-reviewed journals are generally considered a reliable source of medical information.',
          exampleTr: 'Hakemli dergiler genellikle tıbbi bilginin güvenilir bir kaynağı olarak görülür.'
        },
        {
          id: 'plausible',
          group: 'C',
          word: 'plausible',
          ipa: '/ˈplɔː.zə.bəl/',
          trPron: 'plo-zı-bıl',
          pos: 'sıfat',
          meaning: 'akla yatkın, inandırıcı, makul',
          collocations: ['plausible explanation', 'sound plausible', 'plausible theory'],
          synonyms: ['credible', 'believable', 'reasonable'],
          tip: 'Kesin kanıtlanmış olmasa bile mantığa uygun ve olası görünen açıklamaları niteler.',
          example: 'A sudden drop in ocean temperature offers a plausible explanation for the event.',
          exampleTr: 'Okyanus sıcaklığındaki ani düşüş, olay için akla yatkın bir açıklama sunmaktadır.'
        },
        {
          id: 'viable',
          group: 'D',
          word: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          trPron: 'va-yı-bıl',
          pos: 'sıfat',
          meaning: 'uygulanabilir, işler, yaşayabilir, elverişli',
          collocations: ['viable alternative', 'economically viable', 'viable option'],
          synonyms: ['feasible', 'workable', 'practical'],
          tip: 'Özellikle "economically viable" ve "viable alternative" kalıplarıyla YDS klasiğidir.',
          example: 'Wind power has become an economically viable alternative to coal in many countries.',
          exampleTr: 'Rüzgâr enerjisi birçok ülkede kömüre ekonomik olarak uygulanabilir bir alternatif haline geldi.'
        },
        {
          id: 'obsolete',
          group: 'D',
          word: 'obsolete',
          ipa: '/ˌɒb.səˈliːt/',
          trPron: 'ob-sı-liit',
          pos: 'sıfat',
          meaning: 'modası geçmiş, köhne, artık kullanılmayan',
          collocations: ['obsolete technology', 'become obsolete', 'render obsolete'],
          synonyms: ['outdated', 'outmoded', 'antiquated'],
          tip: 'Yeni bir buluş nedeniyle eski bir cihaz veya yöntemin işlevini yitirip kullanılmaz hale gelmesidir.',
          example: 'Rapid software updates can make older computers seem obsolete within a few years.',
          exampleTr: 'Hızlı yazılım güncellemeleri eski bilgisayarları birkaç yıl içinde modası geçmiş gösterebilir.'
        },
        {
          id: 'trivial',
          group: 'D',
          word: 'trivial',
          ipa: '/ˈtrɪv.i.əl/',
          trPron: 'tri-vi-ıl',
          pos: 'sıfat',
          meaning: 'önemsiz, ufak tefek, sıradan, değersiz',
          collocations: ['trivial matter', 'seem trivial', 'trivial details'],
          synonyms: ['minor', 'insignificant', 'petty'],
          tip: 'crucial ve vital sıfatlarının tam zıttıdır; üzerinde durmaya değmeyen ayrıntılar için kullanılır.',
          example: 'The team wasted valuable meeting time arguing over trivial details.',
          exampleTr: 'Ekip önemsiz ayrıntılar üzerinde tartışarak değerli toplantı zamanını boşa harcadı.'
        },
        {
          id: 'negligible',
          group: 'D',
          word: 'negligible',
          ipa: '/ˈneɡ.lɪ.dʒə.bəl/',
          trPron: 'neg-li-cı-bıl',
          pos: 'sıfat',
          meaning: 'ihmal edilebilir, yok denecek kadar az',
          collocations: ['negligible effect', 'negligible amount', 'virtually negligible'],
          synonyms: ['minimal', 'tiny', 'inconsequential'],
          tip: 'neglect (ihmal etmek) kökünden gelir! Hesaba katılmayacak kadar küçük miktar/etkiyi anlatır.',
          example: "Wearing a standard mask has a negligible effect on healthy adults' oxygen levels.",
          exampleTr: 'Standart bir maske takmanın sağlıklı yetişkinlerin oksijen düzeyleri üzerinde ihmal edilebilir bir etkisi vardır.'
        },
        {
          id: 'marginal',
          group: 'D',
          word: 'marginal',
          ipa: '/ˈmɑː.dʒɪ.nəl/',
          trPron: 'mar-cı-nıl',
          pos: 'sıfat',
          meaning: 'çok az, sınırlı, kenarda kalan, marjinal',
          collocations: ['marginal improvement', 'marginal gain', 'marginal cost'],
          synonyms: ['slight', 'minimal', 'minor'],
          tip: 'Genellikle "marginal improvement / difference" şeklinde küçük ve sınırlı artışı anlatır.',
          example: "Adding extra RAM produced only a marginal improvement in the old laptop's speed.",
          exampleTr: 'Ekstra RAM eklemek eski dizüstü bilgisayarın hızında yalnızca sınırlı bir iyileşme sağladı.'
        }
      ],
      nuances: [
        {
          title: 'considerable vs. considerate',
          body: 'considerable miktar, çaba veya zaman açısından "büyük, hatırı sayılır" demektir (considerable effort). considerate ise insanlar için "düşünceli, nazik" anlamına gelir (a considerate neighbor).'
        },
        {
          title: 'trivial vs. negligible vs. marginal',
          body: 'trivial nitelik ve değer bakımından "önemsiz, basit" demektir (trivial issue); negligible sayı veya etki olarak "ihmal edilebilir derecede küçük" anlamındadır (negligible risk); marginal ise "sınırda, çok sınırlı" artışları anlatır (marginal improvement).'
        },
        {
          title: 'prevalent vs. widespread vs. prominent',
          body: 'prevalent ve widespread "yaygın" anlamındadır (hastalık, uygulama, etki). prominent ise "yaygın" değil, "öne çıkan, tanınmış, göze çarpan" demektir (prominent scientist).'
        }
      ],
      reading: {
        title: 'Choosing Reliable Sources in the Digital Age',
        paragraphs: [
          'Thanks to the {{widespread|widespread}} growth of the internet, learners today enjoy an {{abundant|abundant}} flow of articles, videos, and charts. Yet high-quality, fact-checked journalism can sometimes feel {{scarce|scarce}} amid millions of unverified posts. Knowing how to choose a {{reliable|reliable}} source is therefore a {{crucial|crucial}} skill for every university student. In academic writing, citing accurate data is {{vital|vital}} because even one false statistic can weaken an entire paper.',
          'Unfortunately, misleading headlines have become increasingly {{prevalent|prevalent}} on social media, and even {{prominent|prominent}} public figures occasionally share unchecked claims. Distinguishing real research from opinion takes {{considerable|considerable}} patience, yet the effort makes a {{significant|significant}} difference in exam and essay scores. Before accepting a study, readers should check whether the researchers collected a {{substantial|substantial}} amount of data and used a {{valid|valid}} method. A single small poll rarely offers {{sufficient|sufficient}} proof, and without {{adequate|adequate}} testing, even a {{plausible|plausible}} idea remains just a guess.',
          "Fortunately, libraries and educators offer {{viable|viable}} tools to check sources quickly, from open databases to digital fact-checking guides. Relying on printed encyclopedias alone may seem {{obsolete|obsolete}} today, yet classic critical reading habits still matter deeply. While checking an author's background might look like a {{trivial|trivial}} step, skipping it is risky: relying on weak blogs brings a {{negligible|negligible}} benefit to your knowledge and yields only a {{marginal|marginal}} improvement in your grades."
        ],
        translationParagraphs: [
          'İnternetin yaygın büyümesi sayesinde günümüzde öğrenciler makale, video ve grafiklerden oluşan bol bir akıştan yararlanmaktadır. Ancak milyonlarca doğrulanmamış gönderi arasında yüksek kaliteli ve teyit edilmiş gazetecilik bazen kıt hissedilebilir. Bu nedenle güvenilir bir kaynağın nasıl seçileceğini bilmek her üniversite öğrencisi için kritik bir beceridir. Akademik yazıda doğru veri alıntılamak hayati önem taşır çünkü tek bir yanlış istatistik bile bütün bir makaleyi zayıflatabilir.',
          'Ne yazık ki yanıltıcı başlıklar sosyal medyada giderek daha yaygın hale gelmiştir ve tanınmış kamu figürleri bile ara sıra kontrol edilmemiş iddialar paylaşmaktadır. Gerçek araştırmayı kişisel görüşten ayırt etmek hatırı sayılır bir sabır ister, ancak bu çaba sınav ve makale puanlarında önemli bir fark yaratır. Bir çalışmayı kabul etmeden önce okuyucular araştırmacıların büyük miktarda veri toplayıp toplamadığını ve geçerli bir yöntem kullanıp kullanmadığını kontrol etmelidir. Tek bir küçük anket nadiren yeterli kanıt sunar ve yeterli test olmadan akla yatkın bir fikir bile yalnızca bir tahmin olarak kalır.',
          'Neyse ki kütüphaneler ve eğitimciler açık veri tabanlarından dijital doğrulama rehberlerine kadar kaynakları hızla kontrol etmek için uygulanabilir araçlar sunmaktadır. Yalnızca basılı ansiklopedilere dayanmak bugün modası geçmiş görünebilir, ancak klasik eleştirel okuma alışkanlıkları hâlâ büyük önem taşır. Bir yazarın geçmişini kontrol etmek önemsiz bir adım gibi görünse de bunu atlamak risklidir: zayıf bloglara dayanmak bilginize ihmal edilebilir bir fayda sağlar ve notlarınızda yalnızca sınırlı bir iyileşme üretir.'
        ],
        grammarNotes: [
          {
            title: 'Zarf + Sıfat Uyumu (increasingly prevalent)',
            detail: '"increasingly prevalent" yapısında -ly ekli zarf, hemen önündeki sıfatın derecesini güçlendirir ("giderek daha yaygın").'
          },
          {
            title: 'Gerund Özne (Knowing / Distinguishing / Relying...)',
            detail: '"Knowing how to choose..." ve "Relying on weak blogs brings..." cümlelerinde -ing ile başlayan eylem grupları öznedir ve yüklemi tekil (is, brings) olur.'
          },
          {
            title: 'whether ile Dolaylı Soru (check whether...)',
            detail: '"check whether the researchers collected..." yapısı "...toplayıp toplamadığını kontrol etmek" anlamında iki ihtimalli bilgi kontrolü anlatır.'
          }
        ],
        questions: [
          {
            id: 'm4-r1',
            prompt: 'According to the first paragraph, why is choosing a reliable source so important in academic writing?',
            options: [
              'Because internet articles are always shorter than printed books',
              'Because even a single false statistic can weaken a whole paper',
              'Because universities forbid students from using online videos',
              'Because fact-checked journalism is completely unavailable online',
              'Because students are not allowed to read social media posts'
            ],
            answer: 1,
            explanation: 'İlk paragrafın son cümlesinde tek bir yanlış istatistiğin bile bütün makaleyi zayıflatabileceği ("even one false statistic can weaken an entire paper") ifade edilir.'
          },
          {
            id: 'm4-r2',
            prompt: 'What does the passage advise readers to check before accepting a study?',
            options: [
              'Whether the headline has gone viral on social media',
              'Whether a prominent figure shared the article online',
              'Whether the researchers gathered enough data and used a sound method',
              'Whether the study relies only on a single small opinion poll',
              'Whether the topic is printed in an old encyclopedia'
            ],
            answer: 2,
            explanation: 'İkinci paragrafta bir çalışmayı kabul etmeden önce büyük miktarda veri toplanıp toplanmadığına ve geçerli bir yöntem kullanılıp kullanılmadığına ("substantial amount of data and used a valid method") bakılması önerilir.'
          },
          {
            id: 'm4-r3',
            prompt: "What does the final paragraph suggest about checking an author's background?",
            options: [
              'It is an outdated habit that students should abandon today.',
              'It only helps learners who read printed encyclopedias.',
              'It is completely unnecessary when reading short online blogs.',
              'Although it may seem minor, skipping it can hurt learning and grades.',
              'It guarantees perfect exam scores even without studying.'
            ],
            answer: 3,
            explanation: 'Son paragrafta yazarın geçmişini kontrol etmenin önemsiz görünse de atlanmasının riskli olduğu, zayıf blogların bilgiye çok az katkı sağladığı ve notlarda yalnızca sınırlı iyileşme getirdiği belirtilir.'
          }
        ]
      },
      quiz: [
        {
          id: 'm4-q1',
          type: 'mcq',
          targetWordId: 'scarce',
          prompt: 'After months without rain, fresh pasture for cattle became ---- across the entire southern valley.',
          options: ['abundant', 'scarce', 'widespread', 'viable', 'prominent'],
          answer: 1,
          explanation: 'Yağmursuz geçen aylardan sonra taze otlaklar kıt ("scarce") hale gelmiştir; "abundant" anlamca terstir.'
        },
        {
          id: 'm4-q2',
          type: 'mcq',
          targetWordId: 'reliable',
          prompt: 'Historians always look for ---- eyewitness records rather than rumors before writing about past events.',
          options: ['obsolete', 'trivial', 'negligible', 'reliable', 'scarce'],
          answer: 3,
          explanation: 'Tarihçiler söylentiler yerine güvenilir ("reliable") görgü tanığı kayıtları arar.'
        },
        {
          id: 'm4-q3',
          type: 'mcq',
          targetWordId: 'viable',
          prompt: 'Electric ferries could become an economically ---- option for short sea routes as battery prices drop.',
          options: ['viable', 'obsolete', 'scarce', 'negligible', 'trivial'],
          answer: 0,
          explanation: 'Batarya fiyatları düştükçe elektrikli feribotlar ekonomik olarak uygulanabilir ("economically viable") bir seçenek olabilir.'
        },
        {
          id: 'm4-q4',
          type: 'mcq',
          targetWordId: 'negligible',
          prompt: "The tiny scratch on the outer metal cover had a ---- effect on the machine's overall performance.",
          options: ['vital', 'crucial', 'substantial', 'prominent', 'negligible'],
          answer: 4,
          explanation: 'Dış kapaktaki minik çiziğin makinenin genel performansı üzerinde ihmal edilebilir ("negligible") bir etkisi vardı.'
        },
        {
          id: 'm4-q5',
          type: 'mcq',
          targetWordId: 'plausible',
          prompt: 'Although the witness could not prove her theory, her explanation sounded quite ---- to the investigators.',
          options: ['obsolete', 'scarce', 'plausible', 'trivial', 'negligible'],
          answer: 2,
          explanation: 'Kesin kanıtlanamasa da tanığın açıklaması araştırmacılara oldukça akla yatkın ("plausible") geldi.'
        },
        {
          id: 'm4-q6',
          type: 'mcq',
          targetWordId: 'obsolete',
          prompt: 'Eş Anlamlı: Many once-popular fax machines have become OBSOLETE due to instant digital document sharing.',
          options: ['outdated', 'abundant', 'vital', 'reliable', 'adequate'],
          answer: 0,
          explanation: '"obsolete" (modası geçmiş, artık kullanılmayan) = "outdated".'
        },
        {
          id: 'm4-q7',
          type: 'mcq',
          targetWordId: 'sufficient',
          prompt: 'Eş Anlamlı: Do we have SUFFICIENT time to review every question before submitting the test?',
          options: ['minimal', 'scarce', 'trivial', 'enough', 'marginal'],
          answer: 3,
          explanation: '"sufficient" (yeterli, kâfi) = "enough".'
        },
        {
          id: 'm4-q8',
          type: 'mcq',
          targetWordId: 'crucial',
          prompt: 'Eş Anlamlı: Clear communication between doctors and nurses is CRUCIAL for patient safety.',
          options: ['trivial', 'essential', 'obsolete', 'negligible', 'marginal'],
          answer: 1,
          explanation: '"crucial" (kritik, çok önemli) = "essential".'
        },
        {
          id: 'm4-q9',
          type: 'text',
          targetWordId: 'significant',
          prompt: "Regular sleep leads to a ---- improvement in students' concentration.",
          trCue: 'önemli / belirgin',
          acceptedAnswers: ['significant'],
          displayAnswer: 'significant',
          explanation: '"a significant improvement" (belirgin/önemli bir iyileşme) kalıbı tam oturur.'
        },
        {
          id: 'm4-q10',
          type: 'text',
          targetWordId: 'abundant',
          prompt: 'The mountain valley is famous for its ---- natural springs and green forests.',
          trCue: 'bol',
          acceptedAnswers: ['abundant'],
          displayAnswer: 'abundant',
          explanation: '"abundant natural springs" (bol doğal su kaynakları) kalıbında "bol" anlamındaki "abundant" kullanılır.'
        }
      ]
    }
  );
})();
