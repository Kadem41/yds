(function () {
  var currentText = '';
  var currentTranslation = '';
  var debounceTimer = null;

  function getBar() {
    return document.getElementById('selection-bar');
  }

  function hideBar() {
    var bar = getBar();
    if (bar) {
      bar.classList.add('hidden');
      bar.innerHTML = '';
    }
    currentText = '';
    currentTranslation = '';
  }

  function isInteractiveTarget(node) {
    if (!node) return false;
    var el = node.nodeType === 3 ? node.parentElement : node;
    if (!el || !el.closest) return false;
    return !!el.closest('input, textarea, select, #selection-bar');
  }

  function renderBar(resultHtml) {
    var bar = getBar();
    var esc = window.YDS_UI.escapeHtml;
    if (!bar || !currentText) return;

    var preview = currentText.length > 64 ? (currentText.slice(0, 61) + '...') : currentText;
    var gTranslateUrl = 'https://translate.google.com/?sl=en&tl=tr&text=' + encodeURIComponent(currentText);

    bar.innerHTML = '' +
      '<div class="sel-bar-top">' +
        '<span class="sel-bar-preview">“' + esc(preview) + '”</span>' +
        '<div class="row-wrap">' +
          '<button type="button" class="btn btn-sm btn-soft" id="sel-speak-btn">🔊 Dinle</button>' +
          '<button type="button" class="btn btn-sm btn-primary" id="sel-tr-btn">🌐 Çevir</button>' +
          '<button type="button" class="btn btn-sm btn-emerald" id="sel-save-btn">+ Defter</button>' +
          '<a class="btn btn-sm" href="' + gTranslateUrl + '" target="_blank" rel="noopener noreferrer" title="Google Çeviri\'de Aç">↗</a>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="sel-close-btn" aria-label="Kapat">✕</button>' +
        '</div>' +
      '</div>' +
      (resultHtml ? '<div class="sel-bar-result">' + resultHtml + '</div>' : '');

    bar.classList.remove('hidden');

    document.getElementById('sel-speak-btn').onclick = function () {
      window.YDS_TTS.speak(currentText);
    };

    document.getElementById('sel-tr-btn').onclick = function () {
      translateSelection();
    };

    document.getElementById('sel-save-btn').onclick = function () {
      var state = window.YDS_STORE.getState();
      var exists = (state.personalWords || []).some(function (p) {
        return p.word.toLowerCase() === currentText.toLowerCase();
      });
      if (!exists) {
        state.personalWords.unshift({
          id: 'pw-' + Date.now(),
          word: currentText.slice(0, 80),
          ipa: '',
          pos: '',
          meaning: currentTranslation || '(Kendi notunu ekle)',
          collocation: '',
          example: '',
          createdAt: window.YDS_STORE.getLocalDateKey(new Date())
        });
        window.YDS_STORE.save();
        window.YDS_UI.showToast('"' + currentText.slice(0, 30) + '" kişisel defterine eklendi.');
      } else {
        window.YDS_UI.showToast('Bu ifade zaten defterinde kayıtlı.');
      }
    };

    document.getElementById('sel-close-btn').onclick = function () {
      hideBar();
    };
  }

  function translateSelection() {
    if (!currentText) return;
    var esc = window.YDS_UI.escapeHtml;

    var offline = window.YDS_STORE.lookupOfflineTranslation(currentText);
    if (offline.found) {
      currentTranslation = offline.meaning;
      renderBar(
        '<strong>' + esc(offline.match) + '</strong>' +
        (offline.ipa ? ' <span class="word-ipa">' + esc(offline.ipa) + '</span>' : '') +
        ' → <span>' + esc(offline.meaning) + '</span> ' +
        '<span class="badge badge-emerald">' + esc(offline.source) + '</span>'
      );
      return;
    }

    var cacheKey = currentText.toLowerCase();
    var cache = window.YDS_STORE.getTrCache();
    if (cache[cacheKey]) {
      currentTranslation = cache[cacheKey];
      renderBar('<strong>Çeviri (Önbellek):</strong> ' + esc(cache[cacheKey]));
      return;
    }

    renderBar('<span class="word-meta">Çevriliyor...</span>');

    if (typeof fetch !== 'function') {
      renderBar('<span class="word-meta">Çevrimdışı sözlükte bulunamadı. Yukarıdaki ↗ ile Google Çeviri açabilirsin.</span>');
      return;
    }

    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
    var url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(currentText) + '&langpair=en|tr';

    fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (timer) clearTimeout(timer);
        var tr = data && data.responseData && data.responseData.translatedText;
        if (tr) {
          currentTranslation = tr;
          window.YDS_STORE.setTrCache(cacheKey, tr);
          renderBar('<strong>Çeviri:</strong> ' + esc(tr) + ' <span class="badge badge-sky">Çevrimiçi</span>');
        } else {
          renderBar('<span class="word-meta">Çeviri alınamadı. Yukarıdaki ↗ düğmesiyle Google Çeviri’de açabilirsin.</span>');
        }
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        renderBar('<span class="word-meta">Çevrimdışı veya ağ hatası — ↗ düğmesiyle tarayıcı çevirisi açılabilir.</span>');
      });
  }

  function checkSelection() {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed) return;
    if (isInteractiveTarget(sel.anchorNode) || isInteractiveTarget(sel.focusNode)) return;

    var text = sel.toString().replace(/\s+/g, ' ').trim();
    if (text.length < 2 || text.length > 450) {
      return;
    }
    if (!/[A-Za-z]/.test(text)) return;

    if (text !== currentText) {
      currentText = text;
      currentTranslation = '';
      var offline = window.YDS_STORE.lookupOfflineTranslation(text);
      if (offline.found) {
        currentTranslation = offline.meaning;
        var esc = window.YDS_UI.escapeHtml;
        renderBar(
          '<strong>' + esc(offline.match) + '</strong> → ' + esc(offline.meaning) +
          ' <span class="badge badge-emerald">' + esc(offline.source) + '</span>'
        );
      } else {
        renderBar('');
      }
    }
  }

  function scheduleCheck() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(checkSelection, 180);
  }

  document.addEventListener('mouseup', scheduleCheck);
  document.addEventListener('touchend', scheduleCheck);
  document.addEventListener('selectionchange', function () {
    var sel = window.getSelection ? window.getSelection() : null;
    if (sel && sel.isCollapsed && currentText) {
      // Keep bar briefly visible unless user explicitly closes it or picks new text
      return;
    }
    scheduleCheck();
  });

  window.YDS_SELECTION = {
    hide: hideBar,
    refresh: checkSelection
  };
})();
