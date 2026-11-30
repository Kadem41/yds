(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var localState = {
    topicTab: 'summary',
    draftAnswers: {},
    submitted: false,
    wrongOnlyMode: false
  };

  function getSortedTests() {
    var list = ((window.YDS_DATA && window.YDS_DATA.grammarTests) || []).slice();
    list.sort(function (a, b) {
      var na = a.number != null ? a.number : 0;
      var nb = b.number != null ? b.number : 0;
      return na - nb;
    });
    return list;
  }

  function getActiveTest(list) {
    var state = window.YDS_STORE.getState();
    return list.find(function (t) { return t.id === state.uiPrefs.activeGrammarId; }) || list[0];
  }

  function buildTopicSummaryHtml(test) {
    var esc = window.YDS_UI.escapeHtml;
    var cards = (test.summary || []).map(function (sec) {
      var exHtml = (sec.examples || []).map(function (ex) {
        return '<div class="word-example">' + esc(ex) + '</div>';
      }).join('');
      return '' +
        '<section class="card stack-sm">' +
          '<h3 class="card-title">' + esc(sec.heading) + '</h3>' +
          '<p style="margin:0;color:var(--ink-muted);">' + esc(sec.body) + '</p>' +
          '<div class="stack-sm">' + exHtml + '</div>' +
        '</section>';
    }).join('');

    var traps = (test.traps || []).map(function (tr) {
      return '' +
        '<div class="quiz-explain" style="border-left:3px solid var(--amber);">' +
          '<strong>⚠️ ' + esc(tr.title) + '</strong><br>' + esc(tr.detail) +
        '</div>';
    }).join('');

    return '' +
      '<div class="stack-md">' +
        cards +
        (traps ? '<section class="card stack-sm"><h3 class="card-title">YDS Sınav Tuzakları &amp; İpuçları</h3>' + traps + '</section>' : '') +
        '<div><button type="button" class="btn btn-primary" id="gram-goto-test">✍️ ' + test.questions.length + ' Soruluk Pratik Testine Geç →</button></div>' +
      '</div>';
  }

  function renderGrammar(container) {
    var esc = window.YDS_UI.escapeHtml;
    var state = window.YDS_STORE.getState();
    var allTests = getSortedTests();
    var test = getActiveTest(allTests);
    if (!test) {
      container.innerHTML = '<div class="card">Henüz gramer testi bulunamadı.</div>';
      return;
    }

    var saved = state.grammarResults[test.id];
    if (saved && Object.keys(localState.draftAnswers).length === 0 && !localState.submitted) {
      localState.draftAnswers = Object.assign({}, saved.answers || {});
      localState.submitted = true;
    }

    var stripHtml = allTests.map(function (t) {
      var res = state.grammarResults[t.id];
      var lbl = t.shortTitle || (t.number ? ('Modül ' + String(t.number).padStart(2, '0')) : '00 Tarama');
      return '' +
        '<button type="button" class="module-pill ' + (t.id === test.id ? 'active' : '') + '" data-select-gram="' + esc(t.id) + '">' +
          '<strong>' + esc(lbl) + '</strong>' +
          '<small>' + esc(t.questions.length) + ' soru' + (res ? ' · ✓ ' + res.score + '/' + res.total : '') + '</small>' +
        '</button>';
    }).join('');

    var isTopic = test.kind === 'topic';
    var subTabsHtml = isTopic
      ? '<div class="tab-bar">' +
          '<button type="button" class="tab-btn ' + (localState.topicTab === 'summary' ? 'active' : '') + '" data-gtab="summary">📘 Konu Özeti &amp; Tuzaklar</button>' +
          '<button type="button" class="tab-btn ' + (localState.topicTab === 'test' ? 'active' : '') + '" data-gtab="test">✍️ Pratik Testi (' + test.questions.length + ' Soru)</button>' +
        '</div>'
      : '';

    var contentHtml = '';
    if (isTopic && localState.topicTab === 'summary') {
      contentHtml = buildTopicSummaryHtml(test);
    } else {
      contentHtml = buildTestBodyHtml(test);
    }

    container.innerHTML = '' +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">' + esc(test.title) + '</h1>' +
          '<p class="page-subtitle">' + esc(test.subtitle) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="vocab-grid-strip">' + stripHtml + '</div>' +
      subTabsHtml +
      contentHtml;

    bindGrammarEvents(container, test);
  }

  function buildTestBodyHtml(test) {
    var esc = window.YDS_UI.escapeHtml;
    var questionsToShow = test.questions;
    if (localState.wrongOnlyMode && localState.submitted) {
      questionsToShow = test.questions.filter(function (q) {
        return Number(localState.draftAnswers[q.id]) !== q.answer;
      });
    }

    var answeredCount = test.questions.filter(function (q) {
      return localState.draftAnswers[q.id] !== undefined;
    }).length;
    var progressPct = Math.round((answeredCount / test.questions.length) * 100);

    var reportHtml = '';
    if (localState.submitted) {
      var totalCorrect = 0;
      var topicStats = {};
      (test.topics || []).forEach(function (t) {
        topicStats[t.id] = { label: t.label, advice: t.advice, correct: 0, total: 0 };
      });
      test.questions.forEach(function (q) {
        if (!topicStats[q.topic]) {
          topicStats[q.topic] = { label: q.topic, advice: '', correct: 0, total: 0 };
        }
        topicStats[q.topic].total += 1;
        if (Number(localState.draftAnswers[q.id]) === q.answer) {
          totalCorrect += 1;
          topicStats[q.topic].correct += 1;
        }
      });

      var topicRowsHtml = Object.keys(topicStats).map(function (tid) {
        var st = topicStats[tid];
        if (!st || st.total === 0) return '';
        var pct = Math.round((st.correct / st.total) * 100);
        var badgeCls = pct >= 80 ? 'badge-emerald' : (pct >= 50 ? 'badge-amber' : 'badge-rose');
        var statusTxt = pct >= 80 ? 'Sağlam' : (pct >= 50 ? 'Pekiştir' : 'Acil Tekrar');
        return '' +
          '<div class="plan-block" style="flex-direction:column;align-items:stretch;">' +
            '<div class="row-wrap" style="justify-content:space-between;">' +
              '<strong>' + esc(st.label) + '</strong>' +
              '<div class="row-wrap">' +
                '<span class="badge">' + st.correct + ' / ' + st.total + ' (%' + pct + ')</span>' +
                '<span class="badge ' + badgeCls + '">' + statusTxt + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="progress-track" style="height:7px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            (st.advice ? '<div class="word-meta">' + esc(st.advice) + '</div>' : '') +
          '</div>';
      }).join('');

      var wrongCount = test.questions.length - totalCorrect;
      reportHtml = '' +
        '<section class="card stack-md" style="margin-bottom:16px;border-color:var(--primary);">' +
          '<div class="card-header">' +
            '<div>' +
              '<h2 class="card-title">Sonuç Analizi · Skor: ' + totalCorrect + ' / ' + test.questions.length + '</h2>' +
              '<div class="word-meta">Yanlış yaptığın sorular otomatik "Yanlış Soru Havuzu"na eklendi.</div>' +
            '</div>' +
            '<div class="row-wrap">' +
              (wrongCount > 0 ? '<button type="button" class="btn btn-sm ' + (localState.wrongOnlyMode ? 'btn-primary' : 'btn-rose') + '" id="gram-wrong-toggle">' + (localState.wrongOnlyMode ? 'Tüm Soruları Göster' : 'Sadece Yanlışları Gör (' + wrongCount + ')') + '</button>' : '') +
              '<button type="button" class="btn btn-sm" id="gram-reset">Testi Sıfırla</button>' +
            '</div>' +
          '</div>' +
          '<div class="stack-sm">' + topicRowsHtml + '</div>' +
        '</section>';
    }

    var letters = ['A', 'B', 'C', 'D', 'E'];
    var questionsHtml = questionsToShow.map(function (q) {
      var qNum = test.questions.indexOf(q) + 1;
      var picked = localState.draftAnswers[q.id];
      var optsHtml = q.options.map(function (opt, oi) {
        var cls = 'option-btn';
        if (localState.submitted) {
          if (oi === q.answer) cls += ' correct';
          else if (Number(picked) === oi && oi !== q.answer) cls += ' wrong';
        } else if (Number(picked) === oi) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-gq="' + esc(q.id) + '" data-goi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
      }).join('');

      var expHtml = '';
      if (localState.submitted) {
        var ok = Number(picked) === q.answer;
        expHtml = '<div class="quiz-explain"><strong>' + (ok ? '✅ Doğru' : '❌ Yanlış — Doğru: ' + letters[q.answer]) + '</strong><br>' + esc(q.explanation) + '</div>';
      }

      return '' +
        '<article class="quiz-q">' +
          '<div class="row-wrap" style="justify-content:space-between;margin-bottom:6px;">' +
            '<strong>Soru ' + qNum + '</strong>' +
            '<span class="badge badge-primary">' + esc(q.topic) + '</span>' +
          '</div>' +
          '<div>' + esc(q.stem) + '</div>' +
          '<div class="quiz-options">' + optsHtml + '</div>' +
          expHtml +
        '</article>';
    }).join('');

    return '' +
      '<div class="card" style="margin-bottom:16px;">' +
        '<div class="row-wrap" style="justify-content:space-between;margin-bottom:8px;">' +
          '<strong>İlerleme: ' + answeredCount + ' / ' + test.questions.length + ' soru işaretlendi</strong>' +
          '<span class="badge">%' + progressPct + '</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + progressPct + '%"></div></div>' +
      '</div>' +
      reportHtml +
      '<div class="stack-md">' + (questionsHtml || '<div class="card">Tüm soruları doğru cevapladın!</div>') + '</div>' +
      '<div class="row-wrap" style="margin-top:16px;">' +
        (!localState.submitted ? '<button type="button" class="btn btn-primary" id="gram-submit">Testi Bitir ve Eksik Haritası Çıkar</button>' : '') +
        '<button type="button" class="btn" id="gram-reset-bottom">Yeni Çözüm Başlat</button>' +
      '</div>';
  }

  function bindGrammarEvents(container, test) {
    var state = window.YDS_STORE.getState();

    container.querySelectorAll('[data-select-gram]').forEach(function (btn) {
      btn.onclick = function () {
        state.uiPrefs.activeGrammarId = btn.getAttribute('data-select-gram');
        localState.draftAnswers = {};
        localState.submitted = false;
        localState.wrongOnlyMode = false;
        localState.topicTab = 'summary';
        window.YDS_STORE.save();
        renderGrammar(container);
      };
    });

    container.querySelectorAll('[data-gtab]').forEach(function (btn) {
      btn.onclick = function () {
        localState.topicTab = btn.getAttribute('data-gtab');
        renderGrammar(container);
      };
    });

    var goTest = document.getElementById('gram-goto-test');
    if (goTest) {
      goTest.onclick = function () {
        localState.topicTab = 'test';
        renderGrammar(container);
      };
    }

    container.querySelectorAll('[data-gq]').forEach(function (btn) {
      btn.onclick = function () {
        if (localState.submitted) return;
        localState.draftAnswers[btn.getAttribute('data-gq')] = Number(btn.getAttribute('data-goi'));
        renderGrammar(container);
      };
    });

    var sub = document.getElementById('gram-submit');
    if (sub) {
      sub.onclick = function () {
        localState.submitted = true;
        var score = 0;
        test.questions.forEach(function (q) {
          if (Number(localState.draftAnswers[q.id]) === q.answer) {
            score += 1;
          } else {
            window.YDS_STORE.addWrongQuestion({
              key: 'gram:' + test.id + ':' + q.id,
              sourceLabel: (test.shortTitle || test.title) + ' (' + q.topic + ')',
              prompt: q.stem,
              options: q.options,
              answer: q.answer,
              explanation: q.explanation
            });
          }
        });
        state.grammarResults[test.id] = {
          answers: Object.assign({}, localState.draftAnswers),
          score: score,
          total: test.questions.length,
          date: window.YDS_STORE.getLocalDateKey(new Date())
        };
        window.YDS_STORE.recordStudyActivity(15);
        window.YDS_UI.showToast('Sonuç hazır: ' + score + '/' + test.questions.length);
        renderGrammar(container);
        if (container.scrollIntoView) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }

    var wrongToggle = document.getElementById('gram-wrong-toggle');
    if (wrongToggle) {
      wrongToggle.onclick = function () {
        localState.wrongOnlyMode = !localState.wrongOnlyMode;
        renderGrammar(container);
      };
    }

    function resetHandler() {
      localState.draftAnswers = {};
      localState.submitted = false;
      localState.wrongOnlyMode = false;
      delete state.grammarResults[test.id];
      window.YDS_STORE.save();
      renderGrammar(container);
    }

    var rst1 = document.getElementById('gram-reset');
    var rst2 = document.getElementById('gram-reset-bottom');
    if (rst1) rst1.onclick = resetHandler;
    if (rst2) rst2.onclick = resetHandler;
  }

  window.YDS_VIEWS.grammar = renderGrammar;
})();
