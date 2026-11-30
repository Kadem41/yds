(function () {
  window.YDS_DATA = window.YDS_DATA || { grammarTests: [] };
  window.YDS_DATA.grammarTests.push({
    id: 'grammar-diag-01',
    title: 'Temel Gramer Seviye Tarama Testi (20 Soru)',
    subtitle: 'A2–B1 -> YDS 75+ Eksik Haritası · 7 Çekirdek Konu',
    topics: [
      { id: 'Tenses', label: 'Tenses (Zamanlar)', advice: 'Since/for, Past before Past ve bilimsel genel doğrulara odaklan.' },
      { id: 'Passive Voice', label: 'Passive Voice (Edilgen Yapı)', advice: 'be + V3, modal + be + V3 ve by + fail ipuçlarını çalış.' },
      { id: 'Modals', label: 'Modals (Kipler)', advice: 'must not vs don\'t have to ve must have V3 (geçmiş çıkarım) ayrımına bak.' },
      { id: 'Bağlaçlar', label: 'Bağlaçlar (Conjunctions)', advice: 'Cümle alan vs İsim öbeği alan bağlaçları (Although vs Despite) ayır.' },
      { id: 'Relative Clauses', label: 'Relative Clauses & Reductions', advice: 'who/which/where seçimi ve aktif (V-ing) / pasif (V3) kısaltmaları pekiştir.' },
      { id: 'Conditionals', label: 'Conditionals (If Clauses)', advice: 'Type 1 ve Type 3 (had V3 -> would have V3) zaman uyumlarını incele.' },
      { id: 'Noun Clause & Yapılar', label: 'Noun Clauses, Gerund & Edatlar', advice: 'Soru kelimesi bağlaçları, avoid + V-ing ve fiil-edat kalıplarını çalış.' }
    ],
    questions: [
      {
        id: 'gd-1',
        topic: 'Tenses',
        stem: 'Since the early 2000s, renewable energy technologies ---- rapidly in many developing countries.',
        options: ['grow', 'grew', 'have grown', 'are growing', 'had grown'],
        answer: 2,
        explanation: '"Since + geçmiş zaman" geçmişten bugüne süren bir gelişmeyi gösterir; Present Perfect (have grown) ister.'
      },
      {
        id: 'gd-2',
        topic: 'Tenses',
        stem: 'When the research team arrived at the archaeological site yesterday, local workers ---- the main gate.',
        options: ['uncover', 'had already uncovered', 'have uncovered', 'will uncover', 'are uncovering'],
        answer: 1,
        explanation: 'Dün ekip vardığında (arrived - Past Simple) işçiler daha önce zaten kapıyı çıkarmıştı -> Past Perfect (had already uncovered).'
      },
      {
        id: 'gd-3',
        topic: 'Tenses',
        stem: 'Water ---- at 100 degrees Celsius under standard atmospheric pressure.',
        options: ['boils', 'boiled', 'has boiled', 'is boiling', 'had boiled'],
        answer: 0,
        explanation: 'Bilimsel gerçekler ve doğa yasaları daima Simple Present (boils) ile ifade edilir.'
      },
      {
        id: 'gd-4',
        topic: 'Passive Voice',
        stem: 'The new vaccination program ---- by the Ministry of Health next month.',
        options: ['launches', 'was launched', 'has launched', 'will be launched', 'had launched'],
        answer: 3,
        explanation: '"by the Ministry" (tarafından) edilgen yapı, "next month" ise gelecek zaman gerektirir -> will be launched.'
      },
      {
        id: 'gd-5',
        topic: 'Passive Voice',
        stem: 'Several ancient manuscripts ---- during the restoration of the historic library last year.',
        options: ['discovered', 'were discovered', 'are discovering', 'have discovered', 'will discover'],
        answer: 1,
        explanation: 'El yazmaları kendi kendini keşfedemez (edilgen) ve "last year" geçmiş zamandır -> were discovered.'
      },
      {
        id: 'gd-6',
        topic: 'Passive Voice',
        stem: 'Air quality in large cities can ---- significantly by expanding public transportation.',
        options: ['improve', 'improved', 'be improved', 'have improved', 'improving'],
        answer: 2,
        explanation: 'Modal fiillerin edilgen hali "modal + be + V3" şeklinde kurulur -> can be improved.'
      },
      {
        id: 'gd-7',
        topic: 'Modals',
        stem: 'Drivers ---- wear seat belts at all times; it is required by law across the country.',
        options: ['must', 'might', 'could', 'would rather', 'used to'],
        answer: 0,
        explanation: '"required by law" (yasayla zorunlu) kesin zorunluluk modalı "must" ister.'
      },
      {
        id: 'gd-8',
        topic: 'Modals',
        stem: 'The roads are completely wet this morning; it ---- heavily during the night.',
        options: ['must rain', 'should rain', 'can\'t rain', 'might be raining', 'must have rained'],
        answer: 4,
        explanation: 'Sabah yolların ıslak olması gece yağdığına dair güçlü geçmiş çıkarımıdır -> must have rained.'
      },
      {
        id: 'gd-9',
        topic: 'Modals',
        stem: 'You ---- bring a dictionary to the exam hall, because all electronic and printed aids are prohibited.',
        options: ['don\'t have to', 'must not', 'might not', 'ought to', 'would'],
        answer: 1,
        explanation: '"prohibited" (yasak) ifadesi "must not" gerektirir. "don\'t have to" sadece "gerek yok" demektir.'
      },
      {
        id: 'gd-10',
        topic: 'Bağlaçlar',
        stem: '---- the heavy rain, the outdoor science festival attracted hundreds of visitors.',
        options: ['Although', 'Because', 'Despite', 'Even though', 'Since'],
        answer: 2,
        explanation: 'Boşluktan sonra cümle değil isim öbeği ("the heavy rain") geldiği için edat yapılı "Despite" (-e rağmen) seçilir.'
      },
      {
        id: 'gd-11',
        topic: 'Bağlaçlar',
        stem: 'Solar energy is becoming more affordable; ----, many remote villages still lack reliable electricity.',
        options: ['therefore', 'as a result', 'moreover', 'however', 'in addition'],
        answer: 3,
        explanation: 'İlk cümle olumlu gelişme, ikinci cümle olumsuz durum anlattığı için zıtlık bağlacı "however" (ancak) gerekir.'
      },
      {
        id: 'gd-12',
        topic: 'Bağlaçlar',
        stem: 'Many species are losing their natural habitats ---- rapid urban expansion and deforestation.',
        options: ['due to', 'because', 'although', 'whereas', 'unless'],
        answer: 0,
        explanation: '"rapid urban expansion and deforestation" bir isim öbeğidir; sebep bildiren "due to" (-den dolayı) gelir.'
      },
      {
        id: 'gd-13',
        topic: 'Relative Clauses',
        stem: 'The scientist ---- discovered the new antibiotic won an international award last week.',
        options: ['which', 'who', 'whom', 'whose', 'where'],
        answer: 1,
        explanation: 'Nitelendirilen isim kişi ("The scientist") ve boşluktan hemen sonra fiil geldiği için özne konumunda "who" kullanılır.'
      },
      {
        id: 'gd-14',
        topic: 'Relative Clauses',
        stem: 'Students ---- to improve their reading speed should practice with short academic texts every day.',
        options: ['aim', 'aimed', 'to aiming', 'are aiming', 'aiming'],
        answer: 4,
        explanation: '"Students who aim to improve..." etken sıfat cümleciğinin kısaltılmış hali V-ing ("aiming") olur.'
      },
      {
        id: 'gd-15',
        topic: 'Relative Clauses',
        stem: 'The conference room ---- the international summit will take place has been completely renovated.',
        options: ['which', 'who', 'where', 'whom', 'whose'],
        answer: 2,
        explanation: 'Mekân anlatan isimden sonra eksiksiz bir cümle ("the summit will take place") geldiği için "where" (= in which) kullanılır.'
      },
      {
        id: 'gd-16',
        topic: 'Conditionals',
        stem: 'If governments invest more in clean energy today, future generations ---- healthier cities.',
        options: ['will enjoy', 'enjoyed', 'would have enjoyed', 'had enjoyed', 'enjoy to'],
        answer: 0,
        explanation: 'If + Present Simple (invest) gerçekçi gelecek koşuludur (Type 1); ana cümlede "will + V1" gelir.'
      },
      {
        id: 'gd-17',
        topic: 'Conditionals',
        stem: 'If the company had tested the software more carefully last month, the system ---- yesterday.',
        options: ['will not crash', 'does not crash', 'did not crash', 'would not have crashed', 'would not crash'],
        answer: 3,
        explanation: 'If + had V3 ("had tested") ve geçmiş sonuç ("yesterday") -> Type 3: would not have crashed.'
      },
      {
        id: 'gd-18',
        topic: 'Noun Clause & Yapılar',
        stem: 'Scientists have not yet explained ---- some birds navigate thousands of kilometers without getting lost.',
        options: ['who', 'which', 'how', 'whose', 'whom'],
        answer: 2,
        explanation: '"Kuşların kaybolmadan binlerce km nasıl yön bulduğunu" anlamı için "how" gerekir.'
      },
      {
        id: 'gd-19',
        topic: 'Noun Clause & Yapılar',
        stem: 'Most researchers avoid ---- strong conclusions before collecting enough experimental data.',
        options: ['draw', 'drawing', 'to draw', 'drawn', 'to drawing'],
        answer: 1,
        explanation: '"avoid" fiili kendisinden sonra her zaman Gerund (V-ing) alır: avoid drawing.'
      },
      {
        id: 'gd-20',
        topic: 'Noun Clause & Yapılar',
        stem: 'Regular physical activity is closely linked ---- a lower risk of heart disease.',
        options: ['at', 'for', 'from', 'with in', 'to'],
        answer: 4,
        explanation: '"be linked to" (-ile bağlantılı olmak) sabit bir edat eşdizimidir.'
      }
    ]
  });
})();
