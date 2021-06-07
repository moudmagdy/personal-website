const titleSpans = document.querySelectorAll('.info__title h1 > span > span');
var a = 0;
titleSpans.forEach((span) => {

    setTimeout(function () {
        span.classList.add('animate__animated', 'animate__bounceIn');
        span.style.opacity = '1';
    }, a);
    a = a + 100;

    span.addEventListener('mouseenter', () => {
        span.classList.add('animate__animated', 'animate__rubberBand');
    });

    span.addEventListener('animationend', () => {
        span.classList.remove('animate__animated', 'animate__rubberBand', 'animate__bounceIn');
    });
});

// const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
// mediaQuery.addEventListener('change', () => {
//     console.log(mediaQuery.media, mediaQuery.matches);
//     // Stop JavaScript-based animations.
// });