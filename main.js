document.addEventListener('DOMContentLoaded', function() {
    var navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    var navbarCollapse = document.querySelector('.navbar-collapse');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                var bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
                bsCollapse.hide();
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href').slice(1);
            var targetElement = document.getElementById(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    var navbar = document.querySelector('.navbar');
        function updateBodyPadding() {
            if (!navbar) return;
            var height = navbar.offsetHeight;
            if (document.body.style.paddingTop !== height + '') {
                document.body.style.paddingTop = height + '';
            }
        }

        function onScroll() {
            if (!navbar) return;
            if (window.scrollY > 360) {
                navbar.classList.add('navbar-scrolled');
                navbar.style.paddingTop = '0.1rem';
                navbar.style.paddingBottom = '0.1rem';
            } else {
                navbar.classList.remove('navbar-scrolled');
                navbar.style.paddingTop = '';
                navbar.style.paddingBottom = '';
            }
            window.requestAnimationFrame(updateBodyPadding);
        }

        navbar.classList.add('navbar-fixed');
        updateBodyPadding();
        window.addEventListener('resize', function () {
            window.requestAnimationFrame(updateBodyPadding);
        });
    
        if (typeof ResizeObserver !== 'undefined') {
            var ro = new ResizeObserver(function () {
                updateBodyPadding();
            });
            ro.observe(navbar);
        } else {
            var mo = new MutationObserver(function () {
                updateBodyPadding();
            });
            mo.observe(navbar, { attributes: true, childList: true, subtree: true });
        }

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
});