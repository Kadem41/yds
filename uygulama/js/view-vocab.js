(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var localState = {
    globalQuery: '',
    listFilterGroup: 'ALL',
    listSearch: '',
    cardFilter: 'all',
    cardIndex: 0,
    cardFlipped: false,
    shuffledIds: null,
    readingAnswers: {},
    readingChecked: false,
    quizAnswers: {},
    quizChecked: false,
    readingSpeaking: false,
    matchRound: 0,
    matchSelectedLeft: null,
    matchMatchedIds: [],
    matchRightOrder: []
  };

  function getSortedModules() {
    var mods = ((window.YDS_DATA && window.YDS_DATA.vocabModules) || []).slice();
    mods.sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
    return mods;
  }

  function getActiveModule(mods) {
    var state = window.YDS_STORE.getState();
    var found = mods.find(function (m) { return m.id === state.uiPrefs.activeVocabId; });
    return found || mods[0];
  }

  function maskCollocation(colloc, verb) {
    var escapedVerb = verb.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var rx = new RegExp('\\b' + escapedVerb + '\\b', 'gi');
    var masked = colloc.replace(rx, '____');
    return masked === colloc ? ('____ · ' + colloc) : masked;
  }

  function renderRichParagraph(text, wordMap) {
    var esc = window.YDS_UI.escapeHtml;
    var parts = text.split(/(\{\{[^}]+\}\})/g);
    return parts.map(function (part) {
      var m = /^\{\{([^|]+)\|([^}]+)\}\}$/.exec(part);
      if (!m) return esc(part);
      var wid = m[1];
      var label = m[2];
      if (!wordMap[wid]) return '<strong>' + esc(label) + '</strong>';
      return '<button type="button" class="inline-word" data-inline-word="' + esc(wid) + '">' + esc(label) + '</button>';
    }).join('');
  }

  function stripTokens(text) {
    return text.replace(/\{\{[^|]+\|([^}]+)\}\}/g, '$1');
  }

  function buildGlobalSearchResults() {
    var q = localState.globalQuery.trim().toLowerCase();
    if (q.length < 2) return '';
    var esc = window.YDS_UI.escapeHtml;
    var matches = window.YDS_STORE.getAllVocabWords().filter(function (entry) {
      var w = entry.wordObj;
      var hay = (w.word + ' ' + w.meaning + ' ' + (w.collocations || []).join(' ')).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 12);

    if (matches.length === 0) {
      return '<div class="word-meta" style="margin-top:8px;">"' + esc(localState.globalQuery) + '" için modüllerde sonuç bulunamadı.</div>';
    }

    return '<div class="stack-sm" style="margin-top:10px;">' + matches.map(function (entry) {
      var w = entry.wordObj;
      return '' +
        '<div class="plan-block">' +
          '<div>' +
            '<strong>' + esc(w.word) + '</strong> ' +
            '<span class="word-ipa">' + esc(w.ipa) + '</span> — ' +
            '<span class="word-meta">' + esc(w.meaning) + '</span> ' +
            '<span class="badge">' + esc(entry.moduleShort) + '</span>' +
          '</div>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm btn-soft" data-speak-text="' + esc(w.word) + '">🔊</button>' +
            '<button type="button" class="btn btn-sm btn-primary" data-gsearch-open="' + esc(entry.moduleId + '|' + w.id) + '">Detay</button>' +
          '</div>' +
        '</div>';
    }).join('') + '</div>';
  }

  function renderVocab(container) {
    var allMods = getSortedModules();
    var state = window.YDS_STORE.getState();
    var esc = window.YDS_UI.escapeHtml;
    var mod = getActiveModule(allMods);
    if (!mod) {
      container.innerHTML = '<div class="card">Henüz kelime modülü bulunamadı.</div>';
      return;
    }

    var stageFilter = state.uiPrefs.activeVocabStage || 'ALL';
    var visibleMods = allMods.filter(function (m) {
      if (stageFilter === 'UNFINISHED') {
        var st = window.YDS_STORE.getKnownCount(m.id);
        return st.known < st.total;
      }
      if (stageFilter !== 'ALL') {
        return (m.stage || 'Temel Çekirdek') === stageFilter;
      }
      return true;
    });
    if (visibleMods.length === 0) visibleMods = allMods;

    var activeTab = state.uiPrefs.activeVocabTab || 'list';

    var modOptionsHtml = allMods.map(function (m) {
      var stats = window.YDS_STORE.getKnownCount(m.id);
      return '<option value="' + esc(m.id) + '" ' + (m.id === mod.id ? 'selected' : '') + '>' +
        esc(m.shortTitle) + ' (' + stats.known + '/' + stats.total + ')' +
      '</option>';
    }).join('');

    var stripHtml = visibleMods.map(function (m) {
      var stats = window.YDS_STORE.getKnownCount(m.id);
      var pct = stats.total > 0 ? Math.round((stats.known / stats.total) * 100) : 0;
      return '' +
        '<button type="button" class="module-pill ' + (m.id === mod.id ? 'active' : '') + '" data-select-mod="' + esc(m.id) + '">' +
          '<strong>' + esc(m.shortTitle) + '</strong>' +
          '<small>' + stats.known + '/' + stats.total + ' biliniyor (%' + pct + ')</small>' +
          '<div class="progress-track" style="margin-top:6px;height:6px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '</button>';
    }).join('');

    var tabs = [
      { id: 'list', label: '📋 Liste & Ses' },
      { id: 'cards', label: '🗂️ Sesli Kartlar' },
      { id: 'reading', label: '📖 İnteraktif Okuma' },
      { id: 'quiz', label: '✍️ Hızlı Quiz' },
      { id: 'match', label: '🎯 Kalıp Eşleştirme' }
    ];

    var tabsHtml = tabs.map(function (t) {
      return '<button type="button" class="tab-btn ' + (activeTab === t.id ? 'active' : '') + '" data-vtab="' + t.id + '">' + t.label + '</button>';
    }).join('');

    var bodyHtml = '';
    if (activeTab === 'list') bodyHtml = buildListTab(mod);
    else if (activeTab === 'cards') bodyHtml = buildCardsTab(mod);
    else if (activeTab === 'reading') bodyHtml = buildReadingTab(mod);
    else if (activeTab === 'quiz') bodyHtml = buildQuizTab(mod);
    else if (activeTab === 'match') bodyHtml = buildMatchTab(mod);

    var totalWordsCount = window.YDS_STORE.getAllVocabWords().length;

    container.innerHTML = '' +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">' + esc(mod.title) + '</h1>' +
          '<p class="page-subtitle">' + esc(mod.description) + ' · ' + esc(mod.level) + '</p>' +
        '</div>' +
      '</div>' +

      '<section class="card" style="margin-bottom:14px;">' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<input type="search" class="input" id="global-vocab-search" style="flex:1 1 260px;" placeholder="🔍 Tüm ' + totalWordsCount + ' kelimede ara (İngilizce / Türkçe)..." value="' + esc(localState.globalQuery) + '">' +
          '<select class="select" id="vocab-mod-select" style="flex:0 1 260px;" aria-label="Hızlı Modül Seç">' + modOptionsHtml + '</select>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm ' + (stageFilter === 'ALL' ? 'btn-primary' : '') + '" data-vstage="ALL">Tümü (' + allMods.length + ')</button>' +
            '<button type="button" class="btn btn-sm ' + (stageFilter === 'UNFINISHED' ? 'btn-primary' : '') + '" data-vstage="UNFINISHED">Tamamlanmamışlar</button>' +
          '</div>' +
        '</div>' +
        buildGlobalSearchResults() +
      '</section>' +

      '<div class="vocab-grid-strip">' + stripHtml + '</div>' +
      '<div class="tab-bar">' + tabsHtml + '</div>' +
      '<div id="vocab-tab-body">' + bodyHtml + '</div>';

    bindVocabEvents(container, allMods, mod, activeTab);
  }

  function buildListTab(mod) {
    var esc = window.YDS_UI.escapeHtml;
    var filterGroup = localState.listFilterGroup;
    var query = localState.listSearch.trim().toLowerCase();

    var filterBtns = '<button type="button" class="btn btn-sm ' + (filterGroup === 'ALL' ? 'btn-primary' : '') + '" data-group-filter="ALL">Tümü (' + mod.words.length + ')</button>' +
      mod.groups.map(function (g) {
        return '<button type="button" class="btn btn-sm ' + (filterGroup === g.id ? 'btn-primary' : '') + '" data-group-filter="' + esc(g.id) + '">Grup ' + esc(g.id) + '</button>';
      }).join('');

    var groupMap = {};
    mod.groups.forEach(function (g) { groupMap[g.id] = g; });

    var words = mod.words.filter(function (w) {
      if (filterGroup !== 'ALL' && w.group !== filterGroup) return false;
      if (query) {
        var hay = (w.word + ' ' + w.meaning + ' ' + w.collocations.join(' ')).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    var cardsHtml = words.map(function (w) {
      var st = window.YDS_STORE.getWordStatus(w.id);
      var gInfo = groupMap[w.group] || { title: 'Grup ' + w.group, color: 'primary' };
      return '' +
        '<article class="word-item">' +
          '<div class="word-head">' +
            '<div class="word-main-title">' +
              '<span class="word-en">' + esc(w.word) + '</span>' +
              '<span class="word-ipa">' + esc(w.ipa) + ' · <em>' + esc(w.trPron) + '</em></span>' +
              '<span class="badge badge-' + esc(gInfo.color) + '">Grup ' + esc(w.group) + '</span>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn btn-sm btn-soft" data-speak-text="' + esc(w.word) + '">🔊 Kelime</button>' +
              '<button type="button" class="btn btn-sm" data-speak-text="' + esc(w.example) + '">🔊 Cümle</button>' +
            '</div>' +
          '</div>' +
          '<div class="word-meaning">' + esc(w.meaning) + '</div>' +
          '<div class="word-meta"><strong>Kalıplar:</strong> <code>' + esc(w.collocations.join(' | ')) + '</code></div>' +
          '<div class="word-meta"><strong>Eş anlam:</strong> ' + esc(w.synonyms.join(', ')) + ' · <em>' + esc(w.tip) + '</em></div>' +
          '<div class="word-example">' + esc(w.example) + '<small>' + esc(w.exampleTr) + '</small></div>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm ' + (st === 'hard' ? 'btn-rose' : '') + '" data-wstatus="' + esc(w.id) + '" data-val="hard">Zor</button>' +
            '<button type="button" class="btn btn-sm ' + (st === 'learning' ? 'btn-amber' : '') + '" data-wstatus="' + esc(w.id) + '" data-val="learning">Tekrar</button>' +
            '<button type="button" class="btn btn-sm ' + (st === 'known' ? 'btn-emerald' : '') + '" data-wstatus="' + esc(w.id) + '" data-val="known">Biliyorum ✓</button>' +
          '</div>' +
        '</article>';
    }).join('');

    var nuancesHtml = (mod.nuances || []).map(function (n) {
      return '<div class="word-example"><strong>' + esc(n.title) + '</strong><small>' + esc(n.body) + '</small></div>';
    }).join('');

    return '' +
      '<div class="card" style="margin-bottom:14px;">' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<div class="row-wrap">' + filterBtns + '</div>' +
          '<input type="search" class="input" id="vocab-search-input" style="max-width:260px;" placeholder="Modül içinde ara..." value="' + esc(localState.listSearch) + '">' +
        '</div>' +
      '</div>' +
      '<div class="stack-sm" style="margin-bottom:16px;">' + (cardsHtml || '<div class="card">Eşleşen kelime bulunamadı.</div>') + '</div>' +
      (nuancesHtml
        ? '<details><summary>YDS İnce Farklar (Karıştırılan Kelimeler)</summary><div class="stack-sm" style="margin-top:10px;">' + nuancesHtml + '</div></details>'
        : '');
  }

  function getFilteredCards(mod) {
    var words = mod.words.slice();
    if (localState.cardFilter === 'unlearned') {
      words = words.filter(function (w) { return window.YDS_STORE.getWordStatus(w.id) !== 'known'; });
    } else if (localState.cardFilter === 'hard') {
      words = words.filter(function (w) { return window.YDS_STORE.getWordStatus(w.id) === 'hard'; });
    }
    if (localState.shuffledIds) {
      var orderMap = {};
      localState.shuffledIds.forEach(function (id, idx) { orderMap[id] = idx; });
      words.sort(function (a, b) {
        return (orderMap[a.id] != null ? orderMap[a.id] : 999) - (orderMap[b.id] != null ? orderMap[b.id] : 999);
      });
    }
    return words;
  }

  function buildCardsTab(mod) {
    var esc = window.YDS_UI.escapeHtml;
    var deck = getFilteredCards(mod);
    if (localState.cardIndex >= deck.length) localState.cardIndex = 0;

    var filterBar = '' +
      '<div class="card" style="margin-bottom:16px;">' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm ' + (localState.cardFilter === 'all' ? 'btn-primary' : '') + '" data-cfilter="all">Tümü (' + mod.words.length + ')</button>' +
            '<button type="button" class="btn btn-sm ' + (localState.cardFilter === 'unlearned' ? 'btn-primary' : '') + '" data-cfilter="unlearned">Öğrenilmemiş</button>' +
            '<button type="button" class="btn btn-sm ' + (localState.cardFilter === 'hard' ? 'btn-primary' : '') + '" data-cfilter="hard">Zorlandıklarım</button>' +
          '</div>' +
          '<button type="button" class="btn btn-sm btn-soft" id="fc-shuffle">🔀 Karıştır</button>' +
        '</div>' +
      '</div>';

    if (deck.length === 0) {
      return filterBar + '<div class="card" style="text-align:center;">Bu filtrede gösterilecek kart yok. Tebrikler!</div>';
    }

    var w = deck[localState.cardIndex];
    var st = window.YDS_STORE.getWordStatus(w.id);

    var cardInner = !localState.cardFlipped
      ? '' +
        '<span class="badge badge-primary">ÖN YÜZ · Çevirmek için karta dokun</span>' +
        '<div class="flashcard-word">' + esc(w.word) + '</div>' +
        '<div class="flashcard-colloc">' + esc(w.collocations.slice(0, 2).join(' · ')) + '</div>' +
        '<div class="row-wrap" style="margin-top:8px;">' +
          '<button type="button" class="btn btn-soft" id="fc-speak-front">🔊 Sesli Dinle</button>' +
        '</div>'
      : '' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<div><strong class="word-en">' + esc(w.word) + '</strong> <span class="word-ipa">' + esc(w.ipa) + ' (' + esc(w.trPron) + ')</span></div>' +
          '<button type="button" class="btn btn-sm btn-soft" id="fc-speak-back">🔊 Örnek Cümleyi Dinle</button>' +
        '</div>' +
        '<div class="word-meaning" style="font-size:1.2rem;">' + esc(w.meaning) + '</div>' +
        '<div class="word-meta"><strong>Kalıplar:</strong> <code>' + esc(w.collocations.join(' | ')) + '</code></div>' +
        '<div class="word-meta"><strong>Eş anlam:</strong> ' + esc(w.synonyms.join(', ')) + '</div>' +
        '<div class="word-example">' + esc(w.example) + '<small>' + esc(w.exampleTr) + '</small></div>';

    return filterBar +
      '<div class="flashcard-wrap stack-md">' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<span class="badge">Kart ' + (localState.cardIndex + 1) + ' / ' + deck.length + '</span>' +
          '<span class="badge">' + (st === 'known' ? 'Biliyorum' : (st === 'hard' ? 'Zor' : 'Yeni/Tekrar')) + '</span>' +
        '</div>' +
        '<div class="flashcard ' + (localState.cardFlipped ? 'flipped' : '') + '" id="fc-card" tabindex="0">' + cardInner + '</div>' +
        '<div class="row-wrap" style="justify-content:space-between;">' +
          '<button type="button" class="btn" id="fc-prev">← Önceki</button>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-rose" data-fc-rate="hard">Zor</button>' +
            '<button type="button" class="btn btn-amber" data-fc-rate="learning">Orta</button>' +
            '<button type="button" class="btn btn-emerald" data-fc-rate="known">Biliyorum ✓</button>' +
          '</div>' +
          '<button type="button" class="btn" id="fc-next">Sonraki →</button>' +
        '</div>' +
      '</div>';
  }

  function buildReadingTab(mod) {
    var esc = window.YDS_UI.escapeHtml;
    var wordMap = {};
    mod.words.forEach(function (w) { wordMap[w.id] = w; });

    var parasHtml = mod.reading.paragraphs.map(function (p) {
      return '<p>' + renderRichParagraph(p, wordMap) + '</p>';
    }).join('');

    var trHtml = mod.reading.translationParagraphs.map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('');

    var grammarHtml = mod.reading.grammarNotes.map(function (g) {
      return '<div class="word-example"><strong>' + esc(g.title) + '</strong><small>' + esc(g.detail) + '</small></div>';
    }).join('');

    var letters = ['A', 'B', 'C', 'D', 'E'];
    var compHtml = '';
    var rQuestions = mod.reading.questions || [];
    if (rQuestions.length > 0) {
      var rqItems = rQuestions.map(function (q, qi) {
        var picked = localState.readingAnswers[q.id];
        var optsHtml = q.options.map(function (opt, oi) {
          var cls = 'option-btn';
          if (localState.readingChecked) {
            if (oi === q.answer) cls += ' correct';
            else if (Number(picked) === oi && oi !== q.answer) cls += ' wrong';
          } else if (Number(picked) === oi) {
            cls += ' selected';
          }
          return '<button type="button" class="' + cls + '" data-vrq="' + esc(q.id) + '" data-vroi="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
        }).join('');
        var exp = localState.readingChecked
          ? '<div class="quiz-explain"><strong>' + (Number(picked) === q.answer ? '✅ Doğru' : '❌ Yanlış — Doğru: ' + letters[q.answer]) + '</strong><br>' + esc(q.explanation) + '</div>'
          : '';
        return '<article class="quiz-q"><div><strong>Anlama Sorusu ' + (qi + 1) + ':</strong> ' + esc(q.prompt) + '</div><div class="quiz-options">' + optsHtml + '</div>' + exp + '</article>';
      }).join('');

      compHtml = '<section class="card stack-md" style="margin-top:14px;">' +
        '<div class="card-header"><h3 class="card-title">Parça Anlama Soruları (' + rQuestions.length + ' Soru)</h3></div>' +
        '<div class="stack-sm">' + rqItems + '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-primary" id="vread-check-btn">Soruları Kontrol Et</button>' +
          '<button type="button" class="btn" id="vread-reset-btn">Sıfırla</button>' +
        '</div>' +
      '</section>';
    }

    return '' +
      '<section class="card stack-md">' +
        '<div class="card-header">' +
          '<div>' +
            '<h2 class="card-title">' + esc(mod.reading.title) + '</h2>' +
            '<div class="word-meta">Koyu kelimelere dokunabilir veya herhangi bir metni seçip alttan dinleyip çevirebilirsin.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-soft" id="vread-tts-btn">' + (localState.readingSpeaking ? '⏹️ Durdur' : '🔊 Parçayı Dinle') + '</button>' +
        '</div>' +
        '<div class="reading-prose">' + parasHtml + '</div>' +
        '<details><summary>Türkçe Çeviriyi Göster</summary><div style="margin-top:10px;">' + trHtml + '</div></details>' +
        '<details><summary>Temel Gramer Köprüsü</summary><div class="stack-sm" style="margin-top:10px;">' + grammarHtml + '</div></details>' +
      '</section>' +
      compHtml;
  }

  function buildQuizTab(mod) {
    var esc = window.YDS_UI.escapeHtml;
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var qHtml = mod.quiz.map(function (q, idx) {
      var userAns = localState.quizAnswers[q.id];
      var inner = '';
      var isCorrect = false;

      if (q.type === 'mcq') {
        isCorrect = localState.quizChecked && Number(userAns) === q.answer;
        inner = '<div class="quiz-options">' + q.options.map(function (opt, oi) {
          var cls = 'option-btn';
          if (localState.quizChecked) {
            if (oi === q.answer) cls += ' correct';
            else if (Number(userAns) === oi && oi !== q.answer) cls += ' wrong';
          } else if (Number(userAns) === oi) {
            cls += ' selected';
          }
          return '<button type="button" class="' + cls + '" data-qchoice="' + esc(q.id) + '" data-oidx="' + oi + '"><strong>' + letters[oi] + ')</strong> <span>' + esc(opt) + '</span></button>';
        }).join('') + '</div>';
      } else {
        var typed = (userAns || '').trim().toLowerCase();
        isCorrect = localState.quizChecked && (q.acceptedAnswers || []).some(function (a) { return a.toLowerCase() === typed; });
        inner = '<div class="row-wrap" style="margin-top:10px;">' +
          '<input type="text" class="input" style="max-width:280px;" data-qtext="' + esc(q.id) + '" placeholder="İngilizce ifadeyi yaz..." value="' + esc(userAns || '') + '">' +
          '<span class="badge badge-primary">' + esc(q.trCue) + '</span>' +
        '</div>';
      }

      var feedbackHtml = '';
      if (localState.quizChecked) {
        feedbackHtml = '<div class="quiz-explain">' +
          '<strong>' + (isCorrect ? '✅ Doğru' : '❌ Yanlış — Doğru cevap: ' + esc(q.type === 'mcq' ? letters[q.answer] + ') ' + q.options[q.answer] : q.displayAnswer)) + '</strong><br>' +
          esc(q.explanation) +
        '</div>';
      }

      return '<article class="quiz-q"><div><strong>' + (idx + 1) + '.</strong> ' + esc(q.prompt) + '</div>' + inner + feedbackHtml + '</article>';
    }).join('');

    var summaryHtml = '';
    if (localState.quizChecked) {
      var correctCount = 0;
      mod.quiz.forEach(function (q) {
        var u = localState.quizAnswers[q.id];
        if (q.type === 'mcq' && Number(u) === q.answer) correctCount += 1;
        if (q.type === 'text' && (q.acceptedAnswers || []).some(function (a) { return a.toLowerCase() === String(u || '').trim().toLowerCase(); })) correctCount += 1;
      });
      summaryHtml = '<div class="card" style="margin-bottom:14px;border-color:var(--primary);">' +
        '<strong>Sonuç: ' + correctCount + ' / ' + mod.quiz.length + ' doğru</strong>' +
        '<div class="word-meta">Yanlış yaptığın kelimeler "Zor" havuzuna ve Çoktan Seçmeli yanlışlar "Yanlış Soru Havuzu"na eklendi.</div>' +
      '</div>';
    }

    return summaryHtml +
      '<div class="stack-md">' + qHtml + '</div>' +
      '<div class="row-wrap" style="margin-top:16px;">' +
        '<button type="button" class="btn btn-primary" id="vquiz-check">Testi Kontrol Et</button>' +
        '<button type="button" class="btn" id="vquiz-reset">Temizle ve Yeniden Çöz</button>' +
      '</div>';
  }

  function ensureMatchRound(mod) {
    var totalRounds = Math.ceil(mod.words.length / 5);
    var r = localState.matchRound % totalRounds;
    var slice = mod.words.slice(r * 5, r * 5 + 5);
    if (localState.matchRightOrder.length !== slice.length) {
      localState.matchRightOrder = slice.map(function (w) { return w.id; }).sort(function () { return Math.random() - 0.5; });
    }
    return { round: r, totalRounds: totalRounds, items: slice };
  }

  function buildMatchTab(mod) {
    var esc = window.YDS_UI.escapeHtml;
    var data = ensureMatchRound(mod);
    var wordMap = {};
    data.items.forEach(function (w) { wordMap[w.id] = w; });

    var leftHtml = data.items.map(function (w) {
      var matched = localState.matchMatchedIds.indexOf(w.id) !== -1;
      var sel = localState.matchSelectedLeft === w.id;
      return '<button type="button" class="match-tile ' + (matched ? 'matched' : (sel ? 'selected' : '')) + '" data-mleft="' + esc(w.id) + '" ' + (matched ? 'disabled' : '') + '>' +
        esc(w.word) + (matched ? ' ✓' : '') +
      '</button>';
    }).join('');

    var rightHtml = localState.matchRightOrder.map(function (wid) {
      var w = wordMap[wid];
      if (!w) return '';
      var matched = localState.matchMatchedIds.indexOf(w.id) !== -1;
      var label = matched
        ? (w.collocations[0] + ' (' + w.meaning.split(',')[0] + ')')
        : maskCollocation(w.collocations[0], w.word);
      return '<button type="button" class="match-tile ' + (matched ? 'matched' : '') + '" data-mright="' + esc(w.id) + '" ' + (matched ? 'disabled' : '') + '>' +
        esc(label) +
      '</button>';
    }).join('');

    var allDone = localState.matchMatchedIds.length === data.items.length;

    return '' +
      '<section class="card stack-md">' +
        '<div class="card-header">' +
          '<div>' +
            '<h2 class="card-title">Kalıp (Collocation) Eşleştirme · Tur ' + (data.round + 1) + ' / ' + data.totalRounds + '</h2>' +
            '<div class="word-meta">Soldan bir kelime seç, sağdan doğru kalıp eşlikçisine dokun.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-sm btn-soft" id="match-next-round">Sonraki 5\'li Tur →</button>' +
        '</div>' +
        '<div class="match-grid">' +
          '<div class="match-col">' + leftHtml + '</div>' +
          '<div class="match-col">' + rightHtml + '</div>' +
        '</div>' +
        (allDone ? '<div class="badge badge-emerald" style="font-size:0.9rem;padding:8px 14px;">🎉 Tur tamamlandı! "Sonraki 5\'li Tur" ile devam edebilirsin.</div>' : '') +
      '</section>';
  }

  function resetModState() {
    localState.cardIndex = 0;
    localState.cardFlipped = false;
    localState.shuffledIds = null;
    localState.readingAnswers = {};
    localState.readingChecked = false;
    localState.quizAnswers = {};
    localState.quizChecked = false;
    localState.matchRound = 0;
    localState.matchSelectedLeft = null;
    localState.matchMatchedIds = [];
    localState.matchRightOrder = [];
  }

  function bindVocabEvents(container, allMods, mod, activeTab) {
    var state = window.YDS_STORE.getState();

    var gSearch = document.getElementById('global-vocab-search');
    if (gSearch) {
      gSearch.oninput = function () {
        localState.globalQuery = gSearch.value;
        var pos = gSearch.selectionStart;
        renderVocab(container);
        var ref = document.getElementById('global-vocab-search');
        if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
      };
    }

    container.querySelectorAll('[data-gsearch-open]').forEach(function (btn) {
      btn.onclick = function () {
        var parts = btn.getAttribute('data-gsearch-open').split('|');
        var foundMod = allMods.find(function (m) { return m.id === parts[0]; });
        var foundWord = foundMod && foundMod.words.find(function (w) { return w.id === parts[1]; });
        if (foundWord) {
          window.YDS_UI.openWordPopover(foundWord, {
            onStatusChange: function () { renderVocab(container); }
          });
        }
      };
    });

    var modSel = document.getElementById('vocab-mod-select');
    if (modSel) {
      modSel.onchange = function () {
        state.uiPrefs.activeVocabId = modSel.value;
        resetModState();
        window.YDS_STORE.save();
        renderVocab(container);
      };
    }

    container.querySelectorAll('[data-vstage]').forEach(function (btn) {
      btn.onclick = function () {
        state.uiPrefs.activeVocabStage = btn.getAttribute('data-vstage');
        window.YDS_STORE.save();
        renderVocab(container);
      };
    });

    container.querySelectorAll('[data-select-mod]').forEach(function (btn) {
      btn.onclick = function () {
        state.uiPrefs.activeVocabId = btn.getAttribute('data-select-mod');
        resetModState();
        window.YDS_STORE.save();
        renderVocab(container);
      };
    });

    container.querySelectorAll('[data-vtab]').forEach(function (btn) {
      btn.onclick = function () {
        window.YDS_TTS.stop();
        localState.readingSpeaking = false;
        state.uiPrefs.activeVocabTab = btn.getAttribute('data-vtab');
        window.YDS_STORE.save();
        renderVocab(container);
      };
    });

    container.querySelectorAll('[data-speak-text]').forEach(function (btn) {
      btn.onclick = function () { window.YDS_TTS.speak(btn.getAttribute('data-speak-text')); };
    });

    if (activeTab === 'list') {
      container.querySelectorAll('[data-group-filter]').forEach(function (btn) {
        btn.onclick = function () {
          localState.listFilterGroup = btn.getAttribute('data-group-filter');
          renderVocab(container);
        };
      });
      var searchInp = document.getElementById('vocab-search-input');
      if (searchInp) {
        searchInp.oninput = function () {
          localState.listSearch = searchInp.value;
          var pos = searchInp.selectionStart;
          renderVocab(container);
          var ref = document.getElementById('vocab-search-input');
          if (ref) { ref.focus(); ref.setSelectionRange(pos, pos); }
        };
      }
      container.querySelectorAll('[data-wstatus]').forEach(function (btn) {
        btn.onclick = function () {
          window.YDS_STORE.setWordStatus(btn.getAttribute('data-wstatus'), btn.getAttribute('data-val'));
          window.YDS_STORE.recordStudyActivity(0);
          renderVocab(container);
        };
      });
    }

    if (activeTab === 'cards') {
      container.querySelectorAll('[data-cfilter]').forEach(function (btn) {
        btn.onclick = function () {
          localState.cardFilter = btn.getAttribute('data-cfilter');
          localState.cardIndex = 0;
          localState.cardFlipped = false;
          renderVocab(container);
        };
      });
      var shuf = document.getElementById('fc-shuffle');
      if (shuf) {
        shuf.onclick = function () {
          localState.shuffledIds = mod.words.map(function (w) { return w.id; }).sort(function () { return Math.random() - 0.5; });
          localState.cardIndex = 0;
          localState.cardFlipped = false;
          renderVocab(container);
        };
      }
      var card = document.getElementById('fc-card');
      if (card) {
        card.onclick = function () { localState.cardFlipped = !localState.cardFlipped; renderVocab(container); };
      }
      var spFront = document.getElementById('fc-speak-front');
      if (spFront) {
        spFront.onclick = function (e) {
          e.stopPropagation();
          var deck = getFilteredCards(mod);
          var w = deck[localState.cardIndex];
          if (w) window.YDS_TTS.speak(w.word);
        };
      }
      var spBack = document.getElementById('fc-speak-back');
      if (spBack) {
        spBack.onclick = function (e) {
          e.stopPropagation();
          var deck = getFilteredCards(mod);
          var w = deck[localState.cardIndex];
          if (w) window.YDS_TTS.speak(w.example);
        };
      }
      var prev = document.getElementById('fc-prev');
      var next = document.getElementById('fc-next');
      if (prev) {
        prev.onclick = function () {
          var deck = getFilteredCards(mod);
          localState.cardIndex = (localState.cardIndex - 1 + deck.length) % deck.length;
          localState.cardFlipped = false;
          renderVocab(container);
        };
      }
      if (next) {
        next.onclick = function () {
          var deck = getFilteredCards(mod);
          localState.cardIndex = (localState.cardIndex + 1) % deck.length;
          localState.cardFlipped = false;
          renderVocab(container);
        };
      }
      container.querySelectorAll('[data-fc-rate]').forEach(function (btn) {
        btn.onclick = function () {
          var deck = getFilteredCards(mod);
          var w = deck[localState.cardIndex];
          if (!w) return;
          window.YDS_STORE.setWordStatus(w.id, btn.getAttribute('data-fc-rate'));
          window.YDS_STORE.recordStudyActivity(1);
          var newDeck = getFilteredCards(mod);
          if (newDeck.length > 0) localState.cardIndex = (localState.cardIndex + 1) % newDeck.length;
          localState.cardFlipped = false;
          renderVocab(container);
        };
      });
    }

    if (activeTab === 'reading') {
      var wordMap = {};
      mod.words.forEach(function (w) { wordMap[w.id] = w; });
      container.querySelectorAll('[data-inline-word]').forEach(function (btn) {
        btn.onclick = function () {
          var wid = btn.getAttribute('data-inline-word');
          window.YDS_UI.openWordPopover(wordMap[wid], {
            onStatusChange: function () { renderVocab(container); }
          });
        };
      });
      var ttsBtn = document.getElementById('vread-tts-btn');
      if (ttsBtn) {
        ttsBtn.onclick = function () {
          if (localState.readingSpeaking) {
            window.YDS_TTS.stop();
            localState.readingSpeaking = false;
            renderVocab(container);
          } else {
            var fullText = mod.reading.paragraphs.map(stripTokens).join(' ');
            localState.readingSpeaking = true;
            renderVocab(container);
            window.YDS_TTS.speak(fullText, function () {
              localState.readingSpeaking = false;
              var b = document.getElementById('vread-tts-btn');
              if (b) b.textContent = '🔊 Parçayı Dinle';
            });
          }
        };
      }
      container.querySelectorAll('[data-vrq]').forEach(function (btn) {
        btn.onclick = function () {
          if (localState.readingChecked) return;
          localState.readingAnswers[btn.getAttribute('data-vrq')] = Number(btn.getAttribute('data-vroi'));
          renderVocab(container);
        };
      });
      var vrChk = document.getElementById('vread-check-btn');
      if (vrChk) {
        vrChk.onclick = function () {
          localState.readingChecked = true;
          var score = 0;
          var rqs = mod.reading.questions || [];
          rqs.forEach(function (q) {
            if (Number(localState.readingAnswers[q.id]) === q.answer) {
              score += 1;
            } else {
              window.YDS_STORE.addWrongQuestion({
                key: 'vr:' + mod.id + ':' + q.id,
                sourceLabel: mod.shortTitle + ' Okuma',
                prompt: q.prompt,
                options: q.options,
                answer: q.answer,
                explanation: q.explanation
              });
            }
          });
          window.YDS_STORE.recordStudyActivity(5);
          window.YDS_UI.showToast('Parça soruları: ' + score + '/' + rqs.length);
          renderVocab(container);
        };
      }
      var vrRst = document.getElementById('vread-reset-btn');
      if (vrRst) {
        vrRst.onclick = function () {
          localState.readingAnswers = {};
          localState.readingChecked = false;
          renderVocab(container);
        };
      }
    }

    if (activeTab === 'quiz') {
      container.querySelectorAll('[data-qchoice]').forEach(function (btn) {
        btn.onclick = function () {
          if (localState.quizChecked) return;
          localState.quizAnswers[btn.getAttribute('data-qchoice')] = Number(btn.getAttribute('data-oidx'));
          renderVocab(container);
        };
      });
      container.querySelectorAll('[data-qtext]').forEach(function (inp) {
        inp.oninput = function () { localState.quizAnswers[inp.getAttribute('data-qtext')] = inp.value; };
      });
      var chkBtn = document.getElementById('vquiz-check');
      if (chkBtn) {
        chkBtn.onclick = function () {
          localState.quizChecked = true;
          var score = 0;
          mod.quiz.forEach(function (q) {
            var u = localState.quizAnswers[q.id];
            var ok = false;
            if (q.type === 'mcq') ok = Number(u) === q.answer;
            else ok = (q.acceptedAnswers || []).some(function (a) { return a.toLowerCase() === String(u || '').trim().toLowerCase(); });
            if (ok) {
              score += 1;
            } else {
              if (q.targetWordId) window.YDS_STORE.setWordStatus(q.targetWordId, 'hard');
              if (q.type === 'mcq') {
                window.YDS_STORE.addWrongQuestion({
                  key: 'vq:' + mod.id + ':' + q.id,
                  sourceLabel: mod.shortTitle + ' Quiz',
                  prompt: q.prompt,
                  options: q.options,
                  answer: q.answer,
                  explanation: q.explanation
                });
              }
            }
          });
          state.vocabQuizScores[mod.id] = { score: score, total: mod.quiz.length, date: window.YDS_STORE.getLocalDateKey(new Date()) };
          window.YDS_STORE.recordStudyActivity(10);
          window.YDS_UI.showToast('Quiz tamamlandı: ' + score + '/' + mod.quiz.length);
          renderVocab(container);
        };
      }
      var rstBtn = document.getElementById('vquiz-reset');
      if (rstBtn) {
        rstBtn.onclick = function () {
          localState.quizAnswers = {};
          localState.quizChecked = false;
          renderVocab(container);
        };
      }
    }

    if (activeTab === 'match') {
      container.querySelectorAll('[data-mleft]').forEach(function (btn) {
        btn.onclick = function () {
          localState.matchSelectedLeft = btn.getAttribute('data-mleft');
          renderVocab(container);
        };
      });
      container.querySelectorAll('[data-mright]').forEach(function (btn) {
        btn.onclick = function () {
          var rightId = btn.getAttribute('data-mright');
          if (!localState.matchSelectedLeft) {
            window.YDS_UI.showToast('Önce soldan bir kelime seç.');
            return;
          }
          if (localState.matchSelectedLeft === rightId) {
            localState.matchMatchedIds.push(rightId);
            localState.matchSelectedLeft = null;
            var matchedWord = mod.words.find(function (w) { return w.id === rightId; });
            if (matchedWord) window.YDS_TTS.speak(matchedWord.word);
            if (localState.matchMatchedIds.length === 5) window.YDS_STORE.recordStudyActivity(3);
            renderVocab(container);
          } else {
            btn.classList.add('error');
            setTimeout(function () { btn.classList.remove('error'); }, 500);
          }
        };
      });
      var nextRnd = document.getElementById('match-next-round');
      if (nextRnd) {
        nextRnd.onclick = function () {
          localState.matchRound += 1;
          localState.matchSelectedLeft = null;
          localState.matchMatchedIds = [];
          localState.matchRightOrder = [];
          renderVocab(container);
        };
      }
    }
  }

  window.YDS_VIEWS.vocab = renderVocab;
})();
