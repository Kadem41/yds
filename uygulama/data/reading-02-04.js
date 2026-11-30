(function () {
  window.YDS_DATA = window.YDS_DATA || {};
  window.YDS_DATA.readingPassages = window.YDS_DATA.readingPassages || [];

  window.YDS_DATA.readingPassages.push(
    {
      id: 'reading-02',
      number: 2,
      title: 'Urban Heat Islands and Green Cities',
      trTitle: 'Okuma 02 — Kentsel Isı Adaları ve Yeşil Şehirler',
      category: 'Çevre / İklim',
      level: 'B1+ -> B2',
      wordCount: 270,
      paragraphs: [
        [
          { sid: 'r2-s1', text: 'As global urbanization rapidly accelerates, many metropolitan areas are experiencing a troubling environmental {{phenomenon|phenomenon}} known as the urban heat island effect.' },
          { sid: 'r2-s2', text: 'Unlike rural landscapes covered with soil and forests, cities are dominated by dark asphalt roads and concrete buildings that {{absorb|absorb}} large amounts of solar radiation throughout the day.' },
          { sid: 'r2-s3', text: 'Because {{dense|dense}} urban structures also block natural wind corridors, trapped heat cannot escape easily after sunset.' },
          { sid: 'r2-s4', text: 'In addition, vehicles, factories, and air-conditioning units continuously {{emit|emit}} extra warmth and exhaust gases into narrow streets, keeping nighttime temperatures noticeably higher than in nearby countryside areas.' }
        ],
        [
          { sid: 'r2-s5', text: 'Rising city temperatures create serious public health and energy challenges, especially for {{vulnerable|vulnerable}} populations such as the elderly and low-income residents.' },
          { sid: 'r2-s6', text: 'During prolonged summer heatwaves, hospitalizations for heatstroke and respiratory stress rise sharply while electricity demand {{escalate|escalates}} due to heavy cooling use.' },
          { sid: 'r2-s7', text: 'Ironically, relying solely on mechanical air conditioning often worsens the underlying problem because cooling systems pump even more waste heat directly outdoors.' },
          { sid: 'r2-s8', text: 'Therefore, urban planners warn that simply expanding power grids will not solve thermal discomfort unless cities adopt smarter strategies to {{mitigate|mitigate}} excess heat at its source.' }
        ],
        [
          { sid: 'r2-s9', text: 'Fortunately, several practical and cost-effective design solutions are already transforming modern cities into noticeably cooler and more livable environments.' },
          { sid: 'r2-s10', text: 'Painting rooftops with light-colored, {{reflective|reflective}} coatings bounces sunlight back into the atmosphere instead of storing it inside buildings.' },
          { sid: 'r2-s11', text: 'Many municipalities also {{integrate|integrate}} rooftop gardens, shaded parks, and tree-lined avenues into neighborhoods, as healthy {{vegetation|vegetation}} cools the air naturally through evaporation.' },
          { sid: 'r2-s12', text: 'Studies from Singapore and Melbourne confirm that expanding urban greenery yields {{substantial|substantial}} drops in surface temperatures, proving that nature-based planning is essential for building truly climate-resilient and {{sustainable|sustainable}} cities.' }
        ]
      ],
      glossary: {
        phenomenon: {
          id: 'phenomenon',
          word: 'phenomenon',
          ipa: '/fəˈnɒm.ɪ.nən/',
          trPron: 'fı-no-mi-nın',
          pos: 'isim',
          meaning: 'olgu, doğa olayı, hadise',
          collocations: ['environmental phenomenon', 'natural phenomenon'],
          synonyms: ['occurrence', 'event'],
          tip: 'Çoğul hali düzensizdir: phenomena.',
          example: 'Urban warming is a well-documented environmental phenomenon.',
          exampleTr: 'Kentsel ısınma iyi belgelenmiş bir çevre olgusudur.'
        },
        absorb: {
          id: 'absorb',
          word: 'absorb',
          ipa: '/əbˈzɔːb/',
          trPron: 'ıb-zorb',
          pos: 'fiil',
          meaning: 'emmek, soğurmak',
          collocations: ['absorb solar radiation', 'absorb heat'],
          synonyms: ['soak up', 'take in'],
          tip: 'Zıt anlamlısı: reflect (yansıtmak).',
          example: 'Dark pavements absorb far more sunlight than grassy fields.',
          exampleTr: 'Koyu renkli kaldırımlar çimenlik alanlardan çok daha fazla güneş ışığı emer.'
        },
        dense: {
          id: 'dense',
          word: 'dense',
          ipa: '/dens/',
          trPron: 'dens',
          pos: 'sıfat',
          meaning: 'yoğun, sık, kalabalık',
          collocations: ['dense urban structures', 'dense fog'],
          synonyms: ['thick', 'packed', 'crowded'],
          tip: 'İsim hali density (yoğunluk).',
          example: 'Dense apartment blocks can restrict airflow in city centers.',
          exampleTr: 'Sıkışık apartman blokları şehir merkezlerinde hava akışını kısıtlayabilir.'
        },
        emit: {
          id: 'emit',
          word: 'emit',
          ipa: '/ɪˈmɪt/',
          trPron: 'i-mit',
          pos: 'fiil',
          meaning: 'yaymak, salmak',
          collocations: ['emit heat', 'emit greenhouse gases'],
          synonyms: ['release', 'discharge', 'give off'],
          tip: 'İsim hali emission (salım).',
          example: 'Older vehicles emit high levels of heat and exhaust fumes.',
          exampleTr: 'Eski araçlar yüksek düzeyde ısı ve egzoz gazı yayar.'
        },
        vulnerable: {
          id: 'vulnerable',
          word: 'vulnerable',
          ipa: '/ˈvʌl.nər.ə.bəl/',
          trPron: 'val-nı-rı-bıl',
          pos: 'sıfat',
          meaning: 'savunmasız, kırılgan, açık',
          collocations: ['vulnerable populations', 'vulnerable to heat'],
          synonyms: ['exposed', 'susceptible', 'at risk'],
          tip: 'Çoğunlukla "to" edatıyla kullanılır.',
          example: 'Elderly citizens are especially vulnerable to extreme summer heat.',
          exampleTr: 'Yaşlı yurttaşlar aşırı yaz sıcağına karşı özellikle savunmasızdır.'
        },
        escalate: {
          id: 'escalate',
          word: 'escalate',
          ipa: '/ˈes.kə.leɪt/',
          trPron: 'es-kı-leyt',
          pos: 'fiil',
          meaning: 'tırmanmak, artmak, şiddetlenmek',
          collocations: ['escalate rapidly', 'demand escalates'],
          synonyms: ['intensify', 'surge', 'rise'],
          tip: 'İsim hali escalation (tırmanma).',
          example: 'Cooling costs tend to escalate sharply during July and August.',
          exampleTr: 'Soğutma maliyetleri Temmuz ve Ağustos aylarında keskin biçimde artma eğilimindedir.'
        },
        mitigate: {
          id: 'mitigate',
          word: 'mitigate',
          ipa: '/ˈmɪt.ɪ.ɡeɪt/',
          trPron: 'mi-ti-geyt',
          pos: 'fiil',
          meaning: 'hafifletmek, etkisini azaltmak',
          collocations: ['mitigate excess heat', 'mitigate risks'],
          synonyms: ['alleviate', 'reduce', 'ease'],
          tip: 'YDS çevre ve kriz metinlerinin sık çıkan fiilidir.',
          example: 'Urban forests help mitigate the effects of summer heatwaves.',
          exampleTr: 'Kent ormanları yaz sıcak hava dalgalarının etkilerini hafifletmeye yardımcı olur.'
        },
        reflective: {
          id: 'reflective',
          word: 'reflective',
          ipa: '/rɪˈflek.tɪv/',
          trPron: 'ri-flek-tiv',
          pos: 'sıfat',
          meaning: 'yansıtıcı, geri yansıtan',
          collocations: ['reflective coatings', 'reflective surface'],
          synonyms: ['mirror-like'],
          tip: 'Fiili reflect (yansıtmak).',
          example: 'White roofs use reflective materials to keep upper floors cool.',
          exampleTr: 'Beyaz çatılar üst katları serin tutmak için yansıtıcı malzemeler kullanır.'
        },
        integrate: {
          id: 'integrate',
          word: 'integrate',
          ipa: '/ˈɪn.tɪ.ɡreɪt/',
          trPron: 'in-tı-greyt',
          pos: 'fiil',
          meaning: 'bütünleştirmek, eklemek, entegre etmek',
          collocations: ['integrate A into B', 'integrate greenery'],
          synonyms: ['incorporate', 'combine', 'merge'],
          tip: 'Genellikle "into" edatıyla kullanılır.',
          example: 'Planners should integrate bike lanes into every new street project.',
          exampleTr: 'Planlamacılar her yeni sokak projesine bisiklet yollarını entegre etmelidir.'
        },
        vegetation: {
          id: 'vegetation',
          word: 'vegetation',
          ipa: '/ˌvedʒ.ɪˈteɪ.ʃən/',
          trPron: 've-cı-tey-şın',
          pos: 'isim',
          meaning: 'bitki örtüsü, yeşillik',
          collocations: ['healthy vegetation', 'dense vegetation'],
          synonyms: ['greenery', 'flora', 'plant life'],
          tip: 'Sayılamayan (uncountable) isimdir.',
          example: 'Coastal vegetation protects sandy beaches against erosion.',
          exampleTr: 'Kıyı bitki örtüsü kumlu plajları erozyona karşı korur.'
        },
        substantial: {
          id: 'substantial',
          word: 'substantial',
          ipa: '/səbˈstæn.ʃəl/',
          trPron: 'sıb-sten-şıl',
          pos: 'sıfat',
          meaning: 'önemli ölçüde, kayda değer, büyük',
          collocations: ['substantial drops', 'substantial impact'],
          synonyms: ['significant', 'considerable', 'major'],
          tip: 'Miktar veya etki büyüklüğünü vurgular.',
          example: 'Even small parks can produce a substantial drop in local heat.',
          exampleTr: 'Küçük parklar bile yerel sıcaklıkta kayda değer bir düşüş sağlayabilir.'
        },
        sustainable: {
          id: 'sustainable',
          word: 'sustainable',
          ipa: '/səˈsteɪ.nə.bəl/',
          trPron: 'sıs-tey-nı-bıl',
          pos: 'sıfat',
          meaning: 'sürdürülebilir, uzun ömürlü',
          collocations: ['sustainable cities', 'sustainable energy'],
          synonyms: ['eco-friendly', 'viable', 'renewable'],
          tip: 'İsim hali sustainability (sürdürülebilirlik).',
          example: 'Public transit is vital for building sustainable metropolitan areas.',
          exampleTr: 'Toplu taşıma, sürdürülebilir büyükşehirler inşa etmek için hayati önem taşır.'
        }
      },
      sentenceSurgery: [
        {
          sid: 'r2-s2',
          label: 'Cümle 2 — Unlike Zıtlığı + V3 Kısaltma + Relative Clause',
          full: 'Unlike rural landscapes covered with soil and forests, cities are dominated by dark asphalt roads and concrete buildings that absorb large amounts of solar radiation throughout the day.',
          parts: [
            { role: 'Karşılaştırma + V3 Kısaltma', color: 'amber', text: 'Unlike rural landscapes covered with soil and forests', note: 'Toprak ve ormanlarla kaplı kırsal arazilerin aksine' },
            { role: 'Ana Edilgen Yapı', color: 'indigo', text: 'cities are dominated by dark asphalt roads and concrete buildings', note: 'Şehirler koyu asfalt yollar ve beton binalarca kaplanır' },
            { role: 'Sıfat Cümleciği (that)', color: 'emerald', text: 'that absorb large amounts of solar radiation throughout the day', note: 'Gün boyunca büyük miktarda güneş radyasyonu emen' }
          ]
        },
        {
          sid: 'r2-s8',
          label: 'Cümle 8 — Gerund Özne + Unless Koşul Cümlesi',
          full: 'Therefore, urban planners warn that simply expanding power grids will not solve thermal discomfort unless cities adopt smarter strategies to mitigate excess heat at its source.',
          parts: [
            { role: 'Ana Özne + Fiil', color: 'indigo', text: 'Therefore, urban planners warn', note: 'Bu nedenle şehir planlamacıları uyarmaktadır' },
            { role: 'Gerund Özne (that)', color: 'sky', text: 'that simply expanding power grids will not solve thermal discomfort', note: 'Yalnızca elektrik şebekelerini genişletmenin termal rahatsızlığı çözmeyeceğini' },
            { role: 'Koşul (unless)', color: 'rose', text: 'unless cities adopt smarter strategies to mitigate excess heat at its source', note: 'Şehirler aşırı ısıyı kaynağında hafifletmek için akıllı stratejiler benimsemedikçe' }
          ]
        },
        {
          sid: 'r2-s12',
          label: 'Cümle 12 — Kanıtlama + Participle Sonuç Yapısı',
          full: 'Studies from Singapore and Melbourne confirm that expanding urban greenery yields substantial drops in surface temperatures, proving that nature-based planning is essential for building truly climate-resilient and sustainable cities.',
          parts: [
            { role: 'Ana Özne + Fiil', color: 'indigo', text: 'Studies from Singapore and Melbourne confirm', note: 'Singapur ve Melbourne çalışmaları doğrulamaktadır' },
            { role: 'Nesne (that)', color: 'emerald', text: 'that expanding urban greenery yields substantial drops in surface temperatures', note: 'Kentsel yeşilliği artırmanın yüzey sıcaklıklarında kayda değer düşüş sağladığını' },
            { role: 'Sonuç Kısaltması (V-ing)', color: 'amber', text: 'proving that nature-based planning is essential for building truly climate-resilient and sustainable cities', note: 'Doğa temelli planlamanın iklim dirençli sürdürülebilir şehirler için şart olduğunu kanıtlayarak' }
          ]
        }
      ],
      questions: [
        {
          id: 'r2-q1',
          prompt: 'According to the passage, what prevents trapped daytime heat from leaving city streets after sunset?',
          options: [
            'Low-income neighborhoods lack access to modern power grids.',
            'Crowded urban buildings obstruct natural wind pathways.',
            'Rural forests reflect sunlight directly toward nearby cities.',
            'Rainwater evaporates too quickly from dark soil surfaces.',
            'Rooftop gardens hold warm air close to the ground overnight.'
          ],
          answer: 1,
          evidenceSid: 'r2-s3',
          explanation: '3. cümlede yoğun kentsel yapıların doğal rüzgâr koridorlarını engellemesi ("dense urban structures also block natural wind corridors") nedeniyle sıkışan ısının gün batımından sonra dışarı çıkamadığı belirtilir.'
        },
        {
          id: 'r2-q2',
          prompt: 'Why does the author describe mechanical air conditioning as ironic in the second paragraph?',
          options: [
            'It requires far less electricity than public health centers predict.',
            'It protects elderly residents without raising urban energy demand.',
            'It filters harmful exhaust gases out of narrow city streets.',
            'While cooling indoor spaces, it pushes extra waste heat outside and worsens warming.',
            'It stops functioning automatically during prolonged summer heatwaves.'
          ],
          answer: 3,
          evidenceSid: 'r2-s7',
          explanation: '7. cümlede klimaların içeriyi soğuturken dışarıya doğrudan daha fazla atık ısı pompalaması yüzünden asıl sorunu daha da kötüleştirdiği anlatılır.'
        },
        {
          id: 'r2-q3',
          prompt: 'How do plants and trees help lower temperatures in urban neighborhoods?',
          options: [
            'They naturally cool the surrounding air through the process of evaporation.',
            'They double the capacity of underground electricity cables.',
            'They trap solar radiation inside building materials during the day.',
            'They replace the need for light-colored reflective rooftops completely.',
            'They block summer winds from entering green parks and avenues.'
          ],
          answer: 0,
          evidenceSid: 'r2-s11',
          explanation: '11. cümle sağlıklı bitki örtüsünün buharlaşma yoluyla havayı doğal biçimde serinlettiğini ("cools the air naturally through evaporation") söyler.'
        },
        {
          id: 'r2-q4',
          prompt: 'What can be concluded from the studies in Singapore and Melbourne mentioned at the end of the passage?',
          options: [
            'Expanding electrical grids is the fastest way to cool concrete buildings.',
            'Nature-based planning works only in cities with cold winter climates.',
            'Increasing urban greenery produces significant surface cooling and supports sustainable cities.',
            'Reflective coatings are too expensive for modern municipalities to adopt.',
            'Hospitalizations during heatwaves cannot be reduced by urban design changes.'
          ],
          answer: 2,
          evidenceSid: 'r2-s12',
          explanation: '12. cümle Singapur ve Melbourne çalışmalarının yeşilliği artırmanın yüzey sıcaklıklarını önemli ölçüde düşürdüğünü doğrulayarak doğa temelli planlamanın sürdürülebilir şehirler için şart olduğunu kanıtladığını vurgular.'
        }
      ],
      translation: [
        'Küresel kentleşme hızla ivme kazanırken birçok büyükşehir alanı, kentsel ısı adası etkisi olarak bilinen kaygı verici bir çevresel olguyu deneyimlemektedir. Toprak ve ormanlarla kaplı kırsal arazilerin aksine şehirler, gün boyunca büyük miktarda güneş radyasyonunu emen koyu renkli asfalt yollar ve beton binalarla kaplıdır. Yoğun kentsel yapılar aynı zamanda doğal rüzgâr koridorlarını da engellediği için hapsolan ısı gün batımından sonra kolayca dışarı çıkamaz. Buna ek olarak araçlar, fabrikalar ve klima üniteleri dar sokaklara sürekli biçimde fazladan sıcaklık ve egzoz gazı yayarak gece sıcaklıklarını yakındaki kırsal alanlara kıyasla belirgin şekilde daha yüksek tutar.',
        'Yükselen şehir sıcaklıkları, özellikle yaşlılar ve düşük gelirli sakinler gibi savunmasız gruplar için ciddi halk sağlığı ve enerji sorunları yaratmaktadır. Uzayan yaz sıcak hava dalgaları sırasında sıcak çarpması ve solunum stresi nedeniyle hastaneye yatışlar keskin biçimde artarken yoğun soğutma kullanımı yüzünden elektrik talebi de tırmanmaktadır. İşin tuhaf yanı, yalnızca mekanik klimalara bel bağlamak çoğu zaman alttaki sorunu daha da kötüleştirir; çünkü soğutma sistemleri dışarıya doğrudan daha fazla atık ısı pompalar. Bu nedenle şehir planlamacıları, kentler aşırı ısıyı kaynağında hafifletmek için daha akıllı stratejiler benimsemedikçe yalnızca elektrik şebekelerini genişletmenin termal rahatsızlığı çözmeyeceği konusunda uyarmaktadır.',
        'Neyse ki birkaç pratik ve maliyet etkin tasarım çözümü modern şehirleri şimdiden belirgin şekilde daha serin ve yaşanabilir ortamlara dönüştürmektedir. Çatıları açık renkli, yansıtıcı kaplamalarla boyamak, güneş ışığını binaların içinde depolamak yerine atmosfere geri sektirir. Birçok belediye ayrıca mahallelere çatı bahçeleri, gölgeli parklar ve ağaçlı bulvarlar entegre etmektedir; zira sağlıklı bitki örtüsü buharlaşma yoluyla havayı doğal olarak serinletir. Singapur ve Melbourne\'den gelen çalışmalar, kentsel yeşilliği artırmanın yüzey sıcaklıklarında kayda değer düşüşler sağladığını doğrulamakta ve doğa temelli planlamanın iklim dirençli ve sürdürülebilir şehirler kurmak için vazgeçilmez olduğunu kanıtlamaktadır.'
      ]
    },

    {
      id: 'reading-03',
      number: 3,
      title: 'Artificial Intelligence in Medical Diagnostics',
      trTitle: 'Okuma 03 — Yapay Zekâ ve Tıbbi Teşhis',
      category: 'Teknoloji / Sağlık',
      level: 'B2',
      wordCount: 276,
      paragraphs: [
        [
          { sid: 'r3-s1', text: 'Over the past decade, artificial intelligence has emerged as a powerful force in modern healthcare, particularly in the field of {{diagnostic|diagnostic}} imaging.' },
          { sid: 'r3-s2', text: 'Machine learning algorithms trained on millions of X-rays, MRI scans, and pathology slides can now {{detect|detect}} early signs of tumors or cardiovascular disease within seconds.' },
          { sid: 'r3-s3', text: 'When an AI system spots a suspicious {{anomaly|anomaly}} in lung tissue, it highlights the exact region so that radiologists can inspect it immediately.' },
          { sid: 'r3-s4', text: 'Clinical trials demonstrate that combining automated software with specialist review improves screening {{precision|precision}} and significantly reduces the time patients wait for critical test results.' }
        ],
        [
          { sid: 'r3-s5', text: 'One major advantage of digital diagnostic tools is that computers do not suffer from visual {{fatigue|fatigue}} after reading hundreds of medical scans during long hospital shifts.' },
          { sid: 'r3-s6', text: 'Consequently, algorithms can identify {{subtle|subtle}} patterns in tissue density that exhausted clinicians might easily overlook under heavy workloads.' },
          { sid: 'r3-s7', text: 'Rather than replacing doctors, these systems are designed to {{assist|assist}} medical teams by filtering routine normal cases and prioritizing urgent ones.' },
          { sid: 'r3-s8', text: 'However, medical experts emphasize that high speed and accuracy alone are never sufficient when automated software tools influence critical life-or-death treatment decisions in busy hospitals.' }
        ],
        [
          { sid: 'r3-s9', text: 'To build genuine clinical trust, developers must ensure that AI models remain {{transparent|transparent}} so physicians understand why a particular risk score was generated.' },
          { sid: 'r3-s10', text: 'Furthermore, if training datasets lack diversity across age groups or ethnicities, algorithms may introduce dangerous {{bias|bias}} and perform poorly for underrepresented patient populations.' },
          { sid: 'r3-s11', text: 'Regulatory agencies therefore require hospitals to {{validate|validate}} every diagnostic model across independent local populations before adopting it in daily clinical care.' },
          { sid: 'r3-s12', text: 'Ultimately, continuous human {{oversight|oversight}} and ethical accountability remain {{indispensable|indispensable}}, reminding healthcare leaders that compassionate clinical judgment and smart technology always work best as complementary partners.' }
        ]
      ],
      glossary: {
        diagnostic: {
          id: 'diagnostic',
          word: 'diagnostic',
          ipa: '/ˌdaɪ.əɡˈnɒs.tɪk/',
          trPron: 'day-ıg-nos-tik',
          pos: 'sıfat',
          meaning: 'tanısal, teşhise yönelik',
          collocations: ['diagnostic imaging', 'diagnostic tool'],
          synonyms: ['analytical', 'clinical'],
          tip: 'İsim hali diagnosis (teşhis), fiili diagnose.',
          example: 'Early diagnostic tests increase recovery rates for cancer patients.',
          exampleTr: 'Erken tanısal testler kanser hastalarında iyileşme oranlarını artırır.'
        },
        detect: {
          id: 'detect',
          word: 'detect',
          ipa: '/dɪˈtekt/',
          trPron: 'di-tekt',
          pos: 'fiil',
          meaning: 'tespit etmek, saptamak, algılamak',
          collocations: ['detect early signs', 'detect a flaw'],
          synonyms: ['spot', 'identify', 'uncover'],
          tip: 'İsim hali detection (tespit).',
          example: 'Sensors can detect tiny gas leaks long before humans smell them.',
          exampleTr: 'Sensörler küçük gaz sızıntılarını insanlar kokusunu almadan çok önce tespit edebilir.'
        },
        anomaly: {
          id: 'anomaly',
          word: 'anomaly',
          ipa: '/əˈnɒm.ə.li/',
          trPron: 'ı-no-mı-li',
          pos: 'isim',
          meaning: 'anormallik, olağandışı durum',
          collocations: ['suspicious anomaly', 'detect an anomaly'],
          synonyms: ['irregularity', 'abnormality', 'deviation'],
          tip: 'Normal düzenin dışına çıkan bulgu demektir.',
          example: 'The MRI software flagged a small anomaly in the left lung.',
          exampleTr: 'MR yazılımı sol akciğerde küçük bir anormallik işaretledi.'
        },
        precision: {
          id: 'precision',
          word: 'precision',
          ipa: '/prɪˈsɪʒ.ən/',
          trPron: 'pri-si-jın',
          pos: 'isim',
          meaning: 'kesinlik, hassasiyet, tam doğruluk',
          collocations: ['screening precision', 'with great precision'],
          synonyms: ['accuracy', 'exactness'],
          tip: 'Sıfatı precise (kesin, tam).',
          example: 'Robotic instruments allow surgeons to operate with extraordinary precision.',
          exampleTr: 'Robotik aletler cerrahların olağanüstü hassasiyetle ameliyat yapmasına olanak tanır.'
        },
        fatigue: {
          id: 'fatigue',
          word: 'fatigue',
          ipa: '/fəˈtiːɡ/',
          trPron: 'fı-tiig',
          pos: 'isim',
          meaning: 'yorgunluk, bitkinlik',
          collocations: ['visual fatigue', 'chronic fatigue'],
          synonyms: ['exhaustion', 'weariness', 'tiredness'],
          tip: 'Zihinsel veya bedensel aşırı yorgunluğu anlatır.',
          example: 'Pilots must rest adequately to prevent decision errors caused by fatigue.',
          exampleTr: 'Pilotlar yorgunluğun yol açtığı karar hatalarını önlemek için yeterince dinlenmelidir.'
        },
        subtle: {
          id: 'subtle',
          word: 'subtle',
          ipa: '/ˈsʌt.əl/',
          trPron: 'sa-tıl',
          pos: 'sıfat',
          meaning: 'ince, güç fark edilen, belirsiz',
          collocations: ['subtle patterns', 'subtle difference'],
          synonyms: ['faint', 'delicate', 'slight'],
          tip: 'Yazılıştaki b harfi okunmaz.',
          example: "Trained analysts noticed subtle shifts in the patient's heart rhythm.",
          exampleTr: 'Eğitimli analistler hastanın kalp ritmindeki ince değişimleri fark etti.'
        },
        assist: {
          id: 'assist',
          word: 'assist',
          ipa: '/əˈsɪst/',
          trPron: 'ı-sist',
          pos: 'fiil',
          meaning: 'yardımcı olmak, desteklemek',
          collocations: ['assist medical teams', 'assist in'],
          synonyms: ['aid', 'help', 'support'],
          tip: 'İsim hali assistance (yardım).',
          example: 'Digital checklists assist nurses during busy emergency admissions.',
          exampleTr: 'Dijital kontrol listeleri yoğun acil kabullerinde hemşirelere yardımcı olur.'
        },
        transparent: {
          id: 'transparent',
          word: 'transparent',
          ipa: '/trænsˈpær.ənt/',
          trPron: 'trens-pe-rınt',
          pos: 'sıfat',
          meaning: 'şeffaf, anlaşılır, açık',
          collocations: ['remain transparent', 'transparent process'],
          synonyms: ['clear', 'open', 'understandable'],
          tip: 'İsim hali transparency (şeffaflık).',
          example: 'Clinical algorithms should be transparent so doctors can verify their logic.',
          exampleTr: 'Klinik algoritmalar doktorların mantığını doğrulayabilmesi için şeffaf olmalıdır.'
        },
        bias: {
          id: 'bias',
          word: 'bias',
          ipa: '/ˈbaɪ.əs/',
          trPron: 'ba-yıs',
          pos: 'isim',
          meaning: 'önyargı, yanlılık, sapma',
          collocations: ['introduce bias', 'statistical bias'],
          synonyms: ['prejudice', 'distortion', 'partiality'],
          tip: 'Sıfatı biased (yanlı).',
          example: 'Incomplete survey samples can create serious bias in economic forecasts.',
          exampleTr: 'Eksik anket örneklemleri ekonomik tahminlerde ciddi yanlılık yaratabilir.'
        },
        validate: {
          id: 'validate',
          word: 'validate',
          ipa: '/ˈvæl.ɪ.deɪt/',
          trPron: 've-li-deyt',
          pos: 'fiil',
          meaning: 'doğrulamak, geçerliliğini kanıtlamak',
          collocations: ['validate a model', 'empirically validated'],
          synonyms: ['confirm', 'verify', 'authenticate'],
          tip: 'İsim hali validation (doğrulama).',
          example: 'Scientists must validate new blood tests across multiple independent hospitals.',
          exampleTr: 'Bilim insanları yeni kan testlerini birden çok bağımsız hastanede doğrulamalıdır.'
        },
        oversight: {
          id: 'oversight',
          word: 'oversight',
          ipa: '/ˈəʊ.və.saɪt/',
          trPron: 'ou-vır-sayt',
          pos: 'isim',
          meaning: 'gözetim, denetim',
          collocations: ['human oversight', 'regulatory oversight'],
          synonyms: ['supervision', 'monitoring', 'control'],
          tip: 'YDS akademik bağlamlarda çoğunlukla "gözetim/denetim" anlamıyla çıkar.',
          example: 'Strict ethical oversight protects patient privacy in medical research.',
          exampleTr: 'Sıkı etik gözetim tıbbi araştırmalarda hasta mahremiyetini korur.'
        },
        indispensable: {
          id: 'indispensable',
          word: 'indispensable',
          ipa: '/ˌɪn.dɪˈspen.sə.bəl/',
          trPron: 'in-dis-pen-sı-bıl',
          pos: 'sıfat',
          meaning: 'vazgeçilmez, olmazsa olmaz',
          collocations: ['remain indispensable', 'indispensable tool'],
          synonyms: ['essential', 'vital', 'irreplaceable'],
          tip: 'Onsuz yapılamayacak kadar önemli olan şeyleri niteler.',
          example: 'Clean drinking water is indispensable for preventing infectious outbreaks.',
          exampleTr: 'Temiz içme suyu bulaşıcı salgınları önlemek için vazgeçilmezdir.'
        }
      },
      sentenceSurgery: [
        {
          sid: 'r3-s2',
          label: 'Cümle 2 — V3 Pasif Kısaltma + Çoklu Nesne',
          full: 'Machine learning algorithms trained on millions of X-rays, MRI scans, and pathology slides can now detect early signs of tumors or cardiovascular disease within seconds.',
          parts: [
            { role: 'Ana Özne', color: 'indigo', text: 'Machine learning algorithms', note: 'Makine öğrenimi algoritmaları' },
            { role: 'Edilgen Kısaltma (V3)', color: 'sky', text: 'trained on millions of X-rays, MRI scans, and pathology slides', note: 'Milyonlarca röntgen, MR ve patoloji lamı üzerinde eğitilen' },
            { role: 'Modal + Yüklem + Nesne', color: 'emerald', text: 'can now detect early signs of tumors or cardiovascular disease within seconds', note: 'Artık saniyeler içinde erken belirtileri tespit edebilmektedir' }
          ]
        },
        {
          sid: 'r3-s6',
          label: 'Cümle 6 — Sonuç Geçişi + Relative Clause',
          full: 'Consequently, algorithms can identify subtle patterns in tissue density that exhausted clinicians might easily overlook under heavy workloads.',
          parts: [
            { role: 'Sonuç Geçişi', color: 'amber', text: 'Consequently', note: 'Sonuç olarak (yorgunluk olmaması sayesinde)' },
            { role: 'Ana Özne + Fiil + Nesne', color: 'indigo', text: 'algorithms can identify subtle patterns in tissue density', note: 'Algoritmalar doku yoğunluğundaki ince örüntüleri saptayabilir' },
            { role: 'Sıfat Cümleciği (that)', color: 'rose', text: 'that exhausted clinicians might easily overlook under heavy workloads', note: 'Bitkin klinisyenlerin ağır iş yükü altında kolayca gözden kaçırabileceği' }
          ]
        },
        {
          sid: 'r3-s12',
          label: 'Cümle 12 — İkili Özne + Participle Hatırlatma',
          full: 'Ultimately, continuous human oversight and ethical accountability remain indispensable, reminding healthcare leaders that compassionate clinical judgment and smart technology always work best as complementary partners.',
          parts: [
            { role: 'Ana Özne + Fiil', color: 'indigo', text: 'Ultimately, continuous human oversight and ethical accountability remain indispensable', note: 'Nihayetinde sürekli insan gözetimi ve etik hesap verebilirlik vazgeçilmez kalır' },
            { role: 'Kısaltma (V-ing)', color: 'amber', text: 'reminding healthcare leaders', note: 'Sağlık liderlerine hatırlatarak' },
            { role: 'Noun Clause (that)', color: 'emerald', text: 'that compassionate clinical judgment and smart technology always work best as complementary partners', note: 'Şefkatli klinik yargı ile akıllı teknolojinin birbirini tamamlayan ortaklar olarak en iyi çalıştığını' }
          ]
        }
      ],
      questions: [
        {
          id: 'r3-q1',
          prompt: 'According to the passage, what happens when automated software is combined with specialist medical review?',
          options: [
            'Radiologists no longer need to inspect abnormal lung scans in person.',
            'Diagnostic accuracy rises and patients receive critical test results sooner.',
            'Hospitals stop using X-rays and rely entirely on pathology slides.',
            'Machine learning algorithms replace clinical trials for new tumors.',
            'Patients wait longer because every scan must be reviewed twice.'
          ],
          answer: 1,
          evidenceSid: 'r3-s4',
          explanation: '4. cümle otomatik yazılım ile uzman incelemesini birleştirmenin tarama hassasiyetini artırdığını ve hastaların bekleme süresini azalttığını vurgular.'
        },
        {
          id: 'r3-q2',
          prompt: 'Why can computer algorithms detect subtle tissue patterns that doctors might miss during long shifts?',
          options: [
            'Algorithms do not experience visual tiredness after examining hundreds of scans.',
            'Computers can change patient treatment plans without any human permission.',
            'Software ignores routine cases completely instead of filtering them.',
            'Clinicians refuse to use MRI scans during busy night shifts.',
            'Algorithms automatically delete datasets that lack ethnic diversity.'
          ],
          answer: 0,
          evidenceSid: 'r3-s5',
          explanation: '5. cümlede bilgisayarların uzun hastane nöbetlerinde yüzlerce taramayı okuduktan sonra görsel yorgunluk ("visual fatigue") yaşamadığı belirtilir.'
        },
        {
          id: 'r3-q3',
          prompt: 'What risk does the passage warn about when AI training datasets lack demographic diversity?',
          options: [
            'The software becomes too slow to process routine X-rays within seconds.',
            'Physicians lose the ability to understand normal radiology reports.',
            'Hospitals are forced to cancel regulatory oversight across local clinics.',
            'The models may introduce harmful bias and perform poorly for underrepresented patients.',
            'Developers must erase all older medical records before clinical testing.'
          ],
          answer: 3,
          evidenceSid: 'r3-s10',
          explanation: '10. cümlede yaş veya etnik çeşitlilikten yoksun veri setlerinin tehlikeli önyargı ("dangerous bias") yaratıp yeterince temsil edilmeyen hastalarda kötü sonuç verebileceği anlatılır.'
        },
        {
          id: 'r3-q4',
          prompt: "Which statement best summarizes the author's conclusion regarding AI in healthcare?",
          options: [
            'High diagnostic speed alone guarantees safe life-or-death medical decisions.',
            'Transparent AI systems should fully replace human clinicians in busy hospitals.',
            'Smart technology is most effective when paired with ongoing human supervision and clinical judgment.',
            'Regulatory agencies should prohibit automated imaging tools from daily hospital use.',
            'Ethical accountability matters only during software development, not during patient care.'
          ],
          answer: 2,
          evidenceSid: 'r3-s12',
          explanation: '12. cümlede sürekli insan gözetiminin vazgeçilmez olduğu, klinik yargı ile akıllı teknolojinin tamamlayıcı ortaklar olarak en iyi çalıştığı özetlenir.'
        }
      ],
      translation: [
        'Geçtiğimiz on yılda yapay zekâ, özellikle tanısal görüntüleme alanında modern sağlık hizmetlerinde güçlü bir unsur olarak ortaya çıkmıştır. Milyonlarca röntgen, MR taraması ve patoloji lamı üzerinde eğitilen makine öğrenimi algoritmaları artık tümörlerin veya kalp-damar hastalıklarının erken belirtilerini saniyeler içinde tespit edebilmektedir. Bir yapay zekâ sistemi akciğer dokusunda şüpheli bir anormallik saptadığında, radyologların hemen inceleyebilmesi için tam olarak ilgili bölgeyi işaretler. Klinik deneyler, otomatik yazılımı uzman hekim incelemesiyle birleştirmenin tarama hassasiyetini artırdığını ve hastaların kritik test sonuçları için beklediği süreyi önemli ölçüde azalttığını göstermektedir.',
        'Dijital tanı araçlarının başlıca avantajlarından biri, bilgisayarların uzun hastane nöbetlerinde yüzlerce tıbbi taramayı okuduktan sonra görsel yorgunluk yaşamamasıdır. Sonuç olarak algoritmalar, bitkin klinisyenlerin ağır iş yükü altında kolayca gözden kaçırabileceği doku yoğunluğundaki ince örüntüleri saptayabilmektedir. Bu sistemler doktorların yerini almak yerine rutin normal vakaları eleyip acil olanları önceliklendirerek tıbbi ekiplere yardımcı olmak üzere tasarlanmıştır. Ancak tıp uzmanları, otomatik yazılım araçları yoğun hastanelerde kritik hayati tedavi kararlarını etkilediğinde yüksek hız ve doğruluğun tek başına asla yeterli olmadığını vurgulamaktadır.',
        'Gerçek bir klinik güven inşa etmek için geliştiriciler, hekimlerin belirli bir risk puanının neden üretildiğini anlayabilmesi adına yapay zekâ modellerinin şeffaf kalmasını sağlamalıdır. Dahası, eğitim veri setleri yaş grupları veya etnik kökenler açısından çeşitlilikten yoksunsa, algoritmalar tehlikeli önyargılar üretebilir ve yeterince temsil edilmeyen hasta grupları için zayıf performans gösterebilir. Düzenleyici kurumlar bu nedenle hastanelerin her tanı modelini günlük klinik bakımda kullanmadan önce bağımsız yerel popülasyonlar üzerinde doğrulamasını şart koşmaktadır. Nihayetinde sürekli insan gözetimi ve etik hesap verebilirlik vazgeçilmez olmayı sürdürmekte; sağlık liderlerine şefkatli klinik yargı ile akıllı teknolojinin daima birbirini tamamlayan ortaklar olarak en iyi şekilde çalıştığını hatırlatmaktadır.'
      ]
    },

    {
      id: 'reading-04',
      number: 4,
      title: 'How the Silk Road Connected Ancient Civilizations',
      trTitle: 'Okuma 04 — Antik İpek Yolu Medeniyetleri Nasıl Bağladı?',
      category: 'Tarih / Arkeoloji',
      level: 'B2',
      wordCount: 289,
      paragraphs: [
        [
          { sid: 'r4-s1', text: 'Rather than being a single paved highway, the ancient Silk Road was an expansive {{network|network}} of overland and maritime trade routes linking East Asia with the Mediterranean world.' },
          { sid: 'r4-s2', text: 'Stretching across arid deserts, high mountain passes, and bustling ports from the second century BCE onward, this corridor carried Chinese silk as its most prized {{commodity|commodity}}.' },
          { sid: 'r4-s3', text: 'Yet commerce never flowed {{exclusively|exclusively}} in one direction, nor did caravans transport luxury textiles alone across continents.' },
          { sid: 'r4-s4', text: 'Along the way, {{merchant|merchants}} exchanged spices, glassware, precious metals, horses, and paper, turning distant oasis towns like Samarkand and Kashgar into vibrant centers where diverse economies could {{thrive|thrive}}.' }
        ],
        [
          { sid: 'r4-s5', text: 'Beyond material wealth, these commercial arteries played a vital role in scientific, artistic, and cultural exchange across much of Eurasia.' },
          { sid: 'r4-s6', text: 'Regular contact among travelers, diplomats, and scholars {{facilitate|facilitated}} the spread of papermaking, printing, magnetic compass navigation, and astronomical knowledge across linguistic and political borders.' },
          { sid: 'r4-s7', text: 'Major religious traditions such as Buddhism, Christianity, and Islam also moved along caravan trails, inspiring the {{transmission|transmission}} of new architectural techniques and visual motifs across distant regions.' },
          { sid: 'r4-s8', text: 'At the same time, deep interconnectedness carried hidden dangers, as infectious diseases could {{emerge|emerge}} in one region and travel rapidly along busy trade hubs to vulnerable populations.' }
        ],
        [
          { sid: 'r4-s9', text: 'Traveling the entire corridor was rarely accomplished by one individual because {{formidable|formidable}} deserts, extreme winters, and harsh mountain passes posed constant physical risks.' },
          { sid: 'r4-s10', text: 'Instead, valuable goods passed step by step through chains of regional intermediaries who knew local languages, terrain, and customs.' },
          { sid: 'r4-s11', text: 'After European explorers opened direct oceanic routes in the fifteenth century, overland Silk Road traffic {{gradually|gradually}} declined as maritime shipping became faster and considerably cheaper.' },
          { sid: 'r4-s12', text: 'Nevertheless, the historical {{legacy|legacy}} of this ancient network remains {{profound|profound}}, demonstrating how peaceful trade and shared curiosity can meaningfully connect distant human civilizations across centuries.' }
        ]
      ],
      glossary: {
        network: {
          id: 'network',
          word: 'network',
          ipa: '/ˈnet.wɜːk/',
          trPron: 'net-vörk',
          pos: 'isim',
          meaning: 'ağ, şebeke, bağlantı sistemi',
          collocations: ['trade network', 'expansive network'],
          synonyms: ['web', 'system', 'grid'],
          tip: 'Kara ve deniz hatlarının bütününü ifade eder.',
          example: 'Ancient ports formed a vast network connecting Asia and Europe.',
          exampleTr: 'Antik limanlar Asya ve Avrupa\'yı bağlayan geniş bir ağ oluşturdu.'
        },
        commodity: {
          id: 'commodity',
          word: 'commodity',
          ipa: '/kəˈmɒd.ə.ti/',
          trPron: 'kı-mo-dı-ti',
          pos: 'isim',
          meaning: 'ticari mal, emtia, ürün',
          collocations: ['prized commodity', 'basic commodity'],
          synonyms: ['good', 'merchandise', 'product'],
          tip: 'Ticareti yapılan somut mal anlamına gelir.',
          example: 'Salt was once as valuable a commodity as silver in desert trade.',
          exampleTr: 'Tuz bir zamanlar çöl ticaretinde gümüş kadar değerli bir emtiaydı.'
        },
        exclusively: {
          id: 'exclusively',
          word: 'exclusively',
          ipa: '/ɪkˈskluː.sɪv.li/',
          trPron: 'ik-skluu-siv-li',
          pos: 'zarf',
          meaning: 'yalnızca, sadece, münhasıran',
          collocations: ['exclusively in one direction', 'used exclusively'],
          synonyms: ['solely', 'only', 'purely'],
          tip: 'Sıfatı exclusive (özel, tek).',
          example: 'The harbor was not used exclusively for military ships.',
          exampleTr: 'Liman yalnızca askeri gemiler için kullanılmıyordu.'
        },
        merchant: {
          id: 'merchant',
          word: 'merchant',
          ipa: '/ˈmɜː.tʃənt/',
          trPron: 'mör-çınt',
          pos: 'isim',
          meaning: 'tüccar, tacir',
          collocations: ['wealthy merchant', 'merchant caravan'],
          synonyms: ['trader', 'dealer', 'vendor'],
          tip: 'Tarih ve ekonomi metinlerinin temel kelimesidir.',
          example: 'Silk Road merchants often rested in fortified inns called caravanserais.',
          exampleTr: 'İpek Yolu tüccarları sık sık kervansaray adı verilen korunaklı hanlarda konaklardı.'
        },
        thrive: {
          id: 'thrive',
          word: 'thrive',
          ipa: '/θraɪv/',
          trPron: 'thrayv',
          pos: 'fiil',
          meaning: 'gelişmek, serpilmek, refaha kavuşmak',
          collocations: ['thrive economically', 'thrive in'],
          synonyms: ['flourish', 'prosper', 'boom'],
          tip: 'Zor koşullara rağmen güçlenip büyümeyi anlatır.',
          example: 'Oasis cities continued to thrive wherever caravan routes intersected.',
          exampleTr: 'Vaha şehirleri kervan yollarının kesiştiği her yerde gelişmeyi sürdürdü.'
        },
        facilitate: {
          id: 'facilitate',
          word: 'facilitate',
          ipa: '/fəˈsɪl.ɪ.teɪt/',
          trPron: 'fı-si-li-teyt',
          pos: 'fiil',
          meaning: 'kolaylaştırmak, olanak sağlamak',
          collocations: ['facilitate exchange', 'facilitate learning'],
          synonyms: ['enable', 'ease', 'promote'],
          tip: 'YDS akademik metinlerinin en sık çıkan fiillerindendir.',
          example: 'Shared calendars facilitated seasonal trade across distant kingdoms.',
          exampleTr: 'Ortak takvimler uzak krallıklar arasındaki mevsimlik ticareti kolaylaştırdı.'
        },
        transmission: {
          id: 'transmission',
          word: 'transmission',
          ipa: '/trænzˈmɪʃ.ən/',
          trPron: 'trenz-mi-şın',
          pos: 'isim',
          meaning: 'aktarım, yayılma, bulaşma',
          collocations: ['transmission of ideas', 'disease transmission'],
          synonyms: ['transfer', 'spread', 'passage'],
          tip: 'Fiili transmit (iletmek, aktarmak).',
          example: 'Paper accelerated the transmission of scientific manuscripts across Eurasia.',
          exampleTr: 'Kâğıt, bilimsel el yazmalarının Avrasya boyunca aktarımını hızlandırdı.'
        },
        emerge: {
          id: 'emerge',
          word: 'emerge',
          ipa: '/ɪˈmɜːdʒ/',
          trPron: 'i-mörc',
          pos: 'fiil',
          meaning: 'ortaya çıkmak, belirmek',
          collocations: ['emerge in a region', 'emerge as'],
          synonyms: ['appear', 'arise', 'surface'],
          tip: 'Geçişsiz fiildir; asla passive kullanılmaz.',
          example: 'New musical instruments emerged where Persian and Chinese cultures met.',
          exampleTr: 'Fars ve Çin kültürlerinin buluştuğu yerlerde yeni müzik aletleri ortaya çıktı.'
        },
        formidable: {
          id: 'formidable',
          word: 'formidable',
          ipa: '/ˈfɔː.mɪ.də.bəl/',
          trPron: 'for-mi-dı-bıl',
          pos: 'sıfat',
          meaning: 'zorlu, çetin, ürkütücü büyüklükte',
          collocations: ['formidable deserts', 'formidable challenge'],
          synonyms: ['daunting', 'tough', 'intimidating'],
          tip: 'Aşılması güç engel veya rakibi niteler.',
          example: 'Crossing the Taklamakan Desert posed a formidable obstacle for travelers.',
          exampleTr: 'Taklamakan Çölü\'nü geçmek gezginler için çetin bir engel oluşturuyordu.'
        },
        gradually: {
          id: 'gradually',
          word: 'gradually',
          ipa: '/ˈɡrædʒ.u.ə.li/',
          trPron: 'gre-cu-ı-li',
          pos: 'zarf',
          meaning: 'yavaş yavaş, kademeli olarak',
          collocations: ['gradually decline', 'gradually shift'],
          synonyms: ['steadily', 'slowly', 'step by step'],
          tip: 'Ani değil, zamana yayılan değişimi bildirir.',
          example: 'Ocean shipping gradually replaced long overland camel caravans.',
          exampleTr: 'Okyanus taşımacılığı uzun kara deve kervanlarının yerini yavaş yavaş aldı.'
        },
        legacy: {
          id: 'legacy',
          word: 'legacy',
          ipa: '/ˈleɡ.ə.si/',
          trPron: 'le-gı-si',
          pos: 'isim',
          meaning: 'miras, tarihsel kalıt',
          collocations: ['historical legacy', 'lasting legacy'],
          synonyms: ['heritage', 'inheritance', 'imprint'],
          tip: 'Geçmişten bugüne kalan kalıcı etkiyi anlatır.',
          example: 'Multilingual inscriptions represent a rich cultural legacy of ancient trade.',
          exampleTr: 'Çok dilli yazıtlar antik ticaretin zengin bir kültürel mirasını temsil eder.'
        },
        profound: {
          id: 'profound',
          word: 'profound',
          ipa: '/prəˈfaʊnd/',
          trPron: 'prı-faund',
          pos: 'sıfat',
          meaning: 'derin, köklü, kapsamlı',
          collocations: ['profound impact', 'profound legacy'],
          synonyms: ['deep', 'far-reaching', 'intense'],
          tip: 'Yüzeysel olmayan kalıcı derinliği vurgular.',
          example: 'Printing had a profound effect on literacy throughout Europe and Asia.',
          exampleTr: 'Matbaa Avrupa ve Asya genelinde okuryazarlık üzerinde derin bir etki yarattı.'
        }
      },
      sentenceSurgery: [
        {
          sid: 'r4-s3',
          label: 'Cümle 3 — Yet Zıtlığı + Nor ile Devrik Yapı (Inversion)',
          full: 'Yet commerce never flowed exclusively in one direction, nor did caravans transport luxury textiles alone across continents.',
          parts: [
            { role: 'Zıtlık + İlk Cümle', color: 'indigo', text: 'Yet commerce never flowed exclusively in one direction', note: 'Ancak ticaret asla yalnızca tek yönde akmadı' },
            { role: 'Devrik Bağlaç (nor + did + S + V1)', color: 'rose', text: 'nor did caravans transport luxury textiles alone across continents', note: 'Ve kervanlar da kıtalar arasında yalnızca lüks kumaş taşımadı' }
          ]
        },
        {
          sid: 'r4-s4',
          label: 'Cümle 4 — Sıralı Nesneler + V-ing Sonuç + Where',
          full: 'Along the way, merchants exchanged spices, glassware, precious metals, horses, and paper, turning distant oasis towns like Samarkand and Kashgar into vibrant centers where diverse economies could thrive.',
          parts: [
            { role: 'Ana Özne + Fiil + Nesneler', color: 'indigo', text: 'Along the way, merchants exchanged spices, glassware, precious metals, horses, and paper', note: 'Yol boyunca tüccarlar çeşitli mallar değiş tokuş etti' },
            { role: 'Sonuç Kısaltması (V-ing)', color: 'amber', text: 'turning distant oasis towns like Samarkand and Kashgar into vibrant centers', note: 'Uzak vaha kentlerini canlı merkezlere dönüştürerek' },
            { role: 'Yer Cümleciği (where)', color: 'emerald', text: 'where diverse economies could thrive', note: 'Çeşitli ekonomilerin gelişebildiği' }
          ]
        },
        {
          sid: 'r4-s11',
          label: 'Cümle 11 — Zaman Cümlesi + Ana Cümle + Sebep (as)',
          full: 'After European explorers opened direct oceanic routes in the fifteenth century, overland Silk Road traffic gradually declined as maritime shipping became faster and considerably cheaper.',
          parts: [
            { role: 'Zaman Yan Cümlesi (After)', color: 'sky', text: 'After European explorers opened direct oceanic routes in the fifteenth century', note: 'Avrupalı kaşifler 15. yüzyılda doğrudan okyanus rotalarını açtıktan sonra' },
            { role: 'Ana Cümle', color: 'indigo', text: 'overland Silk Road traffic gradually declined', note: 'Kara İpek Yolu trafiği yavaş yavaş azaldı' },
            { role: 'Sebep Yan Cümlesi (as)', color: 'emerald', text: 'as maritime shipping became faster and considerably cheaper', note: 'Çünkü deniz taşımacılığı daha hızlı ve çok daha ucuz hale geldi' }
          ]
        }
      ],
      questions: [
        {
          id: 'r4-q1',
          prompt: 'Which statement accurately describes the physical nature of the ancient Silk Road?',
          options: [
            'It consisted of a single stone-paved highway built exclusively for Chinese silk.',
            'It operated solely across dry deserts without reaching any coastal ports.',
            'It was a broad network combining both land and sea trade routes across Eurasia.',
            'It connected Mediterranean harbors directly to Australia during antiquity.',
            'It carried luxury goods in only one direction from West to East.'
          ],
          answer: 2,
          evidenceSid: 'r4-s1',
          explanation: '1. cümle İpek Yolu\'nun tek bir asfalt/taş otoyol değil, Doğu Asya ile Akdeniz\'i bağlayan geniş bir kara ve deniz ticaret ağı ("expansive network of overland and maritime trade routes") olduğunu açıklar.'
        },
        {
          id: 'r4-q2',
          prompt: "According to the second paragraph, what hidden danger accompanied the Silk Road's trade connections?",
          options: [
            'Local scholars refused to share astronomical knowledge with foreign travelers.',
            'Infectious diseases could arise in one area and spread quickly along busy trade hubs.',
            'Paper manuscripts were frequently destroyed by sailors on maritime routes.',
            'Religious communities banned merchants from entering oasis cities.',
            'Printing presses caused severe linguistic conflicts along border towns.'
          ],
          answer: 1,
          evidenceSid: 'r4-s8',
          explanation: '8. cümlede bulaşıcı hastalıkların bir bölgede ortaya çıkıp işlek ticaret merkezleri boyunca hızla yayılabildiği ("infectious diseases could emerge ... and travel rapidly along busy trade hubs") belirtilir.'
        },
        {
          id: 'r4-q3',
          prompt: 'Why did a single traveler rarely complete the entire journey from East Asia to the Mediterranean?',
          options: [
            'Severe deserts, harsh winters, and steep mountain passes created constant physical hazards.',
            'Regional intermediaries prohibited foreign visitors from using local horses.',
            'Fifteenth-century European explorers blocked overland passes in Central Asia.',
            'Oasis towns like Samarkand lacked markets for spices and precious metals.',
            'Caravans were legally allowed to carry only paper and glassware.'
          ],
          answer: 0,
          evidenceSid: 'r4-s9',
          explanation: '9. cümle tek bir kişinin tüm rotayı nadiren tamamlamasının nedenini çetin çöller, sert kışlar ve zorlu dağ geçitlerinin doğurduğu fiziksel risklere bağlar.'
        },
        {
          id: 'r4-q4',
          prompt: 'What mainly caused overland Silk Road traffic to decline after the fifteenth century?',
          options: [
            'Silk production ceased completely throughout East Asia.',
            'Direct ocean shipping offered a faster and less expensive alternative.',
            'Merchants lost interest in trading spices, metals, and textiles.',
            'Extreme winter storms closed all Mediterranean seaports permanently.',
            'Scientific and cultural exchanges no longer depended on long-distance travel.'
          ],
          answer: 1,
          evidenceSid: 'r4-s11',
          explanation: '11. cümle 15. yüzyılda doğrudan okyanus rotalarının açılmasıyla deniz taşımacılığının daha hızlı ve ucuz hale geldiğini, bu yüzden kara trafiğinin azaldığını anlatır.'
        }
      ],
      translation: [
        'Tek bir taş döşeli otoyol olmaktan ziyade antik İpek Yolu, Doğu Asya\'yı Akdeniz dünyasına bağlayan geniş bir kara ve deniz ticaret rotaları ağıydı. MÖ ikinci yüzyıldan itibaren kurak çöller, yüksek dağ geçitleri ve hareketli limanlar boyunca uzanan bu koridor, en değerli ticari malı olarak Çin ipeğini taşıdı. Ancak ticaret hiçbir zaman yalnızca tek yönde akmadı; kervanlar da kıtalar arasında sadece lüks kumaşlar taşımadı. Yol boyunca tüccarlar baharat, cam eşya, değerli madenler, at ve kâğıt değiş tokuş ederek Semerkant ve Kaşgar gibi uzak vaha kentlerini çeşitli ekonomilerin gelişebildiği canlı merkezlere dönüştürdü.',
        'Maddi zenginliğin ötesinde bu ticari damarlar, Avrasya\'nın büyük bölümünde bilimsel, sanatsal ve kültürel alışverişte hayati bir rol oynadı. Gezginler, diplomatlar ve bilginler arasındaki düzenli temas, kâğıt yapımı, matbaacılık, manyetik pusula navigasyonu ve astronomi bilgisinin dilsel ve siyasi sınırlar ötesine yayılmasını kolaylaştırdı. Budizm, Hristiyanlık ve İslam gibi büyük dini gelenekler de kervan yolları boyunca ilerleyerek uzak bölgeler arasında yeni mimari tekniklerin ve görsel motiflerin aktarımına ilham verdi. Aynı zamanda bu derin karşılıklı bağlantı gizli tehlikeler de barındırıyordu; zira bulaşıcı hastalıklar bir bölgede ortaya çıkıp işlek ticaret merkezleri boyunca savunmasız topluluklara hızla yayılabiliyordu.',
        'Tüm koridoru baştan sona katetmek tek bir kişi tarafından nadiren başarılabiliyordu; çünkü çetin çöller, sert kışlar ve zorlu dağ geçitleri sürekli fiziksel riskler doğuruyordu. Bunun yerine değerli mallar, yerel dilleri, araziyi ve gelenekleri bilen bölgesel aracılar zinciri üzerinden adım adım el değiştirdi. Avrupalı kâşifler on beşinci yüzyılda doğrudan okyanus rotalarını açtıktan sonra, deniz taşımacılığı daha hızlı ve belirgin şekilde daha ucuz hale geldiği için kara İpek Yolu trafiği yavaş yavaş azaldı. Yine de bu kadim ağın tarihsel mirası derin varlığını korumakta; barışçıl ticaretin ve ortak merakın yüzyıllar boyunca uzak insan medeniyetlerini nasıl anlamlı biçimde bağlayabileceğini göstermektedir.'
      ]
    }
  );
})();
