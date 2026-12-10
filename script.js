(function () {
    var b = document.querySelector('.burger'), l = document.querySelector('.links');
    if (b && l) {
        b.addEventListener('click', function () {
            var o = l.classList.toggle('open');
            b.setAttribute('aria-expanded', o);
        });
    }

    var dd = document.querySelector('.dd'), db = document.querySelector('.dd-btn');
    if (dd && db) {
        db.addEventListener('click', function () {
            var o = dd.classList.toggle('open');
            db.setAttribute('aria-expanded', o);
        });
        document.addEventListener('click', function (e) {
            if (!dd.contains(e.target)) dd.classList.remove('open');
        });
    }

    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (a) {
            a.forEach(function (x) {
                if (x.isIntersecting) {
                    x.target.classList.add('in');
                    io.unobserve(x.target);
                }
            });
        }, { threshold: .12 });
        els.forEach(function (e) { io.observe(e); });
    } else {
        els.forEach(function (e) { e.classList.add('in'); });
    }

    var s = document.querySelector('.slider');
    if (s) {
        var sl = s.querySelectorAll('.slide'), dt = s.querySelectorAll('.dot'), i = 0, t,
            eb = document.getElementById('hEyebrow'), sb = document.getElementById('hSub'), lk = document.getElementById('hLink');
        function go(n) {
            sl[i].classList.remove('on');
            dt[i].classList.remove('on');
            i = (n + sl.length) % sl.length;
            sl[i].classList.add('on');
            dt[i].classList.add('on');
            var d = sl[i].dataset;
            if (eb) eb.textContent = d.name;
            if (sb) sb.textContent = d.sub;
            if (lk) lk.href = d.href;
        }
        function play() {
            clearInterval(t);
            if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
                t = setInterval(function () { go(i + 1); }, 6000);
            }
        }
        var nextBtn = s.querySelector('.next'), prevBtn = s.querySelector('.prev');
        if (nextBtn) nextBtn.addEventListener('click', function () { go(i + 1); play(); });
        if (prevBtn) prevBtn.addEventListener('click', function () { go(i - 1); play(); });
        dt.forEach(function (d, k) { d.addEventListener('click', function () { go(k); play(); }); });
        s.addEventListener('mouseenter', function () { clearInterval(t); });
        s.addEventListener('mouseleave', play);
        play();
    }

    function check(f) {
        var ok = true;
        f.querySelectorAll('[required]').forEach(function (c) {
            var v = c.value.trim();
            var digits = v.replace(/\D/g, '');
            var bad = !v ||
                (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) ||
                (c.type === 'tel' && (digits.length < 7 || digits.length > 15)) ||
                (c.minLength > 0 && v.length < c.minLength);

            var er = f.querySelector('[data-for="' + c.name + '"]');
            c.classList.toggle('invalid', bad);
            if (er) {
                er.textContent = bad
                    ? (c.tagName === 'SELECT' ? 'Please choose an option.' : 'Please enter a valid ' + c.name + '.')
                    : '';
            }
            if (bad) ok = false;
        });
        return ok;
    }

    function send(f, subj) {
        var g = f.elements, body = '';
        [].forEach.call(g, function (c) {
            if (c.name && c.name !== 'website' && c.value) {
                body += c.name + ': ' + c.value.trim() + '\n';
            }
        });
        var okEl = f.querySelector('.ok');
        if (okEl) okEl.textContent = 'Opening your email app. Press Send there to complete your message.';
        location.href = 'mailto:info@kqubetech.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    }

    ['cform', 'enqForm'].forEach(function (id) {
        var f = document.getElementById(id);
        if (!f) return;
        f.addEventListener('submit', function (e) {
            e.preventDefault();
            if (f.elements.website && f.elements.website.value) return;
            if (check(f)) {
                var svc = f.elements.service ? f.elements.service.value : 'General';
                send(f, 'Enquiry: ' + svc);
            }
        });
    });

    var ov = document.getElementById('enqOverlay'), op = document.getElementById('enqOpen');
    if (ov && op) {
        function closeM() {
            ov.classList.remove('open');
            document.body.style.overflow = '';
            op.focus();
        }
        op.addEventListener('click', function () {
            ov.classList.add('open');
            document.body.style.overflow = 'hidden';
            var firstInput = ov.querySelector('input');
            if (firstInput) firstInput.focus();
        });
        var closeBtn = document.getElementById('enqClose');
        if (closeBtn) closeBtn.addEventListener('click', closeM);
        ov.addEventListener('click', function (e) { if (e.target === ov) closeM(); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && ov.classList.contains('open')) closeM();
        });
    }
})();