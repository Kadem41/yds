(function () {
  var SYNC_CFG_KEY = 'yds_sync_cfg_v1';
  var GIST_FILENAME = 'yds-studio-sync.json';
  var autoPushTimer = null;
  var deferredInstallPrompt = null;

  function loadConfig() {
    try {
      var raw = localStorage.getItem(SYNC_CFG_KEY);
      if (!raw) return { token: '', gistId: '', autoSync: true, lastSyncedAt: '' };
      var parsed = JSON.parse(raw);
      return {
        token: String((parsed && parsed.token) || ''),
        gistId: String((parsed && parsed.gistId) || ''),
        autoSync: parsed && typeof parsed.autoSync === 'boolean' ? parsed.autoSync : true,
        lastSyncedAt: String((parsed && parsed.lastSyncedAt) || '')
      };
    } catch (e) {
      return { token: '', gistId: '', autoSync: true, lastSyncedAt: '' };
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify({
        token: String(cfg.token || '').trim(),
        gistId: String(cfg.gistId || '').trim(),
        autoSync: !!cfg.autoSync,
        lastSyncedAt: String(cfg.lastSyncedAt || '')
      }));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function clearConfig() {
    try {
      localStorage.removeItem(SYNC_CFG_KEY);
    } catch (e) {
      // Ignore
    }
  }

  function apiRequest(path, method, token, bodyObj) {
    if (typeof fetch !== 'function') {
      return Promise.reject(new Error('Bu tarayıcıda fetch desteklenmiyor.'));
    }
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 10000) : null;
    var headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + token
    };
    var opts = {
      method: method || 'GET',
      headers: headers
    };
    if (ctrl) opts.signal = ctrl.signal;
    if (bodyObj) {
      headers['Content-Type'] = 'application/json; charset=utf-8';
      opts.body = JSON.stringify(bodyObj);
    }
    return fetch('https://api.github.com' + path, opts).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) {
        return res.json().catch(function () { return {}; }).then(function (errBody) {
          var msg = (errBody && errBody.message) ? errBody.message : ('HTTP ' + res.status);
          throw new Error('GitHub API hatası: ' + msg);
        });
      }
      return res.json();
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  function discoverGist(token) {
    return apiRequest('/gists?per_page=30', 'GET', token).then(function (list) {
      if (!Array.isArray(list)) return null;
      var match = list.find(function (g) {
        return g && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME);
      });
      return match || null;
    });
  }

  function fetchGistContent(gistObj) {
    var fileObj = gistObj && gistObj.files && gistObj.files[GIST_FILENAME];
    if (!fileObj) throw new Error('Gist içinde senkronizasyon dosyası bulunamadı.');
    if (!fileObj.truncated && typeof fileObj.content === 'string') {
      return Promise.resolve(JSON.parse(fileObj.content));
    }
    if (fileObj.raw_url) {
      return fetch(fileObj.raw_url).then(function (r) { return r.json(); });
    }
    throw new Error('Gist içeriği okunamadı.');
  }

  function pushToGist() {
    var cfg = loadConfig();
    if (!cfg.token) return Promise.reject(new Error('GitHub Token girilmedi.'));
    var statePayload = window.YDS_STORE.getState();
    var filesPayload = {};
    filesPayload[GIST_FILENAME] = { content: JSON.stringify(statePayload, null, 2) };

    var ensureId = cfg.gistId
      ? Promise.resolve(cfg.gistId)
      : discoverGist(cfg.token).then(function (found) { return found ? found.id : ''; });

    return ensureId.then(function (gid) {
      if (gid) {
        return apiRequest('/gists/' + encodeURIComponent(gid), 'PATCH', cfg.token, {
          description: 'YDS 75+ Çalışma Stüdyosu — Cihaz Senkronizasyonu',
          files: filesPayload
        }).then(function (res) {
          cfg.gistId = res.id || gid;
          cfg.lastSyncedAt = new Date().toISOString();
          saveConfig(cfg);
          return { action: 'pushed', gistId: cfg.gistId };
        });
      }
      return apiRequest('/gists', 'POST', cfg.token, {
        description: 'YDS 75+ Çalışma Stüdyosu — Cihaz Senkronizasyonu',
        public: false,
        files: filesPayload
      }).then(function (res) {
        cfg.gistId = res.id;
        cfg.lastSyncedAt = new Date().toISOString();
        saveConfig(cfg);
        return { action: 'created', gistId: cfg.gistId };
      });
    });
  }

  function pullFromGist() {
    var cfg = loadConfig();
    if (!cfg.token) return Promise.reject(new Error('GitHub Token girilmedi.'));

    var getGist = cfg.gistId
      ? apiRequest('/gists/' + encodeURIComponent(cfg.gistId), 'GET', cfg.token)
      : discoverGist(cfg.token).then(function (found) {
          if (!found) throw new Error('Bulutta henüz YDS senkronizasyon Gist\'i bulunamadı.');
          cfg.gistId = found.id;
          saveConfig(cfg);
          return apiRequest('/gists/' + encodeURIComponent(found.id), 'GET', cfg.token);
        });

    return getGist.then(function (gistObj) {
      return fetchGistContent(gistObj).then(function (remoteState) {
        window.YDS_STORE.replaceStateFromSync(remoteState);
        cfg.gistId = gistObj.id || cfg.gistId;
        cfg.lastSyncedAt = new Date().toISOString();
        saveConfig(cfg);
        return { action: 'pulled', gistId: cfg.gistId };
      });
    });
  }

  function syncNow() {
    var cfg = loadConfig();
    if (!cfg.token) return Promise.reject(new Error('GitHub Token girilmedi.'));

    var getRemoteGist = cfg.gistId
      ? apiRequest('/gists/' + encodeURIComponent(cfg.gistId), 'GET', cfg.token).catch(function () { return null; })
      : discoverGist(cfg.token);

    return getRemoteGist.then(function (gistObj) {
      if (!gistObj) {
        return pushToGist();
      }
      cfg.gistId = gistObj.id;
      saveConfig(cfg);
      return fetchGistContent(gistObj).then(function (remoteState) {
        var localState = window.YDS_STORE.getState();
        var remoteTs = Date.parse(remoteState && remoteState.updatedAt) || 0;
        var localTs = Date.parse(localState && localState.updatedAt) || 0;
        if (remoteTs > localTs + 1500) {
          window.YDS_STORE.replaceStateFromSync(remoteState);
          cfg.lastSyncedAt = new Date().toISOString();
          saveConfig(cfg);
          return { action: 'pulled', gistId: cfg.gistId };
        }
        if (localTs > remoteTs + 1500) {
          return pushToGist();
        }
        cfg.lastSyncedAt = new Date().toISOString();
        saveConfig(cfg);
        return { action: 'uptodate', gistId: cfg.gistId };
      });
    });
  }

  function scheduleAutoPush() {
    var cfg = loadConfig();
    if (!cfg.token || !cfg.autoSync) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    clearTimeout(autoPushTimer);
    autoPushTimer = setTimeout(function () {
      pushToGist().catch(function () {
        // Silent background retry next save
      });
    }, 5000);
  }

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

  window.YDS_SYNC = {
    getConfig: loadConfig,
    saveConfig: saveConfig,
    clearConfig: clearConfig,
    pushToGist: pushToGist,
    pullFromGist: pullFromGist,
    syncNow: syncNow,
    scheduleAutoPush: scheduleAutoPush
  };

  window.YDS_PWA = {
    isStandalone: isStandalone,
    isIos: isIos,
    canPromptInstall: function () { return !!deferredInstallPrompt; },
    triggerInstall: triggerInstall
  };
})();
