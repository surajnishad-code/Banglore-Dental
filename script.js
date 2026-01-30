document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.nav-toggle');

    if (toggle && navbar) {
        toggle.addEventListener('click', function () {
            navbar.classList.toggle('open');
        });

        document.querySelectorAll('.nav-links a').forEach(function (link) {
            link.addEventListener('click', function () {
                navbar.classList.remove('open');
            });
        });
    }

    /* Count-up animation when sec-4 scrolls into view */
    var sec4 = document.querySelector('.sec-4');
    var counters = sec4 ? sec4.querySelectorAll('.num-value') : [];
    var counted = false;
    var duration = 1800;
    var fps = 60;

    function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    function animateCounter(el) {
        var target = parseInt(el.getAttribute('data-target'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = 0;
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var elapsed = timestamp - startTime;
            var progress = Math.min(elapsed / duration, 1);
            var eased = easeOutQuart(progress);
            var current = Math.round(start + (target - start) * eased);
            el.textContent = current + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = target + suffix;
            }
        }

        requestAnimationFrame(step);
    }

    if (sec4 && counters.length && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    counters.forEach(animateCounter);
                }
            });
        }, { root: null, rootMargin: '0px', threshold: 0.2 });

        observer.observe(sec4);
    }
});
