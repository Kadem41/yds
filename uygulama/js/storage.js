(function () {
  var STORAGE_KEY = 'yds_studio_v1';
  var TR_CACHE_KEY = 'yds_tr_cache_v1';
  var VALID_RATES = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3];
  var SRS_INTERVALS = [1, 3, 7, 14, 30];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getLocalDateKey(dateObj) {
    var d = dateObj || new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysToKey(dateKey, days) {
    var p = String(dateKey || getLocalDateKey(new Date())).split('-');
    var dt = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]) + Number(days));
    return getLocalDateKey(dt);
  }

  function getDefaultState() {
    var d = window.YDS_DATA || {};
    return {
      theme: 'light',
      ttsRate: 1.0,
      ttsLang: 'en-US',
      examDate: '',
      updatedAt: new Date().toISOString(),
      wordProgress: {},
      wordSrs: {},
      personalWords: [],
      vocabQuizScores: {},
      readingProgress: {},
      grammarResults: {},
      qtypeScores: {},
      examHistory: [],
      wrongQuestions: [],
      weeklyPlan: deepClone(d.defaultPlan || []),
      tasks: deepClone(d.defaultTasks || []),
      calendarLogs: {},
      uiPrefs: {
        activeView: 'dashboard',
        activeVocabId: (d.vocabModules && d.vocabModules[0] && d.vocabModules[0].id) || 'vocab-01',
        activeVocabTab: 'list',
        activeVocabStage: 'ALL',
        activeReadingId: (d.readingPassages && d.readingPassages[0] && d.readingPassages[0].id) || 'reading-01',
        activeGrammarId: (d.grammarTests && d.grammarTests[0] && d.grammarTests[0].id) || 'grammar-diag-01',
        activeQtypeId: (d.questionTypeModules && d.questionTypeModules[0] && d.questionTypeModules[0].id) || 'qtype-01',
        plannerTab: 'plan'
      }
    };
  }

  function loadState() {
    var base = getDefaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      var merged = Object.assign({}, base, parsed);
      merged.uiPrefs = Object.assign({}, base.uiPrefs, parsed.uiPrefs || {});
      if (!Array.isArray(merged.weeklyPlan) || merged.weeklyPlan.length === 0) {
        merged.weeklyPlan = base.weeklyPlan;
      }
      if (!Array.isArray(merged.tasks)) merged.tasks = base.tasks;
      if (!Array.isArray(merged.personalWords)) merged.personalWords = [];
      if (!Array.isArray(merged.examHistory)) merged.examHistory = [];
      if (!Array.isArray(merged.wrongQuestions)) merged.wrongQuestions = [];
      if (!merged.wordProgress || typeof merged.wordProgress !== 'object') merged.wordProgress = {};
      if (!merged.wordSrs || typeof merged.wordSrs !== 'object') merged.wordSrs = {};
      if (!merged.calendarLogs || typeof merged.calendarLogs !== 'object') merged.calendarLogs = {};
      if (!merged.vocabQuizScores || typeof merged.vocabQuizScores !== 'object') merged.vocabQuizScores = {};
      if (!merged.readingProgress || typeof merged.readingProgress !== 'object') merged.readingProgress = {};
      if (!merged.grammarResults || typeof merged.grammarResults !== 'object') merged.grammarResults = {};
      if (!merged.qtypeScores || typeof merged.qtypeScores !== 'object') merged.qtypeScores = {};
      return merged;
    } catch (e) {
      return base;
    }
  }

  var state = loadState();

  function saveState(preserveTimestamp) {
    try {
      if (!preserveTimestamp) {
        state.updatedAt = new Date().toISOString();
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getTodayDayKey() {
    var map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return map[new Date().getDay()];
  }

  function recordStudyActivity(minutes) {
    var key = getLocalDateKey(new Date());
    var cur = state.calendarLogs[key] || { studied: false, minutes: 0, note: '' };
    cur.studied = true;
    if (typeof minutes === 'number' && minutes > 0) {
      cur.minutes = (cur.minutes || 0) + minutes;
    }
    state.calendarLogs[key] = cur;
    saveState();
  }

  function getStreak() {
    var today = new Date();
    var todayKey = getLocalDateKey(today);
    var studiedToday = !!(state.calendarLogs[todayKey] && state.calendarLogs[todayKey].studied);
    var cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!studiedToday) {
      cursor.setDate(cursor.getDate() - 1);
    }
    var count = 0;
    while (true) {
      var key = getLocalDateKey(cursor);
      if (state.calendarLogs[key] && state.calendarLogs[key].studied) {
        count += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return { streak: count, studiedToday: studiedToday };
  }

  function getAllVocabWords() {
    var mods = (window.YDS_DATA && window.YDS_DATA.vocabModules) || [];
    var out = [];
    mods.forEach(function (m) {
      (m.words || []).forEach(function (w) {
        out.push({ moduleId: m.id, moduleNumber: m.number, moduleShort: m.shortTitle, wordObj: w });
      });
    });
    return out;
  }

  function getWordStatus(wordId) {
    return state.wordProgress[wordId] || 'new';
  }

  function setWordStatus(wordId, status) {
    state.wordProgress[wordId] = status;
    var todayKey = getLocalDateKey(new Date());
    var prev = state.wordSrs[wordId] || { box: 0, nextReview: todayKey };
    if (status === 'hard') {
      state.wordSrs[wordId] = { box: 1, nextReview: addDaysToKey(todayKey, 1) };
    } else if (status === 'learning') {
      state.wordSrs[wordId] = { box: 2, nextReview: addDaysToKey(todayKey, 2) };
    } else if (status === 'known') {
      var nextBox = Math.min(5, (prev.box || 0) + 1);
      var interval = SRS_INTERVALS[nextBox - 1] || 30;
      state.wordSrs[wordId] = { box: nextBox, nextReview: addDaysToKey(todayKey, interval) };
    }
    saveState();
  }

  function getHardWords() {
    return getAllVocabWords().filter(function (entry) {
      return state.wordProgress[entry.wordObj.id] === 'hard';
    });
  }

  function getDueSrsWords() {
    var todayKey = getLocalDateKey(new Date());
    return getAllVocabWords().filter(function (entry) {
      var wid = entry.wordObj.id;
      var srs = state.wordSrs[wid];
      if (srs && srs.nextReview && srs.nextReview <= todayKey) return true;
      return state.wordProgress[wid] === 'hard';
    });
  }

  function getKnownCount(moduleId) {
    var mods = (window.YDS_DATA && window.YDS_DATA.vocabModules) || [];
    var count = 0;
    var total = 0;
    mods.forEach(function (m) {
      if (moduleId && m.id !== moduleId) return;
      (m.words || []).forEach(function (w) {
        total += 1;
        if (state.wordProgress[w.id] === 'known') count += 1;
      });
    });
    return { known: count, total: total };
  }

  function addWrongQuestion(item) {
    if (!item || !item.key || !item.prompt || !Array.isArray(item.options)) return;
    var existingIdx = state.wrongQuestions.findIndex(function (q) { return q.key === item.key; });
    var entry = {
      key: item.key,
      sourceLabel: item.sourceLabel || 'Genel',
      context: item.context || '',
      prompt: item.prompt,
      options: item.options.slice(),
      answer: item.answer,
      explanation: item.explanation || '',
      addedAt: getLocalDateKey(new Date())
    };
    if (existingIdx !== -1) {
      state.wrongQuestions[existingIdx] = entry;
    } else {
      state.wrongQuestions.unshift(entry);
      if (state.wrongQuestions.length > 250) {
        state.wrongQuestions = state.wrongQuestions.slice(0, 250);
      }
    }
    saveState();
  }

  function removeWrongQuestion(key) {
    state.wrongQuestions = (state.wrongQuestions || []).filter(function (q) { return q.key !== key; });
    saveState();
  }

  function getExamCountdown() {
    if (!state.examDate) return null;
    var parts = state.examDate.split('-');
    if (parts.length !== 3) return null;
    var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var now = new Date();
    var todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diffDays = Math.round((target.getTime() - todayMidnight.getTime()) / 86400000);
    return { date: state.examDate, daysLeft: diffDays };
  }

  function buildCandidateTokens(raw) {
    var clean = String(raw || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!clean) return [];
    var cands = [clean];
    if (clean.indexOf(' ') === -1 && clean.length > 3) {
      if (clean.endsWith('ies')) cands.push(clean.slice(0, -3) + 'y');
      if (clean.endsWith('ied')) cands.push(clean.slice(0, -3) + 'y');
      if (clean.endsWith('ing')) {
        cands.push(clean.slice(0, -3));
        cands.push(clean.slice(0, -3) + 'e');
      }
      if (clean.endsWith('es')) cands.push(clean.slice(0, -2));
      if (clean.endsWith('s')) cands.push(clean.slice(0, -1));
      if (clean.endsWith('ed')) {
        cands.push(clean.slice(0, -2));
        cands.push(clean.slice(0, -1));
      }
      if (clean.endsWith('d')) cands.push(clean.slice(0, -1));
      if (clean.endsWith('ly')) cands.push(clean.slice(0, -2));
    }
    return cands;
  }

  function lookupOfflineTranslation(rawText) {
    var cands = buildCandidateTokens(rawText);
    if (cands.length === 0) return { found: false };
    var data = window.YDS_DATA || {};

    var allVocab = getAllVocabWords();
    for (var i = 0; i < cands.length; i++) {
      var tok = cands[i];
      for (var v = 0; v < allVocab.length; v++) {
        var w = allVocab[v].wordObj;
        if (w.word.toLowerCase() === tok) {
          return {
            found: true,
            source: allVocab[v].moduleShort || 'Kelime Modülü',
            match: w.word,
            ipa: w.ipa,
            meaning: w.meaning
          };
        }
      }
      var passages = data.readingPassages || [];
      for (var p = 0; p < passages.length; p++) {
        var gloss = passages[p].glossary || {};
        var keys = Object.keys(gloss);
        for (var gk = 0; gk < keys.length; gk++) {
          var gObj = gloss[keys[gk]];
          if (gObj && gObj.word.toLowerCase() === tok) {
            return {
              found: true,
              source: passages[p].trTitle || 'Okuma Sözlüğü',
              match: gObj.word,
              ipa: gObj.ipa,
              meaning: gObj.meaning
            };
          }
        }
      }
      var personal = state.personalWords || [];
      for (var pw = 0; pw < personal.length; pw++) {
        if (personal[pw].word.toLowerCase() === tok) {
          return {
            found: true,
            source: 'Kişisel Defterim',
            match: personal[pw].word,
            ipa: personal[pw].ipa || '',
            meaning: personal[pw].meaning
          };
        }
      }
      var dict = data.offlineDict || {};
      if (dict[tok]) {
        return {
          found: true,
          source: 'Çevrimdışı Sözlük',
          match: tok,
          ipa: '',
          meaning: dict[tok]
        };
      }
    }
    return { found: false };
  }

  function getTrCache() {
    try {
      return JSON.parse(localStorage.getItem(TR_CACHE_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function setTrCache(key, value) {
    try {
      var cache = getTrCache();
      cache[key] = value;
      var keys = Object.keys(cache);
      if (keys.length > 300) {
        delete cache[keys[0]];
      }
      localStorage.setItem(TR_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function exportBackup() {
    var payload = JSON.stringify(state, null, 2);
    var blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'yds-yedek-' + getLocalDateKey(new Date()) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function replaceStateFromSync(parsed) {
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.weeklyPlan)) {
      throw new Error('Geçersiz senkronizasyon verisi.');
    }
    var base = getDefaultState();
    state = Object.assign({}, base, parsed);
    state.uiPrefs = Object.assign({}, base.uiPrefs, parsed.uiPrefs || {});
    saveState(true);
    return state;
  }

  function importBackup(jsonText) {
    var parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.weeklyPlan)) {
      throw new Error('Geçersiz YDS yedek dosyası.');
    }
    replaceStateFromSync(parsed);
    saveState(false);
  }

  function resetWeeklyPlan() {
    state.weeklyPlan = deepClone((window.YDS_DATA && window.YDS_DATA.defaultPlan) || []);
    saveState();
  }

  function resetAllData() {
    state = getDefaultState();
    saveState();
  }

  window.YDS_STORE = {
    getState: function () { return state; },
    save: saveState,
    deepClone: deepClone,
    getLocalDateKey: getLocalDateKey,
    addDaysToKey: addDaysToKey,
    getTodayDayKey: getTodayDayKey,
    recordStudyActivity: recordStudyActivity,
    getStreak: getStreak,
    getAllVocabWords: getAllVocabWords,
    getWordStatus: getWordStatus,
    setWordStatus: setWordStatus,
    getHardWords: getHardWords,
    getDueSrsWords: getDueSrsWords,
    getKnownCount: getKnownCount,
    addWrongQuestion: addWrongQuestion,
    removeWrongQuestion: removeWrongQuestion,
    getExamCountdown: getExamCountdown,
    lookupOfflineTranslation: lookupOfflineTranslation,
    getTrCache: getTrCache,
    setTrCache: setTrCache,
    exportBackup: exportBackup,
    importBackup: importBackup,
    replaceStateFromSync: replaceStateFromSync,
    resetWeeklyPlan: resetWeeklyPlan,
    resetAllData: resetAllData
  };

  /* Web Speech API Wrapper */
  var currentUtterance = null;
  var availableVoices = [];
  var pendingSpeakTimer = null;

  function refreshVoices() {
    if ('speechSynthesis' in window && window.speechSynthesis.getVoices) {
      availableVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  refreshVoices();
  if ('speechSynthesis' in window && 'onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function isIosDevice() {
    if (window.YDS_PWA && typeof window.YDS_PWA.isIos === 'function') {
      return window.YDS_PWA.isIos();
    }
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    var iDevice = /iPhone|iPad|iPod/i.test(ua);
    var iPadOs = typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return iDevice || iPadOs;
  }

  function pickVoice(langCode) {
    var targetLower = String(langCode || 'en-US').replace('_', '-').toLowerCase();
    if (!availableVoices || !availableVoices.length) return null;

    if (isIosDevice()) {
      var preferredMap = {
        'en-us': ['samantha', 'nicky', 'aaron', 'ava', 'allison', 'alex'],
        'en-gb': ['daniel', 'martha', 'arthur', 'serena', 'oliver', 'kate']
      };
      var preferred = preferredMap[targetLower] || preferredMap['en-us'];
      var iosVoice = availableVoices.find(function (v) {
        if (!v || !v.lang || v.localService === false) return false;
        if (v.lang.replace('_', '-').toLowerCase() !== targetLower) return false;
        var nameLower = String(v.name || '').toLowerCase();
        return preferred.some(function (p) { return nameLower.indexOf(p) !== -1; });
      });
      return iosVoice || null;
    }

    return availableVoices.find(function (v) {
      return v.lang && v.localService !== false && v.lang.replace('_', '-').toLowerCase() === targetLower;
    }) || availableVoices.find(function (v) {
      return v.lang && v.lang.replace('_', '-').toLowerCase() === targetLower;
    }) || availableVoices.find(function (v) {
      return v.lang && v.lang.replace('_', '-').toLowerCase().indexOf('en') === 0;
    }) || null;
  }

  window.YDS_TTS = {
    rates: VALID_RATES,
    isSupported: function () {
      return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    },
    stop: function () {
      if (pendingSpeakTimer) {
        clearTimeout(pendingSpeakTimer);
        pendingSpeakTimer = null;
      }
      if (this.isSupported()) {
        var synth = window.speechSynthesis;
        if (synth.speaking || synth.pending || synth.paused) {
          synth.cancel();
        }
      }
      currentUtterance = null;
    },
    speak: function (text, onEnd) {
      var cleanText = String(text || '').trim();
      if (!cleanText) return;
      if (!this.isSupported()) {
        if (window.YDS_UI) window.YDS_UI.showToast('Tarayıcıda sesli okuma desteklenmiyor.');
        return;
      }
      if (pendingSpeakTimer) {
        clearTimeout(pendingSpeakTimer);
        pendingSpeakTimer = null;
      }

      refreshVoices();
      var synth = window.speechSynthesis;
      var utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = state.ttsLang || 'en-US';
      utter.rate = Math.max(0.5, Math.min(2.0, Number(state.ttsRate) || 1.0));
      utter.pitch = 1;
      utter.volume = 1;

      var voice = pickVoice(utter.lang);
      if (voice) utter.voice = voice;

      utter.onend = function () {
        currentUtterance = null;
        if (typeof onEnd === 'function') onEnd();
      };
      utter.onerror = function (ev) {
        currentUtterance = null;
        if (ev && ev.error && ev.error !== 'canceled' && ev.error !== 'interrupted' && window.YDS_UI) {
          window.YDS_UI.showToast('Ses çalınamadı (' + ev.error + '). Telefonun sessiz modda olmadığını kontrol edip tekrar dene.');
        }
        if (typeof onEnd === 'function') onEnd();
      };

      var wasActive = !!(synth.speaking || synth.pending || synth.paused);

      function startSpeak() {
        pendingSpeakTimer = null;
        currentUtterance = utter;
        synth.speak(utter);
        if (synth.paused) {
          synth.resume();
        }
      }

      if (wasActive) {
        synth.cancel();
        if (isIosDevice()) {
          pendingSpeakTimer = setTimeout(startSpeak, 60);
        } else {
          startSpeak();
        }
      } else {
        startSpeak();
      }
    },
    setRate: function (val) {
      var num = Number(val);
      if (VALID_RATES.indexOf(num) === -1) num = 1.0;
      state.ttsRate = num;
      saveState();
      return state.ttsRate;
    },
    toggleRate: function () {
      var idx = VALID_RATES.indexOf(Number(state.ttsRate));
      var next = VALID_RATES[(idx + 1) % VALID_RATES.length];
      state.ttsRate = next;
      saveState();
      return state.ttsRate;
    },
    toggleLang: function () {
      state.ttsLang = state.ttsLang === 'en-US' ? 'en-GB' : 'en-US';
      saveState();
      return state.ttsLang;
    }
  };

  /* Shared UI Helpers */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    var box = document.getElementById('toast-container');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2600);
  }

  function closePopover() {
    var pop = document.getElementById('word-popover');
    var bg = document.getElementById('popover-backdrop');
    if (pop) pop.classList.add('hidden');
    if (bg) bg.classList.add('hidden');
  }

  function closeModal() {
    var modal = document.getElementById('app-modal');
    var bg = document.getElementById('modal-backdrop');
    if (modal) modal.classList.add('hidden');
    if (bg) bg.classList.add('hidden');
  }

  function openModal(htmlContent) {
    var modal = document.getElementById('app-modal');
    var bg = document.getElementById('modal-backdrop');
    if (!modal || !bg) return;
    modal.innerHTML = htmlContent;
    modal.classList.remove('hidden');
    bg.classList.remove('hidden');
  }

  function openWordPopover(wordObj, opts) {
    if (!wordObj) return;
    var options = opts || {};
    var pop = document.getElementById('word-popover');
    var bg = document.getElementById('popover-backdrop');
    if (!pop || !bg) return;

    var curStatus = getWordStatus(wordObj.id);
    var collocText = (wordObj.collocations || []).join(', ');
    var synText = (wordObj.synonyms || []).join(', ');

    pop.innerHTML = '' +
      '<div class="card-header">' +
        '<div>' +
          '<span class="word-en">' + escapeHtml(wordObj.word) + '</span> ' +
          '<span class="badge">' + escapeHtml(wordObj.pos || 'kelime') + '</span>' +
          '<div class="word-ipa">' + escapeHtml(wordObj.ipa || '') + (wordObj.trPron ? ' · <em>' + escapeHtml(wordObj.trPron) + '</em>' : '') + '</div>' +
        '</div>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-sm btn-soft" id="pop-speak-btn">🔊 Dinle</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="pop-close-btn" aria-label="Kapat">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="stack-sm">' +
        '<div class="word-meaning">' + escapeHtml(wordObj.meaning) + '</div>' +
        (collocText ? '<div class="word-meta"><strong>Kalıplar:</strong> <code>' + escapeHtml(collocText) + '</code></div>' : '') +
        (synText ? '<div class="word-meta"><strong>Eş anlam:</strong> ' + escapeHtml(synText) + '</div>' : '') +
        (wordObj.tip ? '<div class="word-meta"><strong>İpucu:</strong> ' + escapeHtml(wordObj.tip) + '</div>' : '') +
        (wordObj.example ? '<div class="word-example">' + escapeHtml(wordObj.example) + '<small>' + escapeHtml(wordObj.exampleTr || '') + '</small></div>' : '') +
        (options.isGlossary
          ? '<div class="row-wrap" style="margin-top:6px;">' +
              '<button type="button" class="btn btn-sm btn-primary" id="pop-save-personal">+ Kişisel Defterime Ekle</button>' +
            '</div>'
          : '<div class="row-wrap" style="margin-top:6px;">' +
              '<span class="word-meta">Durum:</span>' +
              '<button type="button" class="btn btn-sm ' + (curStatus === 'hard' ? 'btn-rose' : '') + '" data-pop-status="hard">Zor</button>' +
              '<button type="button" class="btn btn-sm ' + (curStatus === 'learning' ? 'btn-amber' : '') + '" data-pop-status="learning">Tekrar</button>' +
              '<button type="button" class="btn btn-sm ' + (curStatus === 'known' ? 'btn-emerald' : '') + '" data-pop-status="known">Biliyorum</button>' +
            '</div>') +
      '</div>';

    pop.classList.remove('hidden');
    bg.classList.remove('hidden');

    document.getElementById('pop-close-btn').onclick = closePopover;
    document.getElementById('pop-speak-btn').onclick = function () {
      window.YDS_TTS.speak(wordObj.word);
    };

    var savePersonalBtn = document.getElementById('pop-save-personal');
    if (savePersonalBtn) {
      savePersonalBtn.onclick = function () {
        var exists = state.personalWords.some(function (p) {
          return p.word.toLowerCase() === wordObj.word.toLowerCase();
        });
        if (!exists) {
          state.personalWords.unshift({
            id: 'pw-' + Date.now(),
            word: wordObj.word,
            ipa: wordObj.ipa || '',
            pos: wordObj.pos || '',
            meaning: wordObj.meaning,
            collocation: (wordObj.collocations && wordObj.collocations[0]) || '',
            example: wordObj.example || '',
            createdAt: getLocalDateKey(new Date())
          });
          saveState();
          showToast('"' + wordObj.word + '" kişisel defterine eklendi.');
        } else {
          showToast('Bu kelime zaten defterinde kayıtlı.');
        }
      };
    }

    pop.querySelectorAll('[data-pop-status]').forEach(function (btn) {
      btn.onclick = function () {
        var st = btn.getAttribute('data-pop-status');
        setWordStatus(wordObj.id, st);
        recordStudyActivity(0);
        showToast('Kelime durumu güncellendi.');
        if (typeof options.onStatusChange === 'function') options.onStatusChange();
        openWordPopover(wordObj, options);
      };
    });
  }

  window.YDS_UI = {
    escapeHtml: escapeHtml,
    showToast: showToast,
    openModal: openModal,
    closeModal: closeModal,
    openWordPopover: openWordPopover,
    closePopover: closePopover
  };
})();
