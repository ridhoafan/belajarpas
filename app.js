/**
 * BelajarPas — Aplikasi Kuis Gaya Belajar & Simulasi Tracking (Pixel + UTM)
 * Pure vanilla JS, zero dependencies, offline-ready.
 */
(function (global) {
  'use strict';

  var DATA = global.BELAJARPAS_DATA;
  if (!DATA) {
    throw new Error('BELAJARPAS_DATA tidak ditemukan. Pastikan quiz-data.js dimuat sebelum app.js.');
  }

  /* ========================================================================
     1. UTM & Meta Pixel Tracking Simulation (terhubung ke Bagian 2)
     ======================================================================== */
  var UTM_STORAGE_KEY = 'belajarpas_utm_params';

  var Tracker = {
    utm: {
      utm_source: '',
      utm_medium: '',
      utm_campaign: ''
    },
    events: [],

    init: function () {
      this.parseUTMFromURL();
      this.renderDrawer();
      this.track('PageView', {
        page_title: document.title,
        page_path: global.location.pathname || '/'
      });
    },

    parseUTMFromURL: function () {
      var params = new URLSearchParams(global.location.search || '');
      var keys = ['utm_source', 'utm_medium', 'utm_campaign'];
      var hasUrlUtm = false;
      var parsed = {};

      keys.forEach(function (k) {
        var val = (params.get(k) || '').trim();
        if (val) {
          hasUrlUtm = true;
        }
        parsed[k] = val;
      });

      if (hasUrlUtm) {
        this.utm = parsed;
        try {
          global.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(parsed));
        } catch (err) {
          // Ignore storage restrictions in private mode
        }
      } else {
        try {
          var saved = global.sessionStorage.getItem(UTM_STORAGE_KEY);
          if (saved) {
            var obj = JSON.parse(saved);
            keys.forEach(function (k) {
              parsed[k] = obj && obj[k] ? String(obj[k]) : '';
            });
            this.utm = parsed;
          }
        } catch (err2) {
          // Ignore storage errors
        }
      }
    },

    simulateDemoUTM: function () {
      this.utm = {
        utm_source: 'instagram',
        utm_medium: 'paid_social',
        utm_campaign: 'kuis_belajarpas_sma'
      };
      try {
        global.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(this.utm));
      } catch (err) {
        // Ignore storage errors
      }
      this.renderDrawer();
    },

    track: function (eventName, extraPayload) {
      var now = new Date();
      var timeStr = now.toTimeString().slice(0, 8);
      var payload = Object.assign(
        {
          utm_source: this.utm.utm_source || '(direct)',
          utm_medium: this.utm.utm_medium || '(none)',
          utm_campaign: this.utm.utm_campaign || '(none)'
        },
        extraPayload || {}
      );

      var entry = {
        id: this.events.length + 1,
        event: eventName,
        timestamp: now.toISOString(),
        timeLabel: timeStr,
        payload: payload
      };

      this.events.push(entry);

      // Log to console as Meta Pixel simulation
      if (global.console && typeof global.console.log === 'function') {
        global.console.log('[BelajarPas Meta Pixel Sim]', eventName, payload);
      }

      this.renderDrawer();
      return entry;
    },

    renderDrawer: function () {
      var countEl = document.getElementById('tracking-event-count');
      var totalLabelEl = document.getElementById('tracking-total-label');
      var listEl = document.getElementById('tracking-event-list');

      if (countEl) {
        countEl.textContent = String(this.events.length);
      }
      if (totalLabelEl) {
        totalLabelEl.textContent = this.events.length + ' event';
      }

      var utmFields = [
        { key: 'utm_source', elId: 'utm-source-val' },
        { key: 'utm_medium', elId: 'utm-medium-val' },
        { key: 'utm_campaign', elId: 'utm-campaign-val' }
      ];

      var self = this;
      utmFields.forEach(function (field) {
        var el = document.getElementById(field.elId);
        if (!el) return;
        var val = self.utm[field.key];
        if (val) {
          el.textContent = val;
          el.classList.add('has-value');
        } else {
          el.textContent = '(kosong)';
          el.classList.remove('has-value');
        }
      });

      if (!listEl) return;
      listEl.innerHTML = '';

      this.events.slice().reverse().forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'tracking-event-item';

        var top = document.createElement('div');
        top.className = 'tracking-event-top';

        var nameSpan = document.createElement('span');
        nameSpan.className = 'tracking-event-name';
        nameSpan.textContent = item.event;

        var timeSpan = document.createElement('span');
        timeSpan.className = 'tracking-event-time';
        timeSpan.textContent = item.timeLabel;

        top.appendChild(nameSpan);
        top.appendChild(timeSpan);

        var detail = document.createElement('div');
        detail.className = 'tracking-event-detail';

        var compactParts = [];
        Object.keys(item.payload).forEach(function (k) {
          compactParts.push(k + '=' + item.payload[k]);
        });
        detail.textContent = compactParts.join(' · ');

        li.appendChild(top);
        li.appendChild(detail);
        listEl.appendChild(li);
      });
    }
  };

  // Expose tracker for recruiter / QA inspection in DevTools
  global.BelajarPasTracker = Tracker;

  /* ========================================================================
     2. SVG Icons for Styles
     ======================================================================== */
  var STYLE_ICONS = {
    visual:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    auditori:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    kinestetik:
      '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  };

  /* ========================================================================
     3. Application State
     ======================================================================== */
  var state = {
    view: 'landing', // 'landing' | 'quiz'
    quizStep: 'question', // 'question' | 'lead' | 'result'
    currentIndex: 0,
    answers: new Array(DATA.questions.length).fill(null),
    lead: {
      name: '',
      email: ''
    },
    result: null
  };

  /* ========================================================================
     4. DOM References
     ======================================================================== */
  var dom = {};

  function cacheDOM() {
    dom.landingView = document.getElementById('landing-view');
    dom.quizView = document.getElementById('quiz-view');
    dom.landingNav = document.getElementById('landing-nav');
    dom.navStartQuiz = document.getElementById('nav-start-quiz');
    dom.navBackLanding = document.getElementById('nav-back-landing');
    dom.brandHomeLink = document.getElementById('brand-home-link');

    // Hero interactive preview
    dom.previewTabs = document.querySelectorAll('.preview-tab');
    dom.heroPreviewBanner = document.getElementById('hero-preview-banner');
    dom.heroPreviewIcon = document.getElementById('hero-preview-icon');
    dom.heroPreviewTitle = document.getElementById('hero-preview-title');
    dom.heroPreviewDesc = document.getElementById('hero-preview-desc');
    dom.heroPreviewTip = document.getElementById('hero-preview-tip');

    // Quiz screens
    dom.questionScreen = document.getElementById('quiz-question-screen');
    dom.leadScreen = document.getElementById('quiz-lead-screen');
    dom.resultScreen = document.getElementById('quiz-result-screen');

    // Question UI
    dom.stepLabel = document.getElementById('quiz-step-label');
    dom.percentBadge = document.getElementById('quiz-percent-badge');
    dom.progressBarWrap = document.getElementById('quiz-progress-bar-wrap');
    dom.progressFill = document.getElementById('quiz-progress-fill');
    dom.categoryTag = document.getElementById('quiz-category-tag');
    dom.questionTitle = document.getElementById('quiz-question-title');
    dom.optionsList = document.getElementById('quiz-options-list');
    dom.prevBtn = document.getElementById('quiz-prev-btn');
    dom.nextBtn = document.getElementById('quiz-next-btn');
    dom.nextLabel = document.getElementById('quiz-next-label');

    // Lead form UI
    dom.leadForm = document.getElementById('lead-form');
    dom.inputName = document.getElementById('input-name');
    dom.inputEmail = document.getElementById('input-email');
    dom.errorName = document.getElementById('error-name');
    dom.errorEmail = document.getElementById('error-email');
    dom.leadBackBtn = document.getElementById('lead-back-btn');

    // Result UI
    dom.resultHeroCard = document.getElementById('result-hero-card');
    dom.resultGreeting = document.getElementById('result-greeting');
    dom.resultStyleBadge = document.getElementById('result-style-badge');
    dom.resultIconWrap = document.getElementById('result-icon-wrap');
    dom.resultDominantName = document.getElementById('result-dominant-name');
    dom.resultDominantTagline = document.getElementById('result-dominant-tagline');
    dom.resultDescription = document.getElementById('result-description');
    dom.resultSecondaryNote = document.getElementById('result-secondary-note');
    dom.resultEmailMeta = document.getElementById('result-email-meta');
    dom.resultScoreBars = document.getElementById('result-score-bars');
    dom.resultTipsHeading = document.getElementById('result-tips-heading');
    dom.resultTipsList = document.getElementById('result-tips-list');
    dom.resultPitfallText = document.getElementById('result-pitfall-text');
    dom.copyResultBtn = document.getElementById('copy-result-btn');
    dom.copyResultLabel = document.getElementById('copy-result-label');
    dom.restartQuizBtn = document.getElementById('restart-quiz-btn');
    dom.resultHomeBtn = document.getElementById('result-home-btn');

    // Tracking drawer UI
    dom.trackingToggleBtn = document.getElementById('tracking-toggle-btn');
    dom.trackingDrawer = document.getElementById('tracking-drawer');
    dom.trackingCloseBtn = document.getElementById('tracking-close-btn');
    dom.simulateUtmBtn = document.getElementById('simulate-utm-btn');
  }

  /* ========================================================================
     5. Hero Interactive Preview Tabs
     ======================================================================== */
  function updateHeroPreview(styleKey) {
    var profile = DATA.styles[styleKey];
    if (!profile) return;

    dom.previewTabs.forEach(function (btn) {
      var active = btn.getAttribute('data-preview-style') === styleKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    dom.heroPreviewBanner.className = 'preview-style-banner style-' + styleKey;
    dom.heroPreviewIcon.innerHTML = STYLE_ICONS[styleKey];
    dom.heroPreviewTitle.textContent = 'Tipe ' + profile.name + ' — ' + profile.tagline;
    dom.heroPreviewDesc.textContent = profile.previewDesc;
    dom.heroPreviewTip.textContent = profile.previewTip;

    DATA.styleOrder.forEach(function (key) {
      var pct = profile.previewScores[key];
      var fillEl = document.getElementById('hero-bar-' + key);
      var valEl = document.getElementById('hero-bar-val-' + key);
      if (fillEl) fillEl.style.width = pct + '%';
      if (valEl) valEl.textContent = pct + '%';
    });
  }

  /* ========================================================================
     6. View Switching (Landing <-> Quiz)
     ======================================================================== */
  function showLandingView() {
    state.view = 'landing';
    dom.landingView.classList.remove('is-hidden');
    dom.quizView.classList.add('is-hidden');
    dom.landingNav.classList.remove('is-hidden');
    dom.navStartQuiz.classList.remove('is-hidden');
    dom.navBackLanding.classList.add('is-hidden');
    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz(ctaSource) {
    state.view = 'quiz';
    state.quizStep = 'question';
    state.currentIndex = 0;
    state.answers = new Array(DATA.questions.length).fill(null);
    state.result = null;

    clearLeadErrors();

    dom.landingView.classList.add('is-hidden');
    dom.quizView.classList.remove('is-hidden');
    dom.landingNav.classList.add('is-hidden');
    dom.navStartQuiz.classList.add('is-hidden');
    dom.navBackLanding.classList.remove('is-hidden');

    showQuizSubScreen('question');
    renderCurrentQuestion();

    Tracker.track('ViewContent', {
      content_name: 'Kuis Gaya Belajar BelajarPas',
      cta_source: ctaSource || 'unknown'
    });

    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showQuizSubScreen(step) {
    state.quizStep = step;
    dom.questionScreen.classList.toggle('is-hidden', step !== 'question');
    dom.leadScreen.classList.toggle('is-hidden', step !== 'lead');
    dom.resultScreen.classList.toggle('is-hidden', step !== 'result');
  }

  /* ========================================================================
     7. Quiz Question Renderer & Navigation
     ======================================================================== */
  function renderCurrentQuestion() {
    var total = DATA.questions.length;
    var index = state.currentIndex;
    var q = DATA.questions[index];
    var selectedStyle = state.answers[index];

    var progressPct = Math.round(((index + 1) / total) * 100);

    dom.stepLabel.textContent = 'Pertanyaan ' + (index + 1) + ' dari ' + total;
    dom.percentBadge.textContent = progressPct + '%';
    dom.progressFill.style.width = ((index + 1) / total) * 100 + '%';
    dom.progressBarWrap.setAttribute('aria-valuenow', String(progressPct));

    dom.categoryTag.textContent = q.category;
    dom.questionTitle.textContent = q.question;

    // Render options
    dom.optionsList.innerHTML = '';
    var letters = ['A', 'B', 'C'];

    q.options.forEach(function (opt, optIdx) {
      var isSelected = selectedStyle === opt.style;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn' + (isSelected ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      btn.setAttribute('data-style', opt.style);
      btn.setAttribute('data-option-index', String(optIdx));

      btn.innerHTML =
        '<span class="option-letter">' + letters[optIdx] + '</span>' +
        '<span class="option-text"></span>' +
        '<span class="option-check" aria-hidden="true">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' +
        '</span>';

      btn.querySelector('.option-text').textContent = opt.text;

      btn.addEventListener('click', function () {
        selectOption(opt.style);
      });

      dom.optionsList.appendChild(btn);
    });

    // Update buttons
    dom.prevBtn.disabled = index === 0;
    dom.nextBtn.disabled = !selectedStyle;
    dom.nextLabel.textContent = index === total - 1 ? 'Lanjut ke Hasil' : 'Lanjut';
  }

  function selectOption(styleKey) {
    state.answers[state.currentIndex] = styleKey;

    var buttons = dom.optionsList.querySelectorAll('.quiz-option-btn');
    buttons.forEach(function (btn) {
      var match = btn.getAttribute('data-style') === styleKey;
      btn.classList.toggle('is-selected', match);
      btn.setAttribute('aria-checked', match ? 'true' : 'false');
    });

    dom.nextBtn.disabled = false;
  }

  function handlePrevQuestion() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderCurrentQuestion();
    }
  }

  function handleNextQuestion() {
    if (!state.answers[state.currentIndex]) return;

    if (state.currentIndex < DATA.questions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Completed Question 8 -> show lead capture form
      Tracker.track('QuizCompleted', {
        total_questions: DATA.questions.length
      });
      showQuizSubScreen('lead');
      dom.inputName.focus();
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ========================================================================
     8. Lead Form Validation & Scoring Engine
     ======================================================================== */
  function clearLeadErrors() {
    dom.errorName.textContent = '';
    dom.errorEmail.textContent = '';
    dom.inputName.classList.remove('has-error');
    dom.inputEmail.classList.remove('has-error');
    dom.inputName.removeAttribute('aria-invalid');
    dom.inputEmail.removeAttribute('aria-invalid');
  }

  function validateLeadForm() {
    var name = dom.inputName.value.trim();
    var email = dom.inputEmail.value.trim();
    var isValid = true;

    clearLeadErrors();

    if (name.length < 2) {
      dom.errorName.textContent = 'Mohon masukkan nama lengkapmu (minimal 2 huruf).';
      dom.inputName.classList.add('has-error');
      dom.inputName.setAttribute('aria-invalid', 'true');
      isValid = false;
    }

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) {
      dom.errorEmail.textContent = 'Mohon masukkan alamat emailmu.';
      dom.inputEmail.classList.add('has-error');
      dom.inputEmail.setAttribute('aria-invalid', 'true');
      isValid = false;
    } else if (!emailPattern.test(email)) {
      dom.errorEmail.textContent = 'Format email belum valid (contoh: nama@email.com).';
      dom.inputEmail.classList.add('has-error');
      dom.inputEmail.setAttribute('aria-invalid', 'true');
      isValid = false;
    }

    return {
      isValid: isValid,
      name: name,
      email: email
    };
  }

  /**
   * Computes counts, largest-remainder percentages summing to exactly 100%,
   * dominant style, and secondary style.
   */
  function calculateResults(answers) {
    var total = answers.length;
    var counts = { visual: 0, auditori: 0, kinestetik: 0 };
    var lastChosenIdx = { visual: -1, auditori: -1, kinestetik: -1 };

    answers.forEach(function (styleKey, idx) {
      if (Object.prototype.hasOwnProperty.call(counts, styleKey)) {
        counts[styleKey] += 1;
        lastChosenIdx[styleKey] = idx;
      }
    });

    // Largest-remainder method so percentages always sum to 100%
    var rawEntries = DATA.styleOrder.map(function (key) {
      var exact = total > 0 ? (counts[key] / total) * 100 : 0;
      var floored = Math.floor(exact);
      return {
        key: key,
        count: counts[key],
        floored: floored,
        remainder: exact - floored,
        lastIdx: lastChosenIdx[key]
      };
    });

    var remainderToDistribute = 100 - rawEntries.reduce(function (acc, item) {
      return acc + item.floored;
    }, 0);

    var byRemainder = rawEntries.slice().sort(function (a, b) {
      if (b.remainder !== a.remainder) return b.remainder - a.remainder;
      if (b.count !== a.count) return b.count - a.count;
      return b.lastIdx - a.lastIdx;
    });

    for (var i = 0; i < remainderToDistribute; i += 1) {
      byRemainder[i % byRemainder.length].floored += 1;
    }

    var percentages = {};
    rawEntries.forEach(function (item) {
      percentages[item.key] = item.floored;
    });

    // Rank styles by count desc, then displayed percentage desc, then most recently selected
    var ranked = rawEntries.slice().sort(function (a, b) {
      if (b.count !== a.count) return b.count - a.count;
      if (b.floored !== a.floored) return b.floored - a.floored;
      return b.lastIdx - a.lastIdx;
    });

    var dominantKey = ranked[0].key;
    var secondaryKey = ranked[1].key;
    var isCloseTie = ranked[0].count === ranked[1].count && ranked[0].count > 0;

    return {
      total: total,
      counts: counts,
      percentages: percentages,
      dominantKey: dominantKey,
      secondaryKey: secondaryKey,
      isCloseTie: isCloseTie,
      rankedKeys: ranked.map(function (r) { return r.key; })
    };
  }

  function renderResultScreen() {
    var res = state.result;
    var profile = DATA.styles[res.dominantKey];
    var secondaryProfile = DATA.styles[res.secondaryKey];

    // Theme & Hero
    dom.resultHeroCard.className = 'quiz-card result-hero-card theme-' + profile.key;
    dom.resultGreeting.textContent = 'Halo ' + state.lead.name + ', gaya belajarmu adalah...';
    dom.resultStyleBadge.textContent = 'Dominan ' + res.percentages[profile.key] + '%';
    dom.resultIconWrap.innerHTML = STYLE_ICONS[profile.key];
    dom.resultDominantName.textContent = profile.name;
    dom.resultDominantTagline.textContent = profile.tagline;
    dom.resultDescription.textContent = profile.description;

    if (res.isCloseTie) {
      dom.resultSecondaryNote.textContent =
        'Menarik! Skormu imbang kuat antara ' +
        profile.name +
        ' dan ' +
        secondaryProfile.name +
        ' (' +
        res.percentages[profile.key] +
        '%). Kamu bisa memadukan strategi dari kedua tipe ini.';
    } else if (res.counts[secondaryProfile.key] > 0) {
      dom.resultSecondaryNote.textContent =
        'Gaya pendukungmu adalah ' +
        secondaryProfile.name +
        ' (' +
        res.percentages[secondaryProfile.key] +
        '%), yang bagus dijadikan variasi saat mulai bosan.';
    } else {
      dom.resultSecondaryNote.textContent =
        'Kecenderungan gaya ' + profile.name + ' milikmu sangat kuat dan konsisten di seluruh situasi belajar.';
    }

    dom.resultEmailMeta.textContent = state.lead.email;

    // Score Breakdown Bars
    dom.resultScoreBars.innerHTML = '';
    DATA.styleOrder.forEach(function (key) {
      var styleObj = DATA.styles[key];
      var pct = res.percentages[key];
      var cnt = res.counts[key];
      var isDom = key === res.dominantKey;

      var row = document.createElement('div');
      row.className = 'score-row';
      row.innerHTML =
        '<div class="score-row-head">' +
          '<span class="score-style-name">' +
            '<span class="tab-dot dot-' + key + '"></span>' +
            '<span>' + styleObj.name + '</span>' +
            (isDom ? '<span class="score-dominant-tag">Dominan</span>' : '') +
          '</span>' +
          '<span class="score-numbers"><strong>' + pct + '%</strong> (' + cnt + '/' + res.total + ' jawaban)</span>' +
        '</div>' +
        '<div class="score-bar-track">' +
          '<div class="bar-fill fill-' + key + '" style="width: ' + pct + '%;"></div>' +
        '</div>';

      dom.resultScoreBars.appendChild(row);
    });

    // 5 Practical Tips
    dom.resultTipsHeading.textContent = '5 Tips Belajar Praktis untuk Tipe ' + profile.name;
    dom.resultTipsList.innerHTML = '';

    profile.tips.forEach(function (tip, idx) {
      var li = document.createElement('li');
      li.className = 'tip-item';

      var badge = document.createElement('span');
      badge.className = 'tip-index';
      badge.textContent = String(idx + 1);

      var content = document.createElement('div');
      content.className = 'tip-content';

      var strong = document.createElement('strong');
      strong.textContent = tip.title;

      var p = document.createElement('p');
      p.textContent = tip.detail;

      content.appendChild(strong);
      content.appendChild(p);
      li.appendChild(badge);
      li.appendChild(content);
      dom.resultTipsList.appendChild(li);
    });

    dom.resultPitfallText.textContent = profile.pitfall;
    dom.copyResultLabel.textContent = 'Salin Ringkasan Hasil';
  }

  function handleLeadSubmit(event) {
    event.preventDefault();
    var check = validateLeadForm();
    if (!check.isValid) {
      if (dom.inputName.classList.contains('has-error')) {
        dom.inputName.focus();
      } else {
        dom.inputEmail.focus();
      }
      return;
    }

    state.lead.name = check.name;
    state.lead.email = check.email;
    state.result = calculateResults(state.answers);

    // Fire Lead event upon valid dummy form submit
    Tracker.track('Lead', {
      lead_name: state.lead.name,
      lead_email_domain: state.lead.email.split('@')[1] || 'unknown'
    });

    renderResultScreen();
    showQuizSubScreen('result');

    // Fire CompleteRegistration upon displaying personalized result
    Tracker.track('CompleteRegistration', {
      dominant_style: state.result.dominantKey,
      visual_pct: state.result.percentages.visual,
      auditori_pct: state.result.percentages.auditori,
      kinestetik_pct: state.result.percentages.kinestetik
    });

    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     9. Copy Result Summary to Clipboard
     ======================================================================== */
  function buildSummaryText() {
    var res = state.result;
    var profile = DATA.styles[res.dominantKey];
    var lines = [
      'Hasil Kuis Gaya Belajar — BelajarPas',
      'Nama: ' + state.lead.name,
      'Gaya Belajar Dominan: ' + profile.name + ' (' + profile.tagline + ')',
      '',
      'Skor:',
      '- Visual: ' + res.percentages.visual + '% (' + res.counts.visual + '/8)',
      '- Auditori: ' + res.percentages.auditori + '% (' + res.counts.auditori + '/8)',
      '- Kinestetik: ' + res.percentages.kinestetik + '% (' + res.counts.kinestetik + '/8)',
      '',
      '5 Tips Belajar Praktis:'
    ];

    profile.tips.forEach(function (tip, idx) {
      lines.push((idx + 1) + '. ' + tip.title + ' — ' + tip.detail);
    });

    return lines.join('\n');
  }

  function handleCopySummary() {
    if (!state.result) return;
    var summary = buildSummaryText();

    function showCopiedFeedback() {
      dom.copyResultLabel.textContent = 'Ringkasan Tersalin!';
      setTimeout(function () {
        dom.copyResultLabel.textContent = 'Salin Ringkasan Hasil';
      }, 2200);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(summary).then(showCopiedFeedback).catch(function () {
        fallbackCopyText(summary);
        showCopiedFeedback();
      });
    } else {
      fallbackCopyText(summary);
      showCopiedFeedback();
    }
  }

  function fallbackCopyText(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      // Ignore fallback error
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
     10. Event Bindings & Bootstrap
     ======================================================================== */
  function toggleTrackingDrawer(forceOpen) {
    var isCurrentlyHidden = dom.trackingDrawer.classList.contains('is-hidden');
    var shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isCurrentlyHidden;
    dom.trackingDrawer.classList.toggle('is-hidden', !shouldOpen);
    dom.trackingToggleBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  }

  function bindEvents() {
    // All "Start Quiz" CTAs
    var startButtons = document.querySelectorAll('.js-start-quiz');
    startButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var source = btn.getAttribute('data-cta-source') || 'cta';
        startQuiz(source);
      });
    });

    // Return to landing
    dom.navBackLanding.addEventListener('click', showLandingView);
    dom.resultHomeBtn.addEventListener('click', showLandingView);
    dom.brandHomeLink.addEventListener('click', function (e) {
      if (state.view === 'quiz') {
        e.preventDefault();
        showLandingView();
      }
    });

    // Hero interactive preview tabs
    dom.previewTabs.forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        updateHeroPreview(tabBtn.getAttribute('data-preview-style'));
      });
    });

    // Quiz navigation
    dom.prevBtn.addEventListener('click', handlePrevQuestion);
    dom.nextBtn.addEventListener('click', handleNextQuestion);

    // Lead form
    dom.leadForm.addEventListener('submit', handleLeadSubmit);
    dom.leadBackBtn.addEventListener('click', function () {
      showQuizSubScreen('question');
      renderCurrentQuestion();
    });

    dom.inputName.addEventListener('input', function () {
      if (dom.inputName.classList.contains('has-error')) {
        dom.errorName.textContent = '';
        dom.inputName.classList.remove('has-error');
        dom.inputName.removeAttribute('aria-invalid');
      }
    });

    dom.inputEmail.addEventListener('input', function () {
      if (dom.inputEmail.classList.contains('has-error')) {
        dom.errorEmail.textContent = '';
        dom.inputEmail.classList.remove('has-error');
        dom.inputEmail.removeAttribute('aria-invalid');
      }
    });

    // Result actions
    dom.copyResultBtn.addEventListener('click', handleCopySummary);
    dom.restartQuizBtn.addEventListener('click', function () {
      startQuiz('restart_quiz');
    });

    // Tracking drawer controls
    dom.trackingToggleBtn.addEventListener('click', function () {
      toggleTrackingDrawer();
    });
    dom.trackingCloseBtn.addEventListener('click', function () {
      toggleTrackingDrawer(false);
    });
    dom.simulateUtmBtn.addEventListener('click', function () {
      Tracker.simulateDemoUTM();
    });

    // Keyboard shortcut support while on question screen (1/2/3 to select, Enter to continue)
    document.addEventListener('keydown', function (e) {
      if (state.view !== 'quiz' || state.quizStep !== 'question') return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      var q = DATA.questions[state.currentIndex];
      if (!q) return;

      if (e.key === '1' || e.key === '2' || e.key === '3') {
        var idx = parseInt(e.key, 10) - 1;
        if (q.options[idx]) {
          selectOption(q.options[idx].style);
        }
      } else if (e.key === 'Enter' && state.answers[state.currentIndex]) {
        if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
        handleNextQuestion();
      }
    });
  }

  function init() {
    cacheDOM();
    bindEvents();
    updateHeroPreview('visual');
    Tracker.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
