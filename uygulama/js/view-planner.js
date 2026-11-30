(function () {
  window.YDS_VIEWS = window.YDS_VIEWS || {};

  var nowDate = new Date();
  var localState = {
    taskFilter: 'all',
    calYear: nowDate.getFullYear(),
    calMonth: nowDate.getMonth(),
    selectedDateKey: window.YDS_STORE.getLocalDateKey(nowDate),
    editingDayFocus: null
  };

  var MONTH_NAMES = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  function renderPlanner(container) {
    var state = window.YDS_STORE.getState();
    var tab = state.uiPrefs.plannerTab || 'plan';

    var body = '';
    if (tab === 'plan') body = buildPlanTab();
    else if (tab === 'tasks') body = buildTasksTab();
    else body = buildCalendarTab();

    container.innerHTML = '' +
      '<div class="page-header">' +
        '<div>' +
          '<h1 class="page-title">Plan, Görevler ve Çalışma Takvimi</h1>' +
          '<p class="page-subtitle">Haftalık programını kendi hızına göre düzenle, görevleri ve günlük çalışma serini takip et.</p>' +
        '</div>' +
      '</div>' +
      '<div class="tab-bar">' +
        '<button type="button" class="tab-btn ' + (tab === 'plan' ? 'active' : '') + '" data-ptab="plan">📅 Haftalık Plan (Düzenlenebilir)</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'tasks' ? 'active' : '') + '" data-ptab="tasks">✅ Görevler</button>' +
        '<button type="button" class="tab-btn ' + (tab === 'calendar' ? 'active' : '') + '" data-ptab="calendar">🗓️ Çalışma Takvimi</button>' +
      '</div>' +
      body;

    bindPlannerEvents(container, tab);
  }

  function buildPlanTab() {
    var state = window.YDS_STORE.getState();
    var esc = window.YDS_UI.escapeHtml;
    var todayKey = window.YDS_STORE.getTodayDayKey();

    var daysHtml = (state.weeklyPlan || []).map(function (day) {
      var totalMin = (day.blocks || []).reduce(function (acc, b) { return acc + (Number(b.minutes) || 0); }, 0);
      var isToday = day.dayKey === todayKey;
      var isEditingFocus = localState.editingDayFocus === day.dayKey;

      var focusHtml = isEditingFocus
        ? '<div class="row-wrap" style="margin-top:6px;">' +
            '<input type="text" class="input" id="focus-edit-inp" value="' + esc(day.focus) + '" style="max-width:280px;">' +
            '<button type="button" class="btn btn-sm btn-primary" data-save-focus="' + esc(day.dayKey) + '">Kaydet</button>' +
            '<button type="button" class="btn btn-sm" id="cancel-focus-edit">İptal</button>' +
          '</div>'
        : '<div class="word-meta">' + esc(day.focus) + ' <button type="button" class="btn btn-sm btn-ghost" data-edit-focus="' + esc(day.dayKey) + '" title="Günün odağını düzenle">✏️ Odak</button></div>';

      var blocksHtml = (day.blocks || []).map(function (blk) {
        return '' +
          '<div class="plan-block ' + (blk.done ? 'is-done' : '') + '">' +
            '<label class="row-wrap" style="flex:1;cursor:pointer;">' +
              '<input type="checkbox" data-pblk-toggle="' + esc(day.dayKey) + '|' + esc(blk.id) + '" ' + (blk.done ? 'checked' : '') + '>' +
              '<span class="plan-block-title">' + esc(blk.title) + '</span>' +
            '</label>' +
            '<div class="row-wrap">' +
              '<span class="badge badge-primary">' + esc(blk.category) + '</span>' +
              '<span class="badge">' + esc(blk.minutes) + ' dk</span>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-pblk-edit="' + esc(day.dayKey) + '|' + esc(blk.id) + '" title="Düzenle">✏️</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-pblk-del="' + esc(day.dayKey) + '|' + esc(blk.id) + '" title="Sil">🗑️</button>' +
            '</div>' +
          '</div>';
      }).join('');

      return '' +
        '<section class="card stack-sm" style="' + (isToday ? 'border-color:var(--primary);' : '') + '">' +
          '<div class="card-header" style="margin-bottom:4px;">' +
            '<div>' +
              '<div class="row-wrap">' +
                '<h2 class="card-title">' + esc(day.dayName) + '</h2>' +
                (isToday ? '<span class="badge badge-primary">Bugün</span>' : '') +
                '<span class="badge">' + totalMin + ' dk</span>' +
              '</div>' +
              focusHtml +
            '</div>' +
            '<button type="button" class="btn btn-sm btn-soft" data-pblk-add="' + esc(day.dayKey) + '">+ Blok Ekle</button>' +
          '</div>' +
          (blocksHtml || '<div class="word-meta">Bu gün için henüz blok eklenmemiş.</div>') +
        '</section>';
    }).join('');

    return '' +
      '<div class="row-wrap" style="justify-content:space-between;margin-bottom:14px;">' +
        '<span class="word-meta">Blokları işaretleyebilir, süresini/başlığını değiştirebilir veya yeni blok ekleyebilirsin.</span>' +
        '<button type="button" class="btn btn-sm" id="plan-reset-default">Varsayılana Sıfırla</button>' +
      '</div>' +
      '<div class="stack-md">' + daysHtml + '</div>';
  }

  function buildTasksTab() {
    var state = window.YDS_STORE.getState();
    var esc = window.YDS_UI.escapeHtml;
    var tasks = (state.tasks || []).filter(function (t) {
      if (localState.taskFilter === 'active') return !t.done;
      if (localState.taskFilter === 'done') return t.done;
      return true;
    });

    var priLabels = { high: 'Yüksek', medium: 'Orta', low: 'Düşük' };
    var priColors = { high: 'rose', medium: 'amber', low: 'sky' };

    var listHtml = tasks.map(function (t) {
      return '' +
        '<div class="plan-block ' + (t.done ? 'is-done' : '') + '">' +
          '<label class="row-wrap" style="flex:1;cursor:pointer;">' +
            '<input type="checkbox" data-task-toggle="' + esc(t.id) + '" ' + (t.done ? 'checked' : '') + '>' +
            '<div>' +
              '<div class="plan-block-title"><strong>' + esc(t.title) + '</strong></div>' +
              '<div class="word-meta">' +
                '<span class="badge badge-primary">' + esc(t.category || 'Genel') + '</span> ' +
                '<span class="badge badge-' + (priColors[t.priority] || 'sky') + '">' + esc(priLabels[t.priority] || 'Orta') + '</span>' +
                (t.dueDate ? ' · 📅 ' + esc(t.dueDate) : '') +
              '</div>' +
            '</div>' +
          '</label>' +
          '<div class="row-wrap">' +
            '<button type="button" class="btn btn-sm btn-ghost" data-task-edit="' + esc(t.id) + '" title="Düzenle">✏️</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-task-del="' + esc(t.id) + '" title="Sil">🗑️</button>' +
          '</div>' +
        '</div>';
    }).join('');

    return '' +
      '<section class="card" style="margin-bottom:16px;">' +
        '<h2 class="card-title" style="margin-bottom:10px;">Yeni Görev Ekle</h2>' +
        '<form id="task-add-form" class="grid-4">' +
          '<input type="text" class="input" id="task-title-inp" placeholder="Görev başlığı..." required>' +
          '<select class="select" id="task-cat-inp">' +
            '<option value="Kelime">Kelime</option>' +
            '<option value="Okuma">Okuma</option>' +
            '<option value="Gramer">Gramer</option>' +
            '<option value="Deneme">Deneme</option>' +
            '<option value="Genel">Genel</option>' +
          '</select>' +
          '<input type="date" class="input" id="task-date-inp">' +
          '<div class="row-wrap">' +
            '<select class="select" id="task-pri-inp" style="flex:1;">' +
              '<option value="high">Yüksek</option>' +
              '<option value="medium" selected>Orta</option>' +
              '<option value="low">Düşük</option>' +
            '</select>' +
            '<button type="submit" class="btn btn-primary">Ekle</button>' +
          '</div>' +
        '</form>' +
      '</section>' +
      '<div class="row-wrap" style="margin-bottom:12px;">' +
        '<button type="button" class="btn btn-sm ' + (localState.taskFilter === 'all' ? 'btn-primary' : '') + '" data-tfilter="all">Tümü (' + (state.tasks || []).length + ')</button>' +
        '<button type="button" class="btn btn-sm ' + (localState.taskFilter === 'active' ? 'btn-primary' : '') + '" data-tfilter="active">Aktif</button>' +
        '<button type="button" class="btn btn-sm ' + (localState.taskFilter === 'done' ? 'btn-primary' : '') + '" data-tfilter="done">Tamamlanan</button>' +
      '</div>' +
      '<div class="stack-sm">' + (listHtml || '<div class="card">Bu filtrede görev yok.</div>') + '</div>';
  }

  function buildCalendarTab() {
    var state = window.YDS_STORE.getState();
    var esc = window.YDS_UI.escapeHtml;
    var y = localState.calYear;
    var m = localState.calMonth;
    var firstDay = new Date(y, m, 1);
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    var todayKey = window.YDS_STORE.getLocalDateKey(new Date());

    var weekdayHeaders = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(function (wd) {
      return '<div class="cal-weekday">' + wd + '</div>';
    }).join('');

    var cells = [];
    for (var i = 0; i < startOffset; i++) {
      cells.push('<div class="cal-day outside"></div>');
    }
    for (var d = 1; d <= daysInMonth; d++) {
      var dateKey = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      var log = state.calendarLogs[dateKey];
      var hasStudy = !!(log && log.studied);
      var hasTask = (state.tasks || []).some(function (t) { return t.dueDate === dateKey && !t.done; });
      var isExam = state.examDate === dateKey;
      var cls = 'cal-day' +
        (dateKey === todayKey ? ' today' : '') +
        (dateKey === localState.selectedDateKey ? ' selected' : '') +
        (hasStudy ? ' studied' : '');

      var dots = '';
      if (hasStudy) dots += '<span class="cal-dot cal-dot-study" title="Çalışıldı"></span>';
      if (hasTask) dots += '<span class="cal-dot cal-dot-task" title="Görev var"></span>';
      if (isExam) dots += '<span class="cal-dot cal-dot-exam" title="Sınav Günü"></span>';

      cells.push(
        '<button type="button" class="' + cls + '" data-cal-day="' + dateKey + '">' +
          '<strong>' + d + '</strong>' +
          '<div class="cal-dots">' + dots + '</div>' +
        '</button>'
      );
    }

    var selKey = localState.selectedDateKey;
    var selLog = state.calendarLogs[selKey] || { studied: false, minutes: 0, note: '' };
    var selTasks = (state.tasks || []).filter(function (t) { return t.dueDate === selKey; });

    var selTasksHtml = selTasks.length === 0
      ? '<div class="word-meta">Bu tarihe atanmış görev yok.</div>'
      : selTasks.map(function (t) {
          return '<div class="plan-block ' + (t.done ? 'is-done' : '') + '"><span class="plan-block-title">' + esc(t.title) + '</span><span class="badge">' + esc(t.category) + '</span></div>';
        }).join('');

    return '' +
      '<div class="grid-2" style="align-items:start;">' +
        '<section class="card stack-md">' +
          '<div class="card-header">' +
            '<h2 class="card-title">' + MONTH_NAMES[m] + ' ' + y + '</h2>' +
            '<div class="row-wrap">' +
              '<button type="button" class="btn btn-sm" id="cal-prev">←</button>' +
              '<button type="button" class="btn btn-sm btn-soft" id="cal-today">Bugün</button>' +
              '<button type="button" class="btn btn-sm" id="cal-next">→</button>' +
            '</div>' +
          '</div>' +
          '<div class="calendar-grid">' + weekdayHeaders + cells.join('') + '</div>' +
          '<div class="row-wrap word-meta">' +
            '<span><span class="cal-dot cal-dot-study" style="display:inline-block;"></span> Çalışıldı</span>' +
            '<span><span class="cal-dot cal-dot-task" style="display:inline-block;"></span> Görev</span>' +
            '<span><span class="cal-dot cal-dot-exam" style="display:inline-block;"></span> Sınav Günü</span>' +
          '</div>' +
        '</section>' +

        '<section class="card stack-md">' +
          '<div class="card-header">' +
            '<h2 class="card-title">Seçili Gün: ' + esc(selKey) + '</h2>' +
            '<span class="badge ' + (selLog.studied ? 'badge-emerald' : '') + '">' + (selLog.studied ? 'Çalışıldı ✓' : 'Kayıt Yok') + '</span>' +
          '</div>' +
          '<form id="cal-day-form" class="stack-sm">' +
            '<label class="row-wrap" style="cursor:pointer;">' +
              '<input type="checkbox" id="cal-studied-chk" ' + (selLog.studied ? 'checked' : '') + '>' +
              '<strong>Bu gün çalışma yaptım</strong>' +
            '</label>' +
            '<div>' +
              '<label class="word-meta" for="cal-min-inp">Çalışma Süresi (dakika)</label>' +
              '<input type="number" min="0" max="600" class="input" id="cal-min-inp" value="' + esc(selLog.minutes || 0) + '">' +
            '</div>' +
            '<div>' +
              '<label class="word-meta" for="cal-note-inp">Günlük Not / Deneme Neti / Kelime Notu</label>' +
              '<textarea class="textarea" id="cal-note-inp" placeholder="Bugün ne çalıştın, zorlandığın konular neler?">' + esc(selLog.note || '') + '</textarea>' +
            '</div>' +
            '<div class="row-wrap">' +
              '<button type="submit" class="btn btn-primary">Gün Kaydını Sakla</button>' +
              '<button type="button" class="btn btn-soft" id="cal-add-task-day">+ Bu Güne Görev Ekle</button>' +
            '</div>' +
          '</form>' +
          '<div style="border-top:1px solid var(--border);padding-top:10px;">' +
            '<strong style="display:block;margin-bottom:6px;">Bu Günün Görevleri (' + selTasks.length + ')</strong>' +
            '<div class="stack-sm">' + selTasksHtml + '</div>' +
          '</div>' +
        '</section>' +
      '</div>';
  }

  function openBlockModal(dayKey, existingBlock, onDone) {
    var esc = window.YDS_UI.escapeHtml;
    var state = window.YDS_STORE.getState();
    var isNew = !existingBlock;
    var blk = existingBlock || { title: '', category: 'Kelime', minutes: 25 };

    window.YDS_UI.openModal('' +
      '<div class="card-header"><h2 class="card-title">' + (isNew ? 'Yeni Çalışma Bloğu Ekle' : 'Çalışma Bloğunu Düzenle') + '</h2>' +
        '<button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button>' +
      '</div>' +
      '<form id="blk-modal-form" class="stack-sm">' +
        '<div><label class="word-meta">Başlık</label><input type="text" class="input" id="blk-title" value="' + esc(blk.title) + '" placeholder="ör. Kelime Modül 03 Kartları" required></div>' +
        '<div class="grid-2">' +
          '<div><label class="word-meta">Kategori</label><select class="select" id="blk-cat">' +
            ['Kelime', 'Okuma', 'Gramer', 'Soru Tipi', 'Deneme', 'Tekrar', 'Plan'].map(function (c) {
              return '<option value="' + c + '" ' + (blk.category === c ? 'selected' : '') + '>' + c + '</option>';
            }).join('') +
          '</select></div>' +
          '<div><label class="word-meta">Süre (dk)</label><input type="number" min="5" max="240" class="input" id="blk-min" value="' + esc(blk.minutes || 25) + '" required></div>' +
        '</div>' +
        '<div class="row-wrap" style="justify-content:flex-end;margin-top:8px;">' +
          '<button type="button" class="btn" id="m-cancel">İptal</button>' +
          '<button type="submit" class="btn btn-primary">Kaydet</button>' +
        '</div>' +
      '</form>'
    );

    document.getElementById('m-close').onclick = window.YDS_UI.closeModal;
    document.getElementById('m-cancel').onclick = window.YDS_UI.closeModal;
    document.getElementById('blk-modal-form').onsubmit = function (e) {
      e.preventDefault();
      var dayObj = (state.weeklyPlan || []).find(function (d) { return d.dayKey === dayKey; });
      if (!dayObj) return;
      var title = document.getElementById('blk-title').value.trim();
      var cat = document.getElementById('blk-cat').value;
      var mins = Number(document.getElementById('blk-min').value) || 20;
      if (!title) return;
      if (isNew) {
        dayObj.blocks.push({ id: dayKey + '-' + Date.now(), title: title, category: cat, minutes: mins, done: false });
      } else {
        existingBlock.title = title;
        existingBlock.category = cat;
        existingBlock.minutes = mins;
      }
      window.YDS_STORE.save();
      window.YDS_UI.closeModal();
      window.YDS_UI.showToast('Plan bloğu kaydedildi.');
      onDone();
    };
  }

  function openTaskEditModal(taskObj, onDone) {
    var esc = window.YDS_UI.escapeHtml;
    window.YDS_UI.openModal('' +
      '<div class="card-header"><h2 class="card-title">Görevi Düzenle</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
      '<form id="task-edit-form" class="stack-sm">' +
        '<div><label class="word-meta">Görev</label><input type="text" class="input" id="te-title" value="' + esc(taskObj.title) + '" required></div>' +
        '<div class="grid-3">' +
          '<div><label class="word-meta">Kategori</label><select class="select" id="te-cat">' +
            ['Kelime', 'Okuma', 'Gramer', 'Deneme', 'Kurulum', 'Genel'].map(function (c) {
              return '<option value="' + c + '" ' + (taskObj.category === c ? 'selected' : '') + '>' + c + '</option>';
            }).join('') +
          '</select></div>' +
          '<div><label class="word-meta">Öncelik</label><select class="select" id="te-pri">' +
            '<option value="high" ' + (taskObj.priority === 'high' ? 'selected' : '') + '>Yüksek</option>' +
            '<option value="medium" ' + (taskObj.priority === 'medium' ? 'selected' : '') + '>Orta</option>' +
            '<option value="low" ' + (taskObj.priority === 'low' ? 'selected' : '') + '>Düşük</option>' +
          '</select></div>' +
          '<div><label class="word-meta">Tarih</label><input type="date" class="input" id="te-date" value="' + esc(taskObj.dueDate || '') + '"></div>' +
        '</div>' +
        '<div class="row-wrap" style="justify-content:flex-end;margin-top:8px;">' +
          '<button type="button" class="btn" id="m-cancel">İptal</button>' +
          '<button type="submit" class="btn btn-primary">Kaydet</button>' +
        '</div>' +
      '</form>'
    );

    document.getElementById('m-close').onclick = window.YDS_UI.closeModal;
    document.getElementById('m-cancel').onclick = window.YDS_UI.closeModal;
    document.getElementById('task-edit-form').onsubmit = function (e) {
      e.preventDefault();
      taskObj.title = document.getElementById('te-title').value.trim();
      taskObj.category = document.getElementById('te-cat').value;
      taskObj.priority = document.getElementById('te-pri').value;
      taskObj.dueDate = document.getElementById('te-date').value;
      window.YDS_STORE.save();
      window.YDS_UI.closeModal();
      onDone();
    };
  }

  function bindPlannerEvents(container, tab) {
    var state = window.YDS_STORE.getState();

    container.querySelectorAll('[data-ptab]').forEach(function (btn) {
      btn.onclick = function () {
        state.uiPrefs.plannerTab = btn.getAttribute('data-ptab');
        window.YDS_STORE.save();
        renderPlanner(container);
      };
    });

    if (tab === 'plan') {
      container.querySelectorAll('[data-edit-focus]').forEach(function (btn) {
        btn.onclick = function () {
          localState.editingDayFocus = btn.getAttribute('data-edit-focus');
          renderPlanner(container);
        };
      });
      var cancelFocus = document.getElementById('cancel-focus-edit');
      if (cancelFocus) {
        cancelFocus.onclick = function () {
          localState.editingDayFocus = null;
          renderPlanner(container);
        };
      }
      container.querySelectorAll('[data-save-focus]').forEach(function (btn) {
        btn.onclick = function () {
          var dk = btn.getAttribute('data-save-focus');
          var dayObj = state.weeklyPlan.find(function (d) { return d.dayKey === dk; });
          var inp = document.getElementById('focus-edit-inp');
          if (dayObj && inp) {
            dayObj.focus = inp.value.trim() || dayObj.focus;
            window.YDS_STORE.save();
          }
          localState.editingDayFocus = null;
          renderPlanner(container);
        };
      });
      container.querySelectorAll('[data-pblk-toggle]').forEach(function (chk) {
        chk.onchange = function () {
          var parts = chk.getAttribute('data-pblk-toggle').split('|');
          var dayObj = state.weeklyPlan.find(function (d) { return d.dayKey === parts[0]; });
          var blk = dayObj && dayObj.blocks.find(function (b) { return b.id === parts[1]; });
          if (!blk) return;
          blk.done = chk.checked;
          if (chk.checked) window.YDS_STORE.recordStudyActivity(Number(blk.minutes) || 15);
          else window.YDS_STORE.save();
          renderPlanner(container);
        };
      });
      container.querySelectorAll('[data-pblk-add]').forEach(function (btn) {
        btn.onclick = function () {
          openBlockModal(btn.getAttribute('data-pblk-add'), null, function () { renderPlanner(container); });
        };
      });
      container.querySelectorAll('[data-pblk-edit]').forEach(function (btn) {
        btn.onclick = function () {
          var parts = btn.getAttribute('data-pblk-edit').split('|');
          var dayObj = state.weeklyPlan.find(function (d) { return d.dayKey === parts[0]; });
          var blk = dayObj && dayObj.blocks.find(function (b) { return b.id === parts[1]; });
          if (blk) openBlockModal(parts[0], blk, function () { renderPlanner(container); });
        };
      });
      container.querySelectorAll('[data-pblk-del]').forEach(function (btn) {
        btn.onclick = function () {
          var parts = btn.getAttribute('data-pblk-del').split('|');
          var dayObj = state.weeklyPlan.find(function (d) { return d.dayKey === parts[0]; });
          if (dayObj) {
            dayObj.blocks = dayObj.blocks.filter(function (b) { return b.id !== parts[1]; });
            window.YDS_STORE.save();
            renderPlanner(container);
          }
        };
      });
      var rstPlan = document.getElementById('plan-reset-default');
      if (rstPlan) {
        rstPlan.onclick = function () {
          window.YDS_UI.openModal('' +
            '<div class="card-header"><h2 class="card-title">Haftalık Planı Sıfırla</h2><button type="button" class="btn btn-sm btn-ghost" id="m-close">✕</button></div>' +
            '<p>Haftalık planda yaptığın tüm özel değişiklikler silinip varsayılan YDS planı yüklenecek. Emin misin?</p>' +
            '<div class="row-wrap" style="justify-content:flex-end;">' +
              '<button type="button" class="btn" id="m-cancel">Vazgeç</button>' +
              '<button type="button" class="btn btn-rose" id="m-confirm-reset">Evet, Sıfırla</button>' +
            '</div>'
          );
          document.getElementById('m-close').onclick = window.YDS_UI.closeModal;
          document.getElementById('m-cancel').onclick = window.YDS_UI.closeModal;
          document.getElementById('m-confirm-reset').onclick = function () {
            window.YDS_STORE.resetWeeklyPlan();
            window.YDS_UI.closeModal();
            window.YDS_UI.showToast('Varsayılan plan geri yüklendi.');
            renderPlanner(container);
          };
        };
      }
    }

    if (tab === 'tasks') {
      var taskForm = document.getElementById('task-add-form');
      if (taskForm) {
        taskForm.onsubmit = function (e) {
          e.preventDefault();
          var title = document.getElementById('task-title-inp').value.trim();
          if (!title) return;
          state.tasks.unshift({
            id: 'task-' + Date.now(),
            title: title,
            category: document.getElementById('task-cat-inp').value,
            dueDate: document.getElementById('task-date-inp').value,
            priority: document.getElementById('task-pri-inp').value,
            done: false
          });
          window.YDS_STORE.save();
          window.YDS_UI.showToast('Görev eklendi.');
          renderPlanner(container);
        };
      }
      container.querySelectorAll('[data-tfilter]').forEach(function (btn) {
        btn.onclick = function () {
          localState.taskFilter = btn.getAttribute('data-tfilter');
          renderPlanner(container);
        };
      });
      container.querySelectorAll('[data-task-toggle]').forEach(function (chk) {
        chk.onchange = function () {
          var t = state.tasks.find(function (x) { return x.id === chk.getAttribute('data-task-toggle'); });
          if (t) {
            t.done = chk.checked;
            if (t.done) window.YDS_STORE.recordStudyActivity(0);
            else window.YDS_STORE.save();
            renderPlanner(container);
          }
        };
      });
      container.querySelectorAll('[data-task-edit]').forEach(function (btn) {
        btn.onclick = function () {
          var t = state.tasks.find(function (x) { return x.id === btn.getAttribute('data-task-edit'); });
          if (t) openTaskEditModal(t, function () { renderPlanner(container); });
        };
      });
      container.querySelectorAll('[data-task-del]').forEach(function (btn) {
        btn.onclick = function () {
          var id = btn.getAttribute('data-task-del');
          state.tasks = state.tasks.filter(function (x) { return x.id !== id; });
          window.YDS_STORE.save();
          renderPlanner(container);
        };
      });
    }

    if (tab === 'calendar') {
      document.getElementById('cal-prev').onclick = function () {
        if (localState.calMonth === 0) { localState.calMonth = 11; localState.calYear -= 1; }
        else localState.calMonth -= 1;
        renderPlanner(container);
      };
      document.getElementById('cal-next').onclick = function () {
        if (localState.calMonth === 11) { localState.calMonth = 0; localState.calYear += 1; }
        else localState.calMonth += 1;
        renderPlanner(container);
      };
      document.getElementById('cal-today').onclick = function () {
        var now = new Date();
        localState.calYear = now.getFullYear();
        localState.calMonth = now.getMonth();
        localState.selectedDateKey = window.YDS_STORE.getLocalDateKey(now);
        renderPlanner(container);
      };
      container.querySelectorAll('[data-cal-day]').forEach(function (btn) {
        btn.onclick = function () {
          localState.selectedDateKey = btn.getAttribute('data-cal-day');
          renderPlanner(container);
        };
      });
      var calForm = document.getElementById('cal-day-form');
      if (calForm) {
        calForm.onsubmit = function (e) {
          e.preventDefault();
          state.calendarLogs[localState.selectedDateKey] = {
            studied: document.getElementById('cal-studied-chk').checked,
            minutes: Number(document.getElementById('cal-min-inp').value) || 0,
            note: document.getElementById('cal-note-inp').value.trim()
          };
          window.YDS_STORE.save();
          window.YDS_UI.showToast(localState.selectedDateKey + ' kaydı güncellendi.');
          renderPlanner(container);
        };
      }
      var addTaskDay = document.getElementById('cal-add-task-day');
      if (addTaskDay) {
        addTaskDay.onclick = function () {
          var newTask = {
            id: 'task-' + Date.now(),
            title: '',
            category: 'Kelime',
            priority: 'medium',
            dueDate: localState.selectedDateKey,
            done: false
          };
          openTaskEditModal(newTask, function () {
            if (newTask.title) {
              state.tasks.unshift(newTask);
              window.YDS_STORE.save();
              window.YDS_UI.showToast('Takvim gününe görev eklendi.');
            }
            renderPlanner(container);
          });
        };
      }
    }
  }

  window.YDS_VIEWS.planner = renderPlanner;
})();
