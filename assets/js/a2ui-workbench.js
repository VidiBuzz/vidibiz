(function () {
  'use strict';

  var SPEC_DATA = window.VIDI_A2UI_SPEC_DATA || { specs: {}, fixtures: {}, allowedComponents: [] };
  var ALLOWED = {};
  (SPEC_DATA.allowedComponents || []).forEach(function (c) { ALLOWED[c] = true; });
  var ALLOWED_TONES = { default: true, gold: true, cyan: true, emerald: true, amber: true, neutral: true };

  var syncEnabled = true;
  var activeFixtureKey = 'matrix';
  var activeSpecTab = 'tokens.dtcg.json';
  var actionLog = [];

  var stores = {
    react: new window.A2UI.A2UISurfaceStore(),
    compose: new window.A2UI.A2UISurfaceStore(),
    swiftui: new window.A2UI.A2UISurfaceStore()
  };

  function validateJsonl(raw) {
    var lines = String(raw || '').split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (!lines.length) return { ok: false, error: 'JSONL stream is empty.' };
    var parsed = [];
    var compCount = 0;

    for (var i = 0; i < lines.length; i++) {
      var msg;
      try {
        msg = JSON.parse(lines[i]);
      } catch (err) {
        return { ok: false, error: 'Line ' + (i + 1) + ' invalid JSON: ' + err.message };
      }

      if (msg.createSurface) {
        if (!msg.createSurface.surfaceId) return { ok: false, error: 'Line ' + (i + 1) + ' missing surfaceId.' };
      } else if (msg.updateComponents) {
        var comps = msg.updateComponents.components || [];
        for (var j = 0; j < comps.length; j++) {
          var c = comps[j];
          if (!c.id || !ALLOWED[c.component]) {
            return { ok: false, error: 'Line ' + (i + 1) + ': component "' + (c.component || '?') + '" not in vidi.catalog.json whitelist.' };
          }
          if (c.tone && !ALLOWED_TONES[c.tone]) {
            return { ok: false, error: 'Line ' + (i + 1) + ': invalid tone "' + c.tone + '" on ' + c.id };
          }
          if (c.style) {
            return { ok: false, error: 'Line ' + (i + 1) + ': raw style property forbidden by cross-platform spec.' };
          }
          compCount += 1;
        }
      } else if (!msg.updateDataModel && !msg.deleteSurface) {
        return { ok: false, error: 'Line ' + (i + 1) + ': unknown A2UI wire message.' };
      }
      parsed.push(msg);
    }

    return { ok: true, lines: parsed, compCount: compCount };
  }

  function renderAllThree(rawJsonl) {
    var statusEl = document.getElementById('wbValidatorStatus');
    var check = validateJsonl(rawJsonl);

    if (!check.ok) {
      if (statusEl) {
        statusEl.textContent = '✕ ' + check.error;
        statusEl.classList.add('is-err');
      }
      return false;
    }

    if (statusEl) {
      statusEl.textContent = '✓ Valid A2UI v1.0 · ' + check.lines.length + ' JSONL msgs · ' + check.compCount + ' catalog components';
      statusEl.classList.remove('is-err');
    }

    var first = check.lines[0];
    var sid = (first.createSurface && first.createSurface.surfaceId) || 'fixture';

    ['react', 'compose', 'swiftui'].forEach(function (platform) {
      stores[platform] = new window.A2UI.A2UISurfaceStore();
      check.lines.forEach(function (msg) {
        stores[platform].ingestMessage(JSON.parse(JSON.stringify(msg)));
      });
      var host = document.getElementById('mount-' + platform);
      if (host) {
        stores[platform].mountSurface(sid, host, {
          onUserAction: function (payload) {
            handlePlatformAction(platform, payload);
          }
        });
      }
    });

    return true;
  }

  function recommendFromRole(role, audienceK) {
    if (window.VidiBizA2UI && window.VidiBizA2UI.recommendStackForRole) {
      return window.VidiBizA2UI.recommendStackForRole(role, audienceK);
    }
    return {
      title: 'VidiModels™ Sovereign Smart Channel',
      why: 'Port loyal fans into a private Smart Channel you 100% own.',
      cadence: '12 Clips/Wk',
      estMembers: '600 Members',
      estMonthly: '$12,000/mo'
    };
  }

  function applyDataPatch(targetPlatforms, surfaceId, path, value) {
    targetPlatforms.forEach(function (plat) {
      if (stores[plat].surfaces[surfaceId]) {
        stores[plat].ingestMessage({
          updateDataModel: {
            surfaceId: surfaceId,
            path: path,
            value: value
          }
        });
      }
    });
  }

  function logUserAction(platform, payload) {
    var logEl = document.getElementById('wbActionLog');
    if (!logEl) return;
    var entry = '[' + platform.toUpperCase() + '] ' + JSON.stringify(payload);
    actionLog.unshift(entry);
    if (actionLog.length > 8) actionLog.length = 8;
    logEl.textContent = actionLog.join('\n\n');
  }

  function handlePlatformAction(sourcePlatform, payload) {
    var ua = payload && payload.userAction;
    if (!ua) return;
    logUserAction(sourcePlatform, payload);

    var targets = syncEnabled ? ['react', 'compose', 'swiftui'] : [sourcePlatform];
    var sid = ua.surfaceId;
    var dm = ua.dataModelSnapshot || {};
    var name = ua.name;

    if (name === 'matrix_tier_change') {
      var m0 = dm.matrix || {};
      var t0 = Number(m0.tierPrice) || 100;
      applyDataPatch(targets, sid, '/matrix/tierPrice', t0);
      applyDataPatch(targets, sid, '/matrix/fullCycleFmt', '$' + (t0 * 2.5).toFixed(2));
      return;
    }

    if (name === 'matrix_add_sale') {
      var m = dm.matrix || {};
      var tier = Number(m.tierPrice) || 100;
      var seat = Number(m.seatsFilled) || 0;
      var cycle = Number(m.cycle) || 1;
      var cycleEarned = Number(m.cycleEarned) || 0;
      var totalEarned = Number(m.totalEarned) || 0;
      if (seat >= 6) { seat = 0; cycleEarned = 0; cycle += 1; }
      seat += 1;
      var payout = seat <= 2 ? tier * 0.25 : tier * 0.50;
      cycleEarned += payout;
      totalEarned += payout;
      var msg = 'Cycle #' + cycle + ' · PC-' + seat + ' (' + (seat <= 2 ? 'L1 @ 25%' : 'L2 @ 50%') + ') → +$' + payout.toFixed(2) + ' USDC';
      if (seat === 6) msg += ' ★ Seat 6 complete — auto-recycles next sale!';
      applyDataPatch(targets, sid, '/matrix', {
        tierPrice: tier,
        seatsFilled: seat,
        cycle: cycle,
        cycleEarned: cycleEarned,
        totalEarned: totalEarned,
        cycleEarnedFmt: '$' + cycleEarned.toFixed(2),
        totalEarnedFmt: '$' + totalEarned.toFixed(2),
        fullCycleFmt: '$' + (tier * 2.5).toFixed(2),
        lastEvent: msg
      });
      return;
    }

    if (name === 'matrix_reset') {
      var m2 = dm.matrix || {};
      var t2 = Number(m2.tierPrice) || 100;
      applyDataPatch(targets, sid, '/matrix', {
        tierPrice: t2,
        seatsFilled: 0,
        cycle: 1,
        cycleEarned: 0,
        totalEarned: 0,
        cycleEarnedFmt: '$0.00',
        totalEarnedFmt: '$0.00',
        fullCycleFmt: '$' + (t2 * 2.5).toFixed(2),
        lastEvent: 'Board reset to Cycle #1 (0 / 6 seats).'
      });
      return;
    }

    if (name === 'recalc_recommend') {
      var w = dm.wizard || {};
      var rec = recommendFromRole(w.role || 'creator', w.audienceK || 50);
      applyDataPatch(targets, sid, '/wizard', { role: w.role || 'creator', audienceK: w.audienceK || 50 });
      applyDataPatch(targets, sid, '/result', rec);
      return;
    }

    if (name === 'copy_pitch_brief') {
      applyDataPatch(targets, sid, '/pitch/status', '✓ Brief copied from ' + sourcePlatform.toUpperCase() + ' surface!');
      return;
    }

    if (name === 'email_pitch_brief' || name === 'email_recommended_brief') {
      applyDataPatch(targets, sid, '/pitch/status', '✉ Dispatched brief action from ' + sourcePlatform.toUpperCase());
    }
  }

  function loadFixture(key) {
    activeFixtureKey = key;
    document.querySelectorAll('[data-fixture]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-fixture') === key);
    });
    var jsonl = SPEC_DATA.fixtures[key] || '';
    var ed = document.getElementById('wbJsonlEditor');
    if (ed) ed.value = jsonl;
    renderAllThree(jsonl);
  }

  function showSpecTab(tabKey) {
    activeSpecTab = tabKey;
    document.querySelectorAll('[data-spec-tab]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-spec-tab') === tabKey);
    });
    var pre = document.getElementById('wbSpecCode');
    if (pre) {
      pre.textContent = SPEC_DATA.specs[tabKey] || '';
    }
  }

  function init() {
    document.querySelectorAll('[data-fixture]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        loadFixture(btn.getAttribute('data-fixture'));
      });
    });

    document.querySelectorAll('[data-spec-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showSpecTab(btn.getAttribute('data-spec-tab'));
      });
    });

    var syncBtn = document.getElementById('wbSyncToggle');
    if (syncBtn) {
      syncBtn.addEventListener('click', function () {
        syncEnabled = !syncEnabled;
        syncBtn.classList.toggle('is-off', !syncEnabled);
        syncBtn.textContent = syncEnabled ? '⇄ Cross-Device State Sync: ON' : '⇄ Cross-Device State Sync: OFF';
      });
    }

    var applyBtn = document.getElementById('wbApplyJsonlBtn');
    var ed = document.getElementById('wbJsonlEditor');
    if (applyBtn && ed) {
      applyBtn.addEventListener('click', function () {
        renderAllThree(ed.value);
      });
    }

    var copySpecBtn = document.getElementById('wbCopySpecBtn');
    if (copySpecBtn) {
      copySpecBtn.addEventListener('click', function () {
        var txt = SPEC_DATA.specs[activeSpecTab] || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () {
            copySpecBtn.textContent = '✓ Copied ' + activeSpecTab;
            setTimeout(function () { copySpecBtn.textContent = 'Copy Active Spec'; }, 2000);
          });
        }
      });
    }

    loadFixture(activeFixtureKey);
    showSpecTab(activeSpecTab);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
