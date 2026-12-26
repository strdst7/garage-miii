/* Garage Miii — embed mode: pages opened inside a desktop window drop the site chrome. */
(function () {
  try {
    if (/[?&](embed|gmembed)=1\b/.test(location.search)) document.documentElement.classList.add("gm-embed");
  } catch (e) {}
})();
