(function () {
  window.YDS_DATA = window.YDS_DATA || { readingPassages: [] };
  window.YDS_DATA.readingPassages.push({
    id: 'reading-01',
    number: 1,
    title: 'Why Sleep Is Essential for Memory Consolidation',
    trTitle: 'Okuma 01 — Uyku ve Hafıza Pekiştirme',
    category: 'Sağlık / Nörobilim',
    level: 'B1+ -> B2 Köprü',
    wordCount: 270,
    paragraphs: [
      [
        { sid: 's1', text: 'For centuries, many people viewed sleep merely as a {{passive|passive}} state in which the brain simply shuts down to rest.' },
        { sid: 's2', text: 'However, modern neuroscience has revealed that the sleeping brain remains {{remarkably|remarkably}} active, performing vital tasks that cannot occur efficiently while we are awake.' },
        { sid: 's3', text: 'One of the most critical functions of sleep is memory {{consolidation|consolidation}}, the process by which fragile, short-term experiences are stabilized and stored for the long run.' },
        { sid: 's4', text: 'Without adequate sleep after learning, newly {{acquire|acquired}} facts fade quickly, making it much harder to recall information during an exam or at work.' }
      ],
      [
        { sid: 's5', text: 'During deep sleep, the hippocampus—a brain region responsible for forming initial memories—{{transfer|transfers}} recent information to the neocortex for permanent storage.' },
        { sid: 's6', text: 'Meanwhile, rapid eye movement (REM) sleep plays a {{distinct|distinct}} role by connecting new knowledge with older memories, which enhances problem-solving ability and creativity.' },
        { sid: 's7', text: 'Brain imaging studies show that students who sleep seven to eight hours after studying {{outperform|outperform}} those who stay awake all night to review their notes.' },
        { sid: 's8', text: 'In fact, pulling an all-nighter may give a temporary {{illusion|illusion}} of preparation, yet it severely {{impair|impairs}} attention and reasoning the following day.' }
      ],
      [
        { sid: 's9', text: 'Beyond memory, sleep also clears metabolic waste products that {{accumulate|accumulate}} in brain tissue during waking hours.' },
        { sid: 's10', text: 'Researchers warn that chronic sleep {{deprivation|deprivation}} over several weeks can gradually weaken the immune system and increase emotional stress.' },
        { sid: 's11', text: 'Therefore, treating sleep as a {{core|core}} pillar of daily study—rather than wasted time—is one of the smartest habits any learner can adopt.' }
      ]
    ],
    glossary: {
      passive: {
        id: 'passive',
        word: 'passive',
        ipa: '/ˈpæs.ɪv/',
        trPron: 'pe-siv',
        pos: 'sıfat',
        meaning: 'edilgen, pasif, hareketsiz',
        collocations: ['a passive state', 'passive role'],
        synonyms: ['inactive', 'inert'],
        tip: 'Zıt anlamı: active.',
        example: 'Reading without taking notes is often a passive habit.',
        exampleTr: 'Not almadan okumak genellikle pasif bir alışkanlıktır.'
      },
      remarkably: {
        id: 'remarkably',
        word: 'remarkably',
        ipa: '/rɪˈmɑː.kə.bli/',
        trPron: 'ri-mar-kıb-li',
        pos: 'zarf',
        meaning: 'dikkat çekici şekilde, olağanüstü biçimde',
        collocations: ['remarkably active', 'remarkably accurate'],
        synonyms: ['notably', 'exceptionally', 'strikingly'],
        tip: 'Sıfatı remarkable (kayda değer).',
        example: 'Some bilingual children learn new sounds remarkably fast.',
        exampleTr: 'Bazı iki dilli çocuklar yeni sesleri olağanüstü hızlı öğrenir.'
      },
      consolidation: {
        id: 'consolidation',
        word: 'consolidation',
        ipa: '/kənˌsɒl.ɪˈdeɪ.ʃən/',
        trPron: 'kın-so-li-dey-şın',
        pos: 'isim',
        meaning: 'pekiştirme, sağlamlaştırma, birleştirme',
        collocations: ['memory consolidation', 'debt consolidation'],
        synonyms: ['strengthening', 'reinforcement'],
        tip: 'Fiili consolidate (sağlamlaştırmak).',
        example: 'Sleep is essential for the consolidation of new vocabulary.',
        exampleTr: 'Uyku yeni kelimelerin pekiştirilmesi için şarttır.'
      },
      acquire: {
        id: 'acquire',
        word: 'acquire',
        ipa: '/əˈkwaɪər/',
        trPron: 'ı-kvayır',
        pos: 'fiil',
        meaning: 'edinmek, kazanmak, öğrenmek',
        collocations: ['acquire knowledge', 'acquire skills', 'newly acquired'],
        synonyms: ['obtain', 'gain', 'pick up'],
        tip: 'İsim hali acquisition (edinim).',
        example: 'Learners acquire fluency through regular reading and listening.',
        exampleTr: 'Öğrenciler düzenli okuma ve dinleme yoluyla akıcılık kazanır.'
      },
      transfer: {
        id: 'transfer',
        word: 'transfer',
        ipa: '/trænsˈfɜːr/',
        trPron: 'trens-för',
        pos: 'fiil',
        meaning: 'aktarmak, taşımak, devretmek',
        collocations: ['transfer information to', 'transfer funds'],
        synonyms: ['move', 'transmit', 'shift'],
        tip: 'Çoğunlukla "from A to B" ile kullanılır.',
        example: 'The brain transfers short-term memories to long-term storage at night.',
        exampleTr: 'Beyin kısa süreli anıları gece uzun süreli belleğe aktarır.'
      },
      distinct: {
        id: 'distinct',
        word: 'distinct',
        ipa: '/dɪˈstɪŋkt/',
        trPron: 'di-stinkt',
        pos: 'sıfat',
        meaning: 'farklı, belirgin, kendine özgü',
        collocations: ['play a distinct role', 'distinct difference'],
        synonyms: ['separate', 'clear', 'unique'],
        tip: 'distinctive (ayırt edici) ile aynı köktendir.',
        example: 'Each stage of sleep has a distinct biological purpose.',
        exampleTr: 'Uykunun her aşamasının kendine özgü biyolojik bir amacı vardır.'
      },
      outperform: {
        id: 'outperform',
        word: 'outperform',
        ipa: '/ˌaʊt.pəˈfɔːm/',
        trPron: 'aut-pör-form',
        pos: 'fiil',
        meaning: 'daha iyi performans göstermek, geride bırakmak',
        collocations: ['outperform peers', 'outperform expectations'],
        synonyms: ['surpass', 'exceed', 'beat'],
        tip: 'out- ön eki "bir başkasından daha fazla/iyi" anlamı katar.',
        example: 'Well-rested participants outperformed tired ones in every memory test.',
        exampleTr: 'İyi dinlenmiş katılımcılar tüm hafıza testlerinde yorgun olanları geride bıraktı.'
      },
      illusion: {
        id: 'illusion',
        word: 'illusion',
        ipa: '/ɪˈluː.ʒən/',
        trPron: 'i-luu-jın',
        pos: 'isim',
        meaning: 'yanılsama, aldatıcı izlenim',
        collocations: ['create an illusion', 'illusion of preparation'],
        synonyms: ['false impression', 'delusion'],
        tip: 'Gerçekte olmayan bir şeyi varmış gibi sanmak.',
        example: 'Highlighting text without testing yourself creates an illusion of learning.',
        exampleTr: 'Kendini test etmeden metin işaretlemek bir öğrenme yanılsaması yaratır.'
      },
      impair: {
        id: 'impair',
        word: 'impair',
        ipa: '/ɪmˈpeər/',
        trPron: 'im-peır',
        pos: 'fiil',
        meaning: 'zayıflatmak, bozmak, zarar vermek',
        collocations: ['impair attention', 'impair judgment', 'severely impaired'],
        synonyms: ['damage', 'weaken', 'harm'],
        tip: 'İsim hali impairment (bozukluk).',
        example: 'Lack of sleep can seriously impair decision-making skills.',
        exampleTr: 'Uyku eksikliği karar verme becerilerini ciddi biçimde zayıflatabilir.'
      },
      accumulate: {
        id: 'accumulate',
        word: 'accumulate',
        ipa: '/əˈkjuː.mjə.leɪt/',
        trPron: 'ı-kyuu-myu-leyt',
        pos: 'fiil',
        meaning: 'birikmek, toplanmak; biriktirmek',
        collocations: ['accumulate in tissue', 'accumulate over time'],
        synonyms: ['build up', 'gather', 'collect'],
        tip: 'Zamanla azar azar çoğalmak.',
        example: 'Stress hormones can accumulate when people work without breaks.',
        exampleTr: 'İnsanlar mola vermeden çalıştığında stres hormonları birikebilir.'
      },
      deprivation: {
        id: 'deprivation',
        word: 'deprivation',
        ipa: '/ˌdep.rɪˈveɪ.ʃən/',
        trPron: 'dep-ri-vey-şın',
        pos: 'isim',
        meaning: 'yoksunluk, mahrumiyet',
        collocations: ['sleep deprivation', 'economic deprivation'],
        synonyms: ['lack', 'shortage', 'loss'],
        tip: 'Fiili deprive of (-den yoksun bırakmak).',
        example: 'Chronic sleep deprivation slows down reaction time.',
        exampleTr: 'Kronik uyku yoksunluğu tepki süresini yavaşlatır.'
      },
      core: {
        id: 'core',
        word: 'core',
        ipa: '/kɔːr/',
        trPron: 'kor',
        pos: 'sıfat / isim',
        meaning: 'temel, çekirdek, ana',
        collocations: ['core pillar', 'core concept', 'at the core of'],
        synonyms: ['central', 'essential', 'fundamental'],
        tip: 'Kelime serimizin adı (çekirdek) buradan gelir.',
        example: 'Vocabulary and reading form the core foundation of YDS success.',
        exampleTr: 'Kelime ve okuma, YDS başarısının temel dayanağını oluşturur.'
      }
    },
    sentenceSurgery: [
      {
        sid: 's2',
        label: 'Cümle 2 — Noun Clause + Kısaltma + Relative Clause',
        full: 'However, modern neuroscience has revealed that the sleeping brain remains remarkably active, performing vital tasks that cannot occur efficiently while we are awake.',
        parts: [
          { role: 'Bağlaç / Geçiş', color: 'amber', text: 'However', note: 'Önceki yanlış inanışa zıtlık kurar' },
          { role: 'Ana Özne + Fiil', color: 'indigo', text: 'modern neuroscience has revealed', note: 'Temel cümle omurgası' },
          { role: 'Nesne (Noun Clause)', color: 'emerald', text: 'that the sleeping brain remains remarkably active', note: 'Neyi ortaya çıkardı? -> aktif kaldığını' },
          { role: 'Kısaltma (Participle)', color: 'sky', text: 'performing vital tasks', note: 'Hayati görevleri yerine getirerek' },
          { role: 'Sıfat + Zaman Cümlesi', color: 'rose', text: 'that cannot occur efficiently while we are awake', note: 'Uyanıkken verimli gerçekleşemeyen [görevler]' }
        ]
      },
      {
        sid: 's7',
        label: 'Cümle 7 — İç İçe who Sıfat Cümlecikleri + those who',
        full: 'Brain imaging studies show that students who sleep seven to eight hours after studying outperform those who stay awake all night to review their notes.',
        parts: [
          { role: 'Ana Özne + Fiil', color: 'indigo', text: 'Brain imaging studies show', note: 'Araştırmalar neyi gösterir?' },
          { role: 'Grup 1 (who)', color: 'emerald', text: 'students [who sleep seven to eight hours after studying]', note: 'Çalıştıktan sonra 7–8 saat uyuyan öğrenciler' },
          { role: 'Yüklem', color: 'amber', text: 'outperform', note: 'daha iyi performans gösterir' },
          { role: 'Grup 2 (those who)', color: 'rose', text: 'those [who stay awake all night to review their notes]', note: 'Bütün gece uyanık kalan kişiler' }
        ]
      },
      {
        sid: 's10',
        label: 'Cümle 10 — Uzun Özne + Ortak Modal İkili Fiil',
        full: 'Researchers warn that chronic sleep deprivation over several weeks can gradually weaken the immune system and increase emotional stress.',
        parts: [
          { role: 'Ana Özne + Fiil', color: 'indigo', text: 'Researchers warn', note: 'Araştırmacılar uyarmaktadır' },
          { role: 'Yan Cümle Öznesi', color: 'sky', text: 'that chronic sleep deprivation over several weeks', note: 'Birkaç haftaya yayılan kronik uyku yoksunluğu' },
          { role: 'Ortak Modal + 2 Fiil', color: 'rose', text: 'can gradually weaken ... and increase ...', note: 'Bağışıklığı zayıflatabilir ve stresi artırabilir' }
        ]
      }
    ],
    questions: [
      {
        id: 'r1-q1',
        prompt: 'According to the passage, why is sleeping after studying helpful for learners?',
        options: [
          'It completely stops the brain from using any energy.',
          'It removes old memories to make room for new ones.',
          'It stabilizes new information and supports long-term storage.',
          'It allows students to memorize notes while dreaming.',
          'It replaces the need to review study materials before an exam.'
        ],
        answer: 2,
        evidenceSid: 's3',
        explanation: '3. cümlede uykunun hafıza pekiştirme görevinin kısa süreli deneyimleri sabitleyip uzun süreli depolamaya aktarmak olduğu belirtilir.'
      },
      {
        id: 'r1-q2',
        prompt: 'What does the passage say about staying awake all night to study?',
        options: [
          'It helps students perform better than those who sleep eight hours.',
          'It clears metabolic waste from brain tissue faster.',
          'It strengthens the immune system before a difficult exam.',
          'It weakens attention and logical thinking the next day.',
          'It transfers short-term memories to the neocortex immediately.'
        ],
        answer: 3,
        evidenceSid: 's8',
        explanation: '8. cümlede sabahlamaların ertesi gün dikkati ve akıl yürütmeyi ciddi biçimde zayıflattığı ("severely impairs attention and reasoning") vurgulanır.'
      },
      {
        id: 'r1-q3',
        prompt: 'Which of the following is true about REM sleep according to the passage?',
        options: [
          'It only cleans toxic proteins out of the neocortex.',
          'It links new information with existing memories and boosts creativity.',
          'It lasts longer when people experience chronic sleep deprivation.',
          'It is a passive phase during which brain cells rest completely.',
          'It prevents the hippocampus from forming initial memories.'
        ],
        answer: 1,
        evidenceSid: 's6',
        explanation: '6. cümle REM uykusunun yeni bilgileri eski anılarla bağlayarak problem çözmeyi ve yaratıcılığı artırdığını söyler.'
      },
      {
        id: 'r1-q4',
        prompt: 'What is the main purpose of the passage?',
        options: [
          'To explain why sufficient sleep is vital for memory, brain health, and learning.',
          'To compare different sleep disorders found in university students.',
          'To argue that brain imaging tools are unreliable in memory research.',
          'To describe how metabolic waste causes sleep deprivation in adults.',
          'To prove that deep sleep is more important than REM sleep for creativity.'
        ],
        answer: 0,
        evidenceSid: 's11',
        explanation: 'Parça boyunca uykunun hafıza pekiştirme, atık temizliği ve öğrenme üzerindeki rolü anlatılarak günlük çalışmanın temel direği olduğu sonucuna varılır.'
      }
    ],
    translation: [
      'Yüzyıllar boyunca birçok insan uykuyu yalnızca beynin dinlenmek için kapandığı pasif bir durum olarak gördü. Ancak modern sinirbilim, uyuyan beynin olağanüstü derecede aktif kaldığını ve biz uyanıkken verimli şekilde gerçekleşemeyen hayati görevleri yerine getirdiğini ortaya koymuştur. Uykunun en kritik işlevlerinden biri, kırılgan kısa süreli deneyimlerin sabitlenip uzun vadede depolandığı süreç olan hafıza pekiştirmesidir. Öğrenmeden sonra yeterli uyku olmadan, yeni edinilen bilgiler hızla silinir ve bu durum sınavda ya da işte bilgiyi hatırlamayı çok daha zor hale getirir.',
      'Derin uyku sırasında, ilk anıları oluşturmaktan sorumlu beyin bölgesi olan hipokampus, güncel bilgileri kalıcı depolama için neokortekse aktarır. Bu sırada hızlı göz hareketi (REM) uykusu, yeni bilgiyi eski anılarla bağlayarak özgün bir rol oynar; bu da problem çözme becerisini ve yaratıcılığı artırır. Beyin görüntüleme çalışmaları, ders çalıştıktan sonra yedi ila sekiz saat uyuyan öğrencilerin, notlarını gözden geçirmek için bütün gece uyanık kalanlardan daha iyi performans gösterdiğini ortaya koymaktadır. Aslında bütün gece uyanık kalmak geçici bir hazırlık yanılsaması verebilir; ancak ertesi gün dikkati ve akıl yürütmeyi ciddi biçimde zayıflatır.',
      'Hafızanın ötesinde uyku, uyanık saatler boyunca beyin dokusunda biriken metabolik atık ürünleri de temizler. Araştırmacılar, birkaç hafta süren kronik uyku yoksunluğunun bağışıklık sistemini yavaş yavaş zayıflatabileceği ve duygusal stresi artırabileceği konusunda uyarmaktadır. Bu nedenle uykuyu boşa harcanan zaman yerine günlük çalışmanın temel bir direği olarak görmek, her öğrencinin edinebileceği en akıllıca alışkanlıklardan biridir.'
    ]
  });
})();
