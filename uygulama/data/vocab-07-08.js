(function () {
  window.YDS_DATA = window.YDS_DATA || { vocabModules: [] };

  window.YDS_DATA.vocabModules.push({
    id: 'vocab-07',
    number: 7,
    stage: 'Temel Çekirdek',
    title: 'Modül 07 — Koşul, Zaman ve Ek Bilgi Bağlaçları',
    shortTitle: 'Modül 07: Koşul & Ek Bilgi',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Bağlaç ve Geçiş İfadesi · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Koşul Bağlaçları', color: 'emerald' },
      { id: 'B', title: 'Grup B — Koşul & Zaman', color: 'sky' },
      { id: 'C', title: 'Grup C — Zaman & Ek Bilgi', color: 'amber' },
      { id: 'D', title: 'Grup D — Ek Bilgi, Benzerlik & Örnekleme', color: 'rose' }
    ],
    words: [
      {
        id: 'unless',
        group: 'A',
        word: 'unless',
        ipa: '/ənˈles/',
        trPron: 'ın-les',
        pos: 'bağlaç',
        meaning: '-medikçe, -madıkça, eğer ...mezse',
        collocations: ['unless it rains', 'unless otherwise stated', 'unless action is taken'],
        synonyms: ['if not', 'except if', 'save that'],
        tip: 'İçinde zaten "not" anlamı vardır; ardından olumlu yapılı fiil gelir (unless + olumlu cümle).',
        example: 'Many endangered species will disappear unless strict protection laws are enforced.',
        exampleTr: 'Sıkı koruma yasaları uygulanmadıkça birçok nesli tükenmekte olan tür yok olacaktır.'
      },
      {
        id: 'provided_that',
        group: 'A',
        word: 'provided that',
        ipa: '/prəˈvaɪ.dɪd ðæt/',
        trPron: 'prı-vay-dıd det',
        pos: 'bağlaç',
        meaning: '-mesi şartıyla, -mek koşuluyla, yeter ki',
        collocations: ['provided that funds arrive', 'provided that safety is ensured', 'provided that you agree'],
        synonyms: ['on condition that', 'as long as', 'only if'],
        tip: 'YDS’de "only if" ile eş anlamlıdır; kendisinden sonra şart cümlesi gelir (that bazen düşebilir).',
        example: 'The committee will approve the research proposal provided that the budget is reduced.',
        exampleTr: 'Komite, bütçenin düşürülmesi şartıyla araştırma önerisini onaylayacaktır.'
      },
      {
        id: 'as_long_as',
        group: 'A',
        word: 'as long as',
        ipa: '/æz ˈlɒŋ æz/',
        trPron: 'ez long ez',
        pos: 'bağlaç',
        meaning: '-diği sürece, -mek şartıyla',
        collocations: ['as long as it lasts', 'as long as rules apply', 'as long as support continues'],
        synonyms: ['so long as', 'provided that', 'on condition that'],
        tip: 'Hem süre ("...dığı sürece") hem de koşul ("...şartıyla") anlamında iki cümleyi bağlar.',
        example: 'Renewable energy remains affordable as long as governments invest in grid storage.',
        exampleTr: 'Hükümetler şebeke depolamasına yatırım yaptığı sürece yenilenebilir enerji erişilebilir kalır.'
      },
      {
        id: 'in_case',
        group: 'A',
        word: 'in case',
        ipa: '/ɪn keɪs/',
        trPron: 'in keys',
        pos: 'bağlaç',
        meaning: '-mesi ihtimaline karşı, olursa diye',
        collocations: ['in case it rains', 'in case problems arise', 'in case an error occurs'],
        synonyms: ['lest', 'for fear that', 'in the event that'],
        tip: 'Önceden alınan tedbiri anlatır; isim gelecekse "in case of + isim" kullanılır.',
        example: 'Hospitals keep backup generators ready in case the main power supply fails.',
        exampleTr: 'Hastaneler ana elektrik kaynağı arızalanırsa diye yedek jeneratörleri hazır tutar.'
      },
      {
        id: 'even_if',
        group: 'A',
        word: 'even if',
        ipa: '/ˈiː.vən ɪf/',
        trPron: 'ii-vın if',
        pos: 'bağlaç',
        meaning: '-se bile, -sa dahi',
        collocations: ['even if costs rise', 'even if it takes time', 'even if evidence appears'],
        synonyms: ['whether or not', 'no matter if', 'although'],
        tip: 'Varsayımsal zıtlık kurar: koşul gerçekleşse bile ana sonucun değişmeyeceğini vurgular.',
        example: 'The team will continue the excavation even if weather conditions become harsh.',
        exampleTr: 'Hava koşulları sertleşse bile ekip kazıya devam edecektir.'
      },
      {
        id: 'otherwise',
        group: 'B',
        word: 'otherwise',
        ipa: '/ˈʌð.ə.waɪz/',
        trPron: 'a-dır-vayz',
        pos: 'zarf / bağlaç',
        meaning: 'aksi takdirde, yoksa; bunun dışında',
        collocations: ['act now otherwise', 'unless otherwise noted', 'otherwise impossible'],
        synonyms: ['or else', 'if not', 'differently'],
        tip: 'Bir öneri veya uyarının ardından "yoksa / aksi halde..." sonucunu bağlamak için sık gelir.',
        example: 'Farmers must adopt drip irrigation soon; otherwise, regional water tables will drop.',
        exampleTr: 'Çiftçiler yakında damla sulamayı benimsemelidir; aksi takdirde bölgesel su seviyeleri düşecektir.'
      },
      {
        id: 'once_conj',
        group: 'B',
        word: 'once',
        ipa: '/wʌns/',
        trPron: 'vans',
        pos: 'bağlaç / zarf',
        meaning: '-diği zaman, -dikten hemen sonra, bir kez ...ince',
        collocations: ['once data is collected', 'once the treaty takes effect', 'once the crisis ends'],
        synonyms: ['as soon as', 'after', 'when'],
        tip: 'Cümle başında veya iki cümleyi bağlarken zarf ("bir kez") değil zaman bağlacı olur.',
        example: 'Once the vaccine receives final approval, distribution to clinics will begin immediately.',
        exampleTr: 'Aşı nihai onayı alır almaz kliniklere dağıtım hemen başlayacaktır.'
      },
      {
        id: 'until',
        group: 'B',
        word: 'until',
        ipa: '/ənˈtɪl/',
        trPron: 'ın-til',
        pos: 'bağlaç / edat',
        meaning: '-e kadar, -inceye kadar',
        collocations: ['until further notice', 'until the process ends', 'wait until morning'],
        synonyms: ['till', 'up to the time', 'before'],
        tip: 'Olumsuz ana cümlede "not ... until" kalıbı "-medikçe / -e kadar" vurgusu yapar.',
        example: 'The bridge remained closed to heavy trucks until structural repairs were completed.',
        exampleTr: 'Yapısal onarımlar tamamlanıncaya kadar köprü ağır kamyonlara kapalı kaldı.'
      },
      {
        id: 'as_soon_as',
        group: 'B',
        word: 'as soon as',
        ipa: '/æz ˈsuːn æz/',
        trPron: 'ez suun ez',
        pos: 'bağlaç',
        meaning: '-er ...mez, -diği anda, hemen sonra',
        collocations: ['as soon as possible', 'as soon as funding arrives', 'as soon as symptoms appear'],
        synonyms: ['immediately after', 'once', 'the moment'],
        tip: 'Gelecek anlamı taşırken bile yan cümlesinde "will" almaz, Present Simple (V1) ile kurulur.',
        example: 'Volunteers set up emergency shelters as soon as the storm warning was issued.',
        exampleTr: 'Fırtına uyarısı yayımlanır yayımlanmaz gönüllüler acil barınaklar kurdu.'
      },
      {
        id: 'prior_to',
        group: 'B',
        word: 'prior to',
        ipa: '/ˈpraɪ.ər tuː/',
        trPron: 'pray-ır tu',
        pos: 'edat',
        meaning: '-den önce, öncesinde',
        collocations: ['prior to the launch', 'prior to the 20th century', 'prior to surgery'],
        synonyms: ['before', 'previous to', 'ahead of'],
        tip: 'Bağlaç değil edattır; ardından tam cümle değil mutlaka isim veya V-ing gelir.',
        example: 'All participants must sign a consent form prior to joining the clinical trial.',
        exampleTr: 'Tüm katılımcılar klinik deneye katılmadan önce bir onay formu imzalamalıdır.'
      },
      {
        id: 'following_prep',
        group: 'C',
        word: 'following',
        ipa: '/ˈfɒl.əʊ.ɪŋ/',
        trPron: 'fo-lo-ving',
        pos: 'edat',
        meaning: '-in ardından, -den sonra, müteakip',
        collocations: ['following the announcement', 'following years of research', 'following the earthquake'],
        synonyms: ['after', 'subsequent to', 'in the wake of'],
        tip: 'Zaman edatı olarak "after" ile aynı işi görür; ardından isim veya isim tamlaması alır.',
        example: 'Air quality improved noticeably following the closure of two coal plants.',
        exampleTr: 'İki kömür santralinin kapanmasının ardından hava kalitesi belirgin biçimde iyileşti.'
      },
      {
        id: 'meanwhile',
        group: 'C',
        word: 'meanwhile',
        ipa: '/ˈmiːn.waɪl/',
        trPron: 'miin-vayl',
        pos: 'zarf / geçiş',
        meaning: 'bu sırada, öte yandan, aynı esnada',
        collocations: ['meanwhile in Europe', 'meanwhile researchers found', 'in the meanwhile'],
        synonyms: ['at the same time', 'simultaneously', 'concurrently'],
        tip: 'İki ayrı cümleyi zaman veya paralel durum açısından bağlar; ardından virgül gelir.',
        example: 'Urban populations grew rapidly; meanwhile, rural villages experienced severe labor shortages.',
        exampleTr: 'Kentsel nüfus hızla büyüdü; bu sırada kırsal köyler ciddi iş gücü kıtlığı yaşadı.'
      },
      {
        id: 'furthermore',
        group: 'C',
        word: 'furthermore',
        ipa: '/ˌfɜː.ðəˈmɔːr/',
        trPron: 'för-dır-mor',
        pos: 'zarf / geçiş',
        meaning: 'dahası, ayrıca, üstelik',
        collocations: ['furthermore it reduces', 'furthermore studies show', 'furthermore experts note'],
        synonyms: ['moreover', 'in addition', 'additionally'],
        tip: 'Aynı yönde (artı + artı veya eksi + eksi) ikinci ve daha güçlü bir argüman ekler.',
        example: 'Electric buses lower fuel costs; furthermore, they reduce noise levels on busy streets.',
        exampleTr: 'Elektrikli otobüsler yakıt maliyetlerini düşürür; dahası, yoğun caddelerdeki gürültü düzeylerini azaltır.'
      },
      {
        id: 'moreover',
        group: 'C',
        word: 'moreover',
        ipa: '/mɔːrˈəʊ.vər/',
        trPron: 'mo-rou-vır',
        pos: 'zarf / geçiş',
        meaning: 'dahası, bundan başka, kaldı ki',
        collocations: ['moreover evidence suggests', 'moreover the policy', 'moreover it proves'],
        synonyms: ['furthermore', 'besides', 'in addition'],
        tip: 'YDS paragraf tamamlama sorularında önceki iddiayı destekleyen cümleyi başlatır.',
        example: 'The new software is free to download; moreover, it operates smoothly on older computers.',
        exampleTr: 'Yeni yazılımı indirmek ücretsizdir; dahası, eski bilgisayarlarda da sorunsuz çalışır.'
      },
      {
        id: 'in_addition',
        group: 'C',
        word: 'in addition',
        ipa: '/ɪn əˈdɪʃ.ən/',
        trPron: 'in ı-di-şın',
        pos: 'zarf / geçiş',
        meaning: 'ek olarak, buna ilaveten, ayrıca',
        collocations: ['in addition to that', 'in addition experts warn', 'in addition the study'],
        synonyms: ['additionally', 'moreover', 'furthermore'],
        tip: 'Tek başına virgülle cümle bağlar; arkasına isim gelecekse "in addition to + isim" olur.',
        example: 'The museum hosts permanent exhibitions; in addition, it organizes weekly science workshops.',
        exampleTr: 'Müze kalıcı sergilere ev sahipliği yapar; ek olarak haftalık bilim atölyeleri düzenler.'
      },
      {
        id: 'besides',
        group: 'D',
        word: 'besides',
        ipa: '/bɪˈsaɪdz/',
        trPron: 'bi-saydz',
        pos: 'zarf / edat',
        meaning: 'ayrıca, üstelik; -in yanı sıra',
        collocations: ['besides reducing waste', 'besides these benefits', 'besides it saves time'],
        synonyms: ['in addition to', 'moreover', 'apart from'],
        tip: 'Sonundaki -s takısına dikkat: "beside" (yanında) ile karıştırma!',
        example: 'Besides improving sleep quality, regular walking lowers daily stress hormones.',
        exampleTr: 'Düzenli yürüyüş uyku kalitesini iyileştirmenin yanı sıra günlük stres hormonlarını da düşürür.'
      },
      {
        id: 'likewise',
        group: 'D',
        word: 'likewise',
        ipa: '/ˈlaɪk.waɪz/',
        trPron: 'layk-vayz',
        pos: 'zarf / geçiş',
        meaning: 'benzer şekilde, aynı biçimde, keza',
        collocations: ['likewise many countries', 'react likewise', 'likewise the second group'],
        synonyms: ['similarly', 'in the same way', 'equally'],
        tip: 'İki farklı öznenin benzer davranış veya sonuca sahip olduğunu bağlar.',
        example: 'Early childhood education boosts reading skills; likewise, access to books shapes math performance.',
        exampleTr: 'Erken çocukluk eğitimi okuma becerilerini artırır; benzer şekilde kitaplara erişim matematik performansını şekillendirir.'
      },
      {
        id: 'similarly',
        group: 'D',
        word: 'similarly',
        ipa: '/ˈsɪm.ɪ.lə.li/',
        trPron: 'si-mı-lır-li',
        pos: 'zarf / geçiş',
        meaning: 'benzer biçimde, aynı şekilde',
        collocations: ['similarly coastal regions', 'similarly researchers noted', 'behave similarly'],
        synonyms: ['likewise', 'in a similar manner', 'correspondingly'],
        tip: 'Paralel iki örneği bağlarken cümle başında virgülle sık kullanılır.',
        example: 'Northern forests absorb massive amounts of carbon; similarly, tropical peatlands store vital greenhouse gases.',
        exampleTr: 'Kuzey ormanları büyük miktarda karbon emer; benzer şekilde tropikal turbalıklar hayati sera gazlarını depolar.'
      },
      {
        id: 'namely',
        group: 'D',
        word: 'namely',
        ipa: '/ˈneɪm.li/',
        trPron: 'neym-li',
        pos: 'zarf',
        meaning: 'yani, şöyle ki, özellikle belirtmek gerekirse',
        collocations: ['namely the rural areas', 'two factors namely', 'namely cost and time'],
        synonyms: ['specifically', 'that is to say', 'in particular'],
        tip: 'Öncesindeki genel bir ifadeyi ("two main reasons") tek tek isimlendirip somutlaştırır.',
        example: 'The survey highlighted two major obstacles, namely limited funding and outdated equipment.',
        exampleTr: 'Anket iki büyük engeli, yani sınırlı finansmanı ve eski ekipmanı öne çıkardı.'
      },
      {
        id: 'for_instance',
        group: 'D',
        word: 'for instance',
        ipa: '/fɔːr ˈɪn.stəns/',
        trPron: 'for in-stıns',
        pos: 'zarf / geçiş',
        meaning: 'örneğin, söz gelimi',
        collocations: ['for instance solar power', 'for instance in Japan', 'for instance in Europe'],
        synonyms: ['for example', 'such as', 'to illustrate'],
        tip: '"for example" ile birebir eş anlamlıdır; genel bir yargıdan sonra somut örnek verir.',
        example: 'Several European nations have expanded rail networks; for instance, Spain added high-speed lines across regions.',
        exampleTr: 'Birkaç Avrupa ülkesi demiryolu ağlarını genişletti; örneğin İspanya bölgeler arasında hızlı tren hatları ekledi.'
      }
    ],
    nuances: [
      {
        title: 'unless vs. provided that / as long as',
        body: 'unless içinde zaten olumsuzluk (-medikçe / eğer ...mezse) taşır ve arkasından olumlu yapılı fiil gelir (unless we act). provided that ve as long as ise olumlu koşul (-mesi şartıyla / -diği sürece) kurar.'
      },
      {
        title: 'in case vs. if',
        body: 'if koşul gerçekleşirse doğacak sonucu anlatır (If it rains, we will stay inside). in case ise bir olasılığa karşı önceden alınan tedbiri bildirir (Take backup batteries in case the power fails).'
      },
      {
        title: 'prior to / following vs. before / after',
        body: 'prior to ve following yalnızca edat olarak çalışır; arkalarından tam cümle (özne + yüklem) değil, mutlaka isim veya V-ing gelir. before ve after ise hem edat hem bağlaç olarak tam cümle alabilir.'
      }
    ],
    reading: {
      title: 'Designing Resilient Smart Cities',
      paragraphs: [
        '{{prior_to|Prior to}} the twenty-first century, most cities expanded rapidly without long-term climate plans. However, {{following_prep|following}} decades of extreme heatwaves and coastal storms, urban planners recognized that traditional infrastructure cannot protect residents {{unless|unless}} modern safeguards are built. Experts emphasize that rapid growth remains safe {{as_long_as|as long as}} municipalities balance construction with green spaces and reliable drainage. New housing districts receive permits {{provided_that|provided that}} engineers include permeable pavements and flood barriers. Governments must upgrade aging water pipes quickly; {{otherwise|otherwise}}, severe droughts will disrupt daily life across major neighborhoods.',
        '{{once_conj|Once}} smart sensor networks are installed underground, engineers can detect pipe leaks within minutes. Emergency teams receive automatic alerts {{as_soon_as|as soon as}} pressure levels drop below normal limits. Many hospitals also maintain solar battery banks {{in_case|in case}} severe storms damage regional power lines. During emergencies, these backup systems keep intensive care units running {{until|until}} technicians restore grid electricity. {{meanwhile|Meanwhile}}, city traffic centers adjust signal timings in real time to prevent gridlock. Dedicated emergency lanes ensure ambulances reach patients quickly, {{even_if|even if}} main avenues are congested during rush hour.',
        'Clean mobility also plays a vital role in resilient urban planning. Electric buses cut carbon emissions significantly; {{furthermore|furthermore}}, they reduce traffic noise along crowded streets. {{moreover|Moreover}}, shaded bicycle lanes encourage commuters to leave private vehicles at home. {{in_addition|In addition}}, municipalities are turning flat concrete rooftops into community gardens. {{besides|Besides}} cooling apartment blocks in summer, these green roofs absorb heavy rainfall before it floods street drains. European cities have expanded urban forests; {{likewise|likewise}}, Asian megacities are restoring wetlands along riverbanks. {{similarly|Similarly}}, coastal towns are planting mangrove belts to weaken storm surges. Several municipalities have already set measurable targets; {{for_instance|for instance}}, Barcelona regulates park watering through soil sensors. Ultimately, urban resilience relies on two core pillars, {{namely|namely}} preventive engineering and sustained public cooperation.'
      ],
      translationParagraphs: [
        'Yirmi birinci yüzyıl öncesinde, çoğu şehir uzun vadeli iklim planları olmadan hızla büyüdü. Ancak aşırı sıcak hava dalgaları ve kıyı fırtınalarıyla geçen on yılların ardından, şehir plancıları modern güvenceler inşa edilmedikçe geleneksel altyapının sakinleri koruyamayacağını fark etti. Uzmanlar, belediyeler inşaatı yeşil alanlar ve güvenilir drenajla dengelediği sürece hızlı büyümenin güvenli kalacağını vurgulamaktadır. Yeni konut bölgeleri, mühendislerin geçirgen kaldırımlar ve taşkın bariyerleri eklemesi şartıyla izin almaktadır. Hükümetler eskiyen su borularını hızla yenilemelidir; aksi takdirde şiddetli kuraklıklar büyük mahallelerde günlük yaşamı aksatacaktır.',
        'Yer altına akıllı sensör ağları kurulur kurulmaz, mühendisler boru sızıntılarını dakikalar içinde tespit edebilir. Acil durum ekipleri, basınç seviyeleri normal sınırların altına düşer düşmez otomatik uyarılar alır. Birçok hastane ayrıca şiddetli fırtınaların bölgesel elektrik hatlarına zarar vermesi ihtimaline karşı güneş enerjili batarya bankaları bulundurur. Acil durumlarda bu yedek sistemler, teknisyenler şebeke elektriğini geri getirene kadar yoğun bakım ünitelerini çalışır durumda tutar. Bu sırada, şehir trafik merkezleri tıkanıklığı önlemek için sinyal sürelerini gerçek zamanlı olarak ayarlar. Özel acil durum şeritleri, yoğun saatlerde ana caddeler tıkalı olsa bile ambulansların hastalara hızlı ulaşmasını sağlar.',
        'Temiz ulaşım da dirençli şehir planlamasında hayati bir rol oynar. Elektrikli otobüsler karbon salımını önemli ölçüde azaltır; dahası, kalabalık caddeler boyunca trafik gürültüsünü düşürür. Üstelik, gölgelikli bisiklet yolları işe gidip gelenleri özel araçlarını evde bırakmaya teşvik eder. Ek olarak, belediyeler düz beton çatıları topluluk bahçelerine dönüştürmektedir. Yazın apartman bloklarını serinletmenin yanı sıra, bu yeşil çatılar sokak giderlerini taşmadan önce şiddetli yağmur suyunu emer. Avrupa şehirleri kent ormanlarını genişletmiştir; benzer şekilde, Asya mega kentleri nehir kıyılarındaki sulak alanları restore etmektedir. Aynı biçimde, kıyı kasabaları fırtına kabarmalarını zayıflatmak için mangrov kuşakları dikmektedir. Birçok belediye şimdiden ölçülebilir hedefler koymuştur; örneğin, Barselona park sulamasını toprak sensörleriyle düzenler. Sonuç olarak, kentsel direnç iki temel direğe, yani önleyici mühendisliğe ve sürdürülebilir halk iş birliğine dayanır.'
      ],
      grammarNotes: [
        {
          title: 'Zaman Bağlaçlarında will Kullanılmaz (Once / As soon as / Until)',
          detail: '"Once smart sensor networks are installed..." ve "...until technicians restore grid electricity" yapılarında anlam geleceğe veya genel kurala dönük olsa bile zaman bağlacının içindeki fiil will almaz; Present Simple (V1 / is-are + V3) kullanılır.'
        },
        {
          title: 'Edat + İsim Grubu vs. Bağlaç + Tam Cümle',
          detail: '"Prior to the twenty-first century" ve "following decades of extreme heatwaves" ifadelerinde prior to ve following arkasından tam cümle değil, yalnızca isim tamlaması almıştır.'
        },
        {
          title: 'Besides + V-ing Yapısı',
          detail: '"Besides cooling apartment blocks..." ifadesinde besides edat görevindedir; İngilizcede edatlardan sonra fiil gelirse daima -ing (gerund) takısı alır.'
        }
      ],
      questions: [
        {
          id: 'm7-r1',
          prompt: 'According to the passage, under what condition are new housing districts granted building permits?',
          options: [
            'Only after all aging water pipes in the country are replaced',
            'When construction firms pay extra taxes for coastal mangrove belts',
            'As long as engineers incorporate permeable pavements and flood barriers',
            'Provided that every apartment building installs solar battery banks',
            'Only if private vehicles are banned from central avenues during rush hour'
          ],
          answer: 2,
          explanation: 'İlk paragrafta "New housing districts receive permits provided that engineers include permeable pavements and flood barriers" ifadesi yer alır.'
        },
        {
          id: 'm7-r2',
          prompt: 'Why do many hospitals maintain solar battery banks according to the second paragraph?',
          options: [
            'To reduce monthly electricity expenses during normal summer weeks',
            'To supply backup power to traffic signal centers during gridlock',
            'To cool dense apartment blocks around the hospital campus',
            'To keep critical units operating if storms knock out regional power lines',
            'To run underground water leak sensors when rainfall drops'
          ],
          answer: 3,
          explanation: 'İkinci paragrafta hastanelerin fırtınaların bölgesel elektrik hatlarına zarar vermesi ihtimaline karşı yoğun bakım ünitelerini çalışır tutmak için batarya bankaları bulundurduğu belirtilir.'
        },
        {
          id: 'm7-r3',
          prompt: 'Which of the following best summarizes the green initiatives described in the third paragraph?',
          options: [
            'Clean public transit, green roofs, and nature restoration work together to boost urban resilience.',
            'European capitals focus only on electric buses, whereas Asian cities invest solely in soil sensors.',
            'Rooftop gardens fail to absorb rainwater unless cities remove concrete avenues completely.',
            'Citizen cooperation is much less important than buying expensive engineering equipment.',
            'Urban parks have already eliminated all flood risks across Mediterranean cities.'
          ],
          answer: 0,
          explanation: 'Üçüncü paragraf elektrikli otobüsler, bisiklet yolları, yeşil çatılar ve doğa restorasyonlarının kentsel direnci nasıl birlikte artırdığını özetler.'
        }
      ]
    },
    quiz: [
      {
        id: 'm7-q1',
        type: 'mcq',
        targetWordId: 'as_long_as',
        prompt: 'Agricultural exports will remain competitive ---- local farmers maintain strict quality standards.',
        options: ['unless', 'even if', 'as long as', 'prior to', 'otherwise'],
        answer: 2,
        explanation: 'Tarım ihracatının rekabetçi kalması, çiftçilerin kalite standartlarını koruması koşuluna bağlıdır: "as long as" (-diği sürece).'
      },
      {
        id: 'm7-q2',
        type: 'mcq',
        targetWordId: 'in_case',
        prompt: 'Visitors are strongly advised to carry bottled water ---- temperatures rise unexpectedly during the desert tour.',
        options: ['in case', 'until', 'unless', 'following', 'namely'],
        answer: 0,
        explanation: 'Sıcaklıkların yükselmesi ihtimaline karşı önceden önlem alma durumu: "in case" (-mesi ihtimaline karşı).'
      },
      {
        id: 'm7-q3',
        type: 'mcq',
        targetWordId: 'prior_to',
        prompt: 'All flight attendants must complete safety drills ---- joining any international commercial flight.',
        options: ['once', 'prior to', 'meanwhile', 'moreover', 'as soon as'],
        answer: 1,
        explanation: 'Boşluktan sonra tam cümle değil V-ing ("joining") geldiği için edat olan "prior to" (-den önce) seçilir.'
      },
      {
        id: 'm7-q4',
        type: 'mcq',
        targetWordId: 'otherwise',
        prompt: 'The factory must replace its worn filters immediately; ----, toxic fumes will exceed legal limits.',
        options: ['similarly', 'furthermore', 'namely', 'otherwise', 'besides'],
        answer: 3,
        explanation: '"Filtreler hemen değiştirilmeli; aksi takdirde zehirli duman yasal sınırı aşacak" anlamını "otherwise" verir.'
      },
      {
        id: 'm7-q5',
        type: 'mcq',
        targetWordId: 'until',
        prompt: 'The medical team will not release the test findings ---- every laboratory measurement is double-checked.',
        options: ['provided that', 'in addition', 'for instance', 'until', 'likewise'],
        answer: 3,
        explanation: '"not ... until" kalıbı "her ölçüm iki kez kontrol edilinceye kadar açıklamayacak" anlamını kurar.'
      },
      {
        id: 'm7-q6',
        type: 'mcq',
        targetWordId: 'following_prep',
        prompt: 'Eş Anlamlı: FOLLOWING the release of the annual audit, the board introduced stricter spending rules.',
        options: ['Prior to', 'After', 'Unless', 'Besides', 'Meanwhile'],
        answer: 1,
        explanation: 'Zaman edatı olarak "following" (-in ardından) = "after".'
      },
      {
        id: 'm7-q7',
        type: 'mcq',
        targetWordId: 'moreover',
        prompt: 'Eş Anlamlı: MOREOVER, regular exercise strengthens the heart and lowers resting blood pressure.',
        options: ['Otherwise', 'Similarly', 'In addition', 'Namely', 'Until'],
        answer: 2,
        explanation: '"moreover" (dahası, buna ek olarak) = "in addition".'
      },
      {
        id: 'm7-q8',
        type: 'mcq',
        targetWordId: 'namely',
        prompt: 'Eş Anlamlı: The research highlighted two urgent priorities, NAMELY clean drinking water and rural clinics.',
        options: ['specifically', 'likewise', 'otherwise', 'even if', 'in case'],
        answer: 0,
        explanation: 'Öncesindeki genel ifadeyi tek tek açıklayan "namely" (yani, özellikle) = "specifically".'
      },
      {
        id: 'm7-q9',
        type: 'text',
        targetWordId: 'unless',
        prompt: 'The rescue operation cannot succeed ---- local volunteers assist the firefighters.',
        trCue: 'yardım etmedikçe',
        acceptedAnswers: ['unless'],
        displayAnswer: 'unless',
        explanation: 'Olumsuz ana cümleden sonra "yerel gönüllüler yardım etmedikçe" anlamını içindeki olumsuzlukla "unless" sağlar.'
      },
      {
        id: 'm7-q10',
        type: 'text',
        targetWordId: 'for_instance',
        prompt: 'Several island nations have shifted to solar power; ----, Samoa now generates most of its daytime electricity from the sun.',
        trCue: 'örneğin',
        acceptedAnswers: ['for instance', 'for example'],
        displayAnswer: 'for instance',
        explanation: 'Noktalı virgülden sonra somut ülke örneği verildiği için "for instance" kullanılır.'
      }
    ]
  });

  window.YDS_DATA.vocabModules.push({
    id: 'vocab-08',
    number: 8,
    stage: 'Temel Çekirdek',
    title: 'Modül 08 — YDS Çekirdek Phrasal Verbs 1',
    shortTitle: 'Modül 08: Phrasal Verbs 1',
    level: 'A2–B1 -> YDS 75+',
    description: '20 Çekirdek Akademik Phrasal Verb · 4 Anlam Grubu',
    groups: [
      { id: 'A', title: 'Grup A — Uygulamak / Yol Açmak', color: 'emerald' },
      { id: 'B', title: 'Grup B — Belirtmek / Çözmek', color: 'sky' },
      { id: 'C', title: 'Grup C — Dayanmak / Açıklamak / Ertelemek', color: 'amber' },
      { id: 'D', title: 'Grup D — Reddetmek / Devralmak / Azaltmak', color: 'rose' }
    ],
    words: [
      {
        id: 'carry_out',
        group: 'A',
        word: 'carry out',
        ipa: '/ˈkær.i aʊt/',
        trPron: 'ke-ri aut',
        pos: 'öbek fiil',
        meaning: 'uygulamak, yürütmek, gerçekleştirmek',
        collocations: ['carry out a study', 'carry out an experiment', 'carry out reforms'],
        synonyms: ['conduct', 'execute', 'perform'],
        tip: 'YDS’de "research / survey / experiment / plan" kelimeleriyle en sık eşleşen phrasal verb’dür.',
        example: 'Biologists carried out a five-year study to track migratory birds across wetlands.',
        exampleTr: 'Biyologlar sulak alanlardaki göçmen kuşları izlemek için beş yıllık bir çalışma yürüttü.'
      },
      {
        id: 'bring_about',
        group: 'A',
        word: 'bring about',
        ipa: '/brɪŋ əˈbaʊt/',
        trPron: 'bring ı-baut',
        pos: 'öbek fiil',
        meaning: 'yol açmak, meydana getirmek, (değişim) sağlamak',
        collocations: ['bring about change', 'bring about a crisis', 'bring about reform'],
        synonyms: ['cause', 'trigger', 'induce'],
        tip: 'Büyük toplumsal, bilimsel veya ekonomik değişimlere yol açmayı anlatır.',
        example: 'Cheap digital sensors brought about a major transformation in weather forecasting.',
        exampleTr: 'Ucuz dijital sensörler hava tahminlerinde büyük bir dönüşüm meydana getirdi.'
      },
      {
        id: 'lead_to',
        group: 'A',
        word: 'lead to',
        ipa: '/liːd tuː/',
        trPron: 'liid tu',
        pos: 'öbek fiil',
        meaning: '-e yol açmak, -e neden olmak, -e götürmek',
        collocations: ['lead to growth', 'lead to serious problems', 'lead to discoveries'],
        synonyms: ['result in', 'cause', 'bring about'],
        tip: 'Yönü: [Sebep] + lead to + [Sonuç]. Arkasından isim veya V-ing gelebilir.',
        example: 'Long-term sleep deprivation can lead to poor concentration and weak immunity.',
        exampleTr: 'Uzun süreli uyku yoksunluğu zayıf odaklanmaya ve düşük bağışıklığa yol açabilir.'
      },
      {
        id: 'result_in',
        group: 'A',
        word: 'result in',
        ipa: '/rɪˈzʌlt ɪn/',
        trPron: 'ri-zalt in',
        pos: 'öbek fiil',
        meaning: 'ile sonuçlanmak, -e yol açmak',
        collocations: ['result in success', 'result in severe damage', 'result in job losses'],
        synonyms: ['lead to', 'cause', 'produce'],
        tip: 'Yön tuzağına dikkat: [Sebep] + result in + [Sonuç].',
        example: 'Careless chemical disposal can result in permanent contamination of groundwater.',
        exampleTr: 'Dikkatsiz kimyasal bertarafı yeraltı suyunun kalıcı kirlenmesiyle sonuçlanabilir.'
      },
      {
        id: 'result_from',
        group: 'A',
        word: 'result from',
        ipa: '/rɪˈzʌlt frɒm/',
        trPron: 'ri-zalt from',
        pos: 'öbek fiil',
        meaning: '-den kaynaklanmak, -in sonucunda ortaya çıkmak',
        collocations: ['result from stress', 'result from poor planning', 'result from climate shifts'],
        synonyms: ['stem from', 'arise from', 'originate from'],
        tip: 'result in’in tam tersi yöndedir: [Sonuç] + result from + [Sebep].',
        example: 'Many workplace injuries result from inadequate safety training and fatigue.',
        exampleTr: 'Birçok iş yeri yaralanması yetersiz güvenlik eğitiminden ve yorgunluktan kaynaklanır.'
      },
      {
        id: 'point_out',
        group: 'B',
        word: 'point out',
        ipa: '/pɔɪnt aʊt/',
        trPron: 'poynt aut',
        pos: 'öbek fiil',
        meaning: 'belirtmek, işaret etmek, dikkat çekmek',
        collocations: ['point out a flaw', 'point out that', 'point out the risks'],
        synonyms: ['highlight', 'indicate', 'note'],
        tip: 'Makale ve paragraf sorularında yazarın veya uzmanların vurguladığı noktayı aktarır.',
        example: 'Economists pointed out that rising housing costs reduce consumer savings.',
        exampleTr: 'Ekonomistler artan konut maliyetlerinin tüketici tasarruflarını azalttığına dikkat çekti.'
      },
      {
        id: 'figure_out',
        group: 'B',
        word: 'figure out',
        ipa: '/ˈfɪɡ.ər aʊt/',
        trPron: 'fi-gır aut',
        pos: 'öbek fiil',
        meaning: 'çözmek, anlamak, akıl erdirmek, hesaplamak',
        collocations: ['figure out how', 'figure out the cause', 'figure out a solution'],
        synonyms: ['solve', 'understand', 'determine'],
        tip: 'Düşünüp araştırarak bir sorunun çözümünü veya nedenini bulmayı ifade eder.',
        example: 'Scientists are still trying to figure out how migratory whales navigate across oceans.',
        exampleTr: 'Bilim insanları göçmen balinaların okyanuslar boyunca nasıl yön bulduğunu hâlâ çözmeye çalışıyor.'
      },
      {
        id: 'come_up_with',
        group: 'B',
        word: 'come up with',
        ipa: '/kʌm ʌp wɪð/',
        trPron: 'kam ap vid',
        pos: 'öbek fiil',
        meaning: '(fikir, plan, çözüm) bulmak, üretmek, ortaya atmak',
        collocations: ['come up with an idea', 'come up with a plan', 'come up with a solution'],
        synonyms: ['devise', 'propose', 'invent'],
        tip: 'Üç kelimeli ayrılmaz phrasal verb’dür; ardından neredeyse hep "idea / plan / solution" gelir.',
        example: 'Engineers had to come up with a low-cost filter for remote mountain villages.',
        exampleTr: 'Mühendisler uzak dağ köyleri için düşük maliyetli bir filtre bulmak zorunda kaldı.'
      },
      {
        id: 'deal_with',
        group: 'B',
        word: 'deal with',
        ipa: '/diːl wɪð/',
        trPron: 'diil vid',
        pos: 'öbek fiil',
        meaning: 'ele almak, ilgilenmek, başa çıkmak',
        collocations: ['deal with a crisis', 'deal with customers', 'deal with climate issues'],
        synonyms: ['handle', 'tackle', 'address'],
        tip: 'Hem "bir sorunla başa çıkmak" hem de "bir konuyu incelemek/ele almak" anlamında kullanılır.',
        example: 'This chapter deals with the economic effects of rapid urbanization.',
        exampleTr: 'Bu bölüm hızlı kentleşmenin ekonomik etkilerini ele almaktadır.'
      },
      {
        id: 'cope_with',
        group: 'B',
        word: 'cope with',
        ipa: '/kəʊp wɪð/',
        trPron: 'koup vid',
        pos: 'öbek fiil',
        meaning: '(zorluk, stres, krizle) başa çıkmak, göğüs germek',
        collocations: ['cope with stress', 'cope with rising demand', 'cope with harsh weather'],
        synonyms: ['manage', 'handle', 'endure'],
        tip: 'deal with’ten farklı olarak yalnızca zorlayıcı, yıpratıcı durumlarla mücadele için kullanılır.',
        example: 'Desert plants have specialized roots to cope with extreme water scarcity.',
        exampleTr: 'Çöl bitkileri aşırı su kıtlığıyla başa çıkmak için özelleşmiş köklere sahiptir.'
      },
      {
        id: 'rely_on',
        group: 'C',
        word: 'rely on',
        ipa: '/rɪˈlaɪ ɒn/',
        trPron: 'ri-lay on',
        pos: 'öbek fiil',
        meaning: '-e güvenmek, -e dayanmak, -e bel bağlamak',
        collocations: ['rely on renewable energy', 'rely on public transport', 'rely on data'],
        synonyms: ['depend on', 'count on', 'trust'],
        tip: 'Sıfat hali "reliable" (güvenilir) ve isim hali "reliance" (bağımlılık) YDS’de çok sık çıkar.',
        example: 'Island nations heavily rely on imported fuel unless they develop solar power.',
        exampleTr: 'Ada ülkeleri güneş enerjisi geliştirmedikçe büyük ölçüde ithal yakıta bel bağlar.'
      },
      {
        id: 'account_for',
        group: 'C',
        word: 'account for',
        ipa: '/əˈkaʊnt fɔːr/',
        trPron: 'ı-kaunt for',
        pos: 'öbek fiil',
        meaning: 'oluşturmak (% payını teşkil etmek); açıklamak, izah etmek',
        collocations: ['account for half of', 'account for the drop', 'account for 30 percent'],
        synonyms: ['make up', 'explain', 'constitute'],
        tip: 'YDS’de iki altın anlamı vardır: yüzdelerde "oluşturmak", neden sorulurken "açıklamak".',
        example: 'Transport and heating together account for nearly forty percent of urban emissions.',
        exampleTr: 'Ulaşım ve ısınma birlikte kentsel emisyonların neredeyse yüzde kırkını oluşturur.'
      },
      {
        id: 'give_rise_to',
        group: 'C',
        word: 'give rise to',
        ipa: '/ɡɪv raɪz tuː/',
        trPron: 'giv rayz tu',
        pos: 'öbek fiil',
        meaning: 'doğurmak, yol açmak, sebep olmak',
        collocations: ['give rise to tension', 'give rise to debate', 'give rise to new theories'],
        synonyms: ['cause', 'generate', 'provoke'],
        tip: 'Akademik metinlerde "trigger / bring about" yerine resmi bir neden-sonuç ifadesi olarak çıkar.',
        example: 'Unequal access to high-speed internet can give rise to serious educational gaps.',
        exampleTr: 'Yüksek hızlı internete eşitsiz erişim ciddi eğitim açıklarına yol açabilir.'
      },
      {
        id: 'put_off',
        group: 'C',
        word: 'put off',
        ipa: '/pʊt ɒf/',
        trPron: 'put of',
        pos: 'öbek fiil',
        meaning: 'ertelemek; (hevesini) kaçırmak',
        collocations: ['put off a meeting', 'put off decisions', 'put off repairs'],
        synonyms: ['postpone', 'delay', 'defer'],
        tip: 'Bir işi daha sonraki bir tarihe bırakmaktır; iptal etmek (call off) ile karıştırma.',
        example: 'The aviation agency decided to put off the satellite launch due to strong winds.',
        exampleTr: 'Havacılık kurumu şiddetli rüzgârlar nedeniyle uydu fırlatışını ertelemeye karar verdi.'
      },
      {
        id: 'call_off',
        group: 'C',
        word: 'call off',
        ipa: '/kɔːl ɒf/',
        trPron: 'kol of',
        pos: 'öbek fiil',
        meaning: 'iptal etmek, durdurmak, vazgeçmek',
        collocations: ['call off an event', 'call off a strike', 'call off the search'],
        synonyms: ['cancel', 'abandon', 'halt'],
        tip: 'put off erteler (sonra yapılır), call off tamamen iptal eder (hiç yapılmaz).',
        example: 'Organizers had to call off the outdoor festival when heavy flooding hit the valley.',
        exampleTr: 'Vadiyi şiddetli sel vurduğunda organizatörler açık hava festivalini iptal etmek zorunda kaldı.'
      },
      {
        id: 'turn_down',
        group: 'D',
        word: 'turn down',
        ipa: '/tɜːn daʊn/',
        trPron: 'törn daun',
        pos: 'öbek fiil',
        meaning: 'reddetmek, geri çevirmek; (sesi, ısıyı) kısmak',
        collocations: ['turn down an offer', 'turn down a request', 'turn down the volume'],
        synonyms: ['reject', 'decline', 'refuse'],
        tip: 'YDS cümlelerinde çoğunlukla "offer / proposal / application" ile "reddetmek" anlamında çıkar.',
        example: 'The university turned down the funding proposal because its methodology was unclear.',
        exampleTr: 'Üniversite, yöntemi belirsiz olduğu için finansman önerisini reddetti.'
      },
      {
        id: 'take_over',
        group: 'D',
        word: 'take over',
        ipa: '/teɪk ˈəʊ.vər/',
        trPron: 'teyk ou-vır',
        pos: 'öbek fiil',
        meaning: 'devralmak, kontrolü ele geçirmek, üstlenmek',
        collocations: ['take over a company', 'take over leadership', 'take over operations'],
        synonyms: ['assume control', 'acquire', 'succeed'],
        tip: 'Bir görevi, yönetimi veya şirketi bir başkasından devralmayı ifade eder.',
        example: 'A regional cooperative will take over management of the local railway next month.',
        exampleTr: 'Bölgesel bir kooperatif gelecek ay yerel demiryolunun yönetimini devralacak.'
      },
      {
        id: 'make_up_for',
        group: 'D',
        word: 'make up for',
        ipa: '/meɪk ʌp fɔːr/',
        trPron: 'meyk ap for',
        pos: 'öbek fiil',
        meaning: 'telafi etmek, açığını kapatmak',
        collocations: ['make up for lost time', 'make up for delays', 'make up for shortages'],
        synonyms: ['compensate for', 'offset', 'balance out'],
        tip: 'Üç parçalı kalıptır; "compensate for" ile birebir eş anlamlıdır.',
        example: 'Higher productivity in autumn helped factories make up for summer power cuts.',
        exampleTr: 'Sonbahardaki daha yüksek verimlilik fabrikaların yaz elektrik kesintilerini telafi etmesine yardımcı oldu.'
      },
      {
        id: 'break_down',
        group: 'D',
        word: 'break down',
        ipa: '/breɪk daʊn/',
        trPron: 'breyk daun',
        pos: 'öbek fiil',
        meaning: 'bozulmak, arızalanmak; parçalara ayırmak; ayrıştırmak',
        collocations: ['break down waste', 'break down data', 'machines break down'],
        synonyms: ['malfunction', 'decompose', 'analyze'],
        tip: 'Biyolojide "maddeleri ayrıştırmak", teknik metinde "arızalanmak", analizde "alt parçalara bölmek"tir.',
        example: 'Certain soil bacteria can break down plastic waste into harmless compounds.',
        exampleTr: 'Bazı toprak bakterileri plastik atıkları zararsız bileşiklere ayrıştırabilir.'
      },
      {
        id: 'cut_down_on',
        group: 'D',
        word: 'cut down on',
        ipa: '/kʌt daʊn ɒn/',
        trPron: 'kat daun on',
        pos: 'öbek fiil',
        meaning: '(tüketimi, harcamayı) azaltmak, kısmak',
        collocations: ['cut down on sugar', 'cut down on emissions', 'cut down on spending'],
        synonyms: ['reduce', 'curb', 'decrease'],
        tip: 'Bir alışkanlığı veya tüketimi tamamen bırakmaktan (give up) değil, miktarını azaltmaktan söz eder.',
        example: 'Many households are trying to cut down on single-use packaging to reduce waste.',
        exampleTr: 'Birçok hane atığı azaltmak için tek kullanımlık ambalajları kısmaya çalışıyor.'
      }
    ],
    nuances: [
      {
        title: 'result in vs. result from',
        body: '[Sebep] + result in + [Sonuç] ("-e yol açmak / ile sonuçlanmak") iken [Sonuç] + result from + [Sebep] ("-den kaynaklanmak") anlamına gelir.'
      },
      {
        title: 'put off vs. call off',
        body: 'put off bir toplantıyı, fırlatmayı veya işi daha ileri bir tarihe ertelemektir (postpone); call off ise planlanan etkinliği tamamen iptal etmektir (cancel).'
      },
      {
        title: 'deal with vs. cope with',
        body: 'İkisi de "başa çıkmak" anlamında kullanılır; ancak deal with ayrıca akademik yazıda "bir konuyu incelemek / ele almak" (This article deals with...) anlamını da taşır, cope with ise zorluğa dayanma gücünü vurgular.'
      }
    ],
    reading: {
      title: 'Reinventing Hospital Logistics',
      paragraphs: [
        'Recently, a team of engineers and doctors {{carry_out|carried out}} a comprehensive audit of rural hospital supply chains. Their report {{point_out|pointed out}} that nearly thirty percent of medical delays {{result_from|result from}} outdated inventory tracking rather than lack of medicine. Emergency shipping fees alone {{account_for|account for}} a huge share of annual clinic budgets. When clinics {{rely_on|rely on}} manual paper records, minor clerical errors often {{lead_to|lead to}} missing supplies and {{give_rise_to|give rise to}} treatment bottlenecks.',
        'To fix these problems, planners first needed to {{figure_out|figure out}} why delivery schedules frequently {{break_down|broke down}} during winter storms. Working with local software developers, they {{come_up_with|came up with}} a cloud platform that predicts shortages weeks in advance. Although early critics tried to {{turn_down|turn down}} the costly pilot project, initial trials quickly {{bring_about|brought about}} measurable improvements. Automated alerts now help nurses {{deal_with|deal with}} sudden spikes in demand and {{cope_with|cope with}} seasonal flu waves without panic.',
        'Previously, managers had to {{put_off|put off}} routine maintenance or even {{call_off|call off}} community vaccination days when shipments arrived late. Today, real-time tracking {{result_in|results in}} faster restocking and helps hospitals {{cut_down_on|cut down on}} expired medicine waste. As regional health boards {{take_over|take over}} coordination across districts, shared warehouses help clinics {{make_up_for|make up for}} sudden supply disruptions.'
      ],
      translationParagraphs: [
        'Yakın zamanda mühendis ve doktorlardan oluşan bir ekip, kırsal hastane tedarik zincirleri üzerinde kapsamlı bir denetim yürüttü. Raporları, tıbbi gecikmelerin neredeyse yüzde otuzunun ilaç eksikliğinden ziyade eski stok takibinden kaynaklandığına dikkat çekti. Tek başına acil nakliye ücretleri yıllık klinik bütçelerinin çok büyük bir payını oluşturmaktadır. Klinikler elle tutulan kâğıt kayıtlara bel bağladığında, küçük büro hataları sık sık eksik malzemelere yol açmakta ve tedavi darboğazlarını doğurmaktadır.',
        'Bu sorunları çözmek için plancıların önce teslimat takvimlerinin kış fırtınaları sırasında neden sık sık aksadığını çözmeleri gerekti. Yerel yazılım geliştiricilerle çalışarak kıtlıkları haftalar öncesinden tahmin eden bir bulut platformu geliştirdiler. İlk eleştirmenler maliyetli pilot projeyi reddetmeye çalışsa da başlangıç denemeleri hızla ölçülebilir iyileşmeler meydana getirdi. Otomatik uyarılar artık hemşirelerin talepteki ani sıçramalarla başa çıkmasına ve mevsimsel grip dalgalarını panik olmadan göğüslemesine yardımcı olmaktadır.',
        'Önceden yöneticiler sevkiyatlar geç ulaştığında rutin bakımları ertelemek veya hatta topluluk aşılama günlerini iptal etmek zorunda kalıyordu. Bugün gerçek zamanlı takip daha hızlı stok yenilemeyle sonuçlanmakta ve hastanelerin tarihi geçmiş ilaç israfını azaltmasına yardımcı olmaktadır. Bölgesel sağlık kurulları ilçeler arası koordinasyonu devraldıkça, ortak depolar kliniklerin ani tedarik kesintilerini telafi etmesine destek olmaktadır.'
      ],
      grammarNotes: [
        {
          title: 'Düzensiz Fiil Çekimleri (carry out, break down, come up with, bring about)',
          detail: 'Past Simple biçimlere dikkat edin: break -> broke down, come -> came up with, bring -> brought about. Phrasal verb çekimlenirken yalnızca ilk sözcük (fiil) zaman eki alır; edat değişmez.'
        },
        {
          title: 'Üç Parçalı Ayrılmaz Yapılar (come up with, cut down on, make up for)',
          detail: 'Üç kelimeden oluşan phrasal verb’lerde nesne araya girmez; isim daima en sona gelir (cut down on expired waste, make up for disruptions).'
        },
        {
          title: 'rather than ile Paralel İsim Grubu Karşılaştırması',
          detail: '"...result from outdated inventory tracking rather than lack of medicine" cümlesinde rather than ("-den ziyade") iki isim öbeğini karşılaştırarak asıl nedeni netleştirir.'
        }
      ],
      questions: [
        {
          id: 'm8-r1',
          prompt: 'According to the audit mentioned in the first paragraph, what is a major cause of medical delays in rural hospitals?',
          options: [
            'A complete absence of doctors in emergency wards',
            'Outdated inventory tracking systems and manual clerical errors',
            'Strict laws banning regional health boards from ordering medicine',
            'Patients refusing to attend community vaccination days',
            'Software platforms that charge excessive emergency shipping fees'
          ],
          answer: 1,
          explanation: 'İlk paragrafta tıbbi gecikmelerin neredeyse %30’unun ilaç eksikliğinden değil eski stok takibinden ve elle tutulan kayıtlardaki hatalardan kaynaklandığı belirtilir.'
        },
        {
          id: 'm8-r2',
          prompt: 'How did hospital planners solve the problem of delivery failures during winter storms?',
          options: [
            'By turning down all pilot projects proposed by software developers',
            'By returning from digital systems to manual paper records',
            'By developing a cloud platform that forecasts supply shortages weeks ahead',
            'By canceling routine hospital maintenance throughout the winter',
            'By asking nurses to deliver medicine to nearby clinics themselves'
          ],
          answer: 2,
          explanation: 'İkinci paragrafta plancıların yerel yazılım geliştiricilerle çalışarak kıtlıkları haftalar öncesinden tahmin eden bir bulut platformu geliştirdiği anlatılır.'
        },
        {
          id: 'm8-r3',
          prompt: 'What positive outcome is associated with real-time tracking and shared warehouses in the final paragraph?',
          options: [
            'Clinics no longer need any emergency medical shipments.',
            'Hospitals pay higher annual budgets for emergency shipping.',
            'Seasonal flu waves have been completely eradicated across rural towns.',
            'Restocking becomes faster, waste of expired medicine drops, and disruptions are offset.',
            'Local software developers take over clinical diagnosis from doctors.'
          ],
          answer: 3,
          explanation: 'Son paragrafta gerçek zamanlı takibin daha hızlı stok yenileme sağladığı, tarihi geçmiş ilaç israfını azalttığı ve ortak depoların ani kesintileri telafi ettiği ifade edilir.'
        }
      ]
    },
    quiz: [
      {
        id: 'm8-q1',
        type: 'mcq',
        targetWordId: 'account_for',
        prompt: 'Renewable sources such as wind and solar now ---- nearly half of the country\'s electricity production.',
        options: ['turn down', 'account for', 'put off', 'break down', 'call off'],
        answer: 1,
        explanation: 'Yüzdelik/oransal pay bildirilirken ("neredeyse yarısını oluşturur") "account for" kullanılır.'
      },
      {
        id: 'm8-q2',
        type: 'mcq',
        targetWordId: 'result_from',
        prompt: 'Most traffic accidents on icy mountain roads ---- excessive speed and worn tires.',
        options: ['result from', 'carry out', 'take over', 'come up with', 'make up for'],
        answer: 0,
        explanation: '[Sonuç: kazalar] + result from + [Sebep: aşırı hız ve aşınmış lastikler] yönü tam oturur.'
      },
      {
        id: 'm8-q3',
        type: 'mcq',
        targetWordId: 'put_off',
        prompt: 'Due to heavy fog at the airport, airline officials had to ---- the morning flight until noon.',
        options: ['figure out', 'rely on', 'put off', 'result in', 'break down'],
        answer: 2,
        explanation: '"until noon" (öğlene kadar) ifadesi uçuşun iptal edilmediğini, ileri bir saate ertelendiğini gösterir: "put off".'
      },
      {
        id: 'm8-q4',
        type: 'mcq',
        targetWordId: 'carry_out',
        prompt: 'The research institute plans to ---- a large-scale survey on remote working habits next spring.',
        options: ['cope with', 'carry out', 'result from', 'turn down', 'cut down on'],
        answer: 1,
        explanation: '"carry out a survey" (anket yürütmek) standart YDS eşdizimidir.'
      },
      {
        id: 'm8-q5',
        type: 'mcq',
        targetWordId: 'make_up_for',
        prompt: 'Extra weekend workshops helped the students ---- the classes they missed during the storm closure.',
        options: ['bring about', 'give rise to', 'point out', 'make up for', 'take over'],
        answer: 3,
        explanation: 'Kaçırılan derslerin açığını kapatmak/telafi etmek anlamında "make up for" kullanılır.'
      },
      {
        id: 'm8-q6',
        type: 'mcq',
        targetWordId: 'call_off',
        prompt: 'Eş Anlamlı: The city council decided to CALL OFF the outdoor concert because of severe lightning warnings.',
        options: ['postpone', 'cancel', 'execute', 'handle', 'explain'],
        answer: 1,
        explanation: '"call off" (tamamen iptal etmek) = "cancel". "postpone" ise "put off" demektir.'
      },
      {
        id: 'm8-q7',
        type: 'mcq',
        targetWordId: 'turn_down',
        prompt: 'Eş Anlamlı: The board TURNED DOWN the software contract after reviewing the high maintenance fees.',
        options: ['rejected', 'assumed', 'highlighted', 'reduced', 'caused'],
        answer: 0,
        explanation: '"turn down" (teklifi/sözleşmeyi reddetmek) = "reject".'
      },
      {
        id: 'm8-q8',
        type: 'mcq',
        targetWordId: 'cut_down_on',
        prompt: 'Eş Anlamlı: Doctors advised the patient to CUT DOWN ON processed sugar to stabilize blood glucose levels.',
        options: ['rely on', 'figure out', 'reduce', 'devise', 'decompose'],
        answer: 2,
        explanation: '"cut down on" (tüketimi azaltmak, kısmak) = "reduce".'
      },
      {
        id: 'm8-q9',
        type: 'text',
        targetWordId: 'come_up_with',
        prompt: 'Designers need to ---- a practical way to recycle used lithium batteries.',
        trCue: 'pratik bir yol bulmak / üretmek',
        acceptedAnswers: ['come up with'],
        displayAnswer: 'come up with',
        explanation: '"Bir fikir, yol veya çözüm bulmak/üretmek" anlamında "to + V1" ile "come up with" kullanılır.'
      },
      {
        id: 'm8-q10',
        type: 'text',
        targetWordId: 'rely_on',
        prompt: 'Small coastal communities often ---- fishing and tourism for their annual income.',
        trCue: 'bel bağlar / dayanır',
        acceptedAnswers: ['rely on', 'depend on'],
        displayAnswer: 'rely on',
        explanation: 'Geniş zamanda özne çoğul (communities) olduğu için yalın biçimde "rely on" gelir.'
      }
    ]
  });
})();
