(function () {
  var state = window.YDS_STORE.getState();

  function applyTheme() {
    var t = state.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var ico = document.getElementById('theme-icon');
    if (ico) ico.textContent = t === 'dark' ? '☀️' : '🌙';
  }

  function updateTopbarChips() {
    var rateSel = document.getElementById('tts-rate-select');
    var accLbl = document.getElementById('tts-accent-label');
    var examLbl = document.getElementById('exam-pill-label');

    if (rateSel) rateSel.value = String(Number(state.ttsRate) || 1);
    if (accLbl) accLbl.textContent = (state.ttsLang === 'en-GB' ? 'UK' : 'US');

    var cd = window.YDS_STORE.getExamCountdown();
    if (examLbl) {
      if (!cd) examLbl.textContent = 'Sınav Tarihi';
      else if (cd.daysLeft >= 0) examLbl.textContent = cd.daysLeft + ' Gün Kaldı';
      else examLbl.textContent = 'Sınav Geçti';
    }
  }

  function navigate(viewId) {
    var valid = ['dashboard', 'vocab', 'reading', 'grammar', 'qtypes', 'exams', 'planner'];
    var target = valid.indexOf(viewId) !== -1 ? viewId : 'dashboard';
    state.uiPrefs.activeView = target;
    window.YDS_STORE.save();

    window.YDS_TTS.stop();
    window.YDS_UI.closePopover();
    if (window.YDS_SELECTION) window.YDS_SELECTION.hide();

    document.querySelectorAll('[data-view]').forEach(function (btn) {
      var dv = btn.getAttribute('data-view');
      var isActive = dv === target || (btn.classList.contains('bnav-item') && dv === 'qtypes' && target === 'exams');
      btn.classList.toggle('active', isActive);
    });

    var main = document.getElementById('app-main');
    if (main && window.YDS_VIEWS && typeof window.YDS_VIEWS[target] === 'function') {
      window.YDS_VIEWS[target](main);
    }
  }

  function openExamModal() {
    var esc = window.YDS_UI.escapeHtml;
    window.YDS_UI.openModal('' +
      '<div class="card-header"><h2 class="card-title">YDS Sınav Tarihi</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
      '<form id="exam-date-form" class="stack-sm">' +
        '<p class="word-meta">Hedef YDS sınav tarihini seç; üst çubukta ve kontrol panelinde geri sayımı gör.</p>' +
        '<input type="date" class="input" id="exam-date-inp" value="' + esc(state.examDate || '') + '">' +
        '<div class="row-wrap" style="justify-content:flex-end;margin-top:8px;">' +
          '<button type="button" class="btn" id="exam-clear">Tarihi Temizle</button>' +
          '<button type="submit" class="btn btn-primary">Kaydet</button>' +
        '</div>' +
      '</form>'
    );
    document.getElementById('m-close').onclick = window.YDS_UI.closeModal;
    document.getElementById('exam-clear').onclick = function () {
      state.examDate = '';
      window.YDS_STORE.save();
      updateTopbarChips();
      window.YDS_UI.closeModal();
      navigate(state.uiPrefs.activeView);
    };
    document.getElementById('exam-date-form').onsubmit = function (e) {
      e.preventDefault();
      state.examDate = document.getElementById('exam-date-inp').value;
      window.YDS_STORE.save();
      updateTopbarChips();
      window.YDS_UI.closeModal();
      window.YDS_UI.showToast('Sınav tarihi güncellendi.');
      navigate(state.uiPrefs.activeView);
    };
  }

  function openBackupModal() {
    var pwa = window.YDS_PWA;

    var installHtml = '';
    if (pwa && pwa.isStandalone()) {
      installHtml = '<div class="badge badge-emerald" style="padding:6px 12px;">✓ Uygulama modunda (tam ekran) çalışıyor</div>';
    } else if (pwa && pwa.canPromptInstall()) {
      installHtml = '' +
        '<div class="stack-sm">' +
          '<button type="button" class="btn btn-primary" id="pwa-install-btn">📲 Bu Cihaza Uygulama Olarak Kur</button>' +
          '<div class="word-meta">Tek dokunuşla ana ekrana kurulur ve çevrimdışı çalışır.</div>' +
        '</div>';
    } else {
      installHtml = '' +
        '<div class="grid-2">' +
          '<div class="word-example"><strong>🤖 Android (Chrome)</strong><small>Sağ üst <strong>⋮</strong> menüsü → <strong>Uygulamayı yükle</strong> veya <strong>Ana ekrana ekle</strong>.</small></div>' +
          '<div class="word-example"><strong>🍎 iPhone / iPad (Safari)</strong><small>Safari ile açıp alttaki <strong>Paylaş (⬆️)</strong> → <strong>Ana Ekrana Ekle</strong> de.</small></div>' +
        '</div>';
    }

    window.YDS_UI.openModal('' +
      '<div class="card-header"><h2 class="card-title">Telefona Kur &amp; Yerel Yedek</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
      '<div class="stack-md">' +
        '<section class="stack-sm">' +
          '<strong>📱 Telefona Kur (iOS &amp; Android PWA)</strong>' +
          installHtml +
        '</section>' +

        '<section class="stack-sm" style="border-top:1px solid var(--border);padding-top:12px;">' +
          '<strong>💾 Manuel JSON Yedekleme</strong>' +
          '<p class="word-meta" style="margin:0;">Tüm ilerleme yalnızca bu cihazda yerel olarak saklanır; farklı telefonların verileri birbirine karışmaz. Profil tabanlı bulut senkronizasyonu ileride eklenecektir.</p>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm btn-primary" id="bk-export">⬇️ JSON Yedek İndir</button>' +
          '</div>' +
          '<div>' +
            '<label class="word-meta" for="bk-file">Yedekten Geri Yükle (.json):</label>' +
            '<input type="file" accept=".json,application/json" class="input" id="bk-file" style="margin-top:4px;">' +
          '</div>' +
          '<div style="padding-top:4px;">' +
            '<button type="button" class="btn btn-sm btn-rose" id="bk-wipe">Tüm Yerel Verileri Sıfırla</button>' +
          '</div>' +
        '</section>' +
      '</div>'
    );

    document.getElementById('m-close').onclick = window.YDS_UI.closeModal;

    var installBtn = document.getElementById('pwa-install-btn');
    if (installBtn && pwa) {
      installBtn.onclick = function () {
        pwa.triggerInstall().then(function (choice) {
          if (choice && choice.outcome === 'accepted') {
            window.YDS_UI.showToast('Uygulama kuruluyor...');
            window.YDS_UI.closeModal();
          }
        });
      };
    }

    document.getElementById('bk-export').onclick = function () {
      window.YDS_STORE.exportBackup();
      window.YDS_UI.showToast('JSON yedeği indirildi.');
    };
    document.getElementById('bk-file').onchange = function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          window.YDS_STORE.importBackup(reader.result);
          state = window.YDS_STORE.getState();
          applyTheme();
          updateTopbarChips();
          window.YDS_UI.closeModal();
          window.YDS_UI.showToast('Yedek başarıyla yüklendi!');
          navigate(state.uiPrefs.activeView);
        } catch (err) {
          window.YDS_UI.showToast('Hata: ' + err.message);
        }
      };
      reader.readAsText(file, 'UTF-8');
    };
    document.getElementById('bk-wipe').onclick = function () {
      window.YDS_STORE.resetAllData();
      state = window.YDS_STORE.getState();
      applyTheme();
      updateTopbarChips();
      window.YDS_UI.closeModal();
      window.YDS_UI.showToast('Yerel veriler sıfırlandı.');
      navigate('dashboard');
    };
  }

  function init() {
    applyTheme();
    updateTopbarChips();

    document.querySelectorAll('[data-view]').forEach(function (btn) {
      btn.onclick = function () {
        navigate(btn.getAttribute('data-view'));
      };
    });

    document.getElementById('btn-theme').onclick = function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      window.YDS_STORE.save();
      applyTheme();
    };

    var rateSel = document.getElementById('tts-rate-select');
    if (rateSel) {
      rateSel.onchange = function () {
        var r = window.YDS_TTS.setRate(rateSel.value);
        updateTopbarChips();
        window.YDS_UI.showToast('Okuma hızı: ' + r + 'x');
      };
    }

    document.getElementById('btn-tts-accent').onclick = function () {
      window.YDS_TTS.toggleLang();
      updateTopbarChips();
      window.YDS_UI.showToast('Aksan: ' + (state.ttsLang === 'en-GB' ? 'İngiliz (UK)' : 'Amerikan (US)'));
    };

    document.getElementById('btn-exam-pill').onclick = openExamModal;
    document.getElementById('btn-backup').onclick = openBackupModal;

    var sbInstallBtn = document.getElementById('sidebar-install-btn');
    if (sbInstallBtn) sbInstallBtn.onclick = openBackupModal;

    document.getElementById('popover-backdrop').onclick = window.YDS_UI.closePopover;
    document.getElementById('modal-backdrop').onclick = window.YDS_UI.closeModal;

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        window.YDS_UI.closePopover();
        window.YDS_UI.closeModal();
        if (window.YDS_SELECTION) window.YDS_SELECTION.hide();
      }
    });

    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }

    navigate(state.uiPrefs.activeView || 'dashboard');
  }

  window.YDS_APP = {
    navigate: navigate,
    openExamModal: openExamModal,
    openBackupModal: openBackupModal
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
