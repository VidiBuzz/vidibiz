(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.A2UI = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '1.0.0';

  // ==========================================================================
  // RFC 6901 JSON POINTER HELPERS
  // ==========================================================================
  function parsePointer(ptr) {
    if (typeof ptr !== 'string' || ptr === '' || ptr === '/') return [];
    var clean = ptr.charAt(0) === '/' ? ptr.slice(1) : ptr;
    return clean.split('/').map(function (seg) {
      return seg.replace(/~1/g, '/').replace(/~0/g, '~');
    });
  }

  function getByPointer(obj, ptr) {
    if (!obj || typeof obj !== 'object') return undefined;
    if (!ptr || ptr === '/') return obj;
    var parts = parsePointer(ptr);
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setByPointer(obj, ptr, value) {
    if (!obj || typeof obj !== 'object') return obj;
    if (!ptr || ptr === '/') {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        Object.keys(value).forEach(function (k) {
          obj[k] = value[k];
        });
      }
      return obj;
    }
    var parts = parsePointer(ptr);
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var key = parts[i];
      if (!cur[key] || typeof cur[key] !== 'object') {
        cur[key] = {};
      }
      cur = cur[key];
    }
    cur[parts[parts.length - 1]] = value;
    return obj;
  }

  function deepClone(val) {
    if (val == null || typeof val !== 'object') return val;
    return JSON.parse(JSON.stringify(val));
  }

  function resolveValue(val, dataModel) {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      if (typeof val['@path'] === 'string') {
        return getByPointer(dataModel, val['@path']);
      }
      if (typeof val['@template'] === 'string') {
        return val['@template'].replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, p) {
          var v = getByPointer(dataModel, p.trim());
          return v == null ? '' : String(v);
        });
      }
    }
    return val;
  }

  function resolveContext(ctx, dataModel) {
    if (!ctx || typeof ctx !== 'object') return {};
    var out = Array.isArray(ctx) ? [] : {};
    Object.keys(ctx).forEach(function (k) {
      var v = ctx[k];
      if (v && typeof v === 'object' && (typeof v['@path'] === 'string' || typeof v['@template'] === 'string')) {
        out[k] = resolveValue(v, dataModel);
      } else if (v && typeof v === 'object') {
        out[k] = resolveContext(v, dataModel);
      } else {
        out[k] = v;
      }
    });
    return out;
  }

  // ==========================================================================
  // STRICT URL & DOM SANITIZATION (ZERO innerHTML FOR AGENT PAYLOADS)
  // ==========================================================================
  function isSafeUrl(url) {
    if (typeof url !== 'string') return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.charAt(0) === '#' || trimmed.charAt(0) === '/') return true;
    if (/^(assets\/|index\.html|stu\.html|profile\.html)/i.test(trimmed)) return true;
    if (/^(https?:|mailto:)/i.test(trimmed)) return true;
    return false;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }

  // ==========================================================================
  // A2UI SURFACE STORE (v1.0 WIRE PROTOCOL)
  // ==========================================================================
  function A2UISurfaceStore() {
    this.surfaces = {};
    this.mounts = {};
  }

  A2UISurfaceStore.prototype.ensureSurface = function (surfaceId) {
    if (!this.surfaces[surfaceId]) {
      this.surfaces[surfaceId] = {
        surfaceId: surfaceId,
        root: 'root',
        catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
        title: '',
        componentsMap: {},
        componentOrder: [],
        dataModel: {},
        logs: []
      };
    }
    return this.surfaces[surfaceId];
  };

  A2UISurfaceStore.prototype.ingestMessage = function (msg) {
    if (typeof msg === 'string') {
      var trimmed = msg.trim();
      if (!trimmed) return null;
      msg = JSON.parse(trimmed);
    }
    if (!msg || typeof msg !== 'object') return null;

    var surfaceId = null;

    if (msg.createSurface) {
      var cs = msg.createSurface;
      surfaceId = cs.surfaceId;
      var s1 = this.ensureSurface(surfaceId);
      s1.root = cs.root || s1.root || 'root';
      s1.catalogId = cs.catalogId || s1.catalogId;
      s1.title = cs.title || s1.title;
      s1.logs.push(msg);
      this._notifyStructure(surfaceId);
      return { type: 'createSurface', surfaceId: surfaceId, message: msg };
    }

    if (msg.updateComponents) {
      var uc = msg.updateComponents;
      surfaceId = uc.surfaceId;
      var s2 = this.ensureSurface(surfaceId);
      var comps = Array.isArray(uc.components) ? uc.components : [];
      comps.forEach(function (c) {
        if (c && c.id) {
          if (!s2.componentsMap[c.id]) s2.componentOrder.push(c.id);
          s2.componentsMap[c.id] = c;
        }
      });
      s2.logs.push(msg);
      this._notifyStructure(surfaceId);
      return { type: 'updateComponents', surfaceId: surfaceId, message: msg };
    }

    if (msg.updateDataModel) {
      var ud = msg.updateDataModel;
      surfaceId = ud.surfaceId;
      var s3 = this.ensureSurface(surfaceId);
      if (ud.dataModel && typeof ud.dataModel === 'object') {
        Object.keys(ud.dataModel).forEach(function (k) {
          s3.dataModel[k] = deepClone(ud.dataModel[k]);
        });
      }
      if (typeof ud.path === 'string') {
        setByPointer(s3.dataModel, ud.path, deepClone(ud.value));
      }
      s3.logs.push(msg);
      this._notifyData(surfaceId);
      return { type: 'updateDataModel', surfaceId: surfaceId, message: msg };
    }

    if (msg.deleteSurface) {
      surfaceId = msg.deleteSurface.surfaceId;
      delete this.surfaces[surfaceId];
      this._unmount(surfaceId);
      return { type: 'deleteSurface', surfaceId: surfaceId, message: msg };
    }

    return null;
  };

  A2UISurfaceStore.prototype.streamLines = function (lines, opts) {
    opts = opts || {};
    var self = this;
    var delayMs = typeof opts.delayMs === 'number' ? opts.delayMs : 35;
    var arr = Array.isArray(lines) ? lines.slice() : [];
    var idx = 0;

    if (delayMs <= 0) {
      arr.forEach(function (line) {
        var res = self.ingestMessage(line);
        if (res && opts.onMessage) opts.onMessage(res);
      });
      if (opts.onComplete) opts.onComplete();
      return;
    }

    function step() {
      if (idx >= arr.length) {
        if (opts.onComplete) opts.onComplete();
        return;
      }
      var res = self.ingestMessage(arr[idx]);
      idx += 1;
      if (res && opts.onMessage) opts.onMessage(res);
      setTimeout(step, delayMs);
    }
    step();
  };

  A2UISurfaceStore.prototype.exportSnapshot = function () {
    var out = {};
    var self = this;
    Object.keys(this.surfaces).forEach(function (id) {
      var s = self.surfaces[id];
      out[id] = {
        surfaceId: s.surfaceId,
        root: s.root,
        catalogId: s.catalogId,
        title: s.title,
        componentsMap: deepClone(s.componentsMap),
        componentOrder: s.componentOrder.slice(),
        dataModel: deepClone(s.dataModel),
        logs: deepClone(s.logs)
      };
    });
    return out;
  };

  A2UISurfaceStore.prototype.importSnapshot = function (snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return;
    var self = this;
    Object.keys(snapshot).forEach(function (id) {
      var src = snapshot[id];
      if (!src || typeof src !== 'object') return;
      self.surfaces[id] = {
        surfaceId: src.surfaceId || id,
        root: src.root || 'root',
        catalogId: src.catalogId || 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
        title: src.title || '',
        componentsMap: deepClone(src.componentsMap || {}),
        componentOrder: Array.isArray(src.componentOrder) ? src.componentOrder.slice() : [],
        dataModel: deepClone(src.dataModel || {}),
        logs: Array.isArray(src.logs) ? deepClone(src.logs) : []
      };
    });
  };

  A2UISurfaceStore.prototype.mountSurface = function (surfaceId, containerEl, options) {
    if (!containerEl) return;
    this.mounts[surfaceId] = {
      container: containerEl,
      options: options || {},
      reactiveListeners: [],
      logListeners: []
    };
    this._renderFull(surfaceId);
  };

  A2UISurfaceStore.prototype._unmount = function (surfaceId) {
    var m = this.mounts[surfaceId];
    if (m && m.container) {
      while (m.container.firstChild) m.container.removeChild(m.container.firstChild);
    }
    delete this.mounts[surfaceId];
  };

  A2UISurfaceStore.prototype._notifyStructure = function (surfaceId) {
    var m = this.mounts[surfaceId];
    if (m) {
      this._renderFull(surfaceId);
      this._notifyLog(surfaceId);
    }
  };

  A2UISurfaceStore.prototype._notifyData = function (surfaceId) {
    var m = this.mounts[surfaceId];
    var surface = this.surfaces[surfaceId];
    if (!m || !surface) return;
    m.reactiveListeners.forEach(function (fn) {
      try {
        fn(surface.dataModel);
      } catch (_) {}
    });
    this._notifyLog(surfaceId);
  };

  A2UISurfaceStore.prototype._notifyLog = function (surfaceId) {
    var m = this.mounts[surfaceId];
    var surface = this.surfaces[surfaceId];
    if (!m || !surface) return;
    m.logListeners.forEach(function (fn) {
      try {
        fn(surface.logs);
      } catch (_) {}
    });
  };

  A2UISurfaceStore.prototype.recordActionLog = function (surfaceId, userActionPayload) {
    var surface = this.surfaces[surfaceId];
    if (!surface) return;
    surface.logs.push(userActionPayload);
    this._notifyLog(surfaceId);
  };

  A2UISurfaceStore.prototype._renderFull = function (surfaceId) {
    var m = this.mounts[surfaceId];
    var surface = this.surfaces[surfaceId];
    if (!m || !m.container || !surface) return;

    m.reactiveListeners = [];
    var container = m.container;
    while (container.firstChild) container.removeChild(container.firstChild);

    var rootComp = surface.componentsMap[surface.root];
    if (!rootComp) {
      container.appendChild(el('div', 'a2ui-skeleton', 'Streaming A2UI surface...'));
      return;
    }

    var ctx = {
      store: this,
      surface: surface,
      mount: m,
      onUserAction: m.options.onUserAction || function () {},
      visited: {}
    };

    var rendered = renderComponent(rootComp.id, ctx);
    if (rendered) {
      container.appendChild(rendered);
    }
  };

  // ==========================================================================
  // WHITELISTED A2UI COMPONENT CATALOG
  // ==========================================================================
  function renderComponent(compId, ctx) {
    if (!compId || !ctx.surface.componentsMap[compId]) return null;
    if (ctx.visited[compId]) return null; // cycle guard
    ctx.visited[compId] = true;

    var def = ctx.surface.componentsMap[compId];
    var type = def.component;
    var builder = CATALOG[type];

    var node;
    if (!builder) {
      node = el('div', 'a2ui-unsupported', 'Unsupported A2UI component: ' + String(type || 'unknown'));
    } else {
      node = builder(def, ctx);
    }

    delete ctx.visited[compId];
    if (node) {
      node.setAttribute('data-a2ui-id', compId);
      node.setAttribute('data-a2ui-type', String(type));
    }
    return node;
  }

  function dispatchAction(def, actionObj, ctx, extra) {
    if (!actionObj || !actionObj.name) return;
    var resolvedCtx = resolveContext(actionObj.context || {}, ctx.surface.dataModel);
    if (extra && typeof extra === 'object') {
      Object.keys(extra).forEach(function (k) {
        resolvedCtx[k] = extra[k];
      });
    }
    var payload = {
      userAction: {
        surfaceId: ctx.surface.surfaceId,
        componentId: def.id,
        name: actionObj.name,
        context: resolvedCtx,
        dataModelSnapshot: deepClone(ctx.surface.dataModel)
      }
    };
    ctx.store.recordActionLog(ctx.surface.surfaceId, payload);
    ctx.onUserAction(payload);
  }

  function bindReactive(ctx, fn) {
    ctx.mount.reactiveListeners.push(fn);
    fn(ctx.surface.dataModel);
  }

  var CATALOG = {
    Column: function (def, ctx) {
      var box = el('div', 'a2ui-col');
      if (def.gap === 'sm') box.classList.add('a2ui-gap-sm');
      else if (def.gap === 'lg') box.classList.add('a2ui-gap-lg');
      var children = Array.isArray(def.children) ? def.children : [];
      children.forEach(function (cid) {
        var child = renderComponent(cid, ctx);
        if (child) box.appendChild(child);
      });
      return box;
    },

    Row: function (def, ctx) {
      var box = el('div', 'a2ui-row');
      if (def.wrap !== false) box.classList.add('a2ui-wrap');
      if (def.justify === 'between') box.classList.add('a2ui-justify-between');
      if (def.justify === 'end') box.classList.add('a2ui-justify-end');
      if (def.gap === 'sm') box.classList.add('a2ui-gap-sm');
      var children = Array.isArray(def.children) ? def.children : [];
      children.forEach(function (cid) {
        var child = renderComponent(cid, ctx);
        if (child) box.appendChild(child);
      });
      return box;
    },

    Card: function (def, ctx) {
      var tone = def.tone || 'default';
      var card = el('section', 'a2ui-card a2ui-card--' + tone);
      if (def.header || def.badge) {
        var head = el('div', 'a2ui-card__head');
        if (def.header) {
          var h = el('div', 'a2ui-card__title');
          bindReactive(ctx, function (dm) {
            h.textContent = String(resolveValue(def.header, dm) || '');
          });
          head.appendChild(h);
        }
        if (def.badge) {
          var b = el('span', 'a2ui-badge a2ui-badge--' + (def.badgeTone || tone));
          bindReactive(ctx, function (dm) {
            b.textContent = String(resolveValue(def.badge, dm) || '');
          });
          head.appendChild(b);
        }
        card.appendChild(head);
      }
      var body = el('div', 'a2ui-card__body');
      if (def.child) {
        var single = renderComponent(def.child, ctx);
        if (single) body.appendChild(single);
      }
      if (Array.isArray(def.children)) {
        def.children.forEach(function (cid) {
          var child = renderComponent(cid, ctx);
          if (child) body.appendChild(child);
        });
      }
      card.appendChild(body);
      return card;
    },

    Text: function (def, ctx) {
      var variant = def.variant || 'body';
      var tag = variant === 'h2' ? 'h3' : variant === 'h3' ? 'h4' : variant === 'quote' ? 'blockquote' : 'p';
      var node = el(tag, 'a2ui-text a2ui-text--' + variant + (def.tone ? ' a2ui-tone--' + def.tone : ''));
      bindReactive(ctx, function (dm) {
        var val = resolveValue(def.text, dm);
        node.textContent = val == null ? '' : String(val);
      });
      return node;
    },

    Badge: function (def, ctx) {
      var badge = el('span', 'a2ui-badge a2ui-badge--' + (def.tone || 'neutral'));
      bindReactive(ctx, function (dm) {
        badge.textContent = String(resolveValue(def.text, dm) || '');
      });
      return badge;
    },

    Divider: function () {
      return el('hr', 'a2ui-divider');
    },

    Image: function (def, ctx) {
      var wrap = el('div', 'a2ui-img-wrap' + (def.rounded === 'full' ? ' is-round' : ''));
      if (def.aspect) wrap.style.aspectRatio = String(def.aspect);
      var img = document.createElement('img');
      img.loading = 'lazy';
      bindReactive(ctx, function (dm) {
        var src = String(resolveValue(def.src, dm) || '');
        if (isSafeUrl(src)) img.src = src;
        img.alt = String(resolveValue(def.alt, dm) || '');
      });
      wrap.appendChild(img);
      return wrap;
    },

    Button: function (def, ctx) {
      var variant = def.variant || 'glass';
      var size = def.size === 'sm' ? ' a2ui-btn--sm' : '';
      var hasHref = def.href && isSafeUrl(resolveValue(def.href, ctx.surface.dataModel));
      var node;
      if (hasHref && !def.action) {
        node = el('a', 'a2ui-btn a2ui-btn--' + variant + size);
        var resolvedHref = String(resolveValue(def.href, ctx.surface.dataModel));
        node.href = resolvedHref;
        if (/^https?:/i.test(resolvedHref)) {
          node.target = '_blank';
          node.rel = 'noopener noreferrer';
        }
      } else {
        node = el('button', 'a2ui-btn a2ui-btn--' + variant + size);
        node.type = 'button';
      }

      bindReactive(ctx, function (dm) {
        node.textContent = String(resolveValue(def.label, dm) || 'Action');
        if (hasHref && !def.action) {
          var nextHref = String(resolveValue(def.href, dm) || '');
          if (isSafeUrl(nextHref)) node.href = nextHref;
        }
      });

      if (def.action) {
        node.addEventListener('click', function () {
          dispatchAction(def, def.action, ctx);
        });
      }
      return node;
    },

    TextField: function (def, ctx) {
      var wrap = el('div', 'a2ui-field');
      var inputId = 'a2ui-tf-' + ctx.surface.surfaceId + '-' + def.id;
      if (def.label) {
        var lbl = el('label', 'a2ui-field__label', def.label);
        lbl.setAttribute('for', inputId);
        wrap.appendChild(lbl);
      }

      var input = def.multiline ? document.createElement('textarea') : document.createElement('input');
      input.id = inputId;
      input.className = 'a2ui-field__input';
      if (!def.multiline) input.type = def.inputType || 'text';
      else input.rows = def.rows || 3;
      if (def.placeholder) input.placeholder = String(def.placeholder);

      var boundPath = def.value && typeof def.value === 'object' ? def.value['@path'] : null;

      bindReactive(ctx, function (dm) {
        var v = resolveValue(def.value, dm);
        var nextVal = v == null ? '' : String(v);
        if (document.activeElement !== input && input.value !== nextVal) {
          input.value = nextVal;
        }
      });

      input.addEventListener('input', function () {
        if (boundPath) {
          setByPointer(ctx.surface.dataModel, boundPath, input.value);
          ctx.store._notifyData(ctx.surface.surfaceId);
        }
      });

      if (def.action) {
        input.addEventListener('keydown', function (e) {
          if (!def.multiline && e.key === 'Enter') {
            e.preventDefault();
            dispatchAction(def, def.action, ctx, { value: input.value });
          }
        });
      }

      wrap.appendChild(input);
      return wrap;
    },

    ChoicePicker: function (def, ctx) {
      var wrap = el('div', 'a2ui-field');
      if (def.label) {
        wrap.appendChild(el('div', 'a2ui-field__label', def.label));
      }
      var list = el('div', 'a2ui-choices');
      var boundPath = def.value && typeof def.value === 'object' ? def.value['@path'] : null;
      var options = Array.isArray(def.options) ? def.options : [];
      var buttons = [];

      options.forEach(function (opt) {
        var btn = el('button', 'a2ui-choice-chip');
        btn.type = 'button';
        btn.setAttribute('data-choice-val', String(opt.value));
        var main = el('span', 'a2ui-choice-chip__label', opt.label);
        btn.appendChild(main);
        if (opt.sub) {
          btn.appendChild(el('span', 'a2ui-choice-chip__sub', opt.sub));
        }

        btn.addEventListener('click', function () {
          if (def.multi && boundPath) {
            var cur = getByPointer(ctx.surface.dataModel, boundPath);
            var arr = Array.isArray(cur) ? cur.slice() : [];
            var i = arr.indexOf(opt.value);
            if (i === -1) arr.push(opt.value);
            else arr.splice(i, 1);
            setByPointer(ctx.surface.dataModel, boundPath, arr);
            ctx.store._notifyData(ctx.surface.surfaceId);
          } else if (boundPath) {
            setByPointer(ctx.surface.dataModel, boundPath, opt.value);
            ctx.store._notifyData(ctx.surface.surfaceId);
          }
          if (def.action) {
            dispatchAction(def, def.action, ctx, { selected: opt.value });
          }
        });

        buttons.push({ btn: btn, val: opt.value });
        list.appendChild(btn);
      });

      bindReactive(ctx, function (dm) {
        var cur = resolveValue(def.value, dm);
        buttons.forEach(function (item) {
          var active = Array.isArray(cur) ? cur.indexOf(item.val) !== -1 : cur === item.val;
          item.btn.classList.toggle('is-active', active);
          item.btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });

      wrap.appendChild(list);
      return wrap;
    },

    Slider: function (def, ctx) {
      var wrap = el('div', 'a2ui-field');
      var top = el('div', 'a2ui-slider__top');
      var lbl = el('label', 'a2ui-field__label', def.label || 'Value');
      var valBadge = el('span', 'a2ui-slider__val');
      top.appendChild(lbl);
      top.appendChild(valBadge);
      wrap.appendChild(top);

      var range = document.createElement('input');
      range.type = 'range';
      range.className = 'a2ui-slider__input';
      range.min = def.min != null ? String(def.min) : '0';
      range.max = def.max != null ? String(def.max) : '100';
      range.step = def.step != null ? String(def.step) : '1';
      var boundPath = def.value && typeof def.value === 'object' ? def.value['@path'] : null;

      function formatVal(v) {
        return (def.prefix || '') + String(v) + (def.suffix || '');
      }

      bindReactive(ctx, function (dm) {
        var v = resolveValue(def.value, dm);
        var num = v != null ? Number(v) : Number(range.min);
        if (document.activeElement !== range) range.value = String(num);
        valBadge.textContent = formatVal(num);
      });

      range.addEventListener('input', function () {
        var num = Number(range.value);
        valBadge.textContent = formatVal(num);
        if (boundPath) {
          setByPointer(ctx.surface.dataModel, boundPath, num);
          ctx.store._notifyData(ctx.surface.surfaceId);
        }
        if (def.action) {
          dispatchAction(def, def.action, ctx, { value: num });
        }
      });

      wrap.appendChild(range);
      return wrap;
    },

    Tabs: function (def, ctx) {
      var wrap = el('div', 'a2ui-tabs');
      var bar = el('div', 'a2ui-tabs__bar');
      bar.setAttribute('role', 'tablist');
      var panelWrap = el('div', 'a2ui-tabs__panel');
      var tabs = Array.isArray(def.tabs) ? def.tabs : [];
      var boundPath = def.activeTab && typeof def.activeTab === 'object' ? def.activeTab['@path'] : null;
      var localActive = tabs.length ? tabs[0].id : '';
      var tabBtns = [];

      function showTab(tabId) {
        localActive = tabId;
        tabBtns.forEach(function (item) {
          var isAct = item.id === tabId;
          item.btn.classList.toggle('is-active', isAct);
          item.btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });
        while (panelWrap.firstChild) panelWrap.removeChild(panelWrap.firstChild);
        var found = null;
        for (var i = 0; i < tabs.length; i++) {
          if (tabs[i].id === tabId) { found = tabs[i]; break; }
        }
        if (found && found.child) {
          var childNode = renderComponent(found.child, ctx);
          if (childNode) panelWrap.appendChild(childNode);
        }
      }

      tabs.forEach(function (t) {
        var btn = el('button', 'a2ui-tabs__tab', t.label);
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.addEventListener('click', function () {
          if (boundPath) {
            setByPointer(ctx.surface.dataModel, boundPath, t.id);
            ctx.store._notifyData(ctx.surface.surfaceId);
          } else {
            showTab(t.id);
          }
          if (def.action) {
            dispatchAction(def, def.action, ctx, { activeTab: t.id });
          }
        });
        tabBtns.push({ id: t.id, btn: btn });
        bar.appendChild(btn);
      });

      wrap.appendChild(bar);
      wrap.appendChild(panelWrap);

      if (boundPath) {
        bindReactive(ctx, function (dm) {
          var cur = resolveValue(def.activeTab, dm) || (tabs[0] && tabs[0].id) || '';
          showTab(cur);
        });
      } else {
        showTab(localActive);
      }

      return wrap;
    },

    List: function (def, ctx) {
      var list = el('div', 'a2ui-list');
      if (Array.isArray(def.children) && def.children.length) {
        def.children.forEach(function (cid) {
          var child = renderComponent(cid, ctx);
          if (child) list.appendChild(child);
        });
        return list;
      }
      if (def.emptyText) {
        list.appendChild(el('div', 'a2ui-text a2ui-text--muted', def.emptyText));
      }
      return list;
    },

    // ========================================================================
    // VIDIBIZ DOMAIN CATALOG COMPONENTS
    // ========================================================================
    MetricRow: function (def, ctx) {
      var row = el('div', 'a2ui-metrics');
      var items = Array.isArray(def.metrics) ? def.metrics : [];
      items.forEach(function (m) {
        var cell = el('div', 'a2ui-metric' + (m.tone ? ' a2ui-metric--' + m.tone : ''));
        var valEl = el('b', 'a2ui-metric__val');
        var lblEl = el('span', 'a2ui-metric__lbl');
        bindReactive(ctx, function (dm) {
          valEl.textContent = String(resolveValue(m.value, dm) || '—');
          lblEl.textContent = String(resolveValue(m.label, dm) || '');
        });
        cell.appendChild(valEl);
        cell.appendChild(lblEl);
        row.appendChild(cell);
      });
      return row;
    },

    PartnerCard: function (def, ctx) {
      var card = el('article', 'a2ui-partner');
      var head = el('div', 'a2ui-partner__head');
      if (def.avatar && isSafeUrl(def.avatar)) {
        var img = document.createElement('img');
        img.className = 'a2ui-partner__avatar';
        img.src = def.avatar;
        img.alt = def.name || 'Partner';
        img.loading = 'lazy';
        head.appendChild(img);
      }
      var meta = el('div', 'a2ui-partner__meta');
      var badges = el('div', 'a2ui-partner__badges');
      if (def.laneLabel) badges.appendChild(el('span', 'a2ui-badge a2ui-badge--cyan', def.laneLabel));
      if (def.score) badges.appendChild(el('span', 'a2ui-badge a2ui-badge--emerald', def.score));
      meta.appendChild(badges);
      meta.appendChild(el('h4', 'a2ui-partner__name', def.name || ''));
      meta.appendChild(el('div', 'a2ui-partner__handle', (def.handle || '') + (def.reach ? ' · ' + def.reach : '')));
      head.appendChild(meta);
      card.appendChild(head);

      if (def.pitch) {
        card.appendChild(el('p', 'a2ui-partner__pitch', def.pitch));
      }

      var actions = el('div', 'a2ui-partner__actions');
      if (def.url && isSafeUrl(def.url)) {
        var ext = el('a', 'a2ui-btn a2ui-btn--glass a2ui-btn--sm', 'Channel ↗');
        ext.href = def.url;
        ext.target = '_blank';
        ext.rel = 'noopener noreferrer';
        actions.appendChild(ext);
      }
      if (def.draftAction) {
        var draftBtn = el('button', 'a2ui-btn a2ui-btn--gold a2ui-btn--sm', 'Draft Pitch →');
        draftBtn.type = 'button';
        draftBtn.addEventListener('click', function () {
          dispatchAction(def, def.draftAction, ctx, { partnerId: def.partnerId });
        });
        actions.appendChild(draftBtn);
      }
      if (def.loadAction) {
        var loadBtn = el('button', 'a2ui-btn a2ui-btn--cyan a2ui-btn--sm', 'Load Builder');
        loadBtn.type = 'button';
        loadBtn.addEventListener('click', function () {
          dispatchAction(def, def.loadAction, ctx, { partnerId: def.partnerId });
        });
        actions.appendChild(loadBtn);
      }
      card.appendChild(actions);
      return card;
    },

    Matrix2x2Widget: function (def, ctx) {
      var box = el('div', 'a2ui-matrix');
      var topMeta = el('div', 'a2ui-matrix__head');
      var cycleTag = el('span', 'a2ui-badge a2ui-badge--gold');
      var tierTag = el('span', 'a2ui-badge a2ui-badge--cyan');
      topMeta.appendChild(cycleTag);
      topMeta.appendChild(tierTag);
      box.appendChild(topMeta);

      var rootRow = el('div', 'a2ui-matrix__row a2ui-matrix__row--root');
      var rootNode = el('div', 'a2ui-seat a2ui-seat--root');
      rootNode.appendChild(el('b', null, 'YOU · Board Root'));
      rootNode.appendChild(el('span', null, 'Strict 2 Levels + Seat 6 Auto-Recycle'));
      rootRow.appendChild(rootNode);
      box.appendChild(rootRow);

      var lvl1Row = el('div', 'a2ui-matrix__row a2ui-matrix__row--l1');
      var lvl2Row = el('div', 'a2ui-matrix__row a2ui-matrix__row--l2');
      var seatNodes = [];

      for (var i = 1; i <= 6; i++) {
        var seat = el('div', 'a2ui-seat');
        var title = el('b', null, 'PC-' + i + (i <= 2 ? ' · L1' : ' · L2'));
        var sub = el('span', null, i <= 2 ? '25%' : (i === 6 ? '50% + Recycle' : '50%'));
        seat.appendChild(title);
        seat.appendChild(sub);
        seatNodes.push({ index: i, el: seat, sub: sub });
        if (i <= 2) lvl1Row.appendChild(seat);
        else lvl2Row.appendChild(seat);
      }

      box.appendChild(lvl1Row);
      box.appendChild(lvl2Row);

      var statusLine = el('div', 'a2ui-matrix__status');
      box.appendChild(statusLine);

      bindReactive(ctx, function (dm) {
        var tier = Number(resolveValue(def.tierPrice, dm)) || 100;
        var filled = Number(resolveValue(def.seatsFilled, dm)) || 0;
        var cycle = Number(resolveValue(def.cycle, dm)) || 1;
        var lastEvent = resolveValue(def.lastEvent, dm);

        cycleTag.textContent = 'Cycle #' + cycle + ' · ' + filled + '/6 Seats';
        tierTag.textContent = '$' + tier + ' Tier';

        var l1Pay = (tier * 0.25).toFixed(0);
        var l2Pay = (tier * 0.50).toFixed(0);

        seatNodes.forEach(function (s) {
          var isFilled = s.index <= filled;
          s.el.classList.toggle('is-filled', isFilled);
          s.sub.textContent = s.index <= 2
            ? ('25% ($' + l1Pay + ')')
            : (s.index === 6 ? ('50% ($' + l2Pay + ') ↻') : ('50% ($' + l2Pay + ')'));
        });

        statusLine.textContent = lastEvent
          ? String(lastEvent)
          : ('Full cycle = $' + (tier * 2.5).toFixed(2) + ' USDC (2×$' + l1Pay + ' + 4×$' + l2Pay + ')');
      });

      var btnRow = el('div', 'a2ui-matrix__actions');
      if (def.onSimulateAction) {
        var simBtn = el('button', 'a2ui-btn a2ui-btn--gold a2ui-btn--sm', '+ Simulate Next Sale');
        simBtn.type = 'button';
        simBtn.addEventListener('click', function () {
          dispatchAction(def, def.onSimulateAction, ctx);
        });
        btnRow.appendChild(simBtn);
      }
      if (def.onResetAction) {
        var rstBtn = el('button', 'a2ui-btn a2ui-btn--glass a2ui-btn--sm', 'Reset Board');
        rstBtn.type = 'button';
        rstBtn.addEventListener('click', function () {
          dispatchAction(def, def.onResetAction, ctx);
        });
        btnRow.appendChild(rstBtn);
      }
      box.appendChild(btnRow);
      return box;
    },

    VideoPreviewCard: function (def, ctx) {
      var card = el('div', 'a2ui-video-card');
      var media = el('div', 'a2ui-video-card__media');
      var posterUrl = String(resolveValue(def.poster, ctx.surface.dataModel) || '');
      var videoUrl = String(resolveValue(def.videoSrc, ctx.surface.dataModel) || '');

      if (posterUrl && isSafeUrl(posterUrl)) {
        var img = document.createElement('img');
        img.src = posterUrl;
        img.alt = def.title || 'VidiBiz Video Reel';
        img.loading = 'lazy';
        media.appendChild(img);
      }

      var vid = null;
      if (videoUrl && isSafeUrl(videoUrl)) {
        vid = document.createElement('video');
        vid.src = videoUrl;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        media.appendChild(vid);
      }

      var bar = el('div', 'a2ui-video-card__bar');
      bar.appendChild(el('span', 'a2ui-badge a2ui-badge--gold', def.kicker || 'VidiBuzz™ Reel'));
      var status = el('span', 'a2ui-badge a2ui-badge--neutral', '▶ Tap to Play');
      bar.appendChild(status);
      media.appendChild(bar);

      if (vid) {
        media.addEventListener('click', function () {
          if (vid.paused) {
            media.classList.add('is-playing');
            status.textContent = '● Playing';
            vid.play().catch(function () {});
          } else {
            media.classList.remove('is-playing');
            status.textContent = '▶ Tap to Play';
            vid.pause();
          }
        });
      }

      card.appendChild(media);
      if (def.title || def.caption) {
        var meta = el('div', 'a2ui-video-card__body');
        if (def.title) meta.appendChild(el('h4', 'a2ui-video-card__title', def.title));
        if (def.caption) meta.appendChild(el('p', 'a2ui-video-card__cap', def.caption));
        card.appendChild(meta);
      }
      return card;
    }
  };

  return {
    version: VERSION,
    catalogNames: Object.keys(CATALOG),
    A2UISurfaceStore: A2UISurfaceStore,
    getByPointer: getByPointer,
    setByPointer: setByPointer,
    resolveValue: resolveValue,
    isSafeUrl: isSafeUrl
  };
}));
