(function () {
  window.YDS_DATA = window.YDS_DATA || {};
  window.YDS_DATA.questionTypeModules = window.YDS_DATA.questionTypeModules || [];

  window.YDS_DATA.questionTypeModules.push(
    {
      id: 'qtype-01',
      number: 1,
      title: 'Karma Modül 01 — Bilim, Sağlık ve Teknoloji Soruları',
      shortTitle: 'Karma Modül 01',
      level: 'B1+ -> B2 YDS Köprü',
      description: 'Tek modülde tüm YDS soru tipleri: Cloze Test (3), Cümle Tamamlama (2), Çeviri (2), Diyalog (1), Yakın Anlam (1), Paragraf Tamamlama (1), Anlam Bozan Cümle (1)',
      clozePassage: {
        title: 'Wearable Biosensors in Preventive Healthcare',
        text: 'Smartwatches and fitness bands have evolved far beyond simple step counters. Today, modern wearable biosensors can continuously monitor heart rate, blood oxygen levels, and sleep quality in real time. (1) ---- these devices cannot replace professional medical diagnoses, they provide valuable early warnings when irregular patterns appear. For instance, an algorithm that detects an unusual heart rhythm (2) ---- the user to consult a doctor before a minor issue becomes severe. In addition, medical researchers increasingly rely on anonymized data collected from millions of wearers to study long-term health trends. As sensor accuracy continues to improve, preventive healthcare is expected to (3) ---- significantly from clinic-based checkups to everyday life.'
      },
      questions: [
        {
          id: 'qt1-1',
          type: 'Cloze Test',
          tactic: 'Boşluktan sonra tam cümle (özne + fiil) mi yoksa isim öbeği mi geldiğine ve iki cümle arasındaki zıtlık/sebep ilişkisine bakın.',
          context: null,
          prompt: 'Parçadaki (1) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['Because', 'Despite', 'Although', 'Unless', 'Therefore'],
          answer: 2,
          explanation: 'Boşluktan sonra tam bir cümle ("these devices cannot replace...") geldiği için isim öbeği alan "Despite" elenir. Cümlenin ilk kısmı cihazların sınırını ("tıbbi teşhisin yerini alamaz"), ikinci kısmı ise olumlu katkısını ("değerli erken uyarılar sağlar") anlattığından zıtlık bağlacı "Although" (-e rağmen / -se de) doğrudur.'
        },
        {
          id: 'qt1-2',
          type: 'Cloze Test',
          tactic: 'Cümlenin ana öznesini bulup (relative clause içindeki fiile aldanmadan) etken/edilgen çatı ile paragrafın genel zaman uyumunu kontrol edin.',
          context: null,
          prompt: 'Parçadaki (2) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['encouraging', 'can encourage', 'is encouraged', 'had encouraged', 'was encouraging'],
          answer: 1,
          explanation: 'Özne "an algorithm [that detects an unusual heart rhythm]" tekil ve etken bir öznedir. Paragraf genel olarak geniş zamanla (have evolved, can monitor, rely on) ilerlediği ve algoritma kullanıcıyı teşvik eden taraf olduğu için etken ve şimdiki zaman uyumlu "can encourage" doğru seçenektir. "encouraging" cümleyi yüklemsiz bırakır; "is encouraged" ise edilgen olduğu için anlamı bozar.'
        },
        {
          id: 'qt1-3',
          type: 'Cloze Test',
          tactic: 'Boşluktan hemen sonraki edat (from ... to ...) ve cümledeki değişim yönü ipuçlarını yakalayarak en uygun akademik fiili seçin.',
          context: null,
          prompt: 'Parçadaki (3) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['collapse', 'restrict', 'hesitate', 'shift', 'ignore'],
          answer: 3,
          explanation: 'Boşluktan sonraki "from clinic-based checkups to everyday life" (klinik temelli kontrollerden günlük yaşama) kalıbı bir yön/odak değişimini anlatır. "shift from A to B" (A\'dan B\'ye kaymak/yönelmek) YDS\'de çok sık çıkan bir eşdizimdir.'
        },
        {
          id: 'qt1-4',
          type: 'Cümle Tamamlama',
          tactic: 'Bağlacın yönünü (zıtlık/sebep) belirleyin ve ilk cümledeki zaman ile özne referansını bozmayan tamamlayıcıyı seçin.',
          context: null,
          prompt: 'Although early telemedicine platforms struggled with slow internet connections and limited video quality, ----.',
          options: [
            'patients in remote regions still find it difficult to schedule online appointments',
            'many doctors refused to use digital tools during routine medical consultations',
            'modern high-speed networks have made remote consultations reliable and widely accessible',
            'most hospitals had already closed their traditional outpatient departments',
            'therefore, medical schools stopped offering courses on digital health technologies'
          ],
          answer: 2,
          explanation: '"Although" zıtlık bağlacı ilk cümledeki olumsuz başlangıç ("yavaş internet ve sınırlı görüntü kalitesiyle mücadele etti") ile ana cümlede olumlu bir gelişme bekler. C seçeneği modern yüksek hızlı ağların uzaktan muayeneleri güvenilir ve erişilebilir hale getirdiğini belirterek bu zıtlığı kusursuz tamamlar. E seçeneğinde "Although" ile "therefore" aynı cümlede birlikte kullanılamaz.'
        },
        {
          id: 'qt1-5',
          type: 'Cümle Tamamlama',
          tactic: 'Başta boşluk olan sorularda ana cümledeki "they/this" gibi zamirlerin karşılığını ve koşul-sonuç ilişkisini kontrol edin.',
          context: null,
          prompt: '----, vaccines can lose their effectiveness rapidly during transportation.',
          options: [
            'Unless they are stored within a strict temperature range',
            'Even though refrigeration equipment is available in every rural clinic',
            'Because modern laboratories have developed more stable formulas',
            'While healthcare workers always check the expiration dates carefully',
            'Once the immunization campaign reaches every school in the region'
          ],
          answer: 0,
          explanation: 'Ana cümle "aşılar taşıma sırasında etkinliğini hızla kaybedebilir" uyarısını vermektedir. A seçeneğindeki "Unless they are stored within a strict temperature range" (Katı bir sıcaklık aralığında saklanmadıkça) koşulu hem anlamı hem de "they -> vaccines" zamir uyumunu tam olarak sağlar.'
        },
        {
          id: 'qt1-6',
          type: 'Çeviri',
          tactic: 'Cümleyi bağlaç (yet) noktasından ikiye bölüp önce özne-yüklem kiplerini (can / must be made) seçeneklerde eleyin.',
          context: 'Artificial intelligence tools can analyze thousands of medical scans in seconds, yet final treatment decisions must still be made by experienced physicians.',
          prompt: 'Yukarıdaki İngilizce cümleye anlamca en yakın Türkçe cümleyi bulunuz.',
          options: [
            'Yapay zekâ araçları binlerce tıbbi taramayı saniyeler içinde analiz etse de deneyimli hekimler nihai tedavi kararlarını artık daha hızlı vermektedir.',
            'Deneyimli hekimler nihai tedavi kararlarını vermeden önce yapay zekâ araçlarıyla binlerce tıbbi taramayı saniyeler içinde incelemek zorundadır.',
            'Saniyeler içinde binlerce tıbbi taramayı analiz edebilen yapay zekâ araçları, deneyimli hekimlerin verdiği nihai tedavi kararlarının yerini alabilir.',
            'Yapay zekâ araçları binlerce tıbbi taramayı saniyeler içinde analiz edebilir; ancak nihai tedavi kararları yine de deneyimli hekimler tarafından verilmelidir.',
            'Binlerce tıbbi taramanın saniyeler içinde analiz edilebilmesi için deneyimli hekimlerin yapay zekâ araçlarından yararlanması gerekir.'
          ],
          answer: 3,
          explanation: 'Kaynak cümlede "can analyze" (analiz edebilir), "yet" (ancak) ve "must still be made by experienced physicians" (yine de deneyimli hekimler tarafından verilmelidir — edilgen zorunluluk) yapıları yer alır. Bu unsurların tamamını anlam eklemeden veya eksiltmeden karşılayan tek seçenek D\'dir.'
        },
        {
          id: 'qt1-7',
          type: 'Çeviri',
          tactic: 'Ana fiilin zamanını ("vurgulamaktadır" -> Simple Present) ve "yalnızca ... değil aynı zamanda" (not only ... but also) yapısını ilk adımda kontrol edin.',
          context: 'Araştırmacılar, düzenli fiziksel egzersizin yalnızca kalp sağlığını güçlendirmekle kalmayıp aynı zamanda yaşlı yetişkinlerde hafıza kaybı riskini de azalttığını vurgulamaktadır.',
          prompt: 'Yukarıdaki Türkçe cümleye anlamca en yakın İngilizce cümleyi bulunuz.',
          options: [
            'Researchers emphasized that regular physical exercise either strengthens heart health or reduces memory loss among older adults.',
            'Researchers emphasize that regular physical exercise not only strengthens heart health but also reduces the risk of memory loss in older adults.',
            'According to researchers, older adults who exercise regularly have stronger hearts than those who suffer from memory loss.',
            'Regular physical exercise is believed by researchers to strengthen heart health instead of reducing the risk of memory loss in older adults.',
            'Researchers emphasize that older adults must do regular physical exercise if they want to strengthen their hearts and avoid memory loss.'
          ],
          answer: 1,
          explanation: '"vurgulamaktadır" yüklemi şimdiki/geniş zaman ("emphasize") ister; bu nedenle "emphasized" (A) elenir. "yalnızca ... kalmayıp aynı zamanda ..." kalıbının tam karşılığı "not only ... but also" yapısındadır. Tüm ögeler B seçeneğinde eksiksiz eşleşmektedir.'
        },
        {
          id: 'qt1-8',
          type: 'Diyalog',
          tactic: 'Boşluktan hemen sonraki "Exactly" gibi onay ifadesine ve o cümledeki anahtar kavrama ("reliable sources") köprü kuran seçeneği arayın.',
          context: 'Dr. Selin: Have you noticed how many patients check their symptoms online before coming to the clinic?\nDr. Mert: Yes, and searching random websites often makes them unnecessarily anxious about minor headaches.\nDr. Selin: ----\nDr. Mert: Exactly. When guided toward reliable sources, patients actually arrive with clearer and more useful questions.',
          prompt: 'Yukarıdaki diyalogda boş bırakılan yere anlam akışına göre hangi ifade getirilmelidir?',
          options: [
            'That is why doctors should advise everyone to avoid reading any health articles on the internet.',
            'In my opinion, search engines are already replacing the need for face-to-face clinical examinations.',
            'I agree that random searches cause panic, yet banning technology from clinics seems unrealistic too.',
            'Still, if we point them to verified medical portals rather than forbidding online research, it could be helpful.',
            'Do you think patients spend too much money on unnecessary blood tests every winter?'
          ],
          answer: 3,
          explanation: 'Dr. Mert boşluktan hemen sonra "Kesinlikle. Güvenilir kaynaklara yönlendirildiklerinde hastalar aslında daha net sorularla geliyor." diyerek Dr. Selin\'in önerisini onaylamaktadır. D seçeneğindeki "point them to verified medical portals" (onları doğrulanmış tıbbi portallara yönlendirmek) ifadesi "reliable sources" ile birebir bağ kurar.'
        },
        {
          id: 'qt1-9',
          type: 'Yakın Anlam',
          tactic: '"Unless" (madıkça/medikçe = if not) koşul bağlacının olumsuz mantığını koruyan ve "even" vurgusunu kaybetmeyen seçeneği seçin.',
          context: 'Unless hospitals invest in regular cybersecurity training for all staff, even the most expensive software cannot prevent data breaches.',
          prompt: 'Verilen cümleye anlamca en yakın olan seçeneği bulunuz.',
          options: [
            'Buying the most expensive software is the easiest way for hospitals to train their staff against data breaches.',
            'Only large hospitals with experienced IT teams can afford both expensive software and regular staff training.',
            'Hospitals that spend a lot of money on software rarely need to organize cybersecurity training for their employees.',
            'Regular cybersecurity training can prevent all technical problems in hospitals without requiring any security software.',
            'Even when hospitals purchase costly security programs, data breaches will still occur if every employee does not receive ongoing cybersecurity training.'
          ],
          answer: 4,
          explanation: 'Kaynak cümle "Hastaneler tüm personel için düzenli siber güvenlik eğitimine yatırım yapmadıkça, en pahalı yazılım bile veri ihlallerini önleyemez." demektedir. E seçeneği "pahalı programlar satın alındığında bile, her çalışan sürekli eğitim almazsa veri ihlalleri yine de yaşanır" diyerek aynı koşul ve vurguyu eksiksiz aktarır.'
        },
        {
          id: 'qt1-10',
          type: 'Paragraf Tamamlama',
          tactic: 'Boşluktan önceki problem ("pahalı ve yavaş") ile boşluktan sonraki sonuç ("As a result, uygun fiyatlı ve birkaç gün içinde") arasında köprü kuran cümleyi seçin.',
          context: '3D printing has transformed the production of custom medical prosthetics over the past decade. Traditional manufacturing methods often required weeks of manual adjustment and were too costly for low-income families. ---- As a result, children who outgrow their artificial limbs quickly can now receive affordable replacements within days.',
          prompt: 'Parçada boş bırakılan yere anlam akışına göre getirilebilecek en uygun cümleyi bulunuz.',
          options: [
            'However, 3D printers consume large amounts of industrial electricity in hospital basements.',
            'By contrast, modern 3D printers can produce lightweight, personalized prosthetics rapidly and at a fraction of the cost.',
            'For this reason, many surgeons prefer metal implants that never need to be replaced.',
            'In addition, architects have started using similar printers to construct emergency shelters.',
            'Before this technology existed, patients rarely visited orthopedic clinics in rural areas.'
          ],
          answer: 1,
          explanation: 'Boşluktan önce geleneksel yöntemlerin "haftalar sürmesi" ve "çok pahalı olması" eleştirilmekte, boşluktan sonra ise "Bunun sonucunda çocuklar günler içinde uygun fiyatlı yeni protezler alabilmektedir" denmektedir. B seçeneği "By contrast" (Buna karşılık) geçişiyle 3 boyutlu yazıcıların hem hızlı ("rapidly") hem de çok daha ucuz ("at a fraction of the cost") üretim yaptığını açıklayarak iki cümleyi birbirine bağlar.'
        },
        {
          id: 'qt1-11',
          type: 'Anlam Bozan Cümle',
          tactic: 'Parçanın ana öznesini ("derin deniz araştırma robotları") ve zamir bağlarını ("these vehicles", "they") takip ederek konudan sapan tek cümleyi yakalayın.',
          context: '(I) Autonomous underwater robots have become indispensable tools for studying deep-ocean ecosystems that human divers cannot safely reach. (II) Equipped with high-resolution cameras and chemical sensors, these vehicles can map volcanic vents thousands of meters below the surface. (III) Meanwhile, luxury cruise ships have seen a record rise in ticket bookings across the Mediterranean this summer. (IV) Because they operate without a crew on board, robotic submersibles can remain underwater for weeks to collect continuous data. (V) Consequently, marine biologists now understand far more about deep-sea biodiversity than they did twenty years ago.',
          prompt: 'Numaralanmış cümlelerden hangisi parçanın anlam bütünlüğünü bozmaktadır?',
          options: ['I', 'II', 'III', 'IV', 'V'],
          answer: 2,
          explanation: 'Parçanın bütünü derin okyanus araştırmalarında kullanılan otonom su altı robotlarının özelliklerini ve deniz biyolojisine katkılarını anlatmaktadır. (III) numaralı cümle ise Akdeniz\'deki lüks yolcu gemisi bilet satışlarından söz ederek konu bütünlüğünü bozar. (IV) numaralı cümledeki "they" ve "robotic submersibles" ifadeleri doğrudan (II) numaralı cümlenin devamıdır.'
        }
      ]
    },
    {
      id: 'qtype-02',
      number: 2,
      title: 'Karma Modül 02 — Çevre, Tarih ve Toplum Soruları',
      shortTitle: 'Karma Modül 02',
      level: 'B1+ -> B2 YDS Köprü',
      description: 'Tek modülde tüm YDS soru tipleri: Cloze Test (3), Cümle Tamamlama (2), Çeviri (2), Diyalog (1), Yakın Anlam (1), Paragraf Tamamlama (1), Anlam Bozan Cümle (1)',
      clozePassage: {
        title: 'Roman Aqueducts and Ancient Urban Water Engineering',
        text: 'Long before modern pumping stations existed, ancient Roman engineers built vast networks of stone channels known as aqueducts to supply growing cities with fresh water. Rather than relying on mechanical power, these structures depended (1) ---- gravity, descending at a gentle, carefully calculated slope across miles of valleys and hills. Some aqueducts carried water for over ninety kilometers, feeding public baths, fountains, and private homes alike. Although many sections ran underground to protect the water from contamination and evaporation, engineers constructed towering stone arches whenever a channel (2) ---- cross a deep river valley. Thanks to regular inspection and maintenance by specialized workers, several Roman aqueducts remained (3) ---- for centuries after the empire declined.'
      },
      questions: [
        {
          id: 'qt2-1',
          type: 'Cloze Test',
          tactic: 'Boşluktan önceki fiilin veya sıfatın hangi sabit edatla (preposition) kullanıldığını hatırlayın (depend + on).',
          context: null,
          prompt: 'Parçadaki (1) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['with', 'for', 'from', 'on', 'at'],
          answer: 3,
          explanation: '"depend on" (-e dayanmak, -e bağlı olmak) sabit bir fiil-edat kalıbıdır: "depended on gravity" (yer çekimine dayanıyordu).'
        },
        {
          id: 'qt2-2',
          type: 'Cloze Test',
          tactic: 'Parçanın geçmiş zaman (Simple Past: "ran", "constructed") akışına ve boşluktan sonraki yalın fiile ("cross") dikkat ederek uygun kip yapısını seçin.',
          context: null,
          prompt: 'Parçadaki (2) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['had to', 'can', 'will', 'must not', 'should have'],
          answer: 0,
          explanation: 'Cümle geçmişteki bir mühendislik çözümünü anlatmaktadır ("ran", "constructed"). "Bir su kanalı derin bir nehir vadisini geçmek zorunda kaldığında" anlamı için geçmiş zaman zorunluluğu olan "had to" gerekir. "should have" sonrasında V3 ister, diğer seçenekler ise şimdiki/gelecek zamandır.'
        },
        {
          id: 'qt2-3',
          type: 'Cloze Test',
          tactic: '"Thanks to regular inspection and maintenance" (düzenli bakım sayesinde) ipucundan yola çıkarak olumlu sonuç bildiren sıfatı seçin.',
          context: null,
          prompt: 'Parçadaki (3) numaralı boşluk için en uygun ifadeyi seçiniz.',
          options: ['fragile', 'operational', 'hesitant', 'scarce', 'invisible'],
          answer: 1,
          explanation: 'Uzman işçilerin düzenli denetim ve bakımı sayesinde su kemerlerinin imparatorluk çöktükten sonra bile yüzyıllarca "işlevsel / çalışır durumda" ("operational") kaldığı anlatılmaktadır.'
        },
        {
          id: 'qt2-4',
          type: 'Cümle Tamamlama',
          tactic: '"Whereas" (oysa / iken) bağlacıyla iki farklı unsur arasındaki doğrudan zıtlığı tamamlayan seçeneği bulun.',
          context: null,
          prompt: 'Whereas dense concrete buildings absorb solar heat and raise urban temperatures, ----.',
          options: [
            'paved parking lots also store warmth long after sunset',
            'shaded parks and street trees cool surrounding neighborhoods naturally',
            'city planners have ignored the problem of summer heatwaves for decades',
            'air conditioning units require huge amounts of electricity during July',
            'industrial zones are usually located far away from residential districts'
          ],
          answer: 1,
          explanation: '"Whereas" iki durum arasında doğrudan karşıtlık kurar. İlk yarıda yoğun beton binaların güneş ısısını emip sıcaklığı artırdığı söylenmiştir; B seçeneği ise gölgeli parkların ve cadde ağaçlarının çevredeki mahalleleri doğal olarak serinlettiğini belirterek tam bir zıtlık kurar.'
        },
        {
          id: 'qt2-5',
          type: 'Cümle Tamamlama',
          tactic: 'Ana cümledeki "just as widely as" vurgusunun, ilk kısımdaki sınırlı ("simply") bir yaygın inanışla zıtlık kurup kurmadığını kontrol edin.',
          context: null,
          prompt: '----, archaeological discoveries along the Silk Road prove that ideas and technologies traveled just as widely as silk and spices.',
          options: [
            'Because ancient merchants refused to share scientific manuscripts with foreigners',
            'If medieval caravans had avoided crossing mountainous desert regions',
            'Unless historians translate newly uncovered clay tablets into modern languages',
            'Since silk was the only valuable product transported between Asia and Europe',
            'Although the Silk Road is commonly remembered simply as a trade route for luxury goods'
          ],
          answer: 4,
          explanation: 'Ana cümle İpek Yolu boyunca fikirlerin ve teknolojilerin de ipek ve baharat kadar geniş yayıldığını vurgular. E seçeneği "İpek Yolu yaygın olarak yalnızca lüks mallar için bir ticaret rotası olarak hatırlansa da" diyerek bu yaygın görüş ile arkeolojik kanıtlar arasındaki zıtlığı mükemmel kurar.'
        },
        {
          id: 'qt2-6',
          type: 'Çeviri',
          tactic: 'Özne ("Coastal wetlands") + yüklem ("protect") + "by + V-ing" ("emerek") zarf öbeğinin Türkçe karşılığını birebir eşleştirin.',
          context: 'Coastal wetlands protect nearby cities from severe flooding by absorbing excess seawater during powerful storms.',
          prompt: 'Yukarıdaki İngilizce cümleye anlamca en yakın Türkçe cümleyi bulunuz.',
          options: [
            'Güçlü fırtınalar sırasında taşan deniz suyu, yakın şehirlerdeki kıyı sulak alanlarının şiddetli sellere maruz kalmasına yol açar.',
            'Kıyı sulak alanları, güçlü fırtınalar sırasında fazla deniz suyunu emerek yakın şehirleri şiddetli su baskınlarından korur.',
            'Yakın şehirleri şiddetli su baskınlarından korumak isteyen mühendisler, güçlü fırtınalardan önce kıyı sulak alanlarını genişletmektedir.',
            'Kıyı sulak alanları fazla deniz suyunu ememediği takdirde, güçlü fırtınalar yakın şehirlerde şiddetli su baskınlarına neden olabilir.',
            'Şiddetli su baskınları sırasında fazla deniz suyunun kıyı sulak alanları tarafından emilmesi, güçlü fırtınaların etkisini tamamen ortadan kaldırır.'
          ],
          answer: 1,
          explanation: 'Cümlede koşul ("-mediği takdirde") veya ekstra bir özne ("mühendisler") yoktur. Özne "Kıyı sulak alanları", yöntem "güçlü fırtınalar sırasında fazla deniz suyunu emerek" ve ana yüklem "yakın şehirleri şiddetli su baskınlarından korur" biçiminde B seçeneğinde birebir çevrilmiştir.'
        },
        {
          id: 'qt2-7',
          type: 'Çeviri',
          tactic: '"-e rağmen" zıtlık bağlacını (Despite / Although) ve "olmaya devam etmektedir" (remain) yüklemini doğru kuran seçeneğe odaklanın.',
          context: 'Bilgiye çevrimiçi erişimin hızla artmasına rağmen, halk kütüphaneleri dezavantajlı topluluklar için vazgeçilmez eğitim merkezleri olmaya devam etmektedir.',
          prompt: 'Yukarıdaki Türkçe cümleye anlamca en yakın İngilizce cümleyi bulunuz.',
          options: [
            'Because online access to information is growing rapidly, public libraries are no longer essential educational centers for disadvantaged communities.',
            'Public libraries would remain essential educational centers for disadvantaged communities if online access to information grew more slowly.',
            'Despite the rapid growth of online access to information, public libraries remain essential educational centers for disadvantaged communities.',
            'In addition to providing online access to information, disadvantaged communities rely on public libraries as temporary meeting centers.',
            'Although disadvantaged communities prefer online information, public libraries continue to offer rapidly growing educational programs.'
          ],
          answer: 2,
          explanation: '"... hızla artmasına rağmen" zıtlığı isim öbeğiyle "Despite the rapid growth of online access to information", "olmaya devam etmektedir" yüklemi ise "remain" fiiliyle C seçeneğinde hatasız karşılanmıştır. A ve B anlamı tersine çevirmekte, D ve E ise cümle ögelerini değiştirmektedir.'
        },
        {
          id: 'qt2-8',
          type: 'Diyalog',
          tactic: 'Boşluktan sonraki "Not really" yanıtı bunun bir Evet/Hayır sorusu olduğunu ve olumsuz bir yan etki beklentisini çürüttüğünü gösterir.',
          context: 'Journalist: Several European cities have recently banned older diesel cars from their historic centers. Has this policy actually improved air quality?\nUrban Planner: Measurements show a noticeable drop in nitrogen dioxide levels within the first year.\nJournalist: ----\nUrban Planner: Not really. Most commuters smoothly switched to expanded tram lines and protected bike lanes that opened at the same time.',
          prompt: 'Yukarıdaki diyalogda boş bırakılan yere anlam akışına göre hangi ifade getirilmelidir?',
          options: [
            'Which European city introduced this environmental regulation before the others?',
            'Didn\'t the ban create serious difficulties for daily commuters trying to reach the city center?',
            'Do you expect nitrogen dioxide levels to rise again during the winter months?',
            'Why did local shop owners strongly support building new underground parking garages?',
            'Have electric buses completely replaced trains in rural towns across Europe?'
          ],
          answer: 1,
          explanation: 'Şehir plancısının "Pek sayılmaz. İşe gidip gelenlerin çoğu aynı anda açılan genişletilmiş tramvay hatlarına ve korumalı bisiklet yollarına sorunsuzca geçti." yanıtı, gazetecinin yasak yüzünden işe gidip gelenlerin ("daily commuters") ciddi zorluk yaşayıp yaşamadığını sorduğu B seçeneğine doğrudan cevap verir.'
        },
        {
          id: 'qt2-9',
          type: 'Yakın Anlam',
          tactic: '"It was not until X that Y" kalıbının "X gerçekleşmeden önce Y olmadı / Y ancak X\'ten sonra başladı" anlamına geldiğini unutmayın.',
          context: 'It was not until the invention of the printing press in the fifteenth century that literacy began to spread rapidly beyond wealthy elites.',
          prompt: 'Verilen cümleye anlamca en yakın olan seçeneği bulunuz.',
          options: [
            'Literacy had already spread quickly among ordinary citizens long before the printing press appeared in the fifteenth century.',
            'Even after the printing press was invented in the fifteenth century, wealthy elites prevented ordinary people from learning to read.',
            'Rapid growth in literacy beyond privileged social classes occurred only after the printing press was invented in the fifteenth century.',
            'The invention of the printing press in the fifteenth century slowed down the spread of literacy among wealthy elites.',
            'Wealthy elites invented the printing press in the fifteenth century primarily to expand their own private libraries.'
          ],
          answer: 2,
          explanation: '"It was not until X that Y" yapısı "Y ancak X\'ten sonra gerçekleşti" demektir. Kaynak cümlede okuryazarlığın varlıklı seçkinlerin ötesine hızla yayılmasının ancak 15. yüzyılda matbaanın icadından sonra başladığı belirtilir. C seçeneği "beyond privileged social classes" ve "occurred only after" ifadeleriyle aynı anlamı verir.'
        },
        {
          id: 'qt2-10',
          type: 'Paragraf Tamamlama',
          tactic: 'Besin zincirine giriş ("small fish mistake them for plankton") ile hükümetlere kısıtlama çağrısı ("Consequently...") arasındaki etki büyümesini anlatan cümleyi bulun.',
          context: 'Microplastics—tiny fragments smaller than five millimeters—have been detected everywhere from Arctic sea ice to deep-ocean trenches. Because these particles do not break down easily in nature, they enter the food chain when small fish mistake them for plankton. ---- Consequently, environmental organizations are urging governments to restrict single-use plastics before ocean contamination worsens further.',
          prompt: 'Parçada boş bırakılan yere anlam akışına göre getirilebilecek en uygun cümleyi bulunuz.',
          options: [
            'Over time, these plastics accumulate in larger predators and eventually appear in human seafood as well.',
            'Fortunately, deep-ocean currents dissolve synthetic fibers within a few weeks.',
            'Meanwhile, solar energy projects have helped coastal factories reduce their carbon emissions.',
            'For instance, ancient Mediterranean sailors used wooden barrels instead of glass bottles.',
            'As a result, fishermen have reported a dramatic increase in plankton populations worldwide.'
          ],
          answer: 0,
          explanation: 'Önceki cümle küçük balıkların mikroplastikleri plankton sanarak yediğini ve böylece plastiklerin besin zincirine girdiğini anlatır. A seçeneği bu plastiklerin zamanla daha büyük avcılarda birikip insanların tükettiği deniz ürünlerine kadar ulaştığını belirterek sonraki "Consequently, çevre örgütleri hükümetlere tek kullanımlık plastikleri kısıtlama çağrısı yapıyor" sonucuna zemin hazırlar.'
        },
        {
          id: 'qt2-11',
          type: 'Anlam Bozan Cümle',
          tactic: 'Parçanın zaman çerçevesini ("tarih öncesi mağara resimleri") bozan ve sonraki cümledeki "these fragile underground caves" bağını koparan cümleyi eleyin.',
          context: '(I) Cave paintings discovered in southern France and northern Spain provide extraordinary insight into the symbolic thinking of prehistoric humans. (II) Created tens of thousands of years ago, these artworks depict wild horses, bison, and handprints with striking anatomical accuracy. (III) Early artists prepared natural pigments by grinding minerals such as red ochre and charcoal and mixing them with animal fat. (IV) In recent decades, major auction houses in New York have sold twentieth-century abstract canvases for record-breaking sums. (V) Protecting these fragile underground caves from modern humidity and visitor breath has therefore become a top priority for archaeologists.',
          prompt: 'Numaralanmış cümlelerden hangisi parçanın anlam bütünlüğünü bozmaktadır?',
          options: ['I', 'II', 'III', 'IV', 'V'],
          answer: 3,
          explanation: 'Parça Güney Fransa ve Kuzey İspanya\'daki tarih öncesi mağara resimlerini, kullanılan doğal boyaları ve bu mağaraların korunmasını anlatmaktadır. (IV) numaralı cümle ise New York müzayede evlerinde satılan 20. yüzyıl soyut tablolarından bahsederek parçanın hem konusunu hem de zaman çerçevesini bozar.'
        }
      ]
    }
  );
})();
