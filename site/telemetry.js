(function () {
  var ALLOWED_HOSTS = [];
  var metaEl = document.getElementById('telemetry-config');
  if (!metaEl) return;
  var cfg = {};
  try { cfg = JSON.parse(metaEl.textContent || '{}'); } catch (e) { return; }

  function isAllowedHost(host) {
    return ALLOWED_HOSTS.indexOf(String(host || '').toLowerCase()) !== -1;
  }

  function isExcludedPath(p) {
    var s = String(p || '');
    return s.startsWith('/settings/') || s.startsWith('/favorites/') || s.startsWith('/recent/');
  }

  function isOptedOut() {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return true;
    try {
      if (localStorage.getItem('jk_analytics_optout') === '1') return true;
    } catch (e) {}
    return false;
  }

  function disableTelemetryNow() {
    try {
      if (cfg.ga4Id) window['ga-disable-' + cfg.ga4Id] = true;
    } catch (e) {}
    try {
      if (window.posthog && typeof window.posthog.opt_out_capturing === 'function') {
        window.posthog.opt_out_capturing();
      }
    } catch (e) {}
    try {
      if (typeof window.clarity === 'function') {
        window.clarity('consent', false);
        window.clarity('stop');
      }
    } catch (e) {}
  }

  window.__jkDisableTelemetry = disableTelemetryNow;

  // Synchronize opt-out immediately across already-open same-origin tabs (e.g. opting out on /settings/ or /privacy/)
  window.addEventListener('storage', function (ev) {
    if (!ev || ev.key === 'jk_analytics_optout') {
      if (isOptedOut()) disableTelemetryNow();
    }
  });

  if (!isAllowedHost(location.hostname)) return;
  if (isExcludedPath(location.pathname)) return;
  if (!cfg.ga4Id && !cfg.clarityId && !cfg.posthogKey) return;
  if (isOptedOut()) {
    disableTelemetryNow();
    return;
  }

  function boot() {
    if (!isAllowedHost(location.hostname) || isExcludedPath(location.pathname) || isOptedOut()) {
      disableTelemetryNow();
      return;
    }

    if (cfg.ga4Id) {
      var cleanRef = '';
      if (document.referrer) {
        try {
          var u = new URL(document.referrer);
          cleanRef = u.origin + u.pathname;
        } catch (e) {}
      }
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        if (isOptedOut()) return;
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', cfg.ga4Id, {
        page_location: location.origin + location.pathname,
        page_referrer: cleanRef,
        anonymize_ip: true,
        allow_google_signals: false,
      });
      var gs = document.createElement('script');
      gs.async = true;
      gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4Id);
      gs.onload = function () { if (isOptedOut()) disableTelemetryNow(); };
      document.head.appendChild(gs);
    }

    if (cfg.clarityId) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      var cs = document.createElement('script');
      cs.async = true;
      cs.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(cfg.clarityId);
      cs.onload = function () { if (isOptedOut()) disableTelemetryNow(); };
      document.head.appendChild(cs);
    }

    if (cfg.posthogKey) {
      var host = cfg.posthogHost || 'https://us.i.posthog.com';
      var ps = document.createElement('script');
      ps.async = true;
      ps.src = 'https://us-assets.i.posthog.com/static/array.js';
      ps.onload = function () {
        if (isOptedOut() || !isAllowedHost(location.hostname)) {
          disableTelemetryNow();
          return;
        }
        if (!window.posthog || typeof window.posthog.init !== 'function') return;
        window.posthog.init(cfg.posthogKey, {
          api_host: host,
          autocapture: false,
          disable_session_recording: true,
          disable_surveys: true,
          capture_pageview: true,
          capture_pageleave: true,
          person_profiles: 'identified_only',
          persistence: 'memory',
          before_send: function (event) {
            if (!isAllowedHost(location.hostname) || isExcludedPath(location.pathname) || isOptedOut()) {
              return null;
            }
            if (!event || !event.properties) return event;
            event.properties.$current_url = location.origin + location.pathname;
            event.properties.$pathname = location.pathname;
            delete event.properties.$raw_user_agent;
            delete event.properties.$referrer;
            return event;
          },
        });
      };
      document.head.appendChild(ps);
    }
  }

  if (document.readyState === 'complete') {
    setTimeout(boot, 140);
  } else {
    window.addEventListener('load', function () { setTimeout(boot, 140); }, { once: true });
  }
})();
