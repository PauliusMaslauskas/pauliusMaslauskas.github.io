// LT / EN switcher. Loaded in <head> so the right language shows before first paint.
// Text comes in pairs: <span lang="lt">…</span><span lang="en">…</span>; CSS hides the other one.
// Choice order: the visitor's own pick > location (Cloudflare, cached) > browser language.
// Visitors outside Lithuania get English.
(function () {
    var html = document.documentElement;

    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    function setTitle(l) {
        var en = html.getAttribute('data-title-en');
        if (!en || !document.title) return;
        if (!html.hasAttribute('data-title-lt')) html.setAttribute('data-title-lt', document.title);
        document.title = l === 'en' ? en : html.getAttribute('data-title-lt');
    }

    function apply(l) {
        if (l === 'en') html.setAttribute('data-lang', 'en');
        else html.removeAttribute('data-lang');
        html.lang = l;
        setTitle(l);
    }

    // Search bots crawl from abroad: keep them on Lithuanian so search results stay in LT.
    var bot = /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent || '');
    var picked = get('glosto-lang');
    if (bot) picked = 'lt';
    apply(picked || get('glosto-geo') || (/^lt\b/i.test(navigator.language || '') ? 'lt' : 'en'));
    document.addEventListener('DOMContentLoaded', function () { setTitle(html.lang); });

    // First visit: ask Cloudflare where the visitor is (same site, no third party).
    if (!picked && !get('glosto-geo') && window.fetch && location.hostname.indexOf('glostoakis') !== -1) {
        fetch('/cdn-cgi/trace').then(function (r) { return r.text(); }).then(function (t) {
            var m = t.match(/^loc=([A-Z]{2})$/m);
            if (!m) return;
            var l = m[1] === 'LT' ? 'lt' : 'en';
            set('glosto-geo', l);
            if (!get('glosto-lang')) apply(l);
        }).catch(function () {});
    }

    window.toggleLang = function () {
        var next = html.lang === 'en' ? 'lt' : 'en';
        set('glosto-lang', next);
        apply(next);
    };
})();
