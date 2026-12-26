/* Remake runtime. Loaded first on every remade page.
   1. Answers the site's own API calls (fetch and XHR) from the responses recorded during the visit,
      so pages that load their content from an API still work from your copy.
   2. Tells the visitor when a link points to a page that was not remade.
   3. Holds back form submissions until you wire them to your own email or tool. */
(function () {
  var CFG = {"origin":"","pages":["/", "/about/", "/all-tools/", "/alternatives/", "/alternatives/cyberchef-alternative/", "/alternatives/ezgif-alternative/", "/alternatives/ilovepdf-alternative/", "/alternatives/smallpdf-alternative/", "/alternatives/tinypng-alternative/", "/business/", "/compare/garage-miii-vs-cloud-tools/", "/data/", "/design/", "/developer/", "/favorites/", "/files/", "/guides/", "/guides/online-file-converter-privacy-no-upload-check/", "/guides/private-browser-tools/", "/images/", "/media/", "/pdf/", "/privacy/", "/recent/", "/security/", "/settings/", "/social/", "/terms/", "/text/", "/tools/add-caption/", "/tools/add-days/", "/tools/add-text-to-image/", "/tools/age-calculator/", "/tools/ai-token-counter/", "/tools/amount-in-words/", "/tools/app-icon-generator/", "/tools/area-converter/", "/tools/ascii-converter/", "/tools/ascii-table/", "/tools/aspect-ratio/", "/tools/audio-converter/", "/tools/audio-fade/", "/tools/audio-inspector/", "/tools/audio-joiner/", "/tools/audio-pitch/", "/tools/audio-spectrogram/", "/tools/audio-speed/", "/tools/audio-tempo/", "/tools/audio-trimmer/", "/tools/audio-volume/", "/tools/audio-waveform/", "/tools/average-calculator/", "/tools/avif-to-jpg/", "/tools/avif-to-png/", "/tools/axios-generator/", "/tools/background-generator/", "/tools/barcode-generator/", "/tools/base32-encoder/", "/tools/base64-decode/", "/tools/base64/", "/tools/batch-compress/", "/tools/batch-convert/", "/tools/batch-crop/", "/tools/batch-images/", "/tools/batch-rename/", "/tools/batch-resize/", "/tools/batch-rotate/", "/tools/bill-generator/", "/tools/binary-converter/", "/tools/binaural-beats/", "/tools/blur-image/", "/tools/bmi-calculator/", "/tools/bmp-to-png/", "/tools/bold-text-generator/", "/tools/border-radius/", "/tools/break-even-calculator/", "/tools/browser-info/", "/tools/browser-mockup/", "/tools/bubble-text/", "/tools/bytes-converter/", "/tools/cagr-calculator/", "/tools/calorie-calculator/", "/tools/camel-case/", "/tools/caption-formatter/", "/tools/case-converter/", "/tools/character-counter/", "/tools/chmod-calculator/", "/tools/cidr-splitter/", "/tools/circle-crop/", "/tools/clamp-generator/", "/tools/code-point-converter/", "/tools/code-to-image/", "/tools/color-blindness-simulator/", "/tools/color-extractor/", "/tools/color-tools/", "/tools/colorize-image/", "/tools/commission-calculator/", "/tools/compound-interest/", "/tools/constant-case/", "/tools/contact-sheet/", "/tools/contrast-checker/", "/tools/conventional-commit/", "/tools/conversion-rate/", "/tools/countdown-timer/", "/tools/cpc-calculator/", "/tools/cpm-calculator/", "/tools/credit-note/", "/tools/cron-builder/", "/tools/cron-helper/", "/tools/css-blob-generator/", "/tools/css-button-generator/", "/tools/css-formatter/", "/tools/css-grid-builder/", "/tools/css-minifier/", "/tools/css-noise-generator/", "/tools/css-pattern-generator/", "/tools/css-playground/", "/tools/css-shadow/", "/tools/csv-analyzer/", "/tools/csv-chart/", "/tools/csv-cleaner/", "/tools/csv-delimiter-converter/", "/tools/csv-duplicates/", "/tools/csv-formatter/", "/tools/csv-merge-columns/", "/tools/csv-missing/", "/tools/csv-sort-filter/", "/tools/csv-split-column/", "/tools/csv-studio/", "/tools/csv-to-json/", "/tools/csv-to-sql/", "/tools/csv-to-tsv/", "/tools/csv-validator/", "/tools/ctr-calculator/", "/tools/curl-converter/", "/tools/curl-generator/", "/tools/cursive-text-generator/", "/tools/date-difference/", "/tools/decrypt-file/", "/tools/decrypt-text/", "/tools/dice-roller/", "/tools/diff-checker/", "/tools/discount-calculator/", "/tools/docx-to-pdf/", "/tools/dot-case/", "/tools/dpi-calculator/", "/tools/dtmf-generator/", "/tools/duotone-generator/", "/tools/duplicate-files/", "/tools/duplicate-word-finder/", "/tools/duration-calculator/", "/tools/ean-barcode/", "/tools/edge-detection/", "/tools/electricity-cost-calculator/", "/tools/emboss-image/", "/tools/emi-calculator/", "/tools/encrypt-file/", "/tools/encrypt-text/", "/tools/env-validator/", "/tools/exif-remover/", "/tools/exif-viewer/", "/tools/expense-report/", "/tools/exponent-calculator/", "/tools/extract-audio/", "/tools/extract-emails/", "/tools/extract-hashtags/", "/tools/extract-mentions/", "/tools/extract-numbers/", "/tools/extract-phone-numbers/", "/tools/extract-urls/", "/tools/factorial-calculator/", "/tools/fancy-text-generator/", "/tools/fancy-to-plain-text/", "/tools/favicon-generator/", "/tools/fetch-generator/", "/tools/file-compare/", "/tools/file-hash/", "/tools/file-inspector/", "/tools/file-size-analyzer/", "/tools/file-type-detector/", "/tools/film-grain/", "/tools/find-replace/", "/tools/folder-inspector/", "/tools/font-inspector/", "/tools/font-pairing/", "/tools/fraction-calculator/", "/tools/freelance-rate-calculator/", "/tools/frequency-sweep/", "/tools/fuel-cost-calculator/", "/tools/gamma-correction/", "/tools/gcd-lcm/", "/tools/gif-frames/", "/tools/gif-maker-media/", "/tools/gif-maker/", "/tools/gif-to-png/", "/tools/git-branch-name/", "/tools/git-commands/", "/tools/github-url-parser/", "/tools/gitignore-generator/", "/tools/glassmorphism-generator/", "/tools/golden-ratio/", "/tools/gradient-generator/", "/tools/graphql-formatter/", "/tools/grayscale-image/", "/tools/green-screen-remover/", "/tools/grid-calculator/", "/tools/halftone-generator/", "/tools/har-analyzer/", "/tools/hash-generator/", "/tools/hashtag-formatter/", "/tools/hex-decoder/", "/tools/hex-encoder/", "/tools/hex-viewer/", "/tools/html-decode/", "/tools/html-entities/", "/tools/html-formatter/", "/tools/html-minifier/", "/tools/html-playground/", "/tools/html-to-markdown/", "/tools/html-to-pdf/", "/tools/http-client/", "/tools/http-headers-reference/", "/tools/http-status/", "/tools/httpie-generator/", "/tools/hue-shift/", "/tools/image-border/", "/tools/image-color-blindness/", "/tools/image-combine/", "/tools/image-compare/", "/tools/image-compress/", "/tools/image-convert/", "/tools/image-crop/", "/tools/image-dimensions/", "/tools/image-effects/", "/tools/image-filters/", "/tools/image-flip/", "/tools/image-metadata/", "/tools/image-optimizer/", "/tools/image-palette/", "/tools/image-pixelate/", "/tools/image-redact/", "/tools/image-resize/", "/tools/image-rotate/", "/tools/image-savings-calculator/", "/tools/image-split/", "/tools/image-to-ascii/", "/tools/image-to-base64/", "/tools/image-to-ico/", "/tools/image-transform/", "/tools/image-viewer/", "/tools/image-watermark/", "/tools/images-to-pdf/", "/tools/inflation-calculator/", "/tools/instagram-post-image/", "/tools/instagram-story-image/", "/tools/invert-image/", "/tools/invoice-generator/", "/tools/invoice-hours/", "/tools/ip-converter/", "/tools/ip-range-to-cidr/", "/tools/ipv6-calculator/", "/tools/iso-8601-formatter/", "/tools/italic-text-generator/", "/tools/javascript-playground/", "/tools/jpg-to-png/", "/tools/jpg-to-webp/", "/tools/json-diff/", "/tools/json-escape/", "/tools/json-flatten/", "/tools/json-formatter/", "/tools/json-minifier/", "/tools/json-path/", "/tools/json-schema/", "/tools/json-sort-keys/", "/tools/json-studio/", "/tools/json-to-csv/", "/tools/json-to-sql/", "/tools/json-to-typescript/", "/tools/json-unescape/", "/tools/json-unflatten/", "/tools/json-validator/", "/tools/json-viewer/", "/tools/jwt-decoder/", "/tools/jwt-generator/", "/tools/jwt-inspect/", "/tools/kebab-case/", "/tools/key-pair-generator/", "/tools/keyboard-tester/", "/tools/laptop-mockup/", "/tools/length-converter/", "/tools/line-break-formatter/", "/tools/line-counter/", "/tools/line-numbers/", "/tools/linkedin-banner-image/", "/tools/linkedin-post-image/", "/tools/loan-calculator/", "/tools/logarithm-calculator/", "/tools/lorem-ipsum/", "/tools/lowercase/", "/tools/macos-window-frame/", "/tools/markdown-diff/", "/tools/markdown-editor/", "/tools/markdown-formatter/", "/tools/markdown-link-extractor/", "/tools/markdown-preview/", "/tools/markdown-table-generator/", "/tools/markdown-to-html/", "/tools/markdown-to-pdf/", "/tools/markdown-toc/", "/tools/markup-calculator/", "/tools/meme-generator/", "/tools/mesh-gradient-generator/", "/tools/meta-tag-previewer/", "/tools/metronome/", "/tools/mime-lookup/", "/tools/mock-csv/", "/tools/mock-data-generator/", "/tools/mock-json/", "/tools/modulo-calculator/", "/tools/morse-code/", "/tools/mortgage-calculator/", "/tools/mute-video/", "/tools/nanoid-generator/", "/tools/neo-brutalism-generator/", "/tools/neumorphism-generator/", "/tools/noise-generator/", "/tools/noise-texture-generator/", "/tools/normalize-audio/", "/tools/number-base-converter/", "/tools/number-to-words/", "/tools/octal-converter/", "/tools/og-image-maker/", "/tools/pace-calculator/", "/tools/packing-slip/", "/tools/palette-generator/", "/tools/paragraph-counter/", "/tools/pascal-case/", "/tools/passphrase-generator/", "/tools/password-generator/", "/tools/path-case/", "/tools/pattern-generator/", "/tools/pdf-add-date/", "/tools/pdf-annotate/", "/tools/pdf-attachments/", "/tools/pdf-bates/", "/tools/pdf-booklet/", "/tools/pdf-change-password/", "/tools/pdf-color-space/", "/tools/pdf-compare/", "/tools/pdf-compress/", "/tools/pdf-crop/", "/tools/pdf-delete-blank/", "/tools/pdf-delete-pages/", "/tools/pdf-duplicate/", "/tools/pdf-editor/", "/tools/pdf-extract-odd-even/", "/tools/pdf-extract/", "/tools/pdf-flatten/", "/tools/pdf-fonts/", "/tools/pdf-header-footer/", "/tools/pdf-images/", "/tools/pdf-inspector/", "/tools/pdf-interleave/", "/tools/pdf-margins/", "/tools/pdf-merge/", "/tools/pdf-n-up/", "/tools/pdf-organizer/", "/tools/pdf-page-counter/", "/tools/pdf-page-dimensions/", "/tools/pdf-page-numbers/", "/tools/pdf-presentation/", "/tools/pdf-protect/", "/tools/pdf-redact/", "/tools/pdf-remove-metadata/", "/tools/pdf-reorder/", "/tools/pdf-resize/", "/tools/pdf-restrict/", "/tools/pdf-reverse/", "/tools/pdf-rotate/", "/tools/pdf-screenshot/", "/tools/pdf-sign/", "/tools/pdf-size-analyzer/", "/tools/pdf-split/", "/tools/pdf-structure/", "/tools/pdf-studio/", "/tools/pdf-to-html/", "/tools/pdf-to-images/", "/tools/pdf-to-jpg/", "/tools/pdf-to-png/", "/tools/pdf-to-text/", "/tools/pdf-to-webp/", "/tools/pdf-unlock/", "/tools/pdf-version/", "/tools/pdf-viewer/", "/tools/pdf-watermark/", "/tools/pdf-word-counter/", "/tools/percentage-calculator/", "/tools/percentage-change/", "/tools/percentile-calculator/", "/tools/phone-mockup/", "/tools/photo-editor/", "/tools/photo-to-sketch/", "/tools/pin-generator/", "/tools/pixel-art-maker/", "/tools/placeholder-image/", "/tools/png-to-jpg/", "/tools/png-to-webp/", "/tools/pomodoro-timer/", "/tools/posterize-image/", "/tools/pptx-to-pdf/", "/tools/prime-checker/", "/tools/profile-picture-maker/", "/tools/profit-margin/", "/tools/proforma-invoice/", "/tools/prompt-cleaner/", "/tools/proportion-calculator/", "/tools/purchase-order/", "/tools/px-to-rem/", "/tools/qr-generator/", "/tools/qr-scanner/", "/tools/quadratic-solver/", "/tools/query-string-builder/", "/tools/query-string-parser/", "/tools/quote-generator/", "/tools/random-base64/", "/tools/random-color/", "/tools/random-hex/", "/tools/random-name/", "/tools/random-number/", "/tools/random-picker/", "/tools/random-string/", "/tools/ratio-calculator/", "/tools/reading-time/", "/tools/receipt-generator/", "/tools/regex-escape/", "/tools/regex-library/", "/tools/regex-match-extractor/", "/tools/regex-splitter/", "/tools/regex-tester/", "/tools/relative-time/", "/tools/remove-background/", "/tools/remove-duplicate-lines/", "/tools/remove-empty-lines/", "/tools/remove-extra-spaces/", "/tools/remove-metadata/", "/tools/remove-silence/", "/tools/remove-white-background/", "/tools/repeated-phrase-finder/", "/tools/resolution-calculator/", "/tools/responsive-font-calculator/", "/tools/revenue-calculator/", "/tools/reverse-audio/", "/tools/reverse-lines/", "/tools/roas-calculator/", "/tools/robots-txt-generator/", "/tools/roi-calculator/", "/tools/roman-numerals/", "/tools/rot13/", "/tools/rounded-corners/", "/tools/rsa-key-generator/", "/tools/rule-of-72/", "/tools/salary-calculator/", "/tools/savings-goal/", "/tools/schema-jsonld-generator/", "/tools/scientific-calculator/", "/tools/screen-recorder/", "/tools/screenshot-stitch-horizontal/", "/tools/screenshot-stitch-vertical/", "/tools/screenshot-studio/", "/tools/secret-generator/", "/tools/semver-calculator/", "/tools/semver-parser/", "/tools/sentence-case/", "/tools/sentence-counter/", "/tools/sepia-filter/", "/tools/sharpen-image/", "/tools/shuffle-lines/", "/tools/signature-extractor/", "/tools/simple-interest/", "/tools/sip-calculator/", "/tools/slug-generator/", "/tools/small-caps-text/", "/tools/smart-quotes/", "/tools/snake-case/", "/tools/social-character-counter/", "/tools/social-image-maker/", "/tools/social-image-resizer/", "/tools/solarize-image/", "/tools/sort-lines/", "/tools/spacing-calculator/", "/tools/speed-converter/", "/tools/split-bill/", "/tools/sprite-sheet-generator/", "/tools/sql-formatter/", "/tools/sql-in-clause/", "/tools/sql-insert-generator/", "/tools/sql-minifier/", "/tools/ssh-key-generator/", "/tools/standard-deviation/", "/tools/statistics-calculator/", "/tools/stereo-to-mono/", "/tools/stopwatch/", "/tools/strikethrough-text/", "/tools/strip-html-tags/", "/tools/subnet-calculator/", "/tools/svg-inspector/", "/tools/svg-optimizer/", "/tools/svg-to-jsx/", "/tools/svg-to-png/", "/tools/svg-tools/", "/tools/tailwind-color-shades/", "/tools/temperature-converter/", "/tools/text-analyzer/", "/tools/text-cleaner/", "/tools/text-diff/", "/tools/text-favicon/", "/tools/text-redactor/", "/tools/text-shadow-generator/", "/tools/text-to-pdf/", "/tools/text-to-speech-local/", "/tools/thread-splitter/", "/tools/threshold-image/", "/tools/time-calculator/", "/tools/timer/", "/tools/timestamp-converter/", "/tools/timezone-converter/", "/tools/tip-calculator/", "/tools/title-case/", "/tools/toml-to-json/", "/tools/tone-generator/", "/tools/totp-generator/", "/tools/trim-whitespace/", "/tools/tsv-to-csv/", "/tools/type-scale/", "/tools/unicode-converter/", "/tools/unicode-inspector/", "/tools/unit-converter/", "/tools/unit-price/", "/tools/unix-timestamp/", "/tools/upc-barcode/", "/tools/uppercase/", "/tools/upside-down-text/", "/tools/url-cleaner/", "/tools/url-decoder/", "/tools/url-encoder/", "/tools/url-parser/", "/tools/user-agent/", "/tools/utm-builder/", "/tools/utm-cleaner/", "/tools/uuid-generator/", "/tools/vat-calculator/", "/tools/vcard-qr/", "/tools/video-compress/", "/tools/video-converter/", "/tools/video-crop/", "/tools/video-frames/", "/tools/video-inspector/", "/tools/video-resize/", "/tools/video-rotate/", "/tools/video-speed/", "/tools/video-thumbnails/", "/tools/video-to-gif/", "/tools/video-trim/", "/tools/viewport-calculator/", "/tools/vignette-effect/", "/tools/voice-recorder/", "/tools/volume-converter/", "/tools/wcag-contrast-matrix/", "/tools/webcam-photo/", "/tools/webcam-recorder/", "/tools/webp-to-jpg/", "/tools/webp-to-png/", "/tools/week-number/", "/tools/weight-converter/", "/tools/weighted-average/", "/tools/whitespace-visualizer/", "/tools/wifi-qr/", "/tools/windows-window-frame/", "/tools/word-counter/", "/tools/working-days/", "/tools/world-clock/", "/tools/x-header-image/", "/tools/x-post-image/", "/tools/xml-formatter/", "/tools/xml-validator/", "/tools/yaml-formatter/", "/tools/yaml-json/", "/tools/youtube-banner-image/", "/tools/youtube-thumbnail-image/", "/tools/zip-browser/", "/tools/zip-create/", "/tools/zip-tool/", "/utilities/"],"net":{"POST /cdn-cgi/rum? #2d0f3dd1":{"file":"/_remake/net/3d83d910b181.txt","status":204,"type":"text/plain"},"POST /cdn-cgi/rum? #55190cca":{"file":"/_remake/net/00bba50d881d.txt","status":204,"type":"text/plain"}}};
  window.__REMAKE__ = CFG;

  function fnv(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16);
  }
  function pad(h) {
    while (h.length < 8) h = "0" + h;
    return h;
  }
  function original(url) {
    try {
      var u = new URL(url, location.href);
      if (u.origin === location.origin) return CFG.origin + u.pathname + u.search;
      return u.href;
    } catch (e) {
      return url;
    }
  }
  function lookup(method, url, body) {
    var key = (method || "GET").toUpperCase() + " " + original(url);
    if (body && typeof body === "string") {
      var withBody = CFG.net[key + " #" + pad(fnv(body))];
      if (withBody) return withBody;
    }
    return CFG.net[key] || null;
  }

  if (window.fetch) {
    var realFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        var url = typeof input === "string" ? input : input && input.url;
        var method = (init && init.method) || (input && input.method) || "GET";
        var body = init && typeof init.body === "string" ? init.body : "";
        var hit = url && lookup(method, url, body);
        if (hit) {
          return realFetch(hit.file).then(function (res) {
            return res.blob().then(function (blob) {
              return new Response(blob, { status: hit.status || 200, headers: { "content-type": hit.type || blob.type } });
            });
          });
        }
      } catch (e) {}
      return realFetch(input, init);
    };
  }

  var XHR = window.XMLHttpRequest && window.XMLHttpRequest.prototype;
  if (XHR) {
    var open = XHR.open;
    var send = XHR.send;
    XHR.open = function (method, url) {
      this.__remake = { method: method, url: url, args: arguments };
      return open.apply(this, arguments);
    };
    XHR.send = function (body) {
      var r = this.__remake;
      var hit = r && lookup(r.method, r.url, typeof body === "string" ? body : "");
      if (hit) {
        var args = Array.prototype.slice.call(r.args);
        args[0] = "GET";
        args[1] = hit.file;
        open.apply(this, args);
        return send.call(this);
      }
      return send.apply(this, arguments);
    };
  }

  try {
    if (navigator.serviceWorker) navigator.serviceWorker.register = function () { return Promise.reject(new Error("Service workers are off in a remake.")); };
    navigator.sendBeacon = function () { return true; };
  } catch (e) {}

  function remade(path) {
    var p = path.replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
    for (var i = 0; i < CFG.pages.length; i++) {
      var q = CFG.pages[i].split("?")[0].replace(/\/+$/, "") || "/";
      if (q === p) return true;
    }
    return /^\/_remake(\/|$)/.test(path);
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.defaultPrevented) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;
      var u;
      try { u = new URL(href, location.href); } catch (err) { return; }
      if (u.origin !== location.origin) return;
      if (/\.[a-z0-9]{2,5}$/i.test(u.pathname) && !/\.html?$/i.test(u.pathname)) return;
      if (!remade(u.pathname)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var note = document.createElement("div");
        note.textContent = "This page isn't part of this remake.";
        note.setAttribute("style", "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#15171b;color:#fff;font:500 14px/1.4 system-ui,sans-serif;padding:12px 16px;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.25)");
        document.body.appendChild(note);
        setTimeout(function () { note.remove(); }, 2600);
      }
    },
    true,
  );

  document.addEventListener(
    "submit",
    function (e) {
      var form = e.target;
      if (form && form.hasAttribute && form.hasAttribute("data-remake-live")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var note = document.createElement("div");
      note.textContent = "This form isn't connected yet.";
      note.setAttribute("style", "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483647;background:#15171b;color:#fff;font:500 14px/1.4 system-ui,sans-serif;padding:12px 16px;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.25)");
      document.body.appendChild(note);
      setTimeout(function () { note.remove(); }, 4000);
    },
    true,
  );
})();
