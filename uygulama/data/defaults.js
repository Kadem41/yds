(function () {
  window.YDS_DATA = window.YDS_DATA || {};

  window.YDS_DATA.defaultPlan = [
    {
      dayKey: 'mon',
      dayName: 'Pazartesi',
      focus: 'Çekirdek Kelime + Temel Gramer',
      blocks: [
        { id: 'mon-1', title: 'Yeni Kelime Modülü (İlk 10 kelime + Sesli Kart)', minutes: 25, category: 'Kelime', done: false },
        { id: 'mon-2', title: 'Gramer tarama / eksik konu çalışması', minutes: 30, category: 'Gramer', done: false },
        { id: 'mon-3', title: 'Telefondan hızlı sesli kart tekrarı', minutes: 15, category: 'Tekrar', done: false }
      ]
    },
    {
      dayKey: 'tue',
      dayName: 'Salı',
      focus: 'Kelime Tamamlama + Okuma Parçası',
      blocks: [
        { id: 'tue-1', title: 'Modülün kalan 10 kelimesi + İnteraktif Okuma + Quiz', minutes: 25, category: 'Kelime', done: false },
        { id: 'tue-2', title: '1 YDS Okuma Parçası (3 Tur Tekniği + 4 Soru)', minutes: 30, category: 'Okuma', done: false },
        { id: 'tue-3', title: 'Zorlandığım kelimeler tekrarı', minutes: 15, category: 'Tekrar', done: false }
      ]
    },
    {
      dayKey: 'wed',
      dayName: 'Çarşamba',
      focus: 'Gramer Pratiği + Uzun Cümle Ameliyatı',
      blocks: [
        { id: 'wed-1', title: 'Gramer soru çözümü (15–20 soru)', minutes: 30, category: 'Gramer', done: false },
        { id: 'wed-2', title: 'Uzun Cümle Ameliyatı (3–5 akademik cümle)', minutes: 20, category: 'Okuma', done: false },
        { id: 'wed-3', title: 'Kalıp Eşleştirme oyunu + kart tekrarı', minutes: 15, category: 'Kelime', done: false }
      ]
    },
    {
      dayKey: 'thu',
      dayName: 'Perşembe',
      focus: 'Yeni Kelime Modülü + Çeviri / Cloze',
      blocks: [
        { id: 'thu-1', title: 'Yeni Kelime Modülü (İlk 10 kelime + Sesli Okuma)', minutes: 25, category: 'Kelime', done: false },
        { id: 'thu-2', title: 'YDS Çeviri / Cloze Test pratiği', minutes: 30, category: 'Soru Tipi', done: false },
        { id: 'thu-3', title: 'Ölü zamanda mobil kart tekrarı', minutes: 15, category: 'Tekrar', done: false }
      ]
    },
    {
      dayKey: 'fri',
      dayName: 'Cuma',
      focus: 'Kelime Tamamlama + Okuma Parçası',
      blocks: [
        { id: 'fri-1', title: 'Modülün kalan 10 kelimesi + Mini Quiz', minutes: 25, category: 'Kelime', done: false },
        { id: 'fri-2', title: '1 YDS Okuma Parçası (3 Tur + Kanıt Avı)', minutes: 30, category: 'Okuma', done: false },
        { id: 'fri-3', title: 'Kişisel Kelime Defterime 5 yeni kelime ekle', minutes: 15, category: 'Kelime', done: false }
      ]
    },
    {
      dayKey: 'sat',
      dayName: 'Cumartesi',
      focus: 'Mini Deneme + Hata Analizi',
      blocks: [
        { id: 'sat-1', title: 'Süreli Mini Deneme (20–30 soru)', minutes: 35, category: 'Deneme', done: false },
        { id: 'sat-2', title: 'Yanlış yapılan soruların hata analizi', minutes: 25, category: 'Deneme', done: false },
        { id: 'sat-3', title: 'Haftalık zor kelime havuzunu temizle', minutes: 15, category: 'Tekrar', done: false }
      ]
    },
    {
      dayKey: 'sun',
      dayName: 'Pazar',
      focus: 'Hafif Tekrar & Gelecek Haftayı Planlama',
      blocks: [
        { id: 'sun-1', title: 'Haftanın kelime modüllerinde hızlı quiz & eşleştirme', minutes: 25, category: 'Tekrar', done: false },
        { id: 'sun-2', title: 'Gelecek haftanın planını ve görevlerini güncelle', minutes: 15, category: 'Plan', done: false }
      ]
    }
  ];

  window.YDS_DATA.defaultTasks = [
    {
      id: 'task-1',
      title: '20 soruluk Temel Gramer Tarama Testini çöz ve eksik konularını gör',
      category: 'Gramer',
      dueDate: '',
      priority: 'high',
      done: false
    },
    {
      id: 'task-2',
      title: 'Kelime Modül 01 (20 fiil) kartları ve okuma parçasını tamamla',
      category: 'Kelime',
      dueDate: '',
      priority: 'high',
      done: false
    },
    {
      id: 'task-3',
      title: 'Okuma 01 (Uyku ve Hafıza) metnini 3 Tur Tekniği ile çöz',
      category: 'Okuma',
      dueDate: '',
      priority: 'medium',
      done: false
    },
    {
      id: 'task-4',
      title: 'Kelime Modül 02 (Neden-Sonuç Fiilleri) ilk 10 kelimeye başla',
      category: 'Kelime',
      dueDate: '',
      priority: 'medium',
      done: false
    },
    {
      id: 'task-5',
      title: 'Uygulamayı GitHub Pages üzerinden Android telefona PWA olarak kur',
      category: 'Kurulum',
      dueDate: '',
      priority: 'low',
      done: false
    }
  ];
})();
