(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var localState = {
    typeFilter: 'ALL',
    answers: {},
    checked: false,
    shownTactics: {}
  };

  function getSortedModules() {
    var list = ((window.YDS_DATA && window.YDS_DATA.questionTypeModules) || []).slice();
    list.sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    return list;
  }

  function getActiveModule(list) {
    var state = window.YDS_STORE.getState();
    return list.find(function (m) { return m.id === state.uiPrefs.activeQtypeId; }) || list[0];
  }

  function renderQtypes(container) {
    var esc = window.YDS_UI.escapeHtml;
    var state = window.YDS_STORE.getState();
    var allMods = getSortedModules();
    var mod = getActiveModule(allMods);

    var practiceSwitch = '' +
      '<div class="tab-bar" style="margin-bottom:14px;">' +
        '<button type="button" class="tab-btn active" data-practice-nav="qtypes">🎯 Karma Soru Tipleri</button>' +
        '<button type="button" class="tab-btn" data-practice-nav="exams">⏱️ Deneme Sınavları</button>' +
      '</div>';

    if (!mod) {
      container.innerHTML = practiceSwitch + '<div class="card">Henüz soru tipi modülü bulunamadı.</div>';
      bindNavSwitch(container);
      return;
    }

    var stripHtml = allMods.map(function (m) {
      var sc = (state.qtypeScores || {})[m.id];
      return '' +
        '<button type="button" class="module-pill ' + (m.id === mod.id ? 'active' : '') + '" data-select-qt="' + esc(m.id) + '">' +
          '<strong>' + esc(m.shortTitle) + '</strong>' +
          '<small>' + m.questions.length + ' karma soru' + (sc ? ' · ✓ ' + sc.score + '/' + sc.total : '') + '</small>' +
        '</button>';
    }).join('');

    var types = ['ALL', 'Cloze Test', 'Cümle Tamamlama', 'Çeviri', 'Diyalog', 'Yakın Anlam', 'Paragraf Tamamlama', 'Anlam Bozan Cümle'];
    var filterBtns = types.map(function (tp) {
      var lbl = tp === 'ALL' ? 'Tümü (' + mod.questions.length + ')' : tp;
      return '<button type="button" class="btn btn-sm ' + (localState.typeFilter === tp ? 'btn-primary' : '') + '" data-qtfilter="' + esc(tp) + '">' + esc(lbl) + '</button>';
    }).join('');

    var visibleQuestions = mod.questions.filter(function (q) {
      return localState.typeFilter === 'ALL' || q.type === localState.typeFilter;
    });

    var hasCloze = visibleQuestions.some(function (q) { return q.type === 'Cloze Test'; });
    var clozeHtml = (hasCloze && mod.clozePassage)
      ? '<section class="card stack-sm" style="margin-bottom:14px;">' +
          '<h2 class="card-title">Cloze Test Metni — ' + esc(mod.clozePassage.title) + '</h2>' +
          '<div class="cloze-box">' + esc(mod.clozePassage.text) + '</div>' +
        '</section>'
      : '';

    var summaryHtml = '';
    if (localState.checked) {
      var correctCount = 0;
      mod.questions.forEach(function (q) {
        if (Number(localState.answers[q.id]) === q.answer) correctCount += 1;
      });
      summaryHtml = '<div class="card" style="margin-bottom:14px;border-color:var(--primary);">' +
        '<strong>Karma Set Skoru: ' + correctCount + ' / ' + mod.questions.length + ' doğru</strong>' +
        '<div class="word-meta">Yanlış yaptığın sorular "Yanlış Soru Havuzu"na eklendi.</div>' +
      '</div>';
    }

    var letters = ['A', 'B', 'C', 'D', 'E'];
    var qHtml = visibleQuestions.map(function (q) {
      var num = mod.questions.indexOf(q) + 1;
      var picked = localState.answers[q.id];
      var showTactic = !!localState.shownTactics[q.id];

      var optsHtml = q.options.map(function (opt, oi) {
        var cls = 'option-btn';
        if (localState.checked) {
          if (oi === q.answer) cls += ' correct';
          else if (Number(picked) === oi && oi !== q.answer) cls += ' wrong';
        } else if (Number(picked) === oi) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-qtq="' + esc(q.id) + '" data-qtoi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
      }).join('');

      var tacticHtml = (showTactic && q.tactic)
        ? '<div class="quiz-explain" style="border-left:3px solid var(--amber);"><strong>💡 Taktik:</strong> ' + esc(q.tactic) + '</div>'
        : '';

      var expHtml = localState.checked
        ? '<div class="quiz-explain"><strong>' + (Number(picked) === q.answer ? '✅ Doğru' : '❌ Yanlış — Doğru: ' + letters[q.answer]) + '</strong><br>' + esc(q.explanation) + '</div>'
        : '';

      return '' +
        '<article class="quiz-q">' +
          '<div class="row-wrap" style="justify-content:space-between;margin-bottom:6px;">' +
            '<div class="row-wrap"><strong>Soru ' + num + '</strong> <span class="badge badge-primary">' + esc(q.type) + '</span></div>' +
            (q.tactic ? '<button type="button" class="btn btn-sm btn-ghost" data-qtactic="' + esc(q.id) + '">💡 Taktik</button>' : '') +
          '</div>' +
          (q.context ? '<div class="cloze-box" style="margin-bottom:8px;white-space:pre-line;">' + esc(q.context) + '</div>' : '') +
          '<div>' + esc(q.prompt) + '</div>' +
          tacticHtml +
          '<div class="quiz-options">' + optsHtml + '</div>' +
          expHtml +
        '</article>';
    }).join('');

    container.innerHTML = practiceSwitch +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">' + esc(mod.title) + '</h1>' +
          '<p class="page-subtitle">' + esc(mod.description) + ' · ' + esc(mod.level) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="vocab-grid-strip">' + stripHtml + '</div>' +
      '<details style="margin-bottom:14px;"><summary>7 YDS Soru Tipi İçin Hızlı Taktik Özeti</summary>' +
        '<div class="stack-sm" style="margin-top:10px;">' +
          '<div class="word-meta"><strong>Cloze Test:</strong> Önce tüm paragrafı oku; boşluk etrafındaki edat, zaman ve zıtlık ipuçlarına bak.</div>' +
          '<div class="word-meta"><strong>Cümle Tamamlama:</strong> Bağlaç yönü (zıtlık/sebep), zaman uyumu ve zamir referanslarını (this, they, such) eşleştir.</div>' +
          '<div class="word-meta"><strong>Çeviri:</strong> Önce ana yüklemi (fiili) ve özneyi bul; şıklarda anlamı değişen zaman/modal eklerini ele.</div>' +
          '<div class="word-meta"><strong>Diyalog:</strong> Boşluktan bir önceki ve özellikle bir sonraki cümlenin tepkisini yakala.</div>' +
          '<div class="word-meta"><strong>Yakın Anlam:</strong> Kesinlik zarflarını (only, never, always, most) ve sebep-sonuç yönünü koru.</div>' +
          '<div class="word-meta"><strong>Paragraf Tamamlama:</strong> Boşluktan hemen önceki cümlenin son fikri ile sonraki cümlenin "however/this/these" bağlantısını kur.</div>' +
          '<div class="word-meta"><strong>Anlam Bozan Cümle:</strong> Konunun öznesi veya bakış açısı birden değişen, önceki-sonraki cümle köprüsünü kıran cümleyi bul.</div>' +
        '</div>' +
      '</details>' +
      '<div class="card" style="margin-bottom:14px;"><div class="row-wrap">' + filterBtns + '</div></div>' +
      summaryHtml +
      clozeHtml +
      '<div class="stack-md">' + qHtml + '</div>' +
      '<div class="row-wrap" style="margin-top:16px;">' +
        '<button type="button" class="btn btn-primary" id="qt-check-btn">Cevapları Kontrol Et</button>' +
        '<button type="button" class="btn" id="qt-reset-btn">Temizle ve Yeniden Çöz</button>' +
      '</div>';

    bindNavSwitch(container);
    bindQtypeEvents(container, mod);
  }

  function bindNavSwitch(container) {
    container.querySelectorAll('[data-practice-nav]').forEach(function (btn) {
      btn.onclick = function () {
        window.YDS_APP.navigate(btn.getAttribute('data-practice-nav'));
      };
    });
  }

  function bindQtypeEvents(container, mod) {
    var state = window.YDS_STORE.getState();

    container.querySelectorAll('[data-select-qt]').forEach(function (btn) {
      btn.onclick = function () {
        state.uiPrefs.activeQtypeId = btn.getAttribute('data-select-qt');
        localState.answers = {};
        localState.checked = false;
        localState.shownTactics = {};
        localState.typeFilter = 'ALL';
        window.YDS_STORE.save();
        renderQtypes(container);
      };
    });

    container.querySelectorAll('[data-qtfilter]').forEach(function (btn) {
      btn.onclick = function () {
        localState.typeFilter = btn.getAttribute('data-qtfilter');
        renderQtypes(container);
      };
    });

    container.querySelectorAll('[data-qtactic]').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-qtactic');
        localState.shownTactics[qid] = !localState.shownTactics[qid];
        renderQtypes(container);
      };
    });

    container.querySelectorAll('[data-qtq]').forEach(function (btn) {
      btn.onclick = function () {
        if (localState.checked) return;
        localState.answers[btn.getAttribute('data-qtq')] = Number(btn.getAttribute('data-qtoi'));
        renderQtypes(container);
      };
    });

    var chk = document.getElementById('qt-check-btn');
    if (chk) {
      chk.onclick = function () {
        localState.checked = true;
        var score = 0;
        mod.questions.forEach(function (q) {
          if (Number(localState.answers[q.id]) === q.answer) {
            score += 1;
          } else {
            var ctx = q.context || (q.type === 'Cloze Test' && mod.clozePassage ? mod.clozePassage.text : '');
            window.YDS_STORE.addWrongQuestion({
              key: 'qt:' + mod.id + ':' + q.id,
              sourceLabel: mod.shortTitle + ' · ' + q.type,
              context: ctx,
              prompt: q.prompt,
              options: q.options,
              answer: q.answer,
              explanation: q.explanation
            });
          }
        });
        state.qtypeScores[mod.id] = { score: score, total: mod.questions.length, date: window.YDS_STORE.getLocalDateKey(new Date()) };
        window.YDS_STORE.recordStudyActivity(15);
        window.YDS_UI.showToast('Karma set tamamlandı: ' + score + '/' + mod.questions.length);
        renderQtypes(container);
      };
    }

    var rst = document.getElementById('qt-reset-btn');
    if (rst) {
      rst.onclick = function () {
        localState.answers = {};
        localState.checked = false;
        localState.shownTactics = {};
        renderQtypes(container);
      };
    }
  }

  window.YDS_VIEWS.qtypes = renderQtypes;
})();
