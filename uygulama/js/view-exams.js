(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var localState = {
    activeExamId: null,
    started: false,
    submitted: false,
    answers: {},
    flagged: {},
    secondsLeft: 0,
    timerId: null
  };

  function formatSec(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function stopExamTimer() {
    if (localState.timerId) {
      clearInterval(localState.timerId);
      localState.timerId = null;
    }
  }

  function getExamsList() {
    var list = ((window.YDS_DATA && window.YDS_DATA.mockExams) || []).slice();
    list.sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    return list;
  }

  function renderExams(container) {
    var esc = window.YDS_UI.escapeHtml;
    var state = window.YDS_STORE.getState();
    var exams = getExamsList();

    var practiceSwitch = '' +
      '<div class="tab-bar" style="margin-bottom:14px;">' +
        '<button type="button" class="tab-btn" data-practice-nav="qtypes">🎯 Karma Soru Tipleri</button>' +
        '<button type="button" class="tab-btn active" data-practice-nav="exams">⏱️ Deneme Sınavları</button>' +
      '</div>';

    if (exams.length === 0) {
      container.innerHTML = practiceSwitch + '<div class="card">Henüz deneme sınavı bulunamadı.</div>';
      bindNavSwitch(container);
      return;
    }

    if (!localState.activeExamId) {
      localState.activeExamId = exams[0].id;
    }
    var exam = exams.find(function (e) { return e.id === localState.activeExamId; }) || exams[0];

    if (!localState.started) {
      var cardsHtml = exams.map(function (ex) {
        var best = (state.examHistory || []).filter(function (h) { return h.examId === ex.id; })
          .sort(function (a, b) { return b.ydsScore - a.ydsScore; })[0];
        return '' +
          '<section class="card stack-sm">' +
            '<div class="card-header">' +
              '<div>' +
                '<h2 class="card-title">' + esc(ex.title) + '</h2>' +
                '<div class="word-meta">' + esc(ex.description) + '</div>' +
              '</div>' +
              '<span class="badge badge-primary">' + ex.questions.length + ' Soru · ' + ex.durationMin + ' dk</span>' +
            '</div>' +
            (best ? '<div class="badge badge-emerald">En İyi Tahmini YDS Puanı: ' + esc(best.ydsScore) + ' (' + best.correct + '/' + best.total + ')</div>' : '') +
            '<div><button type="button" class="btn btn-primary" data-start-exam="' + esc(ex.id) + '">⏱️ Sınavı Başlat</button></div>' +
          '</section>';
      }).join('');

      var historyHtml = '';
      if (state.examHistory && state.examHistory.length > 0) {
        historyHtml = '<section class="card stack-sm" style="margin-top:16px;"><h2 class="card-title">Deneme Geçmişim</h2>' +
          state.examHistory.slice(0, 10).map(function (h) {
            return '<div class="plan-block"><span><strong>' + esc(h.title) + '</strong> · ' + esc(h.date) + '</span>' +
              '<span class="badge badge-primary">' + h.correct + '/' + h.total + ' (Puan: ' + esc(h.ydsScore) + ')</span></div>';
          }).join('') +
        '</section>';
      }

      container.innerHTML = practiceSwitch +
        '<div class="page-header"><div><h1 class="page-title">Süreli YDS Deneme Sınavları</h1><p class="page-subtitle">Gerçek sınav disipliniyle çöz; otomatik YDS puanı ve bölüm net analizi al.</p></div></div>' +
        '<div class="stack-md">' + cardsHtml + '</div>' +
        historyHtml;

      bindNavSwitch(container);
      container.querySelectorAll('[data-start-exam]').forEach(function (btn) {
        btn.onclick = function () {
          var id = btn.getAttribute('data-start-exam');
          var targetExam = exams.find(function (e) { return e.id === id; });
          if (!targetExam) return;
          stopExamTimer();
          localState.activeExamId = id;
          localState.started = true;
          localState.submitted = false;
          localState.answers = {};
          localState.flagged = {};
          localState.secondsLeft = (targetExam.durationMin || 45) * 60;
          localState.timerId = setInterval(function () {
            if (localState.secondsLeft > 0) {
              localState.secondsLeft -= 1;
              var el = document.getElementById('exam-countdown');
              if (el) el.textContent = '⏱️ ' + formatSec(localState.secondsLeft);
            } else {
              stopExamTimer();
              if (!localState.submitted) {
                submitExam(container, targetExam);
              }
            }
          }, 1000);
          renderExams(container);
        };
      });
      return;
    }

    var answeredCount = exam.questions.filter(function (q) { return localState.answers[q.id] !== undefined; }).length;
    var paletteHtml = exam.questions.map(function (q) {
      var cls = 'palette-btn';
      if (localState.submitted) {
        cls += Number(localState.answers[q.id]) === q.answer ? ' correct' : ' wrong';
      } else {
        if (localState.flagged[q.id]) cls += ' flagged';
        else if (localState.answers[q.id] !== undefined) cls += ' answered';
      }
      return '<button type="button" class="' + cls + '" data-jump-q="' + esc(q.id) + '">' + q.num + '</button>';
    }).join('');

    var reportHtml = '';
    if (localState.submitted) {
      var correct = 0;
      var wrong = 0;
      var blank = 0;
      var secMap = {};
      exam.questions.forEach(function (q) {
        if (!secMap[q.section]) secMap[q.section] = { correct: 0, total: 0 };
        secMap[q.section].total += 1;
        var u = localState.answers[q.id];
        if (u === undefined) blank += 1;
        else if (Number(u) === q.answer) {
          correct += 1;
          secMap[q.section].correct += 1;
        } else {
          wrong += 1;
        }
      });
      var ydsScore = Math.round((correct / exam.questions.length) * 10000) / 100;
      var secRows = Object.keys(secMap).map(function (secName) {
        var st = secMap[secName];
        var pct = Math.round((st.correct / st.total) * 100);
        return '<div class="plan-block"><strong>' + esc(secName) + '</strong><span class="badge ' + (pct >= 70 ? 'badge-emerald' : 'badge-amber') + '">' + st.correct + ' / ' + st.total + ' (%' + pct + ')</span></div>';
      }).join('');

      reportHtml = '' +
        '<section class="card stack-md" style="margin-bottom:16px;border-color:var(--primary);">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Deneme Karnesi — Tahmini YDS Puanı: ' + ydsScore + '</h2>' +
            '<div class="row-wrap">' +
              '<span class="badge badge-emerald">Doğru: ' + correct + '</span>' +
              '<span class="badge badge-rose">Yanlış: ' + wrong + '</span>' +
              '<span class="badge">Boş: ' + blank + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="grid-2">' + secRows + '</div>' +
        '</section>';
    }

    var shownPassages = {};
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var questionsHtml = exam.questions.map(function (q) {
      var passageBlock = '';
      if (q.passageRef && exam.passages && exam.passages[q.passageRef] && !shownPassages[q.passageRef]) {
        shownPassages[q.passageRef] = true;
        var pObj = exam.passages[q.passageRef];
        passageBlock = '<section class="card stack-sm" style="margin-bottom:10px;border-color:var(--primary);">' +
          '<h3 class="card-title">' + esc(pObj.title) + '</h3>' +
          '<div class="cloze-box">' + esc(pObj.text) + '</div>' +
        '</section>';
      }

      var picked = localState.answers[q.id];
      var isFlag = !!localState.flagged[q.id];
      var optsHtml = q.options.map(function (opt, oi) {
        var cls = 'option-btn';
        if (localState.submitted) {
          if (oi === q.answer) cls += ' correct';
          else if (Number(picked) === oi && oi !== q.answer) cls += ' wrong';
        } else if (Number(picked) === oi) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-exq="' + esc(q.id) + '" data-exoi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
      }).join('');

      var expHtml = localState.submitted
        ? '<div class="quiz-explain"><strong>' + (Number(picked) === q.answer ? '✅ Doğru' : (picked === undefined ? '⚪ Boş — Doğru: ' : '❌ Yanlış — Doğru: ') + letters[q.answer]) + '</strong><br>' + esc(q.explanation) + '</div>'
        : '';

      return passageBlock +
        '<article class="quiz-q" id="exq-card-' + esc(q.id) + '">' +
          '<div class="row-wrap" style="justify-content:space-between;margin-bottom:6px;">' +
            '<div class="row-wrap"><strong>Soru ' + q.num + '</strong> <span class="badge badge-primary">' + esc(q.section) + '</span></div>' +
            (!localState.submitted ? '<button type="button" class="btn btn-sm ' + (isFlag ? 'btn-amber' : 'btn-ghost') + '" data-exflag="' + esc(q.id) + '">🚩 ' + (isFlag ? 'İşaretli' : 'İşaretle') + '</button>' : '') +
          '</div>' +
          '<div style="white-space:pre-line;">' + esc(q.prompt) + '</div>' +
          '<div class="quiz-options">' + optsHtml + '</div>' +
          expHtml +
        '</article>';
    }).join('');

    container.innerHTML = practiceSwitch +
      '<div class="card" style="margin-bottom:14px;">' +
        '<div class="row-wrap" style="justify-content:space-between;margin-bottom:10px;">' +
          '<div><strong>' + esc(exam.title) + '</strong> · <span class="word-meta">' + answeredCount + '/' + exam.questions.length + ' işaretlendi</span></div>' +
          '<div class="row-wrap">' +
            '<span class="badge badge-primary" id="exam-countdown">⏱️ ' + formatSec(localState.secondsLeft) + '</span>' +
            (!localState.submitted ? '<button type="button" class="btn btn-sm btn-primary" id="exam-finish-btn">Sınavı Bitir</button>' : '') +
            '<button type="button" class="btn btn-sm" id="exam-exit-btn">Listeye Dön</button>' +
          '</div>' +
        '</div>' +
        '<div class="palette-grid">' + paletteHtml + '</div>' +
      '</div>' +
      reportHtml +
      '<div class="stack-md">' + questionsHtml + '</div>' +
      '<div class="row-wrap" style="margin-top:16px;">' +
        (!localState.submitted ? '<button type="button" class="btn btn-primary" id="exam-finish-bottom">Sınavı Bitir ve Puan Hesapla</button>' : '') +
      '</div>';

    bindNavSwitch(container);
    bindExamRunnerEvents(container, exam);
  }

  function submitExam(container, exam) {
    stopExamTimer();
    localState.submitted = true;
    var state = window.YDS_STORE.getState();
    var correct = 0;
    exam.questions.forEach(function (q) {
      if (Number(localState.answers[q.id]) === q.answer) {
        correct += 1;
      } else {
        var ctx = (q.passageRef && exam.passages && exam.passages[q.passageRef]) ? exam.passages[q.passageRef].text : '';
        window.YDS_STORE.addWrongQuestion({
          key: 'exam:' + exam.id + ':' + q.id,
          sourceLabel: exam.shortTitle + ' · ' + q.section,
          context: ctx,
          prompt: q.prompt,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation
        });
      }
    });
    var ydsScore = Math.round((correct / exam.questions.length) * 10000) / 100;
    state.examHistory.unshift({
      examId: exam.id,
      title: exam.shortTitle,
      correct: correct,
      total: exam.questions.length,
      ydsScore: ydsScore,
      date: window.YDS_STORE.getLocalDateKey(new Date())
    });
    if (state.examHistory.length > 30) state.examHistory = state.examHistory.slice(0, 30);
    window.YDS_STORE.recordStudyActivity(25);
    window.YDS_UI.showToast('Sınav tamamlandı! Tahmini YDS Puanın: ' + ydsScore);
    renderExams(container);
    if (container.scrollIntoView) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function bindNavSwitch(container) {
    container.querySelectorAll('[data-practice-nav]').forEach(function (btn) {
      btn.onclick = function () {
        stopExamTimer();
        window.YDS_APP.navigate(btn.getAttribute('data-practice-nav'));
      };
    });
  }

  function bindExamRunnerEvents(container, exam) {
    container.querySelectorAll('[data-jump-q]').forEach(function (btn) {
      btn.onclick = function () {
        var el = document.getElementById('exq-card-' + btn.getAttribute('data-jump-q'));
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });
    container.querySelectorAll('[data-exq]').forEach(function (btn) {
      btn.onclick = function () {
        if (localState.submitted) return;
        localState.answers[btn.getAttribute('data-exq')] = Number(btn.getAttribute('data-exoi'));
        renderExams(container);
      };
    });
    container.querySelectorAll('[data-exflag]').forEach(function (btn) {
      btn.onclick = function () {
        var qid = btn.getAttribute('data-exflag');
        localState.flagged[qid] = !localState.flagged[qid];
        renderExams(container);
      };
    });
    var f1 = document.getElementById('exam-finish-btn');
    var f2 = document.getElementById('exam-finish-bottom');
    if (f1) f1.onclick = function () { submitExam(container, exam); };
    if (f2) f2.onclick = function () { submitExam(container, exam); };

    var exBtn = document.getElementById('exam-exit-btn');
    if (exBtn) {
      exBtn.onclick = function () {
        stopExamTimer();
        localState.started = false;
        localState.submitted = false;
        renderExams(container);
      };
    }
  }

  window.YDS_VIEWS.exams = renderExams;
})();
