document.querySelectorAll('.site-nav').forEach(function (nav) {
    const button = nav.querySelector('.site-nav-toggle');
    button.addEventListener('click', function () {
        const open = nav.classList.toggle('site-nav-open');
        button.setAttribute('aria-expanded', open);
    });
});
