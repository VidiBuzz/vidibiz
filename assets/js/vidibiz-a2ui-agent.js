(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory(require('./a2ui-renderer.js'));
  } else {
    root.VidiBizA2UI = factory(root.A2UI);
  }
}(typeof self !== 'undefined' ? self : this, function (A2UI) {
  'use strict';

  var SESSION_KEY = 'vidibiz_a2ui_session_v1';
  var PENDING_KEY = 'vidibiz_a2ui_pending_v1';
  var STU_EMAIL = 'cryptocashbuilders@gmail.com';
  var VIDIBUZZ_CC = 'vidibuzz@gmail.com';

  // Fallback condensed partner roster (full 49 loaded dynamically from window.VidiBizHost.partners)
  var FALLBACK_PARTNERS = [
    { id: 'les-brown', rank: 1, top20: true, lane: 'speakers', laneLabel: 'Speaker Legend', name: 'Les Brown', handle: '@LesBrownSpeaks', avatar: 'assets/img/speakers/les-brown.jpg', reach: '4.8M+ Global Reach', score: 'VidiScore™ 9.9', tags: ['Smart Channel Anchor'], pitch: 'Flagship Smart Channel anchor reaching entrepreneurs worldwide with sovereign community ownership and turnkey SimpleStack™ business tools.', url: 'https://www.lesbrown.com' },
    { id: 'mkbhd', rank: 2, top20: true, lane: 'creators', laneLabel: 'VidiModels™ Creator', name: 'Marques Brownlee', handle: '@mkbhd', avatar: 'assets/img/roster/mkbhd-avatar.jpg', reach: '19.5M+ Subscribers', score: 'VidiScore™ 9.9', tags: ['Consumer Tech'], pitch: 'Gold standard in studio technology reviews—ideal flagship partner for creator-owned Smart Channel hardware communities.', url: 'https://www.youtube.com/@mkbhd' },
    { id: 'tony-robbins', rank: 3, top20: true, lane: 'speakers', laneLabel: 'Speaker Legend', name: 'Tony Robbins', handle: '@TonyRobbins', avatar: 'assets/img/speakers/tony-robbins.jpg', reach: '25M+ Business Network', score: 'VidiScore™ 9.9', tags: ['Global Summits'], pitch: 'Global business leader whose digital summit attendees need immediate, turnkey VidiBiz™ execution systems.', url: 'https://www.tonyrobbins.com' },
    { id: 'eric-worre', rank: 6, top20: true, lane: 'speakers', laneLabel: 'Affiliate Legend', name: 'Eric Worre', handle: '@NetworkMarketingPro', avatar: 'assets/img/speakers/eric-worre.jpg', reach: '2.2M+ Direct Sellers', score: 'VidiScore™ 9.8', tags: ['EquityGen 2×2'], pitch: 'The #1 voice in professional network marketing—prime partner for VidiFlow™ living back offices and strict 2-level EquityGen channels.', url: 'https://www.networkmarketingpro.com' },
    { id: 'fireship', rank: 9, top20: true, lane: 'creators', laneLabel: 'VidiModels™ Creator', name: 'Fireship', handle: '@Fireship', avatar: 'assets/img/roster/fireship-avatar.jpg', reach: '3.5M+ Developers', score: 'VidiScore™ 9.9', tags: ['100-Sec Explainers'], pitch: 'High-signal technical explainers ideal for VidiBuzz™ rapid-cut video automation and developer channels.', url: 'https://www.youtube.com/@Fireship' }
  ];

  function getPartners() {
    if (typeof window !== 'undefined' && window.VidiBizHost && Array.isArray(window.VidiBizHost.partners)) {
      return window.VidiBizHost.partners;
    }
    return FALLBACK_PARTNERS;
  }

  function detectPageId() {
    if (typeof window === 'undefined' || !window.location) return 'home';
    var p = (window.location.pathname || '').toLowerCase();
    if (p.indexOf('stu.html') !== -1) return 'stu';
    if (p.indexOf('profile.html') !== -1) return 'profile';
    if (p.indexOf('a2ui-spec.html') !== -1) return 'spec';
    return 'home';
  }

  function uid(prefix) {
    return (prefix || 's') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  }

  function recommendStackForRole(role, audienceK) {
    var map = {
      creator: {
        lane: 'VidiModels™ Creator Smart Channel + VidiBuzz™ Studio',
        title: 'VidiModels™ Sovereign Smart Channel',
        why: 'Keep YouTube & TikTok for discovery while porting loyal fans to a private Smart Channel you 100% own.',
        cadence: '12 Weekly Clips + Smart Channel Paywall'
      },
      speaker: {
        lane: 'VidiModels™ Sovereign Smart Channel + EquityGen 2×2',
        title: 'Speaker Smart Channel + 2×2 Duplication',
        why: 'Turn keynote audiences into recurring members with strict 2-level + auto-recycle USDC rewards.',
        cadence: 'Summit Hub + 2×2 Auto-Recycle'
      },
      agency: {
        lane: 'VidiBuzz™ $1,000 + $200/mo 30-Day Video Results Package',
        title: 'VidiBuzz™ Agency Production Engine',
        why: 'Deploy web-address-to-video showcases and 1,000-vector cited content for local business clients.',
        cadence: '30-Day Visible Video Results'
      },
      smb: {
        lane: 'VidiFlow™ Living Back Office + SimpleStack™ 5-Min Setup',
        title: 'SimpleStack™ 5-Minute Business Hub',
        why: 'Go live in 5 minutes with a personal VidiBio™ hub, automated video explainer, and living bot office.',
        cadence: '5-Min Setup + Living Office'
      },
      career: {
        lane: 'VidiBio™ Triple Stack (LinkedIn 10× + $100 Friend Sponsor)',
        title: 'VidiBio™ Career + $100 Friend Sponsor',
        why: 'Accelerate LinkedIn video outreach 10× faster and unlock same-day side-hustle bot operations.',
        cadence: '10× LinkedIn Speed + $100 Sponsor'
      }
    };
    var cfg = map[role] || map.creator;
    var k = Number(audienceK) || 25;
    var estMembers = Math.max(12, Math.round(k * 12));
    var estMonthlyUsdc = estMembers * 20;
    return {
      lane: cfg.lane,
      title: cfg.title,
      why: cfg.why,
      cadence: cfg.cadence,
      estMembers: estMembers.toLocaleString() + ' Members',
      estMonthly: '$' + estMonthlyUsdc.toLocaleString() + '/mo'
    };
  }

  // ==========================================================================
  // A2UI v1.0 JSONL GENERATOR (LOCAL + STREAMING)
  // ==========================================================================
  function buildWelcomeLines(pageId) {
    var sid = uid('surf-welcome');
    var isStu = pageId === 'stu' || pageId === 'profile';

    if (isStu) {
      return [
        JSON.stringify({
          createSurface: {
            surfaceId: sid,
            root: 'root',
            catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
            title: 'Stu Feldman · Managing Partner A2UI Desk'
          }
        }),
        JSON.stringify({
          updateComponents: {
            surfaceId: sid,
            components: [
              { id: 'root', component: 'Card', tone: 'gold', header: 'Stu Feldman · Live A2UI Partner Desk', badge: 'A2UI v1.0', badgeTone: 'emerald', children: ['intro', 'metrics', 'actions', 'navRow'] },
              { id: 'intro', component: 'Text', variant: 'body', text: 'Tap any native widget below to run live 2×2 payout math, preview Stu’s welcome reels, or draft a partner pitch—no text walls.' },
              { id: 'metrics', component: 'MetricRow', metrics: [
                { value: '25% × 2', label: 'Level 1 Seats', tone: 'cyan' },
                { value: '50% × 4', label: 'Level 2 Seats', tone: 'emerald' },
                { value: '250%', label: 'Auto-Recycle Cycle', tone: 'gold' },
                { value: '5 Min', label: 'SimpleStack™ Setup', tone: 'amber' }
              ]},
              { id: 'actions', component: 'Row', gap: 'sm', children: ['bMatrix', 'bPartners', 'bRecommend', 'bVideo'] },
              { id: 'bMatrix', component: 'Button', label: '2×2 Payout Simulator', variant: 'gold', size: 'sm', action: { name: 'open_intent', context: { intent: 'matrix' } } },
              { id: 'bPartners', component: 'Button', label: 'Top 20 Partners', variant: 'cyan', size: 'sm', action: { name: 'open_intent', context: { intent: 'partners' } } },
              { id: 'bRecommend', component: 'Button', label: 'Stack Recommender', variant: 'glass', size: 'sm', action: { name: 'open_intent', context: { intent: 'recommend' } } },
              { id: 'bVideo', component: 'Button', label: 'Welcome Reels & VidiBuzz™', variant: 'glass', size: 'sm', action: { name: 'open_intent', context: { intent: 'vidibuzz' } } },
              { id: 'navRow', component: 'Row', gap: 'sm', children: ['bHome', 'bEmail'] },
              { id: 'bHome', component: 'Button', label: '← VidiBiz™ Main Site', variant: 'glass', size: 'sm', href: 'index.html' },
              { id: 'bEmail', component: 'Button', label: '✉ Email Stu Feldman', variant: 'emerald', size: 'sm', href: 'mailto:' + STU_EMAIL + '?subject=VidiBiz%20Smart%20Channel' }
            ]
          }
        })
      ];
    }

    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBiz™ A2UI Live Surface'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'gold', header: 'VidiBiz™ Live A2UI Concierge', badge: 'A2UI v1.0', badgeTone: 'cyan', children: ['lead', 'kpis', 'picker', 'quickBtns'] },
            { id: 'lead', component: 'Text', variant: 'body', text: 'Every reply renders live, interactive VidiBiz™ widgets. Pick a lane below or ask anything about Smart Channels, VidiBio™, VidiBuzz™, or 2×2 payouts.' },
            { id: 'kpis', component: 'MetricRow', metrics: [
              { value: '49', label: 'Partner Targets', tone: 'gold' },
              { value: '5 Min', label: 'SimpleStack™', tone: 'cyan' },
              { value: '12/Wk', label: 'VidiBuzz™ Clips', tone: 'emerald' },
              { value: '2×2', label: 'USDC Recycle', tone: 'amber' }
            ]},
            { id: 'picker', component: 'ChoicePicker', label: 'Launch an interactive surface:', value: { '@path': '/launcher/topic' }, options: [
              { value: 'recommend', label: 'Recommend My Stack', sub: '5-min fit' },
              { value: 'partners', label: 'Top 20 Partners', sub: '49 targets' },
              { value: 'matrix', label: '2×2 USDC Math', sub: 'Live board' },
              { value: 'vidibuzz', label: 'VidiBuzz™ Studio', sub: '12 clips/wk' },
              { value: 'vidibio', label: 'VidiBio™ + $100', sub: 'Triple stack' },
              { value: 'stu', label: 'Contact Stu', sub: 'Executive pass' }
            ], action: { name: 'open_intent_from_picker' } },
            { id: 'quickBtns', component: 'Row', gap: 'sm', children: ['bStuPage', 'bSim'] },
            { id: 'bStuPage', component: 'Button', label: 'Open Stu’s VidiBio™ →', variant: 'glass', size: 'sm', href: 'stu.html' },
            { id: 'bSim', component: 'Button', label: 'Jump to Channel Builder ↓', variant: 'gold', size: 'sm', action: { name: 'scroll_section', context: { selector: '#launch-simulator' } } }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: { launcher: { topic: 'recommend' } }
        }
      })
    ];
  }

  function buildRecommendLines(initialRole) {
    var sid = uid('surf-rec');
    var role = initialRole || 'creator';
    var rec = recommendStackForRole(role, 25);

    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBiz™ Stack Recommender'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'gold', header: 'Smart Channel & Stack Recommender', badge: 'Live Fit', badgeTone: 'gold', children: ['rolePick', 'audSlider', 'div', 'recTitle', 'recWhy', 'recMetrics', 'ctaRow'] },
            { id: 'rolePick', component: 'ChoicePicker', label: 'Who are you launching for?', value: { '@path': '/wizard/role' }, options: [
              { value: 'creator', label: 'Creator / Model', sub: 'YouTube & TikTok' },
              { value: 'speaker', label: 'Speaker / Leader', sub: 'Events & Teams' },
              { value: 'agency', label: 'Agency / Consultant', sub: 'Client Video' },
              { value: 'smb', label: 'Small Business', sub: '5-Min Setup' },
              { value: 'career', label: 'Career / Sponsor', sub: '$100 Prong' }
            ], action: { name: 'recalc_recommend' } },
            { id: 'audSlider', component: 'Slider', label: 'Audience / Network Reach', min: 5, max: 500, step: 5, suffix: 'K Reach', value: { '@path': '/wizard/audienceK' }, action: { name: 'recalc_recommend' } },
            { id: 'div', component: 'Divider' },
            { id: 'recTitle', component: 'Text', variant: 'h3', tone: 'gold', text: { '@path': '/result/title' } },
            { id: 'recWhy', component: 'Text', variant: 'body', text: { '@path': '/result/why' } },
            { id: 'recMetrics', component: 'MetricRow', metrics: [
              { value: { '@path': '/result/estMembers' }, label: 'Est. Owned Base', tone: 'cyan' },
              { value: { '@path': '/result/estMonthly' }, label: 'Est. Channel Rev', tone: 'emerald' },
              { value: { '@path': '/result/cadence' }, label: 'Launch Track', tone: 'gold' }
            ]},
            { id: 'ctaRow', component: 'Row', gap: 'sm', children: ['bLoad', 'bEmail'] },
            { id: 'bLoad', component: 'Button', label: 'Load into Channel Builder →', variant: 'gold', size: 'sm', action: { name: 'load_recommended_into_builder' } },
            { id: 'bEmail', component: 'Button', label: '✉ Send Brief to Stu', variant: 'cyan', size: 'sm', action: { name: 'email_recommended_brief' } }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: {
            wizard: { role: role, audienceK: 25 },
            result: rec
          }
        }
      })
    ];
  }

  function buildPartnerMatchLines(query, tab) {
    var sid = uid('surf-partners');
    var all = getPartners();
    var q = (query || '').trim().toLowerCase();
    var activeTab = tab || (q ? 'all' : 'top20');

    var filtered = all.filter(function (p) {
      if (activeTab === 'top20' && !p.top20) return false;
      if (activeTab === 'creators' && p.lane !== 'creators') return false;
      if (activeTab === 'speakers' && p.lane !== 'speakers') return false;
      if (activeTab === 'builders' && p.lane !== 'builders') return false;
      if (q) {
        var hay = (p.name + ' ' + p.handle + ' ' + p.pitch + ' ' + p.laneLabel + ' ' + (p.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    var shown = filtered.slice(0, 4);
    var components = [
      { id: 'root', component: 'Card', tone: 'cyan', header: 'Verified Partner Targets (' + filtered.length + ' Matches)', badge: activeTab.toUpperCase(), badgeTone: 'gold', children: ['tabPick', 'searchField', 'listBox', 'syncGridBtn'] },
      { id: 'tabPick', component: 'ChoicePicker', label: 'Filter Partner Lane', value: { '@path': '/filter/tab' }, options: [
        { value: 'top20', label: '★ Top 20' },
        { value: 'creators', label: 'Creators' },
        { value: 'speakers', label: 'Speakers' },
        { value: 'builders', label: 'Builders' },
        { value: 'all', label: 'All 49' }
      ], action: { name: 'filter_partners_surface' } },
      { id: 'searchField', component: 'TextField', label: 'Search Name, @Handle, or Specialty', placeholder: 'e.g. Les Brown, Fireship, MKBHD...', value: { '@path': '/filter/query' }, action: { name: 'filter_partners_surface' } }
    ];

    var cardIds = [];
    shown.forEach(function (p, i) {
      var cid = 'pcard-' + i + '-' + p.id;
      cardIds.push(cid);
      components.push({
        id: cid,
        component: 'PartnerCard',
        partnerId: p.id,
        name: p.name,
        handle: p.handle,
        avatar: p.avatar,
        laneLabel: p.laneLabel,
        reach: p.reach,
        score: p.score,
        pitch: p.pitch,
        url: p.url,
        draftAction: { name: 'open_pitch_composer', context: { partnerId: p.id } },
        loadAction: { name: 'load_partner_to_builder', context: { partnerId: p.id } }
      });
    });

    components.push({
      id: 'listBox',
      component: 'List',
      children: cardIds,
      emptyText: 'No matching partner profiles found. Try "Les Brown", "Fireship", or pick All 49 above.'
    });

    components.push({
      id: 'syncGridBtn',
      component: 'Button',
      label: 'Apply Filter to Main Partner Grid →',
      variant: 'glass',
      size: 'sm',
      action: { name: 'sync_partner_grid' }
    });

    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBiz™ Partner Matcher'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: components
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: {
            filter: { tab: activeTab, query: query || '' }
          }
        }
      })
    ];
  }

  function buildPitchComposerLines(partnerId) {
    var all = getPartners();
    var partner = null;
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === partnerId) { partner = all[i]; break; }
    }
    if (!partner) partner = all[0];

    var defaultLane = 'VidiFlow™ Living Back Office + SimpleStack™ 5-Min Setup';
    if (partner.lane === 'speakers') defaultLane = 'VidiModels™ Sovereign Smart Channel + EquityGen 2×2';
    else if (partner.lane === 'creators') defaultLane = 'VidiModels™ Creator Smart Channel + VidiBuzz™ Studio';

    var sid = uid('surf-pitch');
    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'Partner Pitch Composer · ' + partner.name
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'gold', header: 'Pitch Composer · ' + partner.name, badge: partner.score, badgeTone: 'emerald', children: ['fName', 'fHandle', 'fLane', 'fMsg', 'statusTxt', 'btnRow'] },
            { id: 'fName', component: 'TextField', label: 'Partner Name', value: { '@path': '/pitch/name' } },
            { id: 'fHandle', component: 'TextField', label: '@Handle / Domain', value: { '@path': '/pitch/handle' } },
            { id: 'fLane', component: 'ChoicePicker', label: 'VidiBiz™ Stack Package', value: { '@path': '/pitch/lane' }, options: [
              { value: 'VidiModels™ Sovereign Smart Channel + EquityGen 2×2', label: 'Smart Channel + 2×2' },
              { value: 'VidiModels™ Creator Smart Channel + VidiBuzz™ Studio', label: 'Creator + VidiBuzz™' },
              { value: 'VidiBio™ Triple Stack (LinkedIn 10× + $100 Friend Sponsor)', label: 'VidiBio™ Triple Stack' },
              { value: 'VidiFlow™ Living Back Office + SimpleStack™ 5-Min Setup', label: 'SimpleStack™ 5-Min' }
            ]},
            { id: 'fMsg', component: 'TextField', label: 'Launch Brief', multiline: true, rows: 3, value: { '@path': '/pitch/message' } },
            { id: 'statusTxt', component: 'Text', variant: 'mono', tone: 'emerald', text: { '@path': '/pitch/status' } },
            { id: 'btnRow', component: 'Row', gap: 'sm', children: ['bSync', 'bCopy', 'bMail'] },
            { id: 'bSync', component: 'Button', label: 'Sync to Channel Builder →', variant: 'gold', size: 'sm', action: { name: 'sync_pitch_to_builder' } },
            { id: 'bCopy', component: 'Button', label: 'Copy Brief', variant: 'glass', size: 'sm', action: { name: 'copy_pitch_brief' } },
            { id: 'bMail', component: 'Button', label: '✉ Email Stu', variant: 'cyan', size: 'sm', action: { name: 'email_pitch_brief' } }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: {
            pitch: {
              name: partner.name,
              handle: partner.handle,
              lane: defaultLane,
              message: 'Partner Target: ' + partner.name + ' (' + partner.handle + ' · ' + partner.reach + '). ' + partner.pitch,
              status: 'Ready — edit fields above or sync directly to the Channel Builder.'
            }
          }
        }
      })
    ];
  }

  function buildMatrix2x2Lines(pageId) {
    var sid = uid('surf-matrix');
    var children = ['tierSlider', 'matrixWidget', 'metricsRow'];
    if (pageId === 'stu' || pageId === 'profile') {
      children.push('syncRow');
    } else {
      children.push('stuLinkRow');
    }

    var components = [
      { id: 'root', component: 'Card', tone: 'emerald', header: 'Strict 2×2 + Auto-Recycle USDC Simulator', badge: '2 Levels Only', badgeTone: 'emerald', children: children },
      { id: 'tierSlider', component: 'Slider', label: 'Package Tier Price (USDC)', min: 100, max: 1000, step: 100, prefix: '$', suffix: ' USDC', value: { '@path': '/matrix/tierPrice' }, action: { name: 'matrix_tier_change' } },
      { id: 'matrixWidget', component: 'Matrix2x2Widget', tierPrice: { '@path': '/matrix/tierPrice' }, seatsFilled: { '@path': '/matrix/seatsFilled' }, cycle: { '@path': '/matrix/cycle' }, cycleEarned: { '@path': '/matrix/cycleEarned' }, totalEarned: { '@path': '/matrix/totalEarned' }, lastEvent: { '@path': '/matrix/lastEvent' }, onSimulateAction: { name: 'matrix_add_sale' }, onResetAction: { name: 'matrix_reset' } },
      { id: 'metricsRow', component: 'MetricRow', metrics: [
        { value: { '@path': '/matrix/cycleEarnedFmt' }, label: 'This Cycle', tone: 'emerald' },
        { value: { '@path': '/matrix/totalEarnedFmt' }, label: 'Cumulative', tone: 'gold' },
        { value: { '@path': '/matrix/fullCycleFmt' }, label: 'Per 6-Seat Cycle', tone: 'cyan' }
      ]}
    ];

    if (pageId === 'stu' || pageId === 'profile') {
      components.push({ id: 'syncRow', component: 'Row', gap: 'sm', children: ['bJumpMat', 'bEmailStu'] });
      components.push({ id: 'bJumpMat', component: 'Button', label: 'Scroll to Full Page Matrix ↓', variant: 'cyan', size: 'sm', action: { name: 'scroll_section', context: { selector: '#matrix-2x2' } } });
      components.push({ id: 'bEmailStu', component: 'Button', label: '✉ Ask Stu About 2×2', variant: 'glass', size: 'sm', href: 'mailto:' + STU_EMAIL + '?subject=EquityGen%202x2%20Question' });
    } else {
      components.push({ id: 'stuLinkRow', component: 'Row', gap: 'sm', children: ['bOpenStu', 'bEmailStu'] });
      components.push({ id: 'bOpenStu', component: 'Button', label: 'Open Stu’s 2×2 Page →', variant: 'cyan', size: 'sm', href: 'stu.html#matrix-2x2' });
      components.push({ id: 'bEmailStu', component: 'Button', label: '✉ Email Stu', variant: 'glass', size: 'sm', href: 'mailto:' + STU_EMAIL + '?subject=EquityGen%202x2%20Question' });
    }

    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: '2×2 + Auto-Recycle USDC Simulator'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: components
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: {
            matrix: {
              tierPrice: 100,
              seatsFilled: 0,
              cycle: 1,
              cycleEarned: 0,
              totalEarned: 0,
              cycleEarnedFmt: '$0.00',
              totalEarnedFmt: '$0.00',
              fullCycleFmt: '$250.00',
              lastEvent: 'Click "+ Simulate Next Sale" to step through Seats PC-1 to PC-6.'
            }
          }
        }
      })
    ];
  }

  function buildVidiBuzzLines() {
    var sid = uid('surf-buzz');
    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBuzz™ Autonomous Video Studio'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'amber', header: 'VidiBuzz™ Autonomous Video Studio', badge: '12 Clips/Wk', badgeTone: 'amber', children: ['vid', 'urlIn', 'pkgPick', 'metrics', 'statusTxt', 'btnRow'] },
            { id: 'vid', component: 'VideoPreviewCard', poster: 'assets/video/prong-2-poster.jpg', videoSrc: 'assets/video/prong-2.mp4', kicker: 'VidiBuzz™ Reel', title: '1 Shoot → 12 Weekly Clips + Vidi.NEWS™ Citations', caption: 'Tap the reel above to preview autonomous video production.' },
            { id: 'urlIn', component: 'TextField', label: 'Business Website URL (Web-Address-to-Video)', placeholder: 'https://yourbusiness.com', value: { '@path': '/studio/url' } },
            { id: 'pkgPick', component: 'ChoicePicker', label: 'Select Video Track', value: { '@path': '/studio/track' }, options: [
              { value: 'VidiBuzz™ $1,000 + $200/mo 30-Day Video Results Package', label: '$1k + $200/mo Launch' },
              { value: 'VidiModels™ Creator Smart Channel + VidiBuzz™ Studio', label: 'Creator Smart Channel' }
            ]},
            { id: 'metrics', component: 'MetricRow', metrics: [
              { value: '$1,000', label: 'Setup Package', tone: 'gold' },
              { value: '$200/mo', label: 'Ongoing Engine', tone: 'amber' },
              { value: '30 Days', label: 'Visible Results', tone: 'emerald' },
              { value: '1,000', label: 'Vector Segments', tone: 'cyan' }
            ]},
            { id: 'statusTxt', component: 'Text', variant: 'mono', tone: 'emerald', text: { '@path': '/studio/status' } },
            { id: 'btnRow', component: 'Row', gap: 'sm', children: ['bBuild', 'bMail'] },
            { id: 'bBuild', component: 'Button', label: 'Load Video Brief into Builder →', variant: 'gold', size: 'sm', action: { name: 'load_vidibuzz_brief' } },
            { id: 'bMail', component: 'Button', label: '✉ Book with Stu', variant: 'cyan', size: 'sm', action: { name: 'email_vidibuzz_brief' } }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: {
            studio: {
              url: 'https://vidibiz.com',
              track: 'VidiBuzz™ $1,000 + $200/mo 30-Day Video Results Package',
              status: 'Enter your website URL above to build a custom VidiBuzz™ launch brief.'
            }
          }
        }
      })
    ];
  }

  function buildVidiBioLines() {
    var sid = uid('surf-bio');
    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBio™ Triple Stack Explorer'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'cyan', header: 'VidiBio™ Personal Landing Page Triple Stack', badge: '10 Marks', badgeTone: 'cyan', children: ['vid', 'tabs', 'ctaRow'] },
            { id: 'vid', component: 'VideoPreviewCard', poster: 'assets/video/prong-1-poster.jpg', videoSrc: 'assets/video/prong-1.mp4', kicker: 'VidiBio™ Welcome Reel', title: 'Be Genuine. Tell YOUR Story!', caption: '10 animated Autopilot corner marks + personal media kit.' },
            { id: 'tabs', component: 'Tabs', activeTab: { '@path': '/bio/tab' }, tabs: [
              { id: 'p1', label: 'Career 10×', child: 'tP1' },
              { id: 'p2', label: 'Agent Army', child: 'tP2' },
              { id: 'p3', label: '$100 Sponsor', child: 'tP3' }
            ]},
            { id: 'tP1', component: 'Text', variant: 'body', text: 'Prong 1 (Career Velocity): Put your video bio on LinkedIn up to 10× faster with automated outreach tracking—bringing recruiters back to a domain you own.' },
            { id: 'tP2', component: 'Text', variant: 'body', text: 'Prong 2 (EquityGen Agent Army): Direct a bot fleet full-time or part-time with no coding background required. Neurodivergent & ADHD builders welcome.' },
            { id: 'tP3', component: 'Text', variant: 'body', text: '$100 Friend Sponsorship: Sponsor an out-of-work friend for $100 so they earn same-day income while job hunting, and you earn as their sponsor.' },
            { id: 'ctaRow', component: 'Row', gap: 'sm', children: ['bSite', 'bStu', 'bLoad'] },
            { id: 'bSite', component: 'Button', label: 'Visit vidibio.net ↗', variant: 'cyan', size: 'sm', href: 'https://vidibio.net' },
            { id: 'bStu', component: 'Button', label: 'Stu’s VidiBio™ →', variant: 'glass', size: 'sm', href: 'stu.html' },
            { id: 'bLoad', component: 'Button', label: 'Load Triple Stack Brief', variant: 'gold', size: 'sm', action: { name: 'load_vidibio_brief' } }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: { bio: { tab: 'p1' } }
        }
      })
    ];
  }

  function buildStuContactLines() {
    var sid = uid('surf-stu');
    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'Stu Feldman Executive Desk'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'gold', header: 'Stu Feldman · Managing Partner', badge: 'West Palm Beach', badgeTone: 'emerald', children: ['photos', 'roleTxt', 'statusTxt', 'btnRow'] },
            { id: 'photos', component: 'Row', gap: 'sm', children: ['imgHead', 'imgQr'] },
            { id: 'imgHead', component: 'Image', src: 'assets/img/stu/stu-headshot-clean.jpg', alt: 'Stu Feldman Managing Partner Portrait', aspect: '4 / 3' },
            { id: 'imgQr', component: 'Image', src: 'assets/img/stu/stu-digital-card.png', alt: 'Stu Feldman Digital QR Pass', aspect: '4 / 3' },
            { id: 'roleTxt', component: 'Text', variant: 'body', text: 'Co-Founder of VidiModels™ & Managing Partner of VidiBiz™ and EquityGen. Direct partner onboarding desk: ' + STU_EMAIL },
            { id: 'statusTxt', component: 'Text', variant: 'mono', tone: 'emerald', text: { '@path': '/contact/status' } },
            { id: 'btnRow', component: 'Row', gap: 'sm', children: ['bCopy', 'bMail', 'bProfile'] },
            { id: 'bCopy', component: 'Button', label: 'Copy Email', variant: 'glass', size: 'sm', action: { name: 'copy_stu_email' } },
            { id: 'bMail', component: 'Button', label: '✉ Email Stu Now', variant: 'gold', size: 'sm', href: 'mailto:' + STU_EMAIL + '?subject=VidiBiz%20Partner%20Inquiry' },
            { id: 'bProfile', component: 'Button', label: 'Open stu.html →', variant: 'cyan', size: 'sm', href: 'stu.html' }
          ]
        }
      }),
      JSON.stringify({
        updateDataModel: {
          surfaceId: sid,
          dataModel: { contact: { status: 'Verified Direct Desk · ' + STU_EMAIL } }
        }
      })
    ];
  }

  function detectIntentFromText(text) {
    var q = (text || '').trim().toLowerCase();
    if (!q) return { intent: 'welcome' };

    // Direct partner name/handle check
    var partners = getPartners();
    for (var i = 0; i < partners.length; i++) {
      var p = partners[i];
      if (q.indexOf(p.name.toLowerCase()) !== -1 || q.indexOf(p.handle.toLowerCase()) !== -1) {
        return { intent: 'partners', query: p.name, tab: 'all' };
      }
    }

    if (/(2x2|2×2|matrix|payout|usdc|cycle|recycle|equitygen|math|calc|seat)/.test(q)) {
      return { intent: 'matrix' };
    }
    if (/(partner|top 20|top20|roster|creator|speaker|builder|les brown|tony|mkbhd|fireship|worre|kiyosaki|maxwell)/.test(q)) {
      var tab = 'top20';
      if (/creator|streamer|youtube|tiktok/.test(q)) tab = 'creators';
      else if (/speaker|affiliate|coach/.test(q)) tab = 'speakers';
      else if (/builder|agent|stack builder/.test(q)) tab = 'builders';
      var cleanQ = /(partner|top 20|top20|roster|show|list|all)/.test(q) ? '' : text;
      return { intent: 'partners', query: cleanQ, tab: tab };
    }
    if (/(vidibuzz|video|clip|reel|news|url|shoot|production)/.test(q)) {
      return { intent: 'vidibuzz' };
    }
    if (/(vidibio|bio|linkedin|friend|sponsor|\$100|career|triple)/.test(q)) {
      return { intent: 'vidibio' };
    }
    if (/(stu|feldman|contact|email|card|qr|call|meet|phone)/.test(q)) {
      return { intent: 'stu' };
    }
    if (/(recommend|which|start|smart channel|vidimodels|package|launch|build|simplestack|vidiflow)/.test(q)) {
      return { intent: 'recommend' };
    }
    return { intent: 'fallback', raw: text };
  }

  function generateA2UIStream(intentObj, pageId) {
    var intent = typeof intentObj === 'string' ? intentObj : (intentObj && intentObj.intent) || 'welcome';
    if (intent === 'welcome') return buildWelcomeLines(pageId);
    if (intent === 'recommend') return buildRecommendLines(intentObj.role);
    if (intent === 'partners') return buildPartnerMatchLines(intentObj.query, intentObj.tab);
    if (intent === 'pitch') return buildPitchComposerLines(intentObj.partnerId);
    if (intent === 'matrix') return buildMatrix2x2Lines(pageId);
    if (intent === 'vidibuzz') return buildVidiBuzzLines();
    if (intent === 'vidibio') return buildVidiBioLines();
    if (intent === 'stu') return buildStuContactLines();

    // Fallback: concise summary + interactive launcher surface (never a dead-end wall of text)
    var sid = uid('surf-help');
    return [
      JSON.stringify({
        createSurface: {
          surfaceId: sid,
          root: 'root',
          catalogId: 'https://vidiflow.net/a2ui/catalog/v1/catalog.json',
          title: 'VidiBiz™ A2UI Explorer'
        }
      }),
      JSON.stringify({
        updateComponents: {
          surfaceId: sid,
          components: [
            { id: 'root', component: 'Card', tone: 'default', header: 'VidiBiz™ Live Modules', badge: 'Pick Surface', badgeTone: 'cyan', children: ['msg', 'btns'] },
            { id: 'msg', component: 'Text', variant: 'body', text: 'I generated interactive A2UI surfaces for "' + String((intentObj && intentObj.raw) || 'your question').slice(0, 60) + '". Choose the module you want to run live:' },
            { id: 'btns', component: 'Row', gap: 'sm', children: ['b1', 'b2', 'b3', 'b4', 'b5'] },
            { id: 'b1', component: 'Button', label: 'Stack Recommender', variant: 'gold', size: 'sm', action: { name: 'open_intent', context: { intent: 'recommend' } } },
            { id: 'b2', component: 'Button', label: 'Top 20 Partners', variant: 'cyan', size: 'sm', action: { name: 'open_intent', context: { intent: 'partners' } } },
            { id: 'b3', component: 'Button', label: '2×2 USDC Simulator', variant: 'emerald', size: 'sm', action: { name: 'open_intent', context: { intent: 'matrix' } } },
            { id: 'b4', component: 'Button', label: 'VidiBuzz™ Video', variant: 'glass', size: 'sm', action: { name: 'open_intent', context: { intent: 'vidibuzz' } } },
            { id: 'b5', component: 'Button', label: 'Contact Stu', variant: 'glass', size: 'sm', action: { name: 'open_intent', context: { intent: 'stu' } } }
          ]
        }
      })
    ];
  }

  // ==========================================================================
  // CROSS-PAGE HANDOFF & HOST BRIDGE
  // ==========================================================================
  function applySimulatorOrHandoff(payload) {
    if (typeof window === 'undefined') return;
    var hasSimulator = !!document.getElementById('launch-simulator');
    if (hasSimulator && window.VidiBizHost && typeof window.VidiBizHost.fillSimulator === 'function') {
      window.VidiBizHost.fillSimulator(payload);
      return true;
    }
    try {
      sessionStorage.setItem(PENDING_KEY, JSON.stringify({ type: 'fillSimulator', payload: payload }));
      window.location.href = 'index.html#launch-simulator';
    } catch (_) {}
    return false;
  }

  function applyFilterOrHandoff(payload) {
    if (typeof window === 'undefined') return;
    var hasGrid = !!document.getElementById('partnersGrid');
    if (hasGrid && window.VidiBizHost && typeof window.VidiBizHost.filterPartners === 'function') {
      window.VidiBizHost.filterPartners(payload);
      return true;
    }
    try {
      sessionStorage.setItem(PENDING_KEY, JSON.stringify({ type: 'filterPartners', payload: payload }));
      window.location.href = 'index.html#top-20-partners';
    } catch (_) {}
    return false;
  }

  function openMailto(subject, body) {
    if (typeof window === 'undefined') return;
    var url = 'mailto:' + STU_EMAIL + '?cc=' + VIDIBUZZ_CC + '&subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = url;
  }

  function copyText(text, onDone) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone(true);
      }).catch(function () {
        if (onDone) onDone(false);
      });
    } else if (onDone) {
      onDone(false);
    }
  }

  // ==========================================================================
  // WIDGET CONTROLLER
  // ==========================================================================
  function VidiBizA2UIController() {
    this.pageId = detectPageId();
    this.store = new A2UI.A2UISurfaceStore();
    this.messages = [];
    this.isOpen = false;
    this.isExpanded = false;
    this.els = {};
  }

  VidiBizA2UIController.prototype.init = function () {
    this._mountShell();
    this._loadSession();
    this._bindGlobalTriggers();
    this._consumePendingHandoff();

    if (!this.messages.length) {
      this.spawnSurface({ intent: 'welcome' }, null, { delayMs: 20 });
    } else {
      this._renderAllMessages();
    }

    if (this.isOpen) {
      this.open({ silent: true });
    }
  };

  VidiBizA2UIController.prototype._mountShell = function () {
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'vidibizA2uiFab';
    fab.className = 'vb-a2ui-fab';
    fab.setAttribute('aria-label', 'Open VidiBiz A2UI Interactive Assistant');
    fab.setAttribute('aria-expanded', 'false');

    var fabDot = document.createElement('span');
    fabDot.className = 'vb-a2ui-fab__dot';
    var fabTxt = document.createElement('span');
    fabTxt.className = 'vb-a2ui-fab__label';
    fabTxt.textContent = 'A2UI Concierge';
    var fabKbd = document.createElement('span');
    fabKbd.className = 'vb-a2ui-fab__kbd';
    fabKbd.textContent = '⌘K';
    fab.appendChild(fabDot);
    fab.appendChild(fabTxt);
    fab.appendChild(fabKbd);

    var backdrop = document.createElement('div');
    backdrop.id = 'vidibizA2uiBackdrop';
    backdrop.className = 'vb-a2ui-backdrop';

    var drawer = document.createElement('aside');
    drawer.id = 'vidibizA2uiDrawer';
    drawer.className = 'vb-a2ui-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'VidiBiz A2UI Interactive Concierge');
    drawer.setAttribute('aria-hidden', 'true');

    // Header
    var header = document.createElement('div');
    header.className = 'vb-a2ui-header';

    var titleWrap = document.createElement('div');
    titleWrap.className = 'vb-a2ui-title-wrap';
    var badge = document.createElement('span');
    badge.className = 'vb-a2ui-live';
    badge.textContent = '● A2UI v1.0';
    var title = document.createElement('div');
    title.className = 'vb-a2ui-title';
    title.textContent = 'VidiBiz™ Interactive Agent';
    var sub = document.createElement('div');
    sub.className = 'vb-a2ui-sub';
    sub.textContent = 'Page: ' + (this.pageId === 'home' ? 'index.html (Main)' : (this.pageId === 'spec' ? 'a2ui-spec.html (Spec)' : (this.pageId + '.html (Stu Hub)')));
    titleWrap.appendChild(badge);
    titleWrap.appendChild(title);
    titleWrap.appendChild(sub);

    var hBtns = document.createElement('div');
    hBtns.className = 'vb-a2ui-hbtns';

    var specLink = document.createElement('a');
    specLink.className = 'vb-a2ui-icon-btn';
    specLink.href = 'a2ui-spec.html';
    specLink.title = '3-Device A2UI Spec Workbench (React, Jetpack Compose, SwiftUI)';
    specLink.textContent = '⊞';

    var expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = 'vb-a2ui-icon-btn';
    expandBtn.title = 'Expand / Compact Drawer';
    expandBtn.textContent = '⤢';

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'vb-a2ui-icon-btn';
    resetBtn.title = 'Reset Conversation';
    resetBtn.textContent = '↺';

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'vb-a2ui-icon-btn';
    closeBtn.title = 'Close (Esc)';
    closeBtn.textContent = '✕';

    hBtns.appendChild(specLink);
    hBtns.appendChild(expandBtn);
    hBtns.appendChild(resetBtn);
    hBtns.appendChild(closeBtn);
    header.appendChild(titleWrap);
    header.appendChild(hBtns);

    // Quick-Intent Pills Bar
    var quickBar = document.createElement('div');
    quickBar.className = 'vb-a2ui-quickbar';
    var quickItems = [
      { label: '✦ Recommend Stack', intent: 'recommend' },
      { label: '★ Top 20 Partners', intent: 'partners' },
      { label: '◈ 2×2 USDC Math', intent: 'matrix' },
      { label: '▶ VidiBuzz™ Studio', intent: 'vidibuzz' },
      { label: '● VidiBio™ + $100', intent: 'vidibio' },
      { label: '✉ Stu Feldman', intent: 'stu' }
    ];
    var self = this;
    quickItems.forEach(function (qi) {
      var pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'vb-a2ui-qpill';
      pill.textContent = qi.label;
      pill.addEventListener('click', function () {
        self.sendQuery(qi.label.replace(/^[^\w]+/, '').trim(), { intent: qi.intent });
      });
      quickBar.appendChild(pill);
    });

    // Thread
    var thread = document.createElement('div');
    thread.className = 'vb-a2ui-thread';
    thread.setAttribute('aria-live', 'polite');

    // Composer
    var form = document.createElement('form');
    form.className = 'vb-a2ui-composer';
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'vb-a2ui-input';
    input.placeholder = 'Ask about Smart Channels, Les Brown, 2×2 payouts, VidiBuzz™...';
    input.setAttribute('aria-label', 'Message VidiBiz A2UI Assistant');

    var sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.className = 'vb-a2ui-send';
    sendBtn.textContent = 'Send →';

    form.appendChild(input);
    form.appendChild(sendBtn);

    drawer.appendChild(header);
    drawer.appendChild(quickBar);
    drawer.appendChild(thread);
    drawer.appendChild(form);

    document.body.appendChild(fab);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    fab.addEventListener('click', function () { self.toggle(); });
    backdrop.addEventListener('click', function () { self.close(); });
    closeBtn.addEventListener('click', function () { self.close(); });
    expandBtn.addEventListener('click', function () { self.toggleExpand(); });
    resetBtn.addEventListener('click', function () { self.resetSession(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var txt = (input.value || '').trim();
      if (!txt) return;
      input.value = '';
      self.sendQuery(txt);
    });

    this.els = {
      fab: fab,
      backdrop: backdrop,
      drawer: drawer,
      thread: thread,
      input: input,
      expandBtn: expandBtn
    };
  };

  VidiBizA2UIController.prototype._bindGlobalTriggers = function () {
    var self = this;
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-a2ui]');
      if (!trigger) return;
      e.preventDefault();
      var intent = trigger.getAttribute('data-a2ui-intent');
      self.open();
      if (intent) {
        self.spawnSurface({ intent: intent }, null, { delayMs: 25 });
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        self.toggle();
      } else if (e.key === 'Escape' && self.isOpen) {
        self.close();
      }
    });
  };

  VidiBizA2UIController.prototype._consumePendingHandoff = function () {
    try {
      var raw = sessionStorage.getItem(PENDING_KEY);
      if (!raw) return;
      sessionStorage.removeItem(PENDING_KEY);
      var job = JSON.parse(raw);
      if (!job || !job.type) return;
      if (job.type === 'fillSimulator' && window.VidiBizHost && window.VidiBizHost.fillSimulator) {
        window.VidiBizHost.fillSimulator(job.payload);
      } else if (job.type === 'filterPartners' && window.VidiBizHost && window.VidiBizHost.filterPartners) {
        window.VidiBizHost.filterPartners(job.payload);
      }
    } catch (_) {}
  };

  VidiBizA2UIController.prototype.open = function (opts) {
    this.isOpen = true;
    this.els.drawer.classList.add('is-open');
    this.els.drawer.setAttribute('aria-hidden', 'false');
    this.els.backdrop.classList.add('is-open');
    this.els.fab.setAttribute('aria-expanded', 'true');
    if (this.isExpanded) this.els.drawer.classList.add('is-expanded');
    this._saveSession();
    if (!(opts && opts.silent) && this.els.input) {
      setTimeout(function () {
        try { this.els.input.focus(); } catch (_) {}
      }.bind(this), 120);
    }
  };

  VidiBizA2UIController.prototype.close = function () {
    this.isOpen = false;
    this.els.drawer.classList.remove('is-open');
    this.els.drawer.setAttribute('aria-hidden', 'true');
    this.els.backdrop.classList.remove('is-open');
    this.els.fab.setAttribute('aria-expanded', 'false');
    this._saveSession();
  };

  VidiBizA2UIController.prototype.toggle = function () {
    if (this.isOpen) this.close();
    else this.open();
  };

  VidiBizA2UIController.prototype.toggleExpand = function () {
    this.isExpanded = !this.isExpanded;
    this.els.drawer.classList.toggle('is-expanded', this.isExpanded);
    this._saveSession();
  };

  VidiBizA2UIController.prototype.resetSession = function () {
    this.messages = [];
    this.store = new A2UI.A2UISurfaceStore();
    while (this.els.thread.firstChild) this.els.thread.removeChild(this.els.thread.firstChild);
    try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
    this.spawnSurface({ intent: 'welcome' }, null, { delayMs: 20 });
  };

  VidiBizA2UIController.prototype.sendQuery = function (text, forcedIntent) {
    var userMsg = { id: uid('u'), role: 'user', text: text };
    this.messages.push(userMsg);
    this._appendMessageEl(userMsg);

    var intentObj = forcedIntent || detectIntentFromText(text);
    this._requestA2UI(text, intentObj);
  };

  VidiBizA2UIController.prototype._requestA2UI = function (queryText, intentObj) {
    var self = this;
    var endpoint = typeof window !== 'undefined' ? window.VIDIBIZ_A2UI_ENDPOINT : null;
    if (endpoint) {
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          intent: intentObj,
          pageId: this.pageId
        })
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      }).then(function (ndjson) {
        var lines = ndjson.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
        if (!lines.length) throw new Error('Empty stream');
        self._ingestAndMountLines(lines, { delayMs: 25 });
      }).catch(function () {
        self.spawnSurface(intentObj, null, { delayMs: 25 });
      });
      return;
    }
    this.spawnSurface(intentObj, null, { delayMs: 25 });
  };

  VidiBizA2UIController.prototype.spawnSurface = function (intentObj, _unused, streamOpts) {
    var lines = generateA2UIStream(intentObj, this.pageId);
    this._ingestAndMountLines(lines, streamOpts || { delayMs: 25 });
  };

  VidiBizA2UIController.prototype._ingestAndMountLines = function (lines, streamOpts) {
    if (!lines || !lines.length) return;
    var first = JSON.parse(lines[0]);
    var sid = (first.createSurface && first.createSurface.surfaceId) || uid('surf');

    var msgEntry = { id: uid('a'), role: 'assistant', surfaceId: sid };
    this.messages.push(msgEntry);
    var surfaceWrap = this._appendMessageEl(msgEntry);

    var self = this;
    var mounted = false;
    this.store.streamLines(lines, {
      delayMs: streamOpts.delayMs,
      onMessage: function () {
        if (!mounted && self.store.surfaces[sid] && surfaceWrap) {
          mounted = true;
          self._mountSurfaceIntoBubble(sid, surfaceWrap);
        }
        self._scrollToBottom();
      },
      onComplete: function () {
        self._saveSession();
        self._scrollToBottom();
      }
    });
  };

  VidiBizA2UIController.prototype._renderAllMessages = function () {
    while (this.els.thread.firstChild) this.els.thread.removeChild(this.els.thread.firstChild);
    var self = this;
    this.messages.forEach(function (m) {
      var mountTarget = self._appendMessageEl(m);
      if (m.role === 'assistant' && m.surfaceId && self.store.surfaces[m.surfaceId] && mountTarget) {
        self._mountSurfaceIntoBubble(m.surfaceId, mountTarget);
      }
    });
    this._scrollToBottom();
  };

  VidiBizA2UIController.prototype._appendMessageEl = function (msg) {
    var row = document.createElement('div');
    row.className = 'vb-a2ui-msg vb-a2ui-msg--' + msg.role;

    if (msg.role === 'user') {
      var bubble = document.createElement('div');
      bubble.className = 'vb-a2ui-user-bubble';
      bubble.textContent = msg.text || '';
      row.appendChild(bubble);
      this.els.thread.appendChild(row);
      this._scrollToBottom();
      return null;
    }

    var surfaceBox = document.createElement('div');
    surfaceBox.className = 'vb-a2ui-surface-host';
    row.appendChild(surfaceBox);

    var inspectorWrap = document.createElement('div');
    inspectorWrap.className = 'vb-a2ui-inspector';

    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'vb-a2ui-inspector__toggle';
    toggleBtn.textContent = '{ } A2UI JSONL';

    var pre = document.createElement('pre');
    pre.className = 'vb-a2ui-inspector__code';
    pre.hidden = true;

    toggleBtn.addEventListener('click', function () {
      pre.hidden = !pre.hidden;
      toggleBtn.classList.toggle('is-open', !pre.hidden);
    });

    inspectorWrap.appendChild(toggleBtn);
    inspectorWrap.appendChild(pre);
    row.appendChild(inspectorWrap);

    this.els.thread.appendChild(row);
    this._scrollToBottom();

    return { surfaceBox: surfaceBox, toggleBtn: toggleBtn, pre: pre };
  };

  VidiBizA2UIController.prototype._mountSurfaceIntoBubble = function (surfaceId, targets) {
    var self = this;
    this.store.mountSurface(surfaceId, targets.surfaceBox, {
      onUserAction: function (payload) {
        self._handleUserAction(payload);
      }
    });

    var mount = this.store.mounts[surfaceId];
    if (mount) {
      var renderLog = function (logs) {
        var count = Array.isArray(logs) ? logs.length : 0;
        targets.toggleBtn.textContent = '{ } A2UI JSONL · ' + count + ' msgs';
        targets.pre.textContent = (logs || []).map(function (entry) {
          return JSON.stringify(entry);
        }).join('\n');
      };
      mount.logListeners.push(renderLog);
      var s = this.store.surfaces[surfaceId];
      if (s) renderLog(s.logs);
    }
  };

  VidiBizA2UIController.prototype._handleUserAction = function (payload) {
    var ua = payload && payload.userAction;
    if (!ua) return;
    var sid = ua.surfaceId;
    var name = ua.name;
    var ctx = ua.context || {};
    var dm = ua.dataModelSnapshot || {};

    if (name === 'open_intent') {
      this.spawnSurface({ intent: ctx.intent || 'welcome' }, null, { delayMs: 25 });
      return;
    }

    if (name === 'open_intent_from_picker') {
      var topic = (dm.launcher && dm.launcher.topic) || ctx.selected || 'recommend';
      this.spawnSurface({ intent: topic }, null, { delayMs: 25 });
      return;
    }

    if (name === 'scroll_section') {
      var sel = ctx.selector;
      var target = sel ? document.querySelector(sel) : null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.innerWidth < 900) this.close();
      }
      return;
    }

    if (name === 'recalc_recommend') {
      var wiz = dm.wizard || {};
      var rec = recommendStackForRole(wiz.role || 'creator', wiz.audienceK || 25);
      this.store.ingestMessage({
        updateDataModel: {
          surfaceId: sid,
          path: '/result',
          value: rec
        }
      });
      this._saveSession();
      return;
    }

    if (name === 'load_recommended_into_builder') {
      var w = dm.wizard || {};
      var r = dm.result || recommendStackForRole(w.role, w.audienceK);
      applySimulatorOrHandoff({
        lane: r.lane,
        message: 'A2UI Stack Brief (' + r.title + ' · ' + (w.audienceK || 25) + 'K Reach): ' + r.why + ' Target Track: ' + r.cadence + '.'
      });
      return;
    }

    if (name === 'email_recommended_brief') {
      var w2 = dm.wizard || {};
      var r2 = dm.result || recommendStackForRole(w2.role, w2.audienceK);
      openMailto(
        'VidiBiz™ Stack Brief: ' + r2.title,
        'Hi Stu,\n\nI generated this VidiBiz™ brief via the live A2UI Concierge:\n• Stack: ' + r2.lane + '\n• Reach: ' + (w2.audienceK || 25) + 'K\n• Projected Base: ' + r2.estMembers + '\n\nLet’s connect!'
      );
      return;
    }

    if (name === 'filter_partners_surface') {
      var flt = dm.filter || {};
      this.spawnSurface({ intent: 'partners', query: flt.query || '', tab: flt.tab || 'top20' }, null, { delayMs: 20 });
      return;
    }

    if (name === 'sync_partner_grid') {
      var f = dm.filter || {};
      applyFilterOrHandoff({ tab: f.tab || 'top20', query: f.query || '' });
      return;
    }

    if (name === 'open_pitch_composer') {
      this.spawnSurface({ intent: 'pitch', partnerId: ctx.partnerId }, null, { delayMs: 25 });
      return;
    }

    if (name === 'load_partner_to_builder') {
      if (document.getElementById('launch-simulator') && window.VidiBizHost && window.VidiBizHost.selectPartner) {
        window.VidiBizHost.selectPartner(ctx.partnerId);
      } else {
        var all = getPartners();
        var found = null;
        for (var i = 0; i < all.length; i++) {
          if (all[i].id === ctx.partnerId) { found = all[i]; break; }
        }
        if (found) {
          applySimulatorOrHandoff({
            name: found.name,
            handle: found.handle,
            message: 'Partner Target: ' + found.name + ' (' + found.handle + ' · ' + found.reach + '). ' + found.pitch
          });
        }
      }
      return;
    }

    if (name === 'sync_pitch_to_builder') {
      var p = dm.pitch || {};
      applySimulatorOrHandoff({
        name: p.name,
        handle: p.handle,
        lane: p.lane,
        message: p.message
      });
      this.store.ingestMessage({
        updateDataModel: { surfaceId: sid, path: '/pitch/status', value: '✓ Synced to VidiBiz™ Channel Builder!' }
      });
      return;
    }

    if (name === 'copy_pitch_brief') {
      var p2 = dm.pitch || {};
      var txt = 'VidiBiz™ Partner Brief — ' + (p2.name || '') + ' (' + (p2.handle || '') + ')\nStack: ' + (p2.lane || '') + '\n' + (p2.message || '') + '\nManaged by Stu Feldman (' + STU_EMAIL + ') · https://vidibiz.com';
      var self = this;
      copyText(txt, function (ok) {
        self.store.ingestMessage({
          updateDataModel: { surfaceId: sid, path: '/pitch/status', value: ok ? '✓ Partner brief copied to clipboard!' : 'Brief ready — use Email Stu or Sync to Builder.' }
        });
      });
      return;
    }

    if (name === 'email_pitch_brief') {
      var p3 = dm.pitch || {};
      openMailto(
        'VidiBiz™ Partner Launch Brief: ' + (p3.name || 'Partner'),
        'Hi Stu,\n\nPartner Brief from VidiBiz™ A2UI:\n• Name: ' + (p3.name || '') + '\n• Handle: ' + (p3.handle || '') + '\n• Stack: ' + (p3.lane || '') + '\n• Brief: ' + (p3.message || '') + '\n\nSent via https://vidibiz.com'
      );
      return;
    }

    if (name === 'matrix_tier_change') {
      var m0 = dm.matrix || {};
      var tier0 = Number(m0.tierPrice) || 100;
      this.store.ingestMessage({
        updateDataModel: {
          surfaceId: sid,
          path: '/matrix/fullCycleFmt',
          value: '$' + (tier0 * 2.5).toFixed(2)
        }
      });
      this._saveSession();
      return;
    }

    if (name === 'matrix_add_sale') {
      var m = dm.matrix || {};
      var tier = Number(m.tierPrice) || 100;
      var seat = Number(m.seatsFilled) || 0;
      var cycle = Number(m.cycle) || 1;
      var cycleEarned = Number(m.cycleEarned) || 0;
      var totalEarned = Number(m.totalEarned) || 0;

      if (seat >= 6) {
        seat = 0;
        cycleEarned = 0;
        cycle += 1;
      }
      seat += 1;
      var payout = seat <= 2 ? tier * 0.25 : tier * 0.50;
      cycleEarned += payout;
      totalEarned += payout;
      var msg = 'Cycle #' + cycle + ' · PC-' + seat + ' (' + (seat <= 2 ? 'L1 @ 25%' : 'L2 @ 50%') + ') → +$' + payout.toFixed(2) + ' USDC';
      if (seat === 6) {
        msg += ' ★ Seat 6 complete ($' + (tier * 2.5).toFixed(2) + ' cycle) — auto-recycles next sale!';
      }

      this.store.ingestMessage({
        updateDataModel: {
          surfaceId: sid,
          path: '/matrix',
          value: {
            tierPrice: tier,
            seatsFilled: seat,
            cycle: cycle,
            cycleEarned: cycleEarned,
            totalEarned: totalEarned,
            cycleEarnedFmt: '$' + cycleEarned.toFixed(2),
            totalEarnedFmt: '$' + totalEarned.toFixed(2),
            fullCycleFmt: '$' + (tier * 2.5).toFixed(2),
            lastEvent: msg
          }
        }
      });

      if (typeof window !== 'undefined' && window.VidiBizMatrixHost && typeof window.VidiBizMatrixHost.simulateSale === 'function' && tier === 100) {
        window.VidiBizMatrixHost.simulateSale();
      }
      this._saveSession();
      return;
    }

    if (name === 'matrix_reset') {
      var m2 = dm.matrix || {};
      var t2 = Number(m2.tierPrice) || 100;
      this.store.ingestMessage({
        updateDataModel: {
          surfaceId: sid,
          path: '/matrix',
          value: {
            tierPrice: t2,
            seatsFilled: 0,
            cycle: 1,
            cycleEarned: 0,
            totalEarned: 0,
            cycleEarnedFmt: '$0.00',
            totalEarnedFmt: '$0.00',
            fullCycleFmt: '$' + (t2 * 2.5).toFixed(2),
            lastEvent: 'Board reset to Cycle #1 (0 / 6 seats).'
          }
        }
      });
      if (typeof window !== 'undefined' && window.VidiBizMatrixHost && typeof window.VidiBizMatrixHost.reset === 'function') {
        window.VidiBizMatrixHost.reset();
      }
      this._saveSession();
      return;
    }

    if (name === 'load_vidibuzz_brief') {
      var st = dm.studio || {};
      applySimulatorOrHandoff({
        handle: st.url || 'https://vidibiz.com',
        lane: st.track || 'VidiBuzz™ $1,000 + $200/mo 30-Day Video Results Package',
        message: 'VidiBuzz™ Autonomous Studio Request for ' + (st.url || 'our business site') + ': 1 shoot → 12 weekly clips + 1,000-vector Smart Content + Vidi.NEWS™ citations.'
      });
      this.store.ingestMessage({
        updateDataModel: { surfaceId: sid, path: '/studio/status', value: '✓ Loaded VidiBuzz™ brief into Channel Builder!' }
      });
      return;
    }

    if (name === 'email_vidibuzz_brief') {
      var st2 = dm.studio || {};
      openMailto(
        'VidiBuzz™ Studio Launch Request',
        'Hi Stu,\n\nI want to launch a VidiBuzz™ video engine for:\n• URL: ' + (st2.url || 'N/A') + '\n• Track: ' + (st2.track || 'VidiBuzz™ Studio') + '\n\nSent via VidiBiz™ A2UI.'
      );
      return;
    }

    if (name === 'load_vidibio_brief') {
      applySimulatorOrHandoff({
        lane: 'VidiBio™ Triple Stack (LinkedIn 10× + $100 Friend Sponsor)',
        message: 'VidiBio™ Triple Stack onboarding request: Personal video bio page with animated Autopilot mark, 10× LinkedIn velocity, and $100 Friend Sponsorship lane.'
      });
      return;
    }

    if (name === 'copy_stu_email') {
      var self2 = this;
      copyText(STU_EMAIL, function (ok) {
        self2.store.ingestMessage({
          updateDataModel: {
            surfaceId: sid,
            path: '/contact/status',
            value: ok ? ('✓ Copied ' + STU_EMAIL + ' to clipboard!') : ('Direct Desk: ' + STU_EMAIL)
          }
        });
      });
    }
  };

  VidiBizA2UIController.prototype._scrollToBottom = function () {
    if (!this.els || !this.els.thread) return;
    this.els.thread.scrollTop = this.els.thread.scrollHeight;
  };

  VidiBizA2UIController.prototype._saveSession = function () {
    if (typeof sessionStorage === 'undefined') return;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        isOpen: this.isOpen,
        isExpanded: this.isExpanded,
        messages: this.messages.slice(-24),
        surfaces: this.store.exportSnapshot()
      }));
    } catch (_) {}
  };

  VidiBizA2UIController.prototype._loadSession = function () {
    if (typeof sessionStorage === 'undefined') return;
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;
      this.isOpen = !!parsed.isOpen;
      this.isExpanded = !!parsed.isExpanded;
      if (Array.isArray(parsed.messages)) this.messages = parsed.messages;
      if (parsed.surfaces) this.store.importSnapshot(parsed.surfaces);
    } catch (_) {}
  };

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    var instance = new VidiBizA2UIController();
    var boot = function () { instance.init(); };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
    return {
      instance: instance,
      detectIntentFromText: detectIntentFromText,
      generateA2UIStream: generateA2UIStream,
      recommendStackForRole: recommendStackForRole
    };
  }

  return {
    detectIntentFromText: detectIntentFromText,
    generateA2UIStream: generateA2UIStream,
    recommendStackForRole: recommendStackForRole
  };
}));
