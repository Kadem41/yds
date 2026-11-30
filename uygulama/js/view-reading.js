(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var localState = {
    catFilter: 'ALL',
    answers: {},
    checked: false,
    evidenceSid: null,
    speaking: false,
    timerRunning: false,
    elapsedSec: 0,
    timerId: null
  };

  function getSortedReadings() {
    var list = ((window.YDS_DATA && window.YDS_DATA.readingPassages) || []).slice();
    list.sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    return list;
  }

  function getActiveReading(list) {
    var state = window.YDS_STORE.getState();
    return list.find(function (r) { return r.id === state.uiPrefs.activeReadingId; }) || list[0];
  }

  function formatSec(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderSentenceText(text, glossary) {
    var esc = window.YDS_UI.escapeHtml;
    var parts = text.split(/(\{\{[^}]+\}\})/g);
    return parts.map(function (part) {
      var m = /^\{\{([^|]+)\|([^}]+)\}\}$/.exec(part);
      if (!m) return esc(part);
      var gid = m[1];
      var label = m[2];
      if (!glossary[gid]) return '<strong>' + esc(label) + '</strong>';
      return '<button type="button" class="inline-word" data-gloss-word="' + esc(gid) + '">' + esc(label) + '</button>';
    }).join('');
  }

  function stripTokens(text) {
    return text.replace(/\{\{[^|]+\|([^}]+)\}\}/g, '$1');
  }

  function renderReading(container) {
    var list = getSortedReadings();
    var esc = window.YDS_UI.escapeHtml;
    var passage = getActiveReading(list);
    if (!passage) {
      container.innerHTML = '<div class="card">Henüz okuma parçası bulunamadı.</div>';
      return;
    }

    var filtered = list.filter(function (r) {
      if (localState.catFilter === 'ALL') return true;
      return (r.category || '').indexOf(localState.catFilter) !== -1;
    });
    if (filtered.length === 0) filtered = list;

    var catBtns = [
      { id: 'ALL', label: 'Tümü (' + list.length + ')' },
      { id: 'Sağlık', label: 'Sağlık' },
      { id: 'Çevre', label: 'Çevre' },
      { id: 'Teknoloji', label: 'Teknoloji' },
      { id: 'Tarih', label: 'Tarih' }
    ].map(function (c) {
      return '<button type="button" class="btn btn-sm ' + (localState.catFilter === c.id ? 'btn-primary' : '') + '" data-rcat="' + c.id + '">' + c.label + '</button>';
    }).join('');

    var stripHtml = filtered.map(function (r) {
      var prog = (window.YDS_STORE.getState().readingProgress || {})[r.id];
      return '' +
        '<button type="button" class="module-pill ' + (r.id === passage.id ? 'active' : '') + '" data-select-read="' + esc(r.id) + '">' +
          '<strong>' + esc(r.trTitle) + '</strong>' +
          '<small>' + esc(r.category) + ' · ' + esc(r.level) + (prog && prog.done ? ' · ✓ ' + prog.score + '/' + prog.total : '') + '</small>' +
        '</button>';
    }).join('');

    var parasHtml = passage.paragraphs.map(function (sentences) {
      var line = sentences.map(function (s) {
        var evCls = localState.evidenceSid === s.sid ? ' sentence-evidence' : '';
        return '<span class="sentence-span' + evCls + '" data-sid="' + esc(s.sid) + '">' + renderSentenceText(s.text, passage.glossary) + '</span> ';
      }).join('');
      return '<p>' + line + '</p>';
    }).join('');

    var surgeryHtml = (passage.sentenceSurgery || []).map(function (item) {
      var partsHtml = item.parts.map(function (pt) {
        return '<div class="surgery-part">' +
          '<span class="badge badge-' + esc(pt.color) + '">' + esc(pt.role) + '</span> ' +
          '<strong>' + esc(pt.text) + '</strong>' +
          '<div class="word-meta">' + esc(pt.note) + '</div>' +
        '</div>';
      }).join('');
      return '<div class="surgery-card">' +
        '<strong>' + esc(item.label) + '</strong>' +
        '<div class="word-meta" style="margin-top:4px;"><em>' + esc(item.full) + '</em></div>' +
        '<div class="surgery-parts">' + partsHtml + '</div>' +
      '</div>';
    }).join('');

    var letters = ['A', 'B', 'C', 'D', 'E'];
    var questionsHtml = passage.questions.map(function (q, idx) {
      var picked = localState.answers[q.id];
      var optsHtml = q.options.map(function (opt, oi) {
        var cls = 'option-btn';
        if (localState.checked) {
          if (oi === q.answer) cls += ' correct';
          else if (Number(picked) === oi && oi !== q.answer) cls += ' wrong';
        } else if (Number(picked) === oi) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-rq="' + esc(q.id) + '" data-roi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
      }).join('');

      var expHtml = '';
      if (localState.checked) {
        var ok = Number(picked) === q.answer;
        expHtml = '<div class="quiz-explain">' +
          '<div class="row-wrap" style="justify-content:space-between;margin-bottom:4px;">' +
            '<strong>' + (ok ? '✅ Doğru' : '❌ Yanlış — Doğru: ' + letters[q.answer]) + '</strong>' +
            '<button type="button" class="btn btn-sm btn-amber" data-show-evidence="' + esc(q.evidenceSid) + '">🔍 Kanıtı Metinde Göster</button>' +
          '</div>' +
          esc(q.explanation) +
        '</div>';
      }

      return '<article class="quiz-q"><div><strong>Soru ' + (idx + 1) + ':</strong> ' + esc(q.prompt) + '</div><div class="quiz-options">' + optsHtml + '</div>' + expHtml + '</article>';
    }).join('');

    var trHtml = passage.translation.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    container.innerHTML = '' +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">' + esc(passage.trTitle) + '</h1>' +
          '<p class="page-subtitle">' + esc(passage.category) + ' · ' + esc(passage.level) + ' · ~' + esc(passage.wordCount) + ' kelime</p>' +
        '</div>' +
        '<div class="row-wrap">' + catBtns + '</div>' +
      '</div>' +
      '<div class="vocab-grid-strip">' + stripHtml + '</div>' +

      '<div class="card" style="margin-bottom:16px;">' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<div>' +
            '<strong>3 Tur Tekniği:</strong> ' +
            '<span class="word-meta">1) Sözlüksüz Akış → 2) Koyu Kelimeler / Metin Seç &amp; Çevir → 3) Sorular &amp; Kanıt Avı</span>' +
          '</div>' +
          '<div class="row-wrap">' +
            '<span class="badge badge-primary" id="read-timer-badge">⏱️ ' + formatSec(localState.elapsedSec) + '</span>' +
            '<button type="button" class="btn btn-sm" id="read-timer-toggle">' + (localState.timerRunning ? 'Duraklat' : 'Süre Başlat') + '</button>' +
            '<button type="button" class="btn btn-sm btn-soft" id="read-tts-btn">' + (localState.speaking ? '⏹️ Durdur' : '🔊 Parçayı Dinle') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid-2" style="align-items:start;">' +
        '<div class="stack-md">' +
          '<section class="card">' +
            '<div class="card-header">' +
              '<h2 class="card-title">' + esc(passage.title) + '</h2>' +
              '<span class="badge">Koyu kelimelere dokun</span>' +
            '</div>' +
            '<div class="reading-prose">' + parasHtml + '</div>' +
          '</section>' +
          '<details><summary>Uzun Cümle Ameliyatı (3 Kritik Yapı)</summary><div class="stack-sm" style="margin-top:12px;">' + surgeryHtml + '</div></details>' +
          '<details><summary>Tam Türkçe Çeviri</summary><div style="margin-top:10px;">' + trHtml + '</div></details>' +
        '</div>' +

        '<section class="card stack-md">' +
          '<div class="card-header">' +
            '<h2 class="card-title">YDS Okuma Soruları (' + passage.questions.length + ' Soru)</h2>' +
          '</div>' +
          '<div class="stack-sm">' + questionsHtml + '</div>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-primary" id="read-check-btn">Cevapları Kontrol Et</button>' +
            '<button type="button" class="btn" id="read-reset-btn">Sıfırla</button>' +
          '</div>' +
        '</section>' +
      '</div>';

    bindReadingEvents(container, passage);
  }

  function bindReadingEvents(container, passage) {
    var state = window.YDS_STORE.getState();

    container.querySelectorAll('[data-rcat]').forEach(function (btn) {
      btn.onclick = function () {
        localState.catFilter = btn.getAttribute('data-rcat');
        renderReading(container);
      };
    });

    container.querySelectorAll('[data-select-read]').forEach(function (btn) {
      btn.onclick = function () {
        window.YDS_TTS.stop();
        localState.speaking = false;
        state.uiPrefs.activeReadingId = btn.getAttribute('data-select-read');
        localState.answers = {};
        localState.checked = false;
        localState.evidenceSid = null;
        window.YDS_STORE.save();
        renderReading(container);
      };
    });

    container.querySelectorAll('[data-gloss-word]').forEach(function (btn) {
      btn.onclick = function () {
        var gid = btn.getAttribute('data-gloss-word');
        window.YDS_UI.openWordPopover(passage.glossary[gid], { isGlossary: true });
      };
    });

    var timerBtn = document.getElementById('read-timer-toggle');
    if (timerBtn) {
      timerBtn.onclick = function () {
        if (localState.timerRunning) {
          clearInterval(localState.timerId);
          localState.timerId = null;
          localState.timerRunning = false;
          timerBtn.textContent = 'Süre Başlat';
        } else {
          localState.timerRunning = true;
          timerBtn.textContent = 'Duraklat';
          localState.timerId = setInterval(function () {
            localState.elapsedSec += 1;
            var badge = document.getElementById('read-timer-badge');
            if (badge) badge.textContent = '⏱️ ' + formatSec(localState.elapsedSec);
          }, 1000);
        }
      };
    }

    var ttsBtn = document.getElementById('read-tts-btn');
    if (ttsBtn) {
      ttsBtn.onclick = function () {
        if (localState.speaking) {
          window.YDS_TTS.stop();
          localState.speaking = false;
          renderReading(container);
        } else {
          var text = passage.paragraphs.map(function (sArr) {
            return sArr.map(function (s) { return stripTokens(s.text); }).join(' ');
          }).join(' ');
          localState.speaking = true;
          renderReading(container);
          window.YDS_TTS.speak(text, function () {
            localState.speaking = false;
            var b = document.getElementById('read-tts-btn');
            if (b) b.textContent = '🔊 Parçayı Dinle';
          });
        }
      };
    }

    container.querySelectorAll('[data-rq]').forEach(function (btn) {
      btn.onclick = function () {
        if (localState.checked) return;
        localState.answers[btn.getAttribute('data-rq')] = Number(btn.getAttribute('data-roi'));
        renderReading(container);
      };
    });

    var chk = document.getElementById('read-check-btn');
    if (chk) {
      chk.onclick = function () {
        localState.checked = true;
        if (localState.timerRunning) {
          clearInterval(localState.timerId);
          localState.timerId = null;
          localState.timerRunning = false;
        }
        var score = 0;
        passage.questions.forEach(function (q) {
          if (Number(localState.answers[q.id]) === q.answer) {
            score += 1;
          } else {
            window.YDS_STORE.addWrongQuestion({
              key: 'read:' + passage.id + ':' + q.id,
              sourceLabel: passage.trTitle,
              prompt: q.prompt,
              options: q.options,
              answer: q.answer,
              explanation: q.explanation
            });
          }
        });
        state.readingProgress[passage.id] = {
          done: true,
          score: score,
          total: passage.questions.length,
          lastTimeSec: localState.elapsedSec
        };
        window.YDS_STORE.recordStudyActivity(Math.max(5, Math.round(localState.elapsedSec / 60) || 15));
        window.YDS_UI.showToast('Okuma soruları: ' + score + '/' + passage.questions.length);
        renderReading(container);
      };
    }

    var rst = document.getElementById('read-reset-btn');
    if (rst) {
      rst.onclick = function () {
        localState.answers = {};
        localState.checked = false;
        localState.evidenceSid = null;
        localState.elapsedSec = 0;
        renderReading(container);
      };
    }

    container.querySelectorAll('[data-show-evidence]').forEach(function (btn) {
      btn.onclick = function () {
        localState.evidenceSid = btn.getAttribute('data-show-evidence');
        renderReading(container);
        var target = container.querySelector('[data-sid="' + localState.evidenceSid + '"]');
        if (target && target.scrollIntoView) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
    });
  }

  window.YDS_VIEWS.reading = renderReading;
})();
