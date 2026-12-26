/* Replace this value with the endpoint shown in your Formspree dashboard. */
window.VAYU_CONFIG = {
  formspreeEndpoint: 'https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID'
};

/* Add new portfolio projects here. The homepage shows the two projects marked featured. */
window.VAYU_PROJECTS = [
  {
    id: 'minecraft-pillars', featured: true,
    title: 'Minecraft Pillars — Round 2',
    kicker: 'MINECRAFT · FAST-PACED GAMEPLAY',
    description: 'Edited two-player Minecraft gameplay with fast pacing, sound effects, captions and background music to keep every round entertaining.',
    youtubeId: 'WQ6P900vdeI', game: 'Minecraft',
    tags: ['2-player gameplay', 'Fast pacing', 'SFX', 'Captions', 'Music']
  },
  {
    id: 'happy-humble-burger', featured: false,
    title: 'Happy Humble Burger Cult — Funny Moments',
    kicker: 'MULTIPLAYER · FUNNY EDITING',
    description: 'Turned one hour of raw gameplay from four players into a fast-paced 13-minute video with subtitles, comedy sound effects and tight pacing.',
    youtubeId: 'ZrO2QQeSluU', game: 'Multiplayer',
    tags: ['4-player gameplay', 'Funny moments', 'SFX', 'Subtitles', '13-minute edit']
  },
  {
    id: 'regret-playing-alone', featured: true,
    title: 'I REGRET PLAYING THIS GAME ALONE...',
    kicker: 'SINGLE PLAYER · FUNNY EDITING',
    description: 'Edited one hour of raw Silent Still gameplay into an 18-minute video with subtitles, comedy sound effects and carefully paced funny moments.',
    youtubeId: 'L59F207xyAA', game: 'Silent Still',
    tags: ['Single player', 'Funny moments', 'SFX', 'Subtitles', '18-minute edit']
  },
  {
    id: 'gamble-with-friends', featured: false,
    title: 'Gamble Til We Win Big Or Go Broke | Gamble with your friends',
    kicker: 'MULTIPLAYER · FUNNY EDITING',
    description: 'Edited two hours of raw gameplay from four players into a fast-paced 13-minute video with subtitles, comedy sound effects and tight pacing.',
    youtubeId: 'UsR3kUFF58s', game: 'Multiplayer',
    tags: ['4-player gameplay', 'Funny moments', 'SFX', 'Subtitles', '13-minute edit']
  }
];

(function () {
  'use strict';

  const projects = Array.isArray(window.VAYU_PROJECTS) ? window.VAYU_PROJECTS : [];

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function projectCard(project) {
    const tags = (project.tags || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join('');
    const thumb = `https://i.ytimg.com/vi/${encodeURIComponent(project.youtubeId)}/hqdefault.jpg`;
    return `
      <article class="project-card reveal">
        <div class="project-meta">
          <div class="project-kicker">${escapeHTML(project.kicker)}</div>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>
          <div class="project-tags">${tags}</div>
        </div>
        <div class="video-frame" data-video-id="${escapeHTML(project.youtubeId)}">
          <button class="video-trigger" type="button" aria-label="Play ${escapeHTML(project.title)}">
            <img src="${thumb}" alt="Video thumbnail for ${escapeHTML(project.title)}" loading="lazy" decoding="async">
            <span class="play-button" aria-hidden="true">▶</span>
            <span class="video-trigger-label">Play project · YouTube</span>
          </button>
        </div>
      </article>`;
  }

  function renderProjects() {
    document.querySelectorAll('[data-project-list]').forEach((container) => {
      const mode = container.dataset.projectList;
      const list = mode === 'featured' ? projects.filter((item) => item.featured).slice(0, 2) : projects;
      container.innerHTML = list.map(projectCard).join('');
    });
    observeReveals();
  }

  function observeReveals() {
    const pending = document.querySelectorAll('.reveal:not([data-observed])');
    if (!('IntersectionObserver' in window)) {
      pending.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    pending.forEach((element) => {
      element.dataset.observed = 'true';
      observer.observe(element);
    });
  }

  function setupNavigation() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      toggle.textContent = isOpen ? '×' : '☰';
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      toggle.textContent = '☰';
    }));
  }

  function setupVideoEmbeds() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('.video-trigger');
      if (!trigger) return;
      const frame = trigger.closest('.video-frame');
      const videoId = frame?.dataset.videoId;
      if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0`;
      iframe.title = trigger.getAttribute('aria-label') || 'Portfolio video';
      iframe.loading = 'eager';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
    });
  }

  function setupQuoteForm() {
    const form = document.querySelector('[data-quote-form]');
    if (!form) return;
    const status = form.querySelector('[data-form-status]');
    const submit = form.querySelector('[type="submit"]');

    function setStatus(message, kind) {
      status.textContent = message;
      status.className = `form-status ${kind || ''}`.trim();
    }

    function toMailto(formData) {
      const lines = [];
      for (const [key, value] of formData.entries()) {
        if (key === '_gotcha' || !value) continue;
        lines.push(`${key}: ${value}`);
      }
      const subject = encodeURIComponent(`VAYU Edits project enquiry — ${formData.get('name') || 'New client'}`);
      const body = encodeURIComponent(lines.join('\n'));
      return `mailto:vayu7327@gmail.com?subject=${subject}&body=${body}`;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const formData = new FormData(form);
      if (formData.get('_gotcha')) return;

      const endpoint = window.VAYU_CONFIG?.formspreeEndpoint || '';
      const configured = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint);

      if (!configured) {
        setStatus('The online form is ready, but email delivery needs your Formspree form ID. Opening an email draft as a temporary fallback.', '');
        window.location.href = toMailto(formData);
        return;
      }

      submit.disabled = true;
      submit.textContent = 'SENDING…';
      setStatus('Sending your project details…', '');
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          const message = Array.isArray(result.errors) ? result.errors.map((item) => item.message).join(' ') : 'Please try again or contact me directly.';
          throw new Error(message || 'Your enquiry could not be sent.');
        }
        form.reset();
        setStatus('Your enquiry has been sent. Thanks for sharing your project details!', 'success');
      } catch (error) {
        setStatus(error.message || 'Something went wrong. Please contact me directly by email or Discord.', 'error');
      } finally {
        submit.disabled = false;
        submit.textContent = 'SEND PROJECT ENQUIRY';
      }
    });
  }

  renderProjects();
  observeReveals();
  setupNavigation();
  setupVideoEmbeds();
  setupQuoteForm();
})();