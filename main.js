const isMobile = window.matchMedia('(max-width: 767px)').matches;

const sections = document.querySelectorAll('.section');
const container = document.querySelector('.main');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-active');
            } else {
                entry.target.classList.remove('is-active');
            }
        });
    },
    {
        root: container,
        threshold: 0.6, // 60%見えたら切り替え
    }
);

sections.forEach(section => observer.observe(section));

/* ハンバーガーメニュー */
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('is-open');
    menu.classList.toggle('is-open');
});
