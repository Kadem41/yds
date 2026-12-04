(function () {
  var deferredInstallPrompt = null;

  /* PWA Install Helpers (Android beforeinstallprompt + iOS Safari detection) */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  window.addEventListener('appinstalled', function () {
    deferredInstallPrompt = null;
  });

  function isStandalone() {
    var mm = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    var iosSa = typeof navigator !== 'undefined' && navigator.standalone === true;
    return !!(mm || iosSa);
  }

  function isIos() {
    var ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
    var iDevice = /iPhone|iPad|iPod/i.test(ua);
    var iPadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return iDevice || iPadOs;
  }

  function triggerInstall() {
    if (!deferredInstallPrompt) return Promise.resolve({ outcome: 'unavailable' });
    deferredInstallPrompt.prompt();
    return deferredInstallPrompt.userChoice.then(function (choice) {
      deferredInstallPrompt = null;
      return choice;
    });
  }

  window.YDS_PWA = {
    isStandalone: isStandalone,
    isIos: isIos,
    canPromptInstall: function () { return !!deferredInstallPrompt; },
    triggerInstall: triggerInstall
  };
})();
