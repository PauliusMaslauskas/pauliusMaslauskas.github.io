// Care & safety text from the printed care cards, shared by every product page.
// A page opts in with  <section class="care" data-power="12v"></section>  (or "220v").
// Edit the wording here once and every product page follows. Each text has LT and EN;
// js/lang.js + CSS show the one that matches the chosen language.
(function () {
    var EMAIL = '<a href="mailto:labas@glostoakis.lt">labas@glostoakis.lt</a>';

    var TEXT = {
        lt: {
            title: 'Priežiūra ir sauga',
            careHead: 'Kad šviestuvas gyvuotų ilgai:',
            safetyHead: 'Kad šviestų saugiai:',
            care: [
                'Dulkes valykite sausa arba vos drėgna šluoste. Valiklių nenaudokite.',
                'Betonas yra porėtas, todėl nemėgsta vandens, riebalų ir dažančių skysčių.',
                'Šviestuvas sunkus, todėl pernešdami laikykite už pagrindo, ne už laido.',
                'Statykite ant lygaus, tvirto paviršiaus.',
                'Skirtas naudoti tik sausose vidaus patalpose.',
                'Smulkios poros ir atspalvių skirtumai yra natūrali betono dalis.',
                'Kiekvienas gaminys turi savo tekstūrą – tai ne defektas.'
            ],
            safety: {
                '12v': [
                    '<b>Maitinimas:</b> 12 V DC per pridedamą adapterį (jungiamas į 220–240 V ~ 50 Hz lizdą).',
                    'Naudokite tik pridedamą adapterį. Keisdami rinkitės tokį patį: 12 V DC, ne mažiau kaip 1,0 A.',
                    // "iki 12 W" = adapter maximum (12 V × 1,0 A); replace with the exact LED wattage if known.
                    '<b>Šviesos šaltinis:</b> 12 V LED, iki 12 W. Nejunkite šviestuvo tiesiai į elektros tinklą.',
                    'Ilgai nenaudodami ištraukite adapterį iš lizdo.',
                    '<b>Kilus klausimams rašykite:</b> ' + EMAIL
                ],
                '220v': [
                    '<b>Maitinimas:</b> 220–240 V ~ 50 Hz. Nenaudokite šviestuvo, jei pažeistas laidas ar kištukas.',
                    'Prieš keisdami lemputę ištraukite kištuką iš lizdo ir palaukite, kol lemputė atvės.',
                    '<b>Kilus klausimams rašykite:</b> ' + EMAIL
                ]
            }
        },
        en: {
            title: 'Care and safety',
            careHead: 'To make your lamp last:',
            safetyHead: 'To keep it safe:',
            care: [
                'Dust with a dry or barely damp cloth. Do not use cleaning products.',
                'Concrete is porous, so keep it away from water, grease and staining liquids.',
                'The lamp is heavy: carry it by the base, not by the cable.',
                'Place it on a flat, sturdy surface.',
                'For use in dry indoor spaces only.',
                'Small pores and differences in shade are a natural part of concrete.',
                'Every piece has its own texture – this is not a defect.'
            ],
            safety: {
                '12v': [
                    '<b>Power:</b> 12 V DC through the included adapter (plugs into a 220–240 V ~ 50 Hz socket).',
                    'Use only the included adapter. If you replace it, choose the same type: 12 V DC, at least 1.0 A.',
                    '<b>Light source:</b> 12 V LED, up to 12 W. Do not connect the lamp directly to the mains.',
                    'Unplug the adapter when the lamp is not used for a long time.',
                    '<b>Questions? Write to:</b> ' + EMAIL
                ],
                '220v': [
                    '<b>Power:</b> 220–240 V ~ 50 Hz. Do not use the lamp if the cable or plug is damaged.',
                    'Before changing the bulb, unplug the lamp and wait for the bulb to cool down.',
                    '<b>Questions? Write to:</b> ' + EMAIL
                ]
            }
        }
    };

    function paragraphs(lines) {
        return lines.map(function (l) { return '<p>' + l + '</p>'; }).join('');
    }

    function block(lang, power) {
        var t = TEXT[lang];
        return '<div lang="' + lang + '">' +
            '<h2>' + t.title + '</h2>' +
            '<div class="care-cols">' +
                '<div><h4>' + t.careHead + '</h4>' + paragraphs(t.care) + '</div>' +
                '<div><h4>' + t.safetyHead + '</h4>' + paragraphs(t.safety[power]) + '</div>' +
            '</div></div>';
    }

    document.querySelectorAll('.care[data-power]').forEach(function (el) {
        var power = el.dataset.power;
        if (!TEXT.lt.safety[power]) {
            console.warn('care.js: unknown data-power "' + power + '", use "12v" or "220v"');
            return;
        }
        el.innerHTML = block('lt', power) + block('en', power);
    });
})();
