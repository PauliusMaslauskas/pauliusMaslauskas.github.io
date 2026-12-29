// Meta Pixel, loaded only after the visitor accepts (EU consent rules).
// Events: PageView everywhere, ViewContent on a lamp page, Contact on /go/NN/ (the PASITEIRAUTI button).
// The choice is kept in localStorage 'glosto-consent' ('yes' / 'no'); no banner once answered.
(function () {
    var PIXEL_ID = '1161876833258560'; // dataset glostoakis.lt

    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

    var bot = /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent || '');
    var go = location.pathname.match(/^\/go\/(\d+)\//);

    function start() {
        if (window.fbq) return;
        /* Meta's standard loader */
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', PIXEL_ID);
        fbq('track', 'PageView');
        if (go) {
            fbq('track', 'Contact', { content_ids: [go[1]], content_type: 'product', content_name: 'MODEL ' + go[1] });
            return;
        }
        var model = document.body && document.body.getAttribute('data-model');
        if (!model) return;
        // Price is read from the page ("Kaina: 312 €"), so it stays right when prices change.
        var price = (document.body.textContent.match(/Kaina:\s*([\d\s\u00a0]+)\s*€/) || [])[1];
        var data = { content_ids: [model], content_type: 'product', content_name: 'MODEL ' + model };
        if (price) { data.value = parseInt(price.replace(/\D/g, ''), 10); data.currency = 'EUR'; }
        fbq('track', 'ViewContent', data);
    }

    function banner() {
        var css = document.createElement('style');
        css.textContent =
            '.consent{position:fixed;left:16px;right:16px;bottom:16px;max-width:520px;margin:0 auto;z-index:50;' +
            'background:var(--bg);color:var(--ink);border:1px solid var(--ink);padding:16px;font-family:monospace;' +
            'font-size:12px;line-height:1.6}' +
            '.consent p{margin:0 0 12px}' +
            '.consent .row{display:flex;align-items:flex-end}' +
            '.consent a{color:inherit;margin-left:auto;line-height:1}' +
            '.consent button{font:inherit;letter-spacing:.15em;background:transparent;color:var(--ink);' +
            'border:1px solid var(--ink);padding:8px 14px;margin-right:8px;cursor:pointer}' +
            '.consent button.yes{background:var(--ink);color:var(--bg)}';
        document.head.appendChild(css);
        var el = document.createElement('div');
        el.className = 'consent';
        el.innerHTML =
            '<p><span lang="lt">Ši svetainė naudoja slapukus statistikos ir rinkodaros tikslais.</span>' +
            '<span lang="en">This site uses cookies for statistics and marketing.</span></p>' +
            '<div class="row">' +
            '<button class="yes"><span lang="lt">SUTINKU</span><span lang="en">ACCEPT</span></button>' +
            '<button class="no"><span lang="lt">NE, AČIŪ</span><span lang="en">NO, THANKS</span></button>' +
            '<a href="/privatumas/"><span lang="lt">Daugiau</span><span lang="en">More</span></a>' +
            '</div>';
        el.querySelector('.yes').onclick = function () { set('glosto-consent', 'yes'); el.remove(); start(); };
        el.querySelector('.no').onclick = function () { set('glosto-consent', 'no'); el.remove(); };
        document.body.appendChild(el);
    }

    // "Pakeisti pasirinkimą" link on /privatumas/ calls this to show the banner again.
    window.glostoConsentReset = function () {
        try { localStorage.removeItem('glosto-consent'); } catch (e) {}
        if (!document.querySelector('.consent')) banner();
    };

    var choice = get('glosto-consent');
    if (choice === 'yes') {
        if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
    } else if (!choice && !bot && !go) {
        if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner);
    }
})();
