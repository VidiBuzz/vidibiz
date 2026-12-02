(function () {
  'use strict';

  // ============================================================================
  // PARTNER DATABASE:
  // - top20: Flagship Top 20 Partner Targets for VidiBiz™ / VidiModels™ / Stu Feldman
  // - creators: VidiModels™ Video Creators & Live Streamers
  // - speakers: Veteran Motivational Speakers & Direct-Sales Legends
  // - builders: Autonomous Agent Stack & Workflow Builders
  // ============================================================================
  var PARTNERS = [
    // --- TOP 20 FLAGSHIP PARTNERS (Also tagged in their respective lanes) ---
    {
      id: 'les-brown',
      rank: 1,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Les Brown',
      handle: '@LesBrownSpeaks',
      avatar: 'assets/img/speakers/les-brown.jpg',
      reach: '4.8M+ Global Reach',
      score: 'VidiScore™ 9.9',
      tags: ['Smart Channel Anchor', '36M SMB Mission', 'Keynote Icon'],
      pitch: 'Flagship Smart Channel anchor reaching entrepreneurs worldwide with sovereign community ownership and turnkey SimpleStack™ business tools.',
      url: 'https://www.lesbrown.com'
    },
    {
      id: 'mkbhd',
      rank: 2,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Marques Brownlee',
      handle: '@mkbhd',
      avatar: 'assets/img/roster/mkbhd-avatar.jpg',
      reach: '19.5M+ Subscribers',
      score: 'VidiScore™ 9.9',
      tags: ['Consumer Tech', 'Cinema Craft', 'VidiModels™ Tier 1'],
      pitch: 'The gold standard in studio technology reviews—ideal flagship partner for creator-owned Smart Channel hardware communities and VidiBuzz™ production.',
      url: 'https://www.youtube.com/@mkbhd'
    },
    {
      id: 'tony-robbins',
      rank: 3,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Tony Robbins',
      handle: '@TonyRobbins',
      avatar: 'assets/img/speakers/tony-robbins.jpg',
      reach: '25M+ Business Network',
      score: 'VidiScore™ 9.9',
      tags: ['Global Summits', 'Business Mastery', 'Smart Channel'],
      pitch: 'Global business and peak-performance leader whose digital summit attendees need immediate, turnkey VidiBiz™ and SimpleStack™ execution systems.',
      url: 'https://www.tonyrobbins.com'
    },
    {
      id: 'lex-fridman',
      rank: 4,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Lex Fridman',
      handle: '@lexfridman',
      avatar: 'assets/img/roster/lex-fridman-avatar.jpg',
      reach: '4.4M+ Subscribers',
      score: 'VidiScore™ 9.8',
      tags: ['Long-Form Podcast', 'Frontier Tech', 'VidiBio™ Authority'],
      pitch: 'Premier long-form interviewer connecting founders, scientists, and builders—primed for an independent VidiBio™ research & member hub.',
      url: 'https://www.youtube.com/@lexfridman'
    },
    {
      id: 'john-maxwell',
      rank: 5,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'John C. Maxwell',
      handle: '@MaxwellLeadership',
      avatar: 'assets/img/speakers/john-maxwell.jpg',
      reach: '6M+ Executive Coaches',
      score: 'VidiScore™ 9.8',
      tags: ['Executive Leadership', 'Team Duplication', 'VidiFlow™'],
      pitch: 'Worldwide leadership coaching organization ready to equip thousands of certified coaches with personal VidiBio™ pages and VidiFlow™ live dashboards.',
      url: 'https://www.maxwellleadership.com'
    },
    {
      id: 'eric-worre',
      rank: 6,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Affiliate Legend',
      name: 'Eric Worre',
      handle: '@NetworkMarketingPro',
      avatar: 'assets/img/speakers/eric-worre.jpg',
      reach: '2.2M+ Direct Sellers',
      score: 'VidiScore™ 9.8',
      tags: ['Go Pro Experience', 'Affiliate Networks', 'EquityGen 2×2'],
      pitch: 'The #1 voice in professional network marketing—stu’s prime partner to introduce VidiFlow™ living back offices and strict 2-level EquityGen channels.',
      url: 'https://www.networkmarketingpro.com'
    },
    {
      id: 'robert-kiyosaki',
      rank: 7,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Robert Kiyosaki',
      handle: '@TheRealKiyosaki',
      avatar: 'assets/img/speakers/robert-kiyosaki.jpg',
      reach: '12M+ Cashflow Audience',
      score: 'VidiScore™ 9.8',
      tags: ['Rich Dad Network', 'Cash Flow', 'Crypto Payouts'],
      pitch: 'Global champion of small-business cash flow, direct sales, and hard-asset sovereignty—aligned with instant by-the-second blockchain settlement.',
      url: 'https://www.richdad.com'
    },
    {
      id: 'matt-vidpro',
      rank: 8,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'MattVidPro',
      handle: '@MattVidPro',
      avatar: 'assets/img/roster/matt-vidpro-avatar.jpg',
      reach: '240K+ Gen-Video Builders',
      score: 'VidiScore™ 9.9',
      tags: ['Generative Video', 'VidiBuzz™ Studio', 'Rank #1 Velocity'],
      pitch: 'Hands-on authority benchmarking generative video and media pipelines—perfect co-pilot for VidiBuzz™ autonomous video production launches.',
      url: 'https://www.youtube.com/@MattVidPro'
    },
    {
      id: 'fireship',
      rank: 9,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Fireship',
      handle: '@Fireship',
      avatar: 'assets/img/roster/fireship-avatar.jpg',
      reach: '3.5M+ Developers',
      score: 'VidiScore™ 9.9',
      tags: ['100-Sec Explainers', 'Builder Velocity', 'Smart Channel'],
      pitch: 'High-signal technical explainers with 99.5% engagement velocity—ideal showcase for VidiBuzz™ rapid-cut video automation and developer channels.',
      url: 'https://www.youtube.com/@Fireship'
    },
    {
      id: 'peter-mckinnon',
      rank: 10,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Peter McKinnon',
      handle: '@PeterMcKinnon',
      avatar: 'assets/img/roster/peter-mckinnon-avatar.jpg',
      reach: '5.9M+ Visual Creators',
      score: 'VidiScore™ 9.7',
      tags: ['Cinematography', 'Creator Gear', 'VidiModels™ Roster'],
      pitch: 'Master visual storyteller inspiring millions of filmmakers and photographers to own their private portfolio, media kit, and Smart Channel.',
      url: 'https://www.youtube.com/@PeterMcKinnon'
    },
    {
      id: 'lisa-nichols',
      rank: 11,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Lisa Nichols',
      handle: '@MotivatingTheMasses',
      avatar: 'assets/img/speakers/lisa-nichols.jpg',
      reach: '3.6M+ Entrepreneurs',
      score: 'VidiScore™ 9.7',
      tags: ['Tell Your Story', 'VidiBio™ Coaching', 'Bootcamps'],
      pitch: 'World-renowned communication coach teaching founders to tell their genuine story—a natural fit for VidiBio™ ("Be Genuine. Tell YOUR story!").',
      url: 'https://www.lisanichols.com'
    },
    {
      id: 'darren-hardy',
      rank: 12,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Darren Hardy',
      handle: '@DarrenHardy',
      avatar: 'assets/img/speakers/darren-hardy.jpg',
      reach: '1.8M+ SMB Leaders',
      score: 'VidiScore™ 9.7',
      tags: ['DarrenDaily', 'Executive Discipline', 'SimpleStack™'],
      pitch: 'Former SUCCESS publisher delivering daily business mentorship to ratusan of thousands of high-performing owners and solopreneurs.',
      url: 'https://darrenhardy.com'
    },
    {
      id: 'corridor-crew',
      rank: 13,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Corridor Crew',
      handle: '@CorridorCrew',
      avatar: 'assets/img/roster/corridor-crew-avatar.jpg',
      reach: '6.2M+ Subscribers',
      score: 'VidiScore™ 9.7',
      tags: ['Independent Studio', 'Neural VFX', 'Owned Platform'],
      pitch: 'Pioneered independent studio memberships alongside YouTube—proving the exact creator-owned Smart Channel model VidiModels™ scales.',
      url: 'https://www.youtube.com/@CorridorCrew'
    },
    {
      id: 'two-minute-papers',
      rank: 14,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Two Minute Papers',
      handle: '@TwoMinutePapers',
      avatar: 'assets/img/roster/two-minute-papers-avatar.jpg',
      reach: '1.65M+ Subscribers',
      score: 'VidiScore™ 9.8',
      tags: ['Research Synthesis', 'Cited Authority', 'Vidi.NEWS™'],
      pitch: 'Turns complex research breakthroughs into visual stories—aligned with Vidi.NEWS™ cited authority and VidiBuzz™ visual explainers.',
      url: 'https://www.youtube.com/@TwoMinutePapers'
    },
    {
      id: 'greg-isenberg',
      rank: 15,
      top20: true,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Greg Isenberg',
      handle: '@gregisenberg',
      avatar: 'assets/img/experts/greg-isenberg.jpg',
      reach: '950K+ Founders',
      score: 'VidiScore™ 9.7',
      tags: ['Community Business', 'Micro-SaaS', 'Agent Armies'],
      pitch: 'Architect of community-first internet businesses and autonomous growth workflows for solopreneurs and small teams.',
      url: 'https://www.youtube.com/@gregisenberg'
    },
    {
      id: 'liam-ottley',
      rank: 16,
      top20: true,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Liam Ottley',
      handle: '@LiamOttley',
      avatar: 'assets/img/experts/liam-ottley.jpg',
      reach: '520K+ Agency Owners',
      score: 'VidiScore™ 9.6',
      tags: ['Automation Agencies', 'Client Delivery', 'VidiBiz™ Partner'],
      pitch: 'Pioneered the autonomous agency model—training thousands of operators who can deploy SimpleStack™ and VidiBiz™ packages to local businesses.',
      url: 'https://www.youtube.com/@LiamOttley'
    },
    {
      id: 'networkchuck',
      rank: 17,
      top20: true,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'NetworkChuck',
      handle: '@NetworkChuck',
      avatar: 'assets/img/roster/networkchuck-avatar.jpg',
      reach: '4.1M+ Builders',
      score: 'VidiScore™ 9.7',
      tags: ['Sovereign Cloud', 'Private Labs', 'Career Prong 1'],
      pitch: 'High-energy technical educator helping career switchers and builders launch self-hosted infrastructure and land high-paying tech roles.',
      url: 'https://www.youtube.com/@NetworkChuck'
    },
    {
      id: 'eric-thomas',
      rank: 18,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Dr. Eric Thomas (ET)',
      handle: '@etinspires',
      avatar: 'assets/img/speakers/eric-thomas.jpg',
      reach: '5.5M+ Community',
      score: 'VidiScore™ 9.7',
      tags: ['Hip Hop Preacher', 'Youth & Hustle', 'EquityGen Sponsorship'],
      pitch: 'Electrifying speaker across Fortune 500s and sports franchises—championing the $100 friend-sponsorship and side-hustle ownership model.',
      url: 'https://www.etinspiration.com'
    },
    {
      id: 'tom-schreiter',
      rank: 19,
      top20: true,
      lane: 'speakers',
      laneLabel: 'Affiliate Legend',
      name: 'Tom "Big Al" Schreiter',
      handle: '@BigAlBooks',
      avatar: 'assets/img/speakers/tom-schreiter.jpg',
      reach: '1.1M+ Networkers',
      score: 'VidiScore™ 9.6',
      tags: ['Networker Zone', '5-Minute Setup', 'Duplication'],
      pitch: 'Direct-sales legend since the 1970s whose simple, repeatable training pairs seamlessly with SimpleStack™’s 5-minute interactive onboarding.',
      url: 'https://bigalbooks.com'
    },
    {
      id: 'cole-medin',
      rank: 20,
      top20: true,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Cole Medin',
      handle: '@ColeMedin',
      avatar: 'assets/img/experts/cole-medin.jpg',
      reach: '260K+ Agent Builders',
      score: 'VidiScore™ 9.6',
      tags: ['Agentic Systems', 'Open-Source Repos', 'Director Training'],
      pitch: 'Hands-on builder turning complex multi-agent orchestration into approachable templates anyone can supervise.',
      url: 'https://www.youtube.com/@ColeMedin'
    },

    // --- ADDITIONAL SPEAKERS & AFFILIATE LEGENDS (Completing all 12) ---
    {
      id: 'jack-canfield',
      rank: 21,
      top20: false,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Jack Canfield',
      handle: '@JackCanfield',
      avatar: 'assets/img/speakers/jack-canfield.jpg',
      reach: '3.2M+ Readers & Coaches',
      score: 'VidiScore™ 9.6',
      tags: ['Success Principles', 'Author Network', 'Smart Channel'],
      pitch: 'Co-creator of Chicken Soup for the Soul and leader of the Canfield Training Group for authors, coaches, and speakers.',
      url: 'https://www.jackcanfield.com'
    },
    {
      id: 'mark-victor-hansen',
      rank: 22,
      top20: false,
      lane: 'speakers',
      laneLabel: 'Speaker Legend',
      name: 'Mark Victor Hansen',
      handle: '@MarkVictorHansen',
      avatar: 'assets/img/speakers/mark-victor-hansen.jpg',
      reach: '2.4M+ Publishing Network',
      score: 'VidiScore™ 9.5',
      tags: ['ASK! Mastermind', 'Publishing', 'VidiBio™ Stories'],
      pitch: 'Legendary storyteller and entrepreneurial publisher empowering business owners to turn their personal story into authority.',
      url: 'https://markvictorhansen.com'
    },
    {
      id: 'tim-sales',
      rank: 23,
      top20: false,
      lane: 'speakers',
      laneLabel: 'Affiliate Legend',
      name: 'Tim Sales',
      handle: '@TimSalesOfficial',
      avatar: 'assets/img/speakers/tim-sales.jpg',
      reach: '900K+ Direct Sellers',
      score: 'VidiScore™ 9.6',
      tags: ['Brilliant Compensation', 'Pipeline Duplication', 'EquityGen'],
      pitch: 'Creator of Brilliant Compensation—the definitive educator on ethical, product-anchored direct-sales duplication.',
      url: 'https://networkmarketingpower.com'
    },

    // --- ADDITIONAL VIDIMODELS™ CREATORS & LIVE STREAMERS (Completing 20 Creators) ---
    {
      id: 'wes-roth',
      rank: 24,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Wes Roth',
      handle: '@WesRoth',
      avatar: 'assets/img/roster/wes-roth-avatar.jpg',
      reach: '280K+ Subscribers',
      score: 'VidiScore™ 9.6',
      tags: ['Daily Tech Briefs', 'Macro Trends', 'Vidi.NEWS™'],
      pitch: 'High-velocity daily analyst covering autonomous technology rollouts and macroeconomic shifts.',
      url: 'https://www.youtube.com/@WesRoth'
    },
    {
      id: 'ai-jason',
      rank: 25,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'AI Jason',
      handle: '@AIJasonZ',
      avatar: 'assets/img/roster/ai-jason-avatar.jpg',
      reach: '165K+ Subscribers',
      score: 'VidiScore™ 9.5',
      tags: ['+42% Weekly Surge', 'Multi-Agent Workflows', 'Up-and-Comer'],
      pitch: 'Fast-surging builder teaching practical autonomous workflows and visual UI design systems.',
      url: 'https://www.youtube.com/@AIJasonZ'
    },
    {
      id: 'sebastian-raschka',
      rank: 26,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Sebastian Raschka',
      handle: '@SebastianRaschka',
      avatar: 'assets/img/roster/sebastian-raschka-avatar.jpg',
      reach: '130K+ Researchers',
      score: 'VidiScore™ 9.7',
      tags: ['+38% Weekly Surge', 'Deep Technical', 'Author'],
      pitch: 'Rigorous educator breaking down reasoning architectures and open-source engineering from scratch.',
      url: 'https://www.youtube.com/@SebastianRaschka'
    },
    {
      id: 'ai-advantage',
      rank: 27,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'The AI Advantage',
      handle: '@aiadvantage',
      avatar: 'assets/img/roster/ai-advantage-avatar.jpg',
      reach: '380K+ Subscribers',
      score: 'VidiScore™ 9.4',
      tags: ['Applied Productivity', 'Creator Tools', 'Solopreneurs'],
      pitch: 'Actionable productivity workflows tailored for non-technical creators, marketers, and solopreneurs.',
      url: 'https://www.youtube.com/@aiadvantage'
    },
    {
      id: 'statquest',
      rank: 28,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'StatQuest (Josh Starmer)',
      handle: '@statquest',
      avatar: 'assets/img/roster/statquest-avatar.jpg',
      reach: '1.2M+ Subscribers',
      score: 'VidiScore™ 9.7',
      tags: ['Visual Education', 'Data Science', 'Course Creator'],
      pitch: 'Beloved visual educator making complex statistics and machine learning crystal clear.',
      url: 'https://www.youtube.com/@statquest'
    },
    {
      id: 'low-level',
      rank: 29,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Low Level',
      handle: '@LowLevelTV',
      avatar: 'assets/img/roster/low-level-avatar.jpg',
      reach: '340K+ Subscribers',
      score: 'VidiScore™ 9.6',
      tags: ['Systems Security', 'Sovereign Code', 'Hardened Stack'],
      pitch: 'Systems security and low-level engineering specialist championing sovereign, hardened software.',
      url: 'https://www.youtube.com/@LowLevelTV'
    },
    {
      id: 'liveoverflow',
      rank: 30,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'LiveOverflow',
      handle: '@LiveOverflow',
      avatar: 'assets/img/roster/liveoverflow-avatar.jpg',
      reach: '890K+ Subscribers',
      score: 'VidiScore™ 9.5',
      tags: ['Cybersecurity', 'Deep Dives', 'Developer Trust'],
      pitch: 'Investigative cybersecurity creator with deep technical credibility across developer communities.',
      url: 'https://www.youtube.com/@LiveOverflow'
    },
    {
      id: 'futurepedia',
      rank: 31,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Futurepedia',
      handle: '@futurepedia_io',
      avatar: 'assets/img/roster/futurepedia-avatar.jpg',
      reach: '250K+ Subscribers',
      score: 'VidiScore™ 9.3',
      tags: ['Tool Discovery', 'Creator Stack', 'Directory'],
      pitch: 'Curated rapid-fire evaluations of emerging creative and business software tools.',
      url: 'https://www.youtube.com/@futurepedia_io'
    },
    {
      id: 'skill-leap-ai',
      rank: 32,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Skill Leap AI',
      handle: '@SkillLeapAI',
      avatar: 'assets/img/roster/skill-leap-ai-avatar.jpg',
      reach: '175K+ Subscribers',
      score: 'VidiScore™ 9.2',
      tags: ['Step-by-Step Training', 'SMB Onboarding', 'Tutorials'],
      pitch: 'Accessible business tutorials helping everyday teams adopt modern creative workflows.',
      url: 'https://www.youtube.com/@SkillLeapAI'
    },
    {
      id: 'shroud',
      rank: 33,
      top20: false,
      lane: 'creators',
      laneLabel: 'Live Streamer',
      name: 'shroud',
      handle: '@shroud',
      avatar: 'assets/img/roster/shroud-avatar.jpg',
      reach: '11.2M+ Followers',
      score: 'VidiScore™ 9.8',
      tags: ['Twitch Flagship', 'Esports Icon', 'Live Broadcast'],
      pitch: 'Pinnacle live broadcast and gaming personality commanding massive real-time concurrent audiences.',
      url: 'https://www.twitch.tv/shroud'
    },
    {
      id: 'auronplay',
      rank: 34,
      top20: false,
      lane: 'creators',
      laneLabel: 'Live Streamer',
      name: 'auronplay',
      handle: '@auronplay',
      avatar: 'assets/img/roster/auronplay-avatar.jpg',
      reach: '17.0M+ Followers',
      score: 'VidiScore™ 9.9',
      tags: ['Global Spanish Live', '17M Community', 'Entertainment'],
      pitch: 'Spanish-speaking streaming titan demonstrating global cross-language Smart Channel potential.',
      url: 'https://www.twitch.tv/auronplay'
    },
    {
      id: 'n3on',
      rank: 35,
      top20: false,
      lane: 'creators',
      laneLabel: 'Live Streamer',
      name: 'n3on',
      handle: '@n3on',
      avatar: 'assets/img/roster/n3on-avatar.jpg',
      reach: '780K+ Followers',
      score: 'VidiScore™ 9.1',
      tags: ['Kick Live', 'IRL Viral Clips', 'VidiBuzz™ Shorts'],
      pitch: 'High-velocity IRL streamer generating dozens of viral short-form clips every broadcast.',
      url: 'https://kick.com/n3on'
    },
    {
      id: 'ludwig',
      rank: 36,
      top20: false,
      lane: 'creators',
      laneLabel: 'VidiModels™ Creator',
      name: 'Ludwig',
      handle: '@ludwig',
      avatar: 'assets/img/roster/ludwig-avatar.jpg',
      reach: '5.9M+ Subscribers',
      score: 'VidiScore™ 9.7',
      tags: ['Live Events', 'Creator Co-Op', 'Showrunner'],
      pitch: 'Live event showrunner and creator entrepreneur who champions creator-owned productions.',
      url: 'https://www.youtube.com/@ludwig'
    },

    // --- ADDITIONAL AGENT STACK BUILDERS (Completing all 16 Builders) ---
    {
      id: 'boris-cherny',
      rank: 37,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Boris Cherny',
      handle: 'GH: bcherny',
      avatar: 'assets/img/experts/boris-cherny.jpg',
      reach: 'Principal Architect',
      score: 'VidiScore™ 9.9',
      tags: ['Parallel Worktrees', 'Terminal Loops', 'Autonomous PRs'],
      pitch: 'Pioneered parallel terminal agent loops and autonomous multi-file software engineering.',
      url: 'https://www.youtube.com/results?search_query=Boris+Cherny'
    },
    {
      id: 'peter-steinberger',
      rank: 38,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Peter Steinberger',
      handle: '@steipete',
      avatar: 'assets/img/experts/peter-steinberger.jpg',
      reach: '300K+ GitHub Stars',
      score: 'VidiScore™ 9.9',
      tags: ['Local Desktop OS', 'Messaging Bridges', 'Open-Source'],
      pitch: 'Creator of local desktop automation bridges connecting messaging apps to local system tools.',
      url: 'https://www.youtube.com/results?search_query=Peter+Steinberger'
    },
    {
      id: 'cody-schneider',
      rank: 39,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Cody Schneider',
      handle: '@codyschneider',
      avatar: 'assets/img/experts/cody-schneider.jpg',
      reach: 'GTM Engineering Lead',
      score: 'VidiScore™ 9.7',
      tags: ['GTM Automation', 'Video Pipelines', 'Content Scale'],
      pitch: 'Pioneered automated GTM engineering and programmatic content distribution pipelines.',
      url: 'https://www.youtube.com/@codyschneider'
    },
    {
      id: 'alex-finn',
      rank: 40,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Alex Finn',
      handle: '@AlexFinn',
      avatar: 'assets/img/experts/alex-finn.jpg',
      reach: '350K+ Builders',
      score: 'VidiScore™ 9.7',
      tags: ['24/7 Local Fleets', 'Mission Control', 'Solopreneur'],
      pitch: 'Popularized 24/7 autonomous local hardware clusters and mission-control dashboards.',
      url: 'https://www.youtube.com/@AlexFinn'
    },
    {
      id: 'riley-brown',
      rank: 41,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Riley Brown',
      handle: '@rileybrownai',
      avatar: 'assets/img/experts/riley-brown.jpg',
      reach: '410K+ Creators',
      score: 'VidiScore™ 9.6',
      tags: ['Digital Employees', 'Skill Packs', 'Rapid App Launch'],
      pitch: 'Leading voice in persistent digital employees and 5-minute prompt-to-product launches.',
      url: 'https://www.youtube.com/@rileybrownai'
    },
    {
      id: 'harrison-chase',
      rank: 42,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Harrison Chase',
      handle: '@hwchase17',
      avatar: 'assets/img/experts/harrison-chase.jpg',
      reach: '90K+ GitHub Stars',
      score: 'VidiScore™ 9.8',
      tags: ['Stateful Graphs', 'HITL Governance', 'Orchestration'],
      pitch: 'Defined stateful, human-in-the-loop multi-agent graph orchestration for production fleets.',
      url: 'https://www.youtube.com/@LangChain'
    },
    {
      id: 'joao-moura',
      rank: 43,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'João Moura',
      handle: '@joaomdmoura',
      avatar: 'assets/img/experts/joao-moura.jpg',
      reach: '60K+ GitHub Stars',
      score: 'VidiScore™ 9.7',
      tags: ['Role-Based Crews', 'Event Flows', 'Team Swarms'],
      pitch: 'Popularized role-based multi-agent collaboration and event-driven business workflows.',
      url: 'https://www.youtube.com/@crewAIInc'
    },
    {
      id: 'indydevdan',
      rank: 44,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'IndyDevDan (Dan Disler)',
      handle: '@indydevdan',
      avatar: 'assets/img/experts/indydevdan.jpg',
      reach: '140K+ Engineers',
      score: 'VidiScore™ 9.6',
      tags: ['Tactical Harnesses', 'Multi-Agent Fleet', 'Director Ops'],
      pitch: 'Champions disciplined agentic engineering and custom fleet harnesses.',
      url: 'https://www.youtube.com/@indydevdan'
    },
    {
      id: 'nick-saraev',
      rank: 45,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Nick Saraev',
      handle: '@nicksaraev',
      avatar: 'assets/img/experts/nick-saraev.jpg',
      reach: '210K+ Automators',
      score: 'VidiScore™ 9.5',
      tags: ['Visual Pipelines', 'Agency Packaging', 'SMB Workflows'],
      pitch: 'Known for masterclasses on packaging and scaling visual business automation pipelines.',
      url: 'https://www.youtube.com/@nicksaraev'
    },
    {
      id: 'bart-slodyczka',
      rank: 46,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Bart Slodyczka',
      handle: '@bartexplains',
      avatar: 'assets/img/experts/bart-slodyczka.jpg',
      reach: '95K+ Builders',
      score: 'VidiScore™ 9.4',
      tags: ['Self-Hosted Stack', 'Supervised Flows', 'Open-Source'],
      pitch: 'Specializes in self-hosted open-source automation and supervised local pipelines.',
      url: 'https://www.youtube.com/@bartexplains'
    },
    {
      id: 'matthew-berman',
      rank: 47,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Matthew Berman',
      handle: '@matthew_berman',
      avatar: 'assets/img/experts/matthew-berman.jpg',
      reach: '490K+ Subscribers',
      score: 'VidiScore™ 9.7',
      tags: ['Local Compute', 'Open Weights', 'Benchmarks'],
      pitch: 'Deep dives into open-weight models, local hosting, and hands-on agent benchmarks.',
      url: 'https://www.youtube.com/@matthew_berman'
    },
    {
      id: 'matt-wolfe',
      rank: 48,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'Matt Wolfe',
      handle: '@mreflow',
      avatar: 'assets/img/experts/matt-wolfe.jpg',
      reach: '1.1M+ Subscribers',
      score: 'VidiScore™ 9.8',
      tags: ['FutureTools', 'Creator Ecosystem', 'Weekly Briefs'],
      pitch: 'Curates the creative tool and autonomous agent ecosystem for over 1 million subscribers.',
      url: 'https://www.youtube.com/@mreflow'
    },
    {
      id: 'david-ondrej',
      rank: 49,
      top20: false,
      lane: 'builders',
      laneLabel: 'Stack Builder',
      name: 'David Ondrej',
      handle: '@DavidOndrej1',
      avatar: 'assets/img/experts/david-ondrej.jpg',
      reach: '190K+ Subscribers',
      score: 'VidiScore™ 9.5',
      tags: ['Software Factories', 'Local Setups', 'Full-Stack'],
      pitch: 'Builds complete production applications with autonomous software factories.',
      url: 'https://www.youtube.com/@davidondrej'
    }
  ];

  // ============================================================================
  // RENDER TOP 20 PARTNERS GRID & FILTER TABS
  // ============================================================================
  var activeTab = 'top20';
  var searchQuery = '';

  function filterPartners() {
    var list = PARTNERS.filter(function (p) {
      if (activeTab === 'top20' && !p.top20) return false;
      if (activeTab === 'creators' && p.lane !== 'creators') return false;
      if (activeTab === 'speakers' && p.lane !== 'speakers') return false;
      if (activeTab === 'builders' && p.lane !== 'builders') return false;
      if (searchQuery) {
        var hay = (p.name + ' ' + p.handle + ' ' + p.pitch + ' ' + p.tags.join(' ') + ' ' + p.laneLabel).toLowerCase();
        if (hay.indexOf(searchQuery) === -1) return false;
      }
      return true;
    });
    return list;
  }

  function renderPartners() {
    var grid = document.getElementById('partnersGrid');
    if (!grid) return;
    var items = filterPartners();
    var countEl = document.getElementById('partnerCountBadge');
    if (countEl) {
      countEl.textContent = 'Showing ' + items.length + ' Verified Partner Targets';
    }

    if (!items.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:40px;text-align:center;background:rgba(14,19,32,0.8);border:1px solid rgba(255,255,255,0.12);border-radius:18px;color:#98a6c0;">No partner profiles match your current search filter.</div>';
      return;
    }

    grid.innerHTML = items.map(function (p, idx) {
      var displayRank = activeTab === 'top20' ? ('#' + (p.rank < 10 ? '0' + p.rank : p.rank) + ' Top 20') : ('#' + (idx + 1 < 10 ? '0' + (idx + 1) : (idx + 1)));
      var tagsHtml = p.tags.map(function (t) {
        return '<span class="partner-tag">' + t + '</span>';
      }).join('');

      return '<article class="partner-card" data-partner-id="' + p.id + '">' +
        '<div class="partner-card__head">' +
          '<img class="partner-avatar" src="' + p.avatar + '" alt="' + p.name + '" loading="lazy">' +
          '<div class="partner-meta">' +
            '<div class="partner-rank-row">' +
              '<span class="partner-rank">' + displayRank + '</span>' +
              '<span class="partner-lane-badge">' + p.laneLabel + '</span>' +
            '</div>' +
            '<h3 class="partner-name">' + p.name + '</h3>' +
            '<div class="partner-handle">' + p.handle + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="partner-stats-bar">' +
          '<span class="partner-reach">' + p.reach + '</span>' +
          '<span class="partner-score">' + p.score + '</span>' +
        '</div>' +
        '<p class="partner-pitch">' + p.pitch + '</p>' +
        '<div class="partner-tags">' + tagsHtml + '</div>' +
        '<div class="partner-actions">' +
          '<a class="partner-link" href="' + p.url + '" target="_blank" rel="noopener">Inspect Channel ↗</a>' +
          '<button type="button" class="partner-select-btn" data-select-partner="' + p.id + '">Draft Partner Pitch →</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  // ============================================================================
  // INTERACTIVE SMART CHANNEL & VIDIBIZ QUICKLAUNCH SIMULATOR
  // ============================================================================
  function selectPartnerForPitch(partnerId) {
    var partner = null;
    for (var i = 0; i < PARTNERS.length; i++) {
      if (PARTNERS[i].id === partnerId) {
        partner = PARTNERS[i];
        break;
      }
    }
    if (!partner) return;

    var nameIn = document.getElementById('simName');
    var handleIn = document.getElementById('simHandle');
    var laneIn = document.getElementById('simLane');
    var msgIn = document.getElementById('simMessage');

    if (nameIn) nameIn.value = partner.name;
    if (handleIn) handleIn.value = partner.handle;
    if (laneIn) {
      if (partner.lane === 'speakers') laneIn.value = 'VidiModels™ Sovereign Smart Channel + EquityGen 2×2';
      else if (partner.lane === 'creators') laneIn.value = 'VidiModels™ Creator Smart Channel + VidiBuzz™ Studio';
      else laneIn.value = 'VidiFlow™ Living Back Office + SimpleStack™ 5-Min Setup';
    }
    if (msgIn) {
      msgIn.value = 'Partner Target: ' + partner.name + ' (' + partner.handle + ' · ' + partner.reach + '). ' + partner.pitch;
    }

    syncSimulatorPreview();
    var builderSec = document.getElementById('launch-simulator');
    if (builderSec) {
      builderSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function syncSimulatorPreview() {
    var nameIn = document.getElementById('simName');
    var handleIn = document.getElementById('simHandle');
    var laneIn = document.getElementById('simLane');
    var msgIn = document.getElementById('simMessage');

    var name = (nameIn && nameIn.value.trim()) || 'Les Brown';
    var handle = (handleIn && handleIn.value.trim()) || '@LesBrownSpeaks';
    if (handle && handle.charAt(0) !== '@') handle = '@' + handle;
    var lane = (laneIn && laneIn.value) || 'VidiModels™ Sovereign Smart Channel + EquityGen 2×2';
    var msg = (msgIn && msgIn.value.trim()) || 'Port your audience from YouTube & TikTok into a private Smart Channel community you own, backed by VidiBuzz™ automated video production and instant by-the-second blockchain payouts.';

    var pName = document.getElementById('prevName');
    var pHandle = document.getElementById('prevHandle');
    var pLane = document.getElementById('prevLane');
    var pMsg = document.getElementById('prevMsg');
    var pDomain = document.getElementById('prevDomain');

    if (pName) pName.textContent = name + ' Smart Channel';
    if (pHandle) pHandle.textContent = handle;
    if (pLane) pLane.textContent = lane;
    if (pMsg) pMsg.textContent = msg;
    if (pDomain) {
      var slug = handle.replace(/^@/, '').toLowerCase().replace(/[^a-z0-9]/g, '') || 'creator';
      pDomain.textContent = 'vidibiz.com/p/' + slug;
    }
  }

  // ============================================================================
  // HOVER VIDEO PREVIEWS ON 4-PILLAR CARDS
  // ============================================================================
  function initPillarVideos() {
    document.querySelectorAll('.pillar-media').forEach(function (box) {
      var vid = box.querySelector('video');
      var statusPill = box.querySelector('[data-video-status]');
      if (!vid) return;

      box.addEventListener('mouseenter', function () {
        box.classList.add('is-playing');
        if (statusPill) statusPill.textContent = '● Playing Preview';
        vid.play().catch(function () {});
      });

      box.addEventListener('mouseleave', function () {
        box.classList.remove('is-playing');
        if (statusPill) statusPill.textContent = '▶ Hover to Preview Video';
        vid.pause();
      });

      box.addEventListener('click', function () {
        if (vid.paused) {
          box.classList.add('is-playing');
          if (statusPill) statusPill.textContent = '● Playing Preview';
          vid.play().catch(function () {});
        } else {
          box.classList.remove('is-playing');
          if (statusPill) statusPill.textContent = '▶ Hover to Preview Video';
          vid.pause();
        }
      });
    });
  }

  // ============================================================================
  // INIT EVENT LISTENERS
  // ============================================================================
  function init() {
    renderPartners();
    initPillarVideos();

    var tabContainer = document.getElementById('partnerFilterTabs');
    if (tabContainer) {
      tabContainer.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-partner-tab]');
        if (!btn) return;
        tabContainer.querySelectorAll('[data-partner-tab]').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        activeTab = btn.getAttribute('data-partner-tab');
        renderPartners();
      });
    }

    var searchIn = document.getElementById('partnerSearchInput');
    if (searchIn) {
      searchIn.addEventListener('input', function () {
        searchQuery = (this.value || '').trim().toLowerCase();
        renderPartners();
      });
    }

    document.addEventListener('click', function (e) {
      var selBtn = e.target.closest('[data-select-partner]');
      if (selBtn) {
        selectPartnerForPitch(selBtn.getAttribute('data-select-partner'));
      }
    });

    ['simName', 'simHandle', 'simLane', 'simMessage'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', syncSimulatorPreview);
        el.addEventListener('change', syncSimulatorPreview);
      }
    });

    var form = document.getElementById('stuPartnerForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (document.getElementById('simName').value || 'Partner Candidate').trim();
        var handle = (document.getElementById('simHandle').value || '').trim();
        var email = (document.getElementById('simEmail').value || '').trim();
        var lane = (document.getElementById('simLane').value || '').trim();
        var msg = (document.getElementById('simMessage').value || '').trim();

        var subject = encodeURIComponent('VidiBiz™ Partner Launch Brief: ' + name + (handle ? ' (' + handle + ')' : ''));
        var body = encodeURIComponent(
          'Hi Stu,\n\n' +
          'Here is a VidiBiz™ Partner & Smart Channel brief from vidibiz.com:\n\n' +
          '• Partner / Creator Name: ' + name + '\n' +
          '• Channel Handle: ' + (handle || 'N/A') + '\n' +
          '• Contact Email: ' + (email || 'N/A') + '\n' +
          '• Selected VidiBiz™ Stack: ' + lane + '\n' +
          '• Notes / Brief:\n' + msg + '\n\n' +
          'Sent via https://vidibiz.com'
        );
        window.location.href = 'mailto:cryptocashbuilders@gmail.com?cc=vidibuzz@gmail.com&subject=' + subject + '&body=' + body;
      });
    }

    var copyBtn = document.getElementById('copyBriefBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var name = (document.getElementById('simName').value || 'Les Brown').trim();
        var handle = (document.getElementById('simHandle').value || '@LesBrownSpeaks').trim();
        var lane = (document.getElementById('simLane').value || 'VidiModels™ Smart Channel').trim();
        var msg = (document.getElementById('simMessage').value || '').trim();
        var text = 'VidiBiz™ Partner Brief — ' + name + ' (' + handle + ')\nStack: ' + lane + '\n' + msg + '\nManaged by Stu Feldman (cryptocashbuilders@gmail.com) · https://vidibiz.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = '✓ Partner Brief Copied!';
            setTimeout(function () { copyBtn.textContent = 'Copy Partner Brief'; }, 2400);
          });
        }
      });
    }

    syncSimulatorPreview();
  }

  function filterPartnersBridge(opts) {
    opts = opts || {};
    if (typeof opts.tab === 'string') {
      activeTab = opts.tab;
      var tabContainer = document.getElementById('partnerFilterTabs');
      if (tabContainer) {
        tabContainer.querySelectorAll('[data-partner-tab]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-partner-tab') === activeTab);
        });
      }
    }
    if (typeof opts.query === 'string') {
      searchQuery = opts.query.trim().toLowerCase();
      var searchIn = document.getElementById('partnerSearchInput');
      if (searchIn) searchIn.value = opts.query.trim();
    }
    renderPartners();
    var sec = document.getElementById('top-20-partners');
    if (sec && opts.scroll !== false) {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function fillSimulatorBridge(opts) {
    opts = opts || {};
    var nameIn = document.getElementById('simName');
    var handleIn = document.getElementById('simHandle');
    var emailIn = document.getElementById('simEmail');
    var laneIn = document.getElementById('simLane');
    var msgIn = document.getElementById('simMessage');

    if (typeof opts.name === 'string' && nameIn) nameIn.value = opts.name;
    if (typeof opts.handle === 'string' && handleIn) handleIn.value = opts.handle;
    if (typeof opts.email === 'string' && emailIn) emailIn.value = opts.email;
    if (typeof opts.lane === 'string' && laneIn) {
      var matched = false;
      for (var i = 0; i < laneIn.options.length; i++) {
        if (laneIn.options[i].value === opts.lane || laneIn.options[i].text.indexOf(opts.lane) !== -1) {
          laneIn.value = laneIn.options[i].value;
          matched = true;
          break;
        }
      }
      if (!matched && laneIn.options.length) {
        laneIn.selectedIndex = 0;
      }
    }
    if (typeof opts.message === 'string' && msgIn) msgIn.value = opts.message;

    syncSimulatorPreview();
    var builderSec = document.getElementById('launch-simulator');
    if (builderSec && opts.scroll !== false) {
      builderSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function getSimulatorStateBridge() {
    var nameIn = document.getElementById('simName');
    var handleIn = document.getElementById('simHandle');
    var emailIn = document.getElementById('simEmail');
    var laneIn = document.getElementById('simLane');
    var msgIn = document.getElementById('simMessage');
    return {
      name: nameIn ? nameIn.value : '',
      handle: handleIn ? handleIn.value : '',
      email: emailIn ? emailIn.value : '',
      lane: laneIn ? laneIn.value : '',
      message: msgIn ? msgIn.value : ''
    };
  }

  window.VidiBizHost = {
    partners: PARTNERS,
    selectPartner: selectPartnerForPitch,
    filterPartners: filterPartnersBridge,
    fillSimulator: fillSimulatorBridge,
    getSimulatorState: getSimulatorStateBridge
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
