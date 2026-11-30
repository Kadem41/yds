(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var pomoState = {
    presetMin: 25,
    secondsLeft: 25 * 60,
    running: false,
    intervalId: null
  };

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function openSrsModal(container) {
    var due = window.YDS_STORE.getDueSrsWords();
    if (due.length === 0) {
      window.YDS_UI.showToast('Bugün için tekrar bekleyen SRS kelimesi yok.');
      return;
    }
    var idx = 0;
    var flipped = false;

    function renderStep() {
      var esc = window.YDS_UI.escapeHtml;
      if (idx >= due.length) {
        window.YDS_UI.openModal('' +
          '<div class="card-header"><h2 class="card-title">SRS Tekrarı Tamamlandı 🎉</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
          '<p>Bugünkü ' + due.length + ' tekrar kelimesini gözden geçirdin!</p>' +
          '<div class="row-wrap" style="justify-content:flex-end;"><button type="button" class="btn btn-primary" id="srs-done-btn">Tamam</button></div>'
        );
        document.getElementById('m-close').onclick = function () { window.YDS_UI.closeModal(); renderDashboard(container); };
        document.getElementById('srs-done-btn').onclick = function () { window.YDS_UI.closeModal(); renderDashboard(container); };
        return;
      }

      var item = due[idx];
      var w = item.wordObj;
      window.YDS_UI.openModal('' +
        '<div class="card-header">' +
          '<h2 class="card-title">SRS Tekrar (' + (idx + 1) + ' / ' + due.length + ')</h2>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button>' +
        '</div>' +
        '<div class="stack-md">' +
          '<div class="flashcard ' + (flipped ? 'flipped' : '') + '" id="srs-card" style="min-height:200px;">' +
            (!flipped
              ? '<span class="badge badge-primary">' + esc(item.moduleShort) + ' · Çevirmek için dokun</span>' +
                '<div class="flashcard-word">' + esc(w.word) + '</div>' +
                '<button type="button" class="btn btn-sm btn-soft" id="srs-speak">🔊 Dinle</button>'
              : '<div><strong class="word-en">' + esc(w.word) + '</strong> <span class="word-ipa">' + esc(w.ipa) + ' (' + esc(w.trPron) + ')</span></div>' +
                '<div class="word-meaning">' + esc(w.meaning) + '</div>' +
                '<div class="word-meta"><strong>Kalıplar:</strong> <code>' + esc((w.collocations || []).join(' | ')) + '</code></div>' +
                '<div class="word-example">' + esc(w.example) + '<small>' + esc(w.exampleTr) + '</small></div>') +
          '</div>' +
          '<div class="row-wrap" style="justify-content:center;">' +
            '<button type="button" class="btn btn-rose" data-srs-rate="hard">Zor (1 gün)</button>' +
            '<button type="button" class="btn btn-amber" data-srs-rate="learning">Orta (2 gün)</button>' +
            '<button type="button" class="btn btn-emerald" data-srs-rate="known">Biliyorum ✓</button>' +
          '</div>' +
        '</div>'
      );

      document.getElementById('m-close').onclick = function () { window.YDS_UI.closeModal(); renderDashboard(container); };
      document.getElementById('srs-card').onclick = function () { flipped = !flipped; renderStep(); };
      var sp = document.getElementById('srs-speak');
      if (sp) sp.onclick = function (e) { e.stopPropagation(); window.YDS_TTS.speak(w.word); };

      document.querySelectorAll('[data-srs-rate]').forEach(function (btn) {
        btn.onclick = function () {
          window.YDS_STORE.setWordStatus(w.id, btn.getAttribute('data-srs-rate'));
          window.YDS_STORE.recordStudyActivity(1);
          idx += 1;
          flipped = false;
          renderStep();
        };
      });
    }

    renderStep();
  }

  function openPersonalFlashcardsModal() {
    var state = window.YDS_STORE.getState();
    var list = state.personalWords || [];
    if (list.length === 0) {
      window.YDS_UI.showToast('Kişisel defterinde henüz kelime yok.');
      return;
    }
    var idx = 0;
    var flipped = false;

    function renderCard() {
      var esc = window.YDS_UI.escapeHtml;
      var pw = list[idx];
      window.YDS_UI.openModal('' +
        '<div class="card-header">' +
          '<h2 class="card-title">Kişisel Defterim (' + (idx + 1) + ' / ' + list.length + ')</h2>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button>' +
        '</div>' +
        '<div class="stack-md">' +
          '<div class="flashcard ' + (flipped ? 'flipped' : '') + '" id="pw-fc-card" style="min-height:190px;">' +
            (!flipped
              ? '<span class="badge badge-primary">Çevirmek için dokun</span>' +
                '<div class="flashcard-word">' + esc(pw.word) + '</div>' +
                '<button type="button" class="btn btn-sm btn-soft" id="pw-fc-speak">🔊 Dinle</button>'
              : '<div class="word-en">' + esc(pw.word) + '</div>' +
                '<div class="word-meaning">' + esc(pw.meaning) + '</div>' +
                (pw.collocation ? '<div class="word-meta"><strong>Kalıp:</strong> ' + esc(pw.collocation) + '</div>' : '') +
                (pw.example ? '<div class="word-example">' + esc(pw.example) + '</div>' : '')) +
          '</div>' +
          '<div class="row-wrap" style="justify-content:space-between;">' +
            '<button type="button" class="btn" id="pw-prev">← Önceki</button>' +
            '<button type="button" class="btn btn-primary" id="pw-next">Sonraki →</button>' +
          '</div>' +
        '</div>'
      );
      document.getElementById('m-close').onclick = window.YDS_UI.closeModal;
      document.getElementById('pw-fc-card').onclick = function () { flipped = !flipped; renderCard(); };
      var sp = document.getElementById('pw-fc-speak');
      if (sp) sp.onclick = function (e) { e.stopPropagation(); window.YDS_TTS.speak(pw.word); };
      document.getElementById('pw-prev').onclick = function () { idx = (idx - 1 + list.length) % list.length; flipped = false; renderCard(); };
      document.getElementById('pw-next').onclick = function () { idx = (idx + 1) % list.length; flipped = false; renderCard(); };
    }

    renderCard();
  }

  function openWrongQuestionsModal(container) {
    var state = window.YDS_STORE.getState();
    var pool = (state.wrongQuestions || []).slice(0, 10);
    if (pool.length === 0) {
      window.YDS_UI.showToast('Yanlış soru havuzu şu an boş!');
      return;
    }
    var picks = {};
    var checked = false;

    function renderQuiz() {
      var esc = window.YDS_UI.escapeHtml;
      var letters = ['A', 'B', 'C', 'D', 'E'];
      var itemsHtml = pool.map(function (q, qi) {
        var u = picks[q.key];
        var optsHtml = q.options.map(function (opt, oi) {
          var cls = 'option-btn';
          if (checked) {
            if (oi === q.answer) cls += ' correct';
            else if (Number(u) === oi && oi !== q.answer) cls += ' wrong';
          } else if (Number(u) === oi) {
            cls += ' selected';
          }
          return '<button type="button" class="' + cls + '" data-wq-key="' + esc(q.key) + '" data-woi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
        }).join('');

        var exp = '';
        if (checked) {
          var ok = Number(u) === q.answer;
          exp = '<div class="quiz-explain"><strong>' + (ok ? '✅ Doğru! Havuzdan çıkarıldı.' : '❌ Yanlış — Doğru: ' + letters[q.answer]) + '</strong><br>' + esc(q.explanation) + '</div>';
        }

        return '<article class="quiz-q">' +
          '<div class="row-wrap" style="justify-content:space-between;margin-bottom:6px;"><strong>Soru ' + (qi + 1) + '</strong><span class="badge badge-primary">' + esc(q.sourceLabel) + '</span></div>' +
          (q.context ? '<div class="word-meta" style="margin-bottom:6px;white-space:pre-line;">' + esc(q.context) + '</div>' : '') +
          '<div>' + esc(q.prompt) + '</div>' +
          '<div class="quiz-options">' + optsHtml + '</div>' +
          exp +
        '</article>';
      }).join('');

      window.YDS_UI.openModal('' +
        '<div class="card-header"><h2 class="card-title">Yanlışlarımdan Karma Test (' + pool.length + ' Soru)</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
        '<div class="stack-md">' + itemsHtml + '</div>' +
        '<div class="row-wrap" style="justify-content:flex-end;margin-top:14px;">' +
          (!checked ? '<button type="button" class="btn btn-primary" id="wq-check-btn">Kontrol Et</button>' : '<button type="button" class="btn btn-primary" id="wq-done-btn">Kapat</button>') +
        '</div>'
      );

      document.getElementById('m-close').onclick = function () { window.YDS_UI.closeModal(); renderDashboard(container); };
      document.querySelectorAll('[data-wq-key]').forEach(function (btn) {
        btn.onclick = function () {
          if (checked) return;
          picks[btn.getAttribute('data-wq-key')] = Number(btn.getAttribute('data-woi'));
          renderQuiz();
        };
      });
      var chk = document.getElementById('wq-check-btn');
      if (chk) {
        chk.onclick = function () {
          checked = true;
          var cleared = 0;
          pool.forEach(function (q) {
            if (Number(picks[q.key]) === q.answer) {
              window.YDS_STORE.removeWrongQuestion(q.key);
              cleared += 1;
            }
          });
          window.YDS_STORE.recordStudyActivity(5);
          window.YDS_UI.showToast(cleared + ' soru doğru çözülerek havuzdan temizlendi!');
          renderQuiz();
        };
      }
      var dn = document.getElementById('wq-done-btn');
      if (dn) {
        dn.onclick = function () { window.YDS_UI.closeModal(); renderDashboard(container); };
      }
    }

    renderQuiz();
  }

  function renderDashboard(container) {
    var state = window.YDS_STORE.getState();
    var esc = window.YDS_UI.escapeHtml;
    var vocabStats = window.YDS_STORE.getKnownCount();
    var vocabPct = vocabStats.total > 0 ? Math.round((vocabStats.known / vocabStats.total) * 100) : 0;
    var streakInfo = window.YDS_STORE.getStreak();
    var activeTasks = (state.tasks || []).filter(function (t) { return !t.done; }).length;
    var totalTasks = (state.tasks || []).length;
    var hardWords = window.YDS_STORE.getHardWords();
    var dueSrs = window.YDS_STORE.getDueSrsWords();
    var wrongPool = state.wrongQuestions || [];
    var countdown = window.YDS_STORE.getExamCountdown();

    var diagRes = state.grammarResults['grammar-diag-01'];
    var grammarText = diagRes ? (diagRes.score + '/' + diagRes.total) : 'Tarama Bekliyor';
    var readingDoneCount = Object.keys(state.readingProgress || {}).filter(function (k) {
      return state.readingProgress[k] && state.readingProgress[k].done;
    }).length;
    var totalReadings = ((window.YDS_DATA && window.YDS_DATA.readingPassages) || []).length;

    var todayKey = window.YDS_STORE.getTodayDayKey();
    var todayPlan = (state.weeklyPlan || []).find(function (d) { return d.dayKey === todayKey; }) || (state.weeklyPlan && state.weeklyPlan[0]);

    var countdownHtml = countdown
      ? (countdown.daysLeft >= 0
          ? '<strong style="font-size:1.45rem;color:var(--primary);">' + countdown.daysLeft + ' gün kaldı</strong><div class="word-meta">Hedef sınav: ' + esc(countdown.date) + '</div>'
          : '<strong style="font-size:1.15rem;color:var(--emerald);">Sınav tarihi geçti (' + esc(countdown.date) + ')</strong>')
      : '<div class="word-meta">Henüz sınav tarihi belirlemedin. Yukarıdan tarih seçebilirsin.</div>';

    var todayBlocksHtml = '';
    if (todayPlan && Array.isArray(todayPlan.blocks) && todayPlan.blocks.length > 0) {
      todayBlocksHtml = todayPlan.blocks.map(function (blk) {
        return '' +
          '<label class="plan-block ' + (blk.done ? 'is-done' : '') + '">' +
            '<div class="row-wrap">' +
              '<input type="checkbox" data-today-block="' + esc(blk.id) + '" ' + (blk.done ? 'checked' : '') + '>' +
              '<span class="plan-block-title"><strong>' + esc(blk.title) + '</strong></span>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<span class="badge badge-primary">' + esc(blk.category) + '</span>' +
              '<span class="badge">' + esc(blk.minutes) + ' dk</span>' +
            '</div>' +
          '</label>';
      }).join('');
    } else {
      todayBlocksHtml = '<p class="word-meta">Bugün için plan bloğu yok. Plan &amp; Takvim sekmesinden ekleyebilirsin.</p>';
    }

    var hardHtml = '';
    if (hardWords.length === 0) {
      hardHtml = '<p class="word-meta">Şu an zor olarak işaretlenmiş kelime yok. Kartlarda veya quizde zorlandığın kelimeler otomatik burada toplanır.</p>';
    } else {
      hardHtml = '<div class="stack-sm">' + hardWords.slice(0, 8).map(function (entry) {
        var w = entry.wordObj;
        return '' +
          '<div class="plan-block">' +
            '<div>' +
              '<strong>' + esc(w.word) + '</strong> ' +
              '<span class="word-ipa">' + esc(w.ipa) + '</span> — ' +
              '<span class="word-meta">' + esc(w.meaning) + '</span>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn btn-sm btn-soft" data-speak="' + esc(w.word) + '">🔊</button>' +
              '<button type="button" class="btn btn-sm btn-emerald" data-mark-known="' + esc(w.id) + '">✓</button>' +
            '</div>' +
          '</div>';
      }).join('') + '</div>';
    }

    var personalHtml = '';
    if (!state.personalWords || state.personalWords.length === 0) {
      personalHtml = '<p class="word-meta">Henüz kişisel kelime eklemedin. Okuma parçalarında veya seçili metin çubuğundan tek tıkla ekleyebilirsin.</p>';
    } else {
      personalHtml = '<div class="stack-sm" style="max-height:240px;overflow-y:auto;">' + state.personalWords.map(function (pw) {
        return '' +
          '<div class="plan-block">' +
            '<div>' +
              '<strong>' + esc(pw.word) + '</strong> ' +
              (pw.collocation ? '<span class="badge badge-primary">' + esc(pw.collocation) + '</span> ' : '') +
              '<div class="word-meta">' + esc(pw.meaning) + (pw.example ? ' · <em>' + esc(pw.example) + '</em>' : '') + '</div>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn btn-sm btn-soft" data-speak="' + esc(pw.word) + '">🔊</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-del-personal="' + esc(pw.id) + '" title="Sil">🗑️</button>' +
            '</div>' +
          '</div>';
      }).join('') + '</div>';
    }

    container.innerHTML = '' +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">YDS 75+ Kontrol Paneli</h1>' +
          '<p class="page-subtitle">23 canlı modül · Seçtiğin her metni dinleyebilir ve çevirebilirsin.</p>' +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" data-goto="vocab">📚 Kelime</button>' +
          '<button type="button" class="btn btn-soft" data-goto="reading">📖 Okuma</button>' +
          '<button type="button" class="btn btn-soft" data-goto="qtypes">🎯 Karma Sorular</button>' +
          '<button type="button" class="btn" data-goto="exams">⏱️ Mini Deneme</button>' +
        '</div>' +
      '</div>' +

      '<div class="grid-4" style="margin-bottom:16px;">' +
        '<div class="kpi-card">' +
          '<span class="kpi-label">Çekirdek Kelime</span>' +
          '<span class="kpi-value">' + vocabStats.known + ' / ' + vocabStats.total + '</span>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + vocabPct + '%"></div></div>' +
          '<span class="kpi-note">%' + vocabPct + ' tamamlandı</span>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<span class="kpi-label">Çalışma Serisi</span>' +
          '<span class="kpi-value">' + streakInfo.streak + ' Gün</span>' +
          '<span class="kpi-note">' + (streakInfo.studiedToday ? 'Bugün çalışma kaydedildi ✓' : 'Bugün henüz işaretlenmedi') + '</span>' +
          (!streakInfo.studiedToday ? '<button type="button" class="btn btn-sm btn-emerald" id="dash-mark-today" style="margin-top:4px;">Bugünü İşaretle</button>' : '') +
        '</div>' +
        '<div class="kpi-card">' +
          '<span class="kpi-label">Okuma &amp; Gramer</span>' +
          '<span class="kpi-value">' + esc(grammarText) + '</span>' +
          '<span class="kpi-note">Okuma: ' + readingDoneCount + '/' + totalReadings + ' parça tamam</span>' +
        '</div>' +
        '<div class="kpi-card">' +
          '<span class="kpi-label">SRS &amp; Yanlış Havuzu</span>' +
          '<span class="kpi-value">' + dueSrs.length + ' / ' + wrongPool.length + '</span>' +
          '<span class="kpi-note">Görevler: ' + activeTasks + '/' + totalTasks + ' açık</span>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:16px;">' +
        '<section class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Bugün Tekrar Edilecekler (SRS: ' + dueSrs.length + ')</h2>' +
            (dueSrs.length > 0 ? '<button type="button" class="btn btn-sm btn-primary" id="dash-start-srs">SRS Tekrar Başlat</button>' : '') +
          '</div>' +
          (dueSrs.length === 0
            ? '<p class="word-meta">Bugün vadesi gelen aralıklı tekrar kartın yok. Yeni kelimeler çalıştıkça 1→3→7→14→30 gün döngüsü otomatik planlanır.</p>'
            : '<p class="word-meta">Tekrar zamanı gelmiş <strong>' + dueSrs.length + '</strong> kelimen var. 2 dakikalık sesli kart turuyla kalıcılığı kilitle.</p>') +
        '</section>' +

        '<section class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Yanlış Soru Havuzu (' + wrongPool.length + ')</h2>' +
            (wrongPool.length > 0 ? '<button type="button" class="btn btn-sm btn-rose" id="dash-start-wrong">Yanlışlarımdan Karma Test Çöz</button>' : '') +
          '</div>' +
          (wrongPool.length === 0
            ? '<p class="word-meta">Henüz yanlış soru birikmedi. Quiz, Okuma, Gramer, Karma Soru Tipleri ve Denemelerde yanlış yaptıkların burada toplanır.</p>'
            : '<p class="word-meta">Tüm alanlardan biriken <strong>' + wrongPool.length + '</strong> yanlış soru seni bekliyor. Doğru çözdüklerin havuzdan otomatik temizlenir.</p>') +
        '</section>' +
      '</div>' +

      '<div class="grid-2" style="margin-bottom:16px;">' +
        '<section class="card">' +
          '<div class="card-header">' +
            '<div>' +
              '<h2 class="card-title">Bugünün Planı' + (todayPlan ? ' (' + esc(todayPlan.dayName) + ')' : '') + '</h2>' +
              (todayPlan ? '<div class="word-meta">' + esc(todayPlan.focus) + '</div>' : '') +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-soft" data-goto="planner">Planı Düzenle →</button>' +
          '</div>' +
          '<div class="stack-sm">' + todayBlocksHtml + '</div>' +
        '</section>' +

        '<section class="card stack-md">' +
          '<div>' +
            '<div class="card-header">' +
              '<h2 class="card-title">Odak Zamanlayıcısı (Pomodoro)</h2>' +
              '<div class="row-wrap">' +
                '<button type="button" class="btn btn-sm ' + (pomoState.presetMin === 25 ? 'btn-primary' : '') + '" data-pomo-preset="25">25 dk</button>' +
                '<button type="button" class="btn btn-sm ' + (pomoState.presetMin === 15 ? 'btn-primary' : '') + '" data-pomo-preset="15">15 dk</button>' +
                '<button type="button" class="btn btn-sm ' + (pomoState.presetMin === 5 ? 'btn-primary' : '') + '" data-pomo-preset="5">5 dk</button>' +
              '</div>' +
            '</div>' +
            '<div class="row-wrap" style="justify-content:space-between;">' +
              '<div id="pomo-clock" class="timer-display">' + formatTimer(pomoState.secondsLeft) + '</div>' +
              '<div class="row-wrap">' +
                '<button type="button" class="btn btn-primary" id="pomo-toggle">' + (pomoState.running ? 'Duraklat' : 'Başlat') + '</button>' +
                '<button type="button" class="btn" id="pomo-reset">Sıfırla</button>' +
                '<button type="button" class="btn btn-sm btn-emerald" id="pomo-log">+15 dk Ekle</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="border-top:1px solid var(--border);padding-top:12px;">' +
            '<div class="card-header" style="margin-bottom:6px;">' +
              '<h2 class="card-title">YDS Sınav Geri Sayımı</h2>' +
              '<button type="button" class="btn btn-sm" id="dash-set-exam">Tarihi Değiştir</button>' +
            '</div>' +
            countdownHtml +
          '</div>' +
        '</section>' +
      '</div>' +

      '<div class="grid-2">' +
        '<section class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Zorlandığım Kelimeler (' + hardWords.length + ')</h2>' +
            (hardWords.length > 0 ? '<button type="button" class="btn btn-sm btn-rose" id="dash-review-hard">Kartlarla Tekrar Et →</button>' : '') +
          '</div>' +
          hardHtml +
        '</section>' +

        '<section class="card">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Kişisel Kelime Defterim (' + (state.personalWords || []).length + ')</h2>' +
            ((state.personalWords || []).length > 0 ? '<button type="button" class="btn btn-sm btn-soft" id="dash-pw-cards">Kartlarla Çalış</button>' : '') +
          '</div>' +
          '<form id="personal-word-form" class="stack-sm" style="margin-bottom:12px;">' +
            '<div class="grid-2">' +
              '<input type="text" class="input" id="pw-word" placeholder="İngilizce kelime (ör. inevitable)" required>' +
              '<input type="text" class="input" id="pw-meaning" placeholder="Türkçe anlam (ör. kaçınılmaz)" required>' +
            '</div>' +
            '<div class="grid-2">' +
              '<input type="text" class="input" id="pw-colloc" placeholder="Kalıp (ör. inevitable outcome)">' +
              '<input type="text" class="input" id="pw-example" placeholder="Örnek cümle (isteğe bağlı)">' +
            '</div>' +
            '<div><button type="submit" class="btn btn-sm btn-primary">+ Deftere Ekle</button></div>' +
          '</form>' +
          personalHtml +
        '</section>' +
      '</div>';

    bindDashboardEvents(container);
  }

  function bindDashboardEvents(container) {
    var state = window.YDS_STORE.getState();

    container.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.onclick = function () { window.YDS_APP.navigate(btn.getAttribute('data-goto')); };
    });

    var markTodayBtn = document.getElementById('dash-mark-today');
    if (markTodayBtn) {
      markTodayBtn.onclick = function () {
        window.YDS_STORE.recordStudyActivity(20);
        window.YDS_UI.showToast('Bugünkü çalışma takvime işlendi!');
        renderDashboard(container);
      };
    }

    var srsBtn = document.getElementById('dash-start-srs');
    if (srsBtn) srsBtn.onclick = function () { openSrsModal(container); };

    var wrongBtn = document.getElementById('dash-start-wrong');
    if (wrongBtn) wrongBtn.onclick = function () { openWrongQuestionsModal(container); };

    var pwCardsBtn = document.getElementById('dash-pw-cards');
    if (pwCardsBtn) pwCardsBtn.onclick = openPersonalFlashcardsModal;

    container.querySelectorAll('[data-today-block]').forEach(function (chk) {
      chk.onchange = function () {
        var blockId = chk.getAttribute('data-today-block');
        var todayKey = window.YDS_STORE.getTodayDayKey();
        var dayObj = (state.weeklyPlan || []).find(function (d) { return d.dayKey === todayKey; }) || state.weeklyPlan[0];
        if (!dayObj) return;
        var blk = (dayObj.blocks || []).find(function (b) { return b.id === blockId; });
        if (!blk) return;
        blk.done = chk.checked;
        if (chk.checked) {
          window.YDS_STORE.recordStudyActivity(Number(blk.minutes) || 15);
          window.YDS_UI.showToast('"' + blk.title + '" tamamlandı (' + blk.minutes + ' dk).');
        } else {
          window.YDS_STORE.save();
        }
        renderDashboard(container);
      };
    });

    container.querySelectorAll('[data-speak]').forEach(function (btn) {
      btn.onclick = function () { window.YDS_TTS.speak(btn.getAttribute('data-speak')); };
    });

    container.querySelectorAll('[data-mark-known]').forEach(function (btn) {
      btn.onclick = function () {
        window.YDS_STORE.setWordStatus(btn.getAttribute('data-mark-known'), 'known');
        window.YDS_UI.showToast('Kelime "Biliyorum" olarak güncellendi.');
        renderDashboard(container);
      };
    });

    container.querySelectorAll('[data-del-personal]').forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute('data-del-personal');
        state.personalWords = (state.personalWords || []).filter(function (w) { return w.id !== id; });
        window.YDS_STORE.save();
        renderDashboard(container);
      };
    });

    var hardReviewBtn = document.getElementById('dash-review-hard');
    if (hardReviewBtn) {
      hardReviewBtn.onclick = function () {
        state.uiPrefs.activeVocabTab = 'cards';
        window.YDS_STORE.save();
        window.YDS_APP.navigate('vocab');
      };
    }

    var setExamBtn = document.getElementById('dash-set-exam');
    if (setExamBtn) setExamBtn.onclick = function () { window.YDS_APP.openExamModal(); };

    var pwForm = document.getElementById('personal-word-form');
    if (pwForm) {
      pwForm.onsubmit = function (e) {
        e.preventDefault();
        var word = document.getElementById('pw-word').value.trim();
        var meaning = document.getElementById('pw-meaning').value.trim();
        var collocation = document.getElementById('pw-colloc').value.trim();
        var example = document.getElementById('pw-example').value.trim();
        if (!word || !meaning) return;
        state.personalWords.unshift({
          id: 'pw-' + Date.now(),
          word: word,
          ipa: '',
          pos: '',
          meaning: meaning,
          collocation: collocation,
          example: example,
          createdAt: window.YDS_STORE.getLocalDateKey(new Date())
        });
        window.YDS_STORE.save();
        window.YDS_UI.showToast('"' + word + '" deftere eklendi.');
        renderDashboard(container);
      };
    }

    container.querySelectorAll('[data-pomo-preset]').forEach(function (btn) {
      btn.onclick = function () {
        var mins = Number(btn.getAttribute('data-pomo-preset'));
        if (pomoState.intervalId) { clearInterval(pomoState.intervalId); pomoState.intervalId = null; }
        pomoState.running = false;
        pomoState.presetMin = mins;
        pomoState.secondsLeft = mins * 60;
        renderDashboard(container);
      };
    });

    var pomoToggle = document.getElementById('pomo-toggle');
    if (pomoToggle) {
      pomoToggle.onclick = function () {
        if (pomoState.running) {
          clearInterval(pomoState.intervalId);
          pomoState.intervalId = null;
          pomoState.running = false;
          pomoToggle.textContent = 'Başlat';
        } else {
          pomoState.running = true;
          pomoToggle.textContent = 'Duraklat';
          pomoState.intervalId = setInterval(function () {
            if (pomoState.secondsLeft > 0) {
              pomoState.secondsLeft -= 1;
              var clk = document.getElementById('pomo-clock');
              if (clk) clk.textContent = formatTimer(pomoState.secondsLeft);
            } else {
              clearInterval(pomoState.intervalId);
              pomoState.intervalId = null;
              pomoState.running = false;
              window.YDS_STORE.recordStudyActivity(pomoState.presetMin);
              pomoState.secondsLeft = pomoState.presetMin * 60;
              window.YDS_UI.showToast('Pomodoro tamamlandı! +' + pomoState.presetMin + ' dk takvime eklendi.');
              if (window.YDS_STORE.getState().uiPrefs.activeView === 'dashboard') renderDashboard(container);
            }
          }, 1000);
        }
      };
    }

    var pomoReset = document.getElementById('pomo-reset');
    if (pomoReset) {
      pomoReset.onclick = function () {
        if (pomoState.intervalId) { clearInterval(pomoState.intervalId); pomoState.intervalId = null; }
        pomoState.running = false;
        pomoState.secondsLeft = pomoState.presetMin * 60;
        renderDashboard(container);
      };
    }

    var pomoLog = document.getElementById('pomo-log');
    if (pomoLog) {
      pomoLog.onclick = function () {
        window.YDS_STORE.recordStudyActivity(15);
        window.YDS_UI.showToast('+15 dk çalışma bugüne kaydedildi.');
        renderDashboard(container);
      };
    }
  }

  window.YDS_VIEWS.dashboard = renderDashboard;
})();
