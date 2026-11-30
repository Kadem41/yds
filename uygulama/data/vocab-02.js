(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };
  window.YDS_DATA.vocabModules.push({
    id: 'vocab-02',
    number: 2,
    stage: 'Temel Çekirdek',
    title: 'Modül 02 — Neden-Sonuç ve Etki Fiilleri',
    shortTitle: 'Modül 02: Neden-Sonuç & Etki',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Akademik Fiil · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Yol Açmak / Tetiklemek', color: 'emerald' },
      { id: 'B', title: 'Grup B — Sonuçlanmak / Ortaya Çıkarmak', color: 'sky' },
      { id: 'C', title: 'Grup C — Etkilemek / Şekillendirmek', color: 'amber' },
      { id: 'D', title: 'Grup D — Önlemek / Ortadan Kaldırmak', color: 'rose' }
    ],
    words: [
      {
        id: 'trigger',
        group: 'A',
        word: 'trigger',
        ipa: '/ˈtrɪɡ.ər/',
        trPron: 'tri-gır',
        pos: 'fiil',
        meaning: 'tetiklemek, başlatmak, ani bir tepkiye yol açmak',
        collocations: ['trigger a crisis', 'trigger a reaction', 'trigger an increase'],
        synonyms: ['spark', 'provoke', 'set off'],
        tip: 'Silah tetiği anlamından gelir; zincirleme bir olayı başlatmayı anlatır.',
        example: 'Sudden temperature drops can trigger severe headaches.',
        exampleTr: 'Ani sıcaklık düşüşleri şiddetli baş ağrılarını tetikleyebilir.'
      },
      {
        id: 'prompt',
        group: 'A',
        word: 'prompt',
        ipa: '/prɒmpt/',
        trPron: 'prompt',
        pos: 'fiil',
        meaning: 'yol açmak, harekete geçirmek, teşvik etmek',
        collocations: ['prompt action', 'prompt a response', 'prompt concerns'],
        synonyms: ['cause', 'encourage', 'inspire'],
        tip: 'Bir olayın insanları veya kurumları harekete geçirmesini anlatır.',
        example: 'Rising energy costs prompted many families to install solar panels.',
        exampleTr: 'Artan enerji maliyetleri birçok aileyi güneş paneli kurmaya yöneltti.'
      },
      {
        id: 'induce',
        group: 'A',
        word: 'induce',
        ipa: '/ɪnˈdʒuːs/',
        trPron: 'in-dyuus',
        pos: 'fiil',
        meaning: 'neden olmak, yol açmak, (durum/tepki) uyarmak',
        collocations: ['induce sleep', 'induce stress', 'induce a change'],
        synonyms: ['bring about', 'cause', 'generate'],
        tip: 'Tıp, psikoloji ve ekonomi metinlerinde sık geçer.',
        example: 'Long working hours often induce chronic fatigue.',
        exampleTr: 'Uzun çalışma saatleri sık sık kronik yorgunluğa neden olur.'
      },
      {
        id: 'generate',
        group: 'A',
        word: 'generate',
        ipa: '/ˈdʒen.ə.reɪt/',
        trPron: 'ce-nı-reyt',
        pos: 'fiil',
        meaning: 'üretmek, oluşturmak, doğurmak (enerji, gelir, fikir)',
        collocations: ['generate electricity', 'generate revenue', 'generate interest'],
        synonyms: ['produce', 'create', 'yield'],
        tip: 'Enerji, para, veri veya tartışma üretmede kullanılır.',
        example: 'Wind turbines generate clean electricity for thousands of homes.',
        exampleTr: 'Rüzgâr türbinleri binlerce ev için temiz elektrik üretir.'
      },
      {
        id: 'stem_from',
        group: 'A',
        word: 'stem from',
        ipa: '/stem frɒm/',
        trPron: 'stem from',
        pos: 'öbek fiil',
        meaning: '-den kaynaklanmak, kökünü -den almak',
        collocations: ['stem from poverty', 'stem from a misunderstanding', 'stem from lack of'],
        synonyms: ['originate from', 'result from', 'arise from'],
        tip: 'Yönüne dikkat: Sonuç + stem from + Sebep.',
        example: 'Many sleep disorders stem from irregular daily routines.',
        exampleTr: 'Birçok uyku bozukluğu düzensiz günlük rutinlerden kaynaklanır.'
      },
      {
        id: 'yield',
        group: 'B',
        word: 'yield',
        ipa: '/jiːld/',
        trPron: 'yiild',
        pos: 'fiil',
        meaning: '(sonuç, ürün, veri) vermek, sağlamak; boyun eğmek',
        collocations: ['yield results', 'yield high returns', 'yield valuable data'],
        synonyms: ['produce', 'provide', 'deliver'],
        tip: 'Bilimsel deney ve tarım bağlamında "sonuç / verim vermek" anlamıyla çıkar.',
        example: 'Recent clinical trials yielded promising results for patients.',
        exampleTr: 'Son klinik deneyler hastalar için umut verici sonuçlar verdi.'
      },
      {
        id: 'attribute',
        group: 'B',
        word: 'attribute',
        ipa: '/əˈtrɪb.juːt/',
        trPron: 'ı-trib-yuut',
        pos: 'fiil',
        meaning: '(bir sonucu bir nedene) bağlamak, atfetmek (to ile)',
        collocations: ['attribute success to', 'be attributed to', 'attribute a decline to'],
        synonyms: ['credit to', 'ascribe to', 'link to'],
        tip: '"attribute [sonuç] to [sebep]" kalıbı YDS’de edat sorusu olarak da gelir.',
        example: 'Doctors attribute the drop in heart disease to healthier diets.',
        exampleTr: 'Doktorlar kalp hastalıklarındaki düşüşü daha sağlıklı beslenmeye bağlıyor.'
      },
      {
        id: 'derive',
        group: 'B',
        word: 'derive',
        ipa: '/dɪˈraɪv/',
        trPron: 'di-rayv',
        pos: 'fiil',
        meaning: '-den türemek, elde etmek, çıkarmak (from ile)',
        collocations: ['derive from', 'derive benefits from', 'derive energy from'],
        synonyms: ['obtain', 'extract', 'originate'],
        tip: 'Hemen her zaman "from" edatıyla birlikte sorulur.',
        example: 'Many modern medicines derive from compounds found in rainforest plants.',
        exampleTr: 'Birçok modern ilaç yağmur ormanı bitkilerinde bulunan bileşiklerden elde edilir.'
      },
      {
        id: 'arise',
        group: 'B',
        word: 'arise',
        ipa: '/əˈraɪz/',
        trPron: 'ı-rayz',
        pos: 'fiil',
        meaning: 'ortaya çıkmak, baş göstermek, meydana gelmek',
        collocations: ['problems arise', 'arise from', 'opportunities arise'],
        synonyms: ['emerge', 'occur', 'develop'],
        tip: 'Düzensiz fiildir: arise – arose – arisen. Nesne almaz.',
        example: 'Unexpected delays may arise during large construction projects.',
        exampleTr: 'Büyük inşaat projeleri sırasında beklenmedik gecikmeler ortaya çıkabilir.'
      },
      {
        id: 'entail',
        group: 'B',
        word: 'entail',
        ipa: '/ɪnˈteɪl/',
        trPron: 'in-teyl',
        pos: 'fiil',
        meaning: 'gerektirmek, beraberinde getirmek, kaçınılmaz kılmak',
        collocations: ['entail risks', 'entail high costs', 'entail significant effort'],
        synonyms: ['involve', 'require', 'necessitate'],
        tip: 'Bir kararın kaçınılmaz olarak risk veya maliyet getirmesini anlatır.',
        example: 'Learning a new language entails daily practice and patience.',
        exampleTr: 'Yeni bir dil öğrenmek günlük pratik ve sabır gerektirir.'
      },
      {
        id: 'impact',
        group: 'C',
        word: 'impact',
        ipa: '/ɪmˈpækt/',
        trPron: 'im-pekt',
        pos: 'fiil',
        meaning: '(güçlü biçimde) etkilemek, üzerinde etki bırakmak',
        collocations: ['impact the environment', 'adversely impact', 'directly impact'],
        synonyms: ['affect', 'influence', 'strike'],
        tip: 'Fiil olduğunda araya "on" almaz; isim olarak "have an impact on" olur.',
        example: 'Severe droughts can heavily impact agricultural output.',
        exampleTr: 'Şiddetli kuraklıklar tarımsal üretimi ağır biçimde etkileyebilir.'
      },
      {
        id: 'shape',
        group: 'C',
        word: 'shape',
        ipa: '/ʃeɪp/',
        trPron: 'şeyp',
        pos: 'fiil',
        meaning: 'şekillendirmek, biçimlendirmek, yön vermek',
        collocations: ['shape public opinion', 'shape the future', 'shape behavior'],
        synonyms: ['form', 'mold', 'influence'],
        tip: 'Akademik metinlerde düşünce, politika veya gelecek biçimlendirmek için kullanılır.',
        example: 'Early childhood experiences strongly shape adult behavior.',
        exampleTr: 'Erken çocukluk deneyimleri yetişkin davranışlarını güçlü biçimde şekillendirir.'
      },
      {
        id: 'contribute',
        group: 'C',
        word: 'contribute',
        ipa: '/kənˈtrɪb.juːt/',
        trPron: 'kın-trib-yuut',
        pos: 'fiil',
        meaning: 'katkıda bulunmak; (olumsuz bir duruma) yol açmak (to ile)',
        collocations: ['contribute to growth', 'contribute to pollution', 'contribute significantly to'],
        synonyms: ['add to', 'lead to', 'assist'],
        tip: '"contribute to" hem olumlu katkı hem de olumsuz etken anlamında çıkabilir.',
        example: 'Regular exercise contributes to both physical and mental health.',
        exampleTr: 'Düzenli egzersiz hem fiziksel hem de ruhsal sağlığa katkıda bulunur.'
      },
      {
        id: 'determine',
        group: 'C',
        word: 'determine',
        ipa: '/dɪˈtɜː.mɪn/',
        trPron: 'di-tör-min',
        pos: 'fiil',
        meaning: 'belirlemek, saptamak, kararlaştırmak',
        collocations: ['determine the cause', 'determine the outcome', 'determine whether'],
        synonyms: ['decide', 'establish', 'identify'],
        tip: '"determined" sıfat olarak "kararlı" demektir.',
        example: 'Genetic factors partly determine how fast people age.',
        exampleTr: 'Genetik faktörler insanların ne kadar hızlı yaşlandığını kısmen belirler.'
      },
      {
        id: 'disrupt',
        group: 'C',
        word: 'disrupt',
        ipa: '/dɪsˈrʌpt/',
        trPron: 'dis-rapt',
        pos: 'fiil',
        meaning: 'bozmak, kesintiye uğratmak, düzenini altüst etmek',
        collocations: ['disrupt supply chains', 'disrupt sleep', 'disrupt normal life'],
        synonyms: ['interrupt', 'disturb', 'upset'],
        tip: 'Akış halinde giden bir düzeni veya sistemi kesintiye uğratmak.',
        example: 'Heavy snowstorms often disrupt regional train services.',
        exampleTr: 'Şiddetli kar fırtınaları sık sık bölgesel tren seferlerini kesintiye uğratır.'
      },
      {
        id: 'prevent',
        group: 'D',
        word: 'prevent',
        ipa: '/prɪˈvent/',
        trPron: 'pri-vent',
        pos: 'fiil',
        meaning: 'önlemek, engellemek (prevent A from V-ing)',
        collocations: ['prevent diseases', 'prevent accidents', 'prevent A from spreading'],
        synonyms: ['stop', 'avoid', 'block'],
        tip: '"prevent + nesne + from + V-ing" kalıbı YDS’de çok sık sorulur.',
        example: 'Clean drinking water helps prevent the spread of infections.',
        exampleTr: 'Temiz içme suyu enfeksiyonların yayılmasını önlemeye yardımcı olur.'
      },
      {
        id: 'avert',
        group: 'D',
        word: 'avert',
        ipa: '/əˈvɜːt/',
        trPron: 'ı-vört',
        pos: 'fiil',
        meaning: '(tehlikeyi, krizi, felaketi) önlemek, savuşturmak',
        collocations: ['avert a crisis', 'avert disaster', 'narrowly avert'],
        synonyms: ['prevent', 'avoid', 'ward off'],
        tip: 'Özellikle büyük kriz, felaket veya çatışmayı son anda savuşturmada kullanılır.',
        example: 'Quick diplomatic talks helped avert a major trade conflict.',
        exampleTr: 'Hızlı diplomatik görüşmeler büyük bir ticaret anlaşmazlığını önlemeye yardımcı oldu.'
      },
      {
        id: 'deter',
        group: 'D',
        word: 'deter',
        ipa: '/dɪˈtɜːr/',
        trPron: 'di-tör',
        pos: 'fiil',
        meaning: 'caydırmak, gözünü korkutup vazgeçirmek (from ile)',
        collocations: ['deter crime', 'deter investors', 'deter people from'],
        synonyms: ['discourage', 'dissuade', 'prevent'],
        tip: '"deterrent" (caydırıcı) ismi buradan gelir.',
        example: 'Strict traffic fines are intended to deter drivers from speeding.',
        exampleTr: 'Sıkı trafik cezaları sürücüleri hız yapmaktan caydırmayı amaçlar.'
      },
      {
        id: 'eliminate',
        group: 'D',
        word: 'eliminate',
        ipa: '/ɪˈlɪm.ɪ.neɪt/',
        trPron: 'i-li-mi-neyt',
        pos: 'fiil',
        meaning: 'tamamen ortadan kaldırmak, elemek, gidermek',
        collocations: ['eliminate waste', 'eliminate errors', 'eliminate barriers'],
        synonyms: ['remove', 'get rid of', 'abolish'],
        tip: 'Hata, engel veya israfı sıfıra indirmek anlamında kullanılır.',
        example: 'Automated checks can eliminate human errors in data entry.',
        exampleTr: 'Otomatik kontroller veri girişindeki insan hatalarını ortadan kaldırabilir.'
      },
      {
        id: 'eradicate',
        group: 'D',
        word: 'eradicate',
        ipa: '/ɪˈræd.ɪ.keɪt/',
        trPron: 'i-re-di-keyt',
        pos: 'fiil',
        meaning: 'kökünü kazımak, (hastalık/yoksulluk) tamamen yok etmek',
        collocations: ['eradicate poverty', 'eradicate a disease', 'completely eradicate'],
        synonyms: ['wipe out', 'exterminate', 'eliminate'],
        tip: 'Latince radix (kök) kelimesinden gelir: kökten silip yok etmek.',
        example: 'Global vaccination campaigns helped eradicate smallpox worldwide.',
        exampleTr: 'Küresel aşılama kampanyaları çiçek hastalığının dünya çapında kökünü kazımaya yardımcı oldu.'
      }
    ],
    nuances: [
      {
        title: 'stem from vs. contribute to vs. attribute A to B',
        body: '[Sonuç] stems from [Sebep] (sağlık sorunları stresten kaynaklanır). [Sebep] contributes to [Sonuç] (stres sağlık sorunlarına yol açar). [Kişi] attributes [Sonuç] to [Sebep] (doktorlar sorunları strese bağlar).'
      },
      {
        title: 'prevent vs. deter vs. avert',
        body: 'prevent genel olarak bir durumu önlemektir. deter birini ceza veya riskle caydırmaktır (deter A from V-ing). avert ise yaklaşan bir kriz veya felaketi son anda savuşturmaktır (avert a crisis).'
      },
      {
        title: 'eliminate vs. eradicate',
        body: 'eliminate hata veya engelleri sistemden çıkarmaktır; eradicate ise hastalık veya yoksulluk gibi köklü bir sorunun kökünü tamamen kazımaktır.'
      }
    ],
    reading: {
      title: 'Preventing Global Water Shortages',
      paragraphs: [
        'Clean freshwater is vital for every society, yet water shortages have recently {{impact|impacted}} millions of people worldwide. Experts {{attribute|attribute}} this growing crisis to rising temperatures and poor management, noting that severe droughts often {{stem_from|stem from}} long-term climate shifts. When rainfall drops, dry soil cannot {{yield|yield}} enough food, which may {{trigger|trigger}} higher grain prices and {{disrupt|disrupt}} local markets. If these problems {{arise|arise}} without quick action, they can {{induce|induce}} widespread hunger and {{shape|shape}} migration patterns across whole regions.',
        'To protect communities, governments must {{determine|determine}} the main sources of waste before shortages {{prompt|prompt}} social unrest. Building smart irrigation systems can {{generate|generate}} major water savings, while strict laws {{deter|deter}} factories from dumping toxic chemicals into rivers. Moreover, recycled wastewater {{contribute|contributes}} to safer farming, although modern treatment plants {{entail|entail}} high initial costs. Many cities also {{derive|derive}} fresh supplies from desalination, a process that removes salt from seawater.',
        'Ultimately, international cooperation can {{prevent|prevent}} regional water disputes from turning into conflicts and {{avert|avert}} future disasters. While it is difficult to {{eradicate|eradicate}} drought completely, better technology and careful planning can {{eliminate|eliminate}} avoidable water loss and secure safe supplies for everyone.'
      ],
      translationParagraphs: [
        'Temiz tatlı su her toplum için hayati önem taşır; ancak su kıtlığı son zamanlarda dünya çapında milyonlarca insanı etkilemiştir. Uzmanlar büyüyen bu krizi artan sıcaklıklara ve kötü yönetime bağlamakta, şiddetli kuraklıkların çoğu zaman uzun vadeli iklim değişimlerinden kaynaklandığını belirtmektedir. Yağış düştüğünde kuru toprak yeterli gıda veremez; bu durum daha yüksek tahıl fiyatlarını tetikleyebilir ve yerel piyasaları altüst edebilir. Bu sorunlar hızlı önlem alınmadan ortaya çıkarsa, yaygın açlığa yol açabilir ve bütün bölgeler boyunca göç kalıplarını şekillendirebilir.',
        'Toplulukları korumak için hükümetler, kıtlık toplumsal huzursuzluğu harekete geçirmeden önce israfın ana kaynaklarını belirlemelidir. Akıllı sulama sistemleri kurmak büyük su tasarrufları üretebilir, sıkı yasalar ise fabrikaları nehirlere zehirli kimyasallar boşaltmaktan caydırır. Dahası, arıtılmış atık su daha güvenli tarıma katkıda bulunur, ancak modern arıtma tesisleri yüksek başlangıç maliyetleri gerektirir. Birçok şehir ayrıca deniz suyundan tuzu arındıran tuz giderme işleminden taze su kaynakları elde etmektedir.',
        'Sonuç olarak uluslararası iş birliği, bölgesel su anlaşmazlıklarının çatışmalara dönüşmesini önleyebilir ve gelecekteki felaketleri savuşturabilir. Kuraklığı tamamen kökünden kazımak zor olsa da daha iyi teknoloji ve dikkatli planlama önlenebilir su kaybını ortadan kaldırabilir ve herkes için güvenli kaynakları güvence altına alabilir.'
      ],
      grammarNotes: [
        {
          title: 'Verb + Object + from + V-ing',
          detail: '"deter factories from dumping" ve "prevent disputes from turning into" yapıları YDS’de çok sık edat ve fiilimsi sorusu getirir: prevent / deter + [nesne] + from + V-ing.'
        },
        {
          title: 'İsimleşmiş Fiil — Gerund Özne (Building...)',
          detail: '"Building smart irrigation systems can generate..." cümlesinde Building özne görevindedir ("Akıllı sulama sistemleri kurmak...").'
        },
        {
          title: 'Zıtlık Bağlaçları (yet ve although)',
          detail: 'İki cümle ortasında ", yet ..." (ama / buna karşın) ve yan cümle başında "Although ..." (-e rağmen) zıtlık kurar.'
        }
      ],
      questions: [
        {
          id: 'm2-rq1',
          prompt: 'According to the first paragraph, what happens when severe droughts reduce rainfall?',
          options: [
            'Soil cannot yield enough food, which can trigger higher grain prices.',
            'Freshwater supplies immediately increase through desalination plants.',
            'Migration patterns stop completely across dry regions.',
            'Local markets become more stable than before.',
            'Factories stop dumping toxic chemicals into rivers on their own.'
          ],
          answer: 0,
          explanation: 'İlk paragrafta yağış düştüğünde toprağın yeterli gıda veremediği, bunun da daha yüksek tahıl fiyatlarını tetikleyip yerel piyasaları bozabileceği ifade edilir.'
        },
        {
          id: 'm2-rq2',
          prompt: 'What is stated about modern wastewater treatment plants in the second paragraph?',
          options: [
            'They produce no useful water for agriculture.',
            'They entail high initial costs even though recycled water helps farming.',
            'They have been banned by strict government laws.',
            'They rely exclusively on rainfall rather than seawater.',
            'They cause widespread social unrest in coastal towns.'
          ],
          answer: 1,
          explanation: 'İkinci paragrafta arıtılmış atık suyun güvenli tarıma katkıda bulunduğu, ancak modern arıtma tesislerinin yüksek başlangıç maliyetleri gerektirdiği ("entail high initial costs") belirtilir.'
        },
        {
          id: 'm2-rq3',
          prompt: 'What is the main conclusion of the passage?',
          options: [
            'Droughts can be completely eradicated within a few months.',
            'Technology alone is useless without higher grain prices.',
            'International cooperation and smart planning can avert crises and cut avoidable water loss.',
            'Desalination always worsens regional water disputes.',
            'Governments should wait until shortages cause hunger before acting.'
          ],
          answer: 2,
          explanation: 'Son paragrafta uluslararası iş birliğinin krizleri savuşturabileceği, daha iyi teknoloji ve planlamanın da önlenebilir su kaybını ortadan kaldırabileceği vurgulanır.'
        }
      ]
    },
    quiz: [
      {
        id: 'm2-q1',
        type: 'mcq',
        targetWordId: 'stem_from',
        prompt: 'Many chronic health problems ---- long-term stress and poor sleeping habits.',
        options: ['stem from', 'avert', 'eradicate', 'deter', 'eliminate'],
        answer: 0,
        explanation: '[Sonuç] + stem from + [Sebep]: Kronik sağlık sorunları uzun süreli stresten kaynaklanır.'
      },
      {
        id: 'm2-q2',
        type: 'mcq',
        targetWordId: 'attribute',
        prompt: 'Researchers ---- the rapid spread of the virus to crowded living conditions in major cities.',
        options: ['deter', 'eradicate', 'attribute', 'avert', 'disrupt'],
        answer: 2,
        explanation: '"attribute A to B" kalıbındaki "to crowded living conditions" ipucudur.'
      },
      {
        id: 'm2-q3',
        type: 'mcq',
        targetWordId: 'generate',
        prompt: 'The new solar power station will ---- enough electricity to supply fifty thousand homes.',
        options: ['entail', 'generate', 'deter', 'disrupt', 'avert'],
        answer: 1,
        explanation: '"generate electricity" (elektrik üretmek) standart eşdizimdir.'
      },
      {
        id: 'm2-q4',
        type: 'mcq',
        targetWordId: 'disrupt',
        prompt: 'Heavy storms last night ---- power lines and forced several schools to close this morning.',
        options: ['yielded', 'derived', 'deterred', 'disrupted', 'averted'],
        answer: 3,
        explanation: 'Şiddetli fırtınalar elektrik hatlarını kesintiye uğrattı (disrupted).'
      },
      {
        id: 'm2-q5',
        type: 'mcq',
        targetWordId: 'entail',
        prompt: 'Switching to an entirely new software system will ---- significant training costs for the company.',
        options: ['arise', 'stem from', 'avert', 'eradicate', 'entail'],
        answer: 4,
        explanation: '"entail costs" (yüksek maliyetleri beraberinde getirmek / gerektirmek) kalıbı doğrudur.'
      },
      {
        id: 'm2-q6',
        type: 'mcq',
        targetWordId: 'avert',
        prompt: 'Eş Anlamlı: Early warning systems helped AVERT a catastrophic flood before the river overflowed.',
        options: ['induce', 'prevent', 'trigger', 'impact', 'yield'],
        answer: 1,
        explanation: '"avert" (felaketi/krizi önlemek, savuşturmak) = "prevent".'
      },
      {
        id: 'm2-q7',
        type: 'mcq',
        targetWordId: 'deter',
        prompt: 'Eş Anlamlı: Strict penalties are designed to DETER companies from releasing untreated waste into lakes.',
        options: ['prompt', 'generate', 'entail', 'discourage', 'attribute'],
        answer: 3,
        explanation: '"deter A from V-ing" (caydırmak) = "discourage A from V-ing".'
      },
      {
        id: 'm2-q8',
        type: 'mcq',
        targetWordId: 'eradicate',
        prompt: 'Eş Anlamlı: Global health organizations are working together to ERADICATE polio in the remaining regions.',
        options: ['wipe out', 'disrupt', 'induce', 'trigger', 'arise'],
        answer: 0,
        explanation: '"eradicate" (bir hastalığın kökünü kazımak) = "wipe out".'
      },
      {
        id: 'm2-q9',
        type: 'text',
        targetWordId: 'prevent',
        prompt: 'The new vaccine campaign helped ---- the spread of the disease.',
        trCue: 'hastalığın yayılmasını önlemeye',
        acceptedAnswers: ['prevent'],
        displayAnswer: 'prevent',
        explanation: '"help + V1" yapısıyla "prevent the spread of" kalıbı oluşur.'
      },
      {
        id: 'm2-q10',
        type: 'text',
        targetWordId: 'yield',
        prompt: 'Recent laboratory experiments have ---- very promising results.',
        trCue: 'çok umut verici sonuçlar verdi',
        acceptedAnswers: ['yielded', 'yield'],
        displayAnswer: 'yielded (kök: yield)',
        explanation: '"have + V3" (Present Perfect) nedeniyle "-ed" alır: yielded promising results.'
      }
    ]
  });
})();
