const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

/* スクロール量で表示制御 */
window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
        menuBtn.classList.add("is-visible");
    } else {
        menuBtn.classList.remove("is-visible");
    }
});

/* クリックでメニュー開閉 */
menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("is-open");
    menu.classList.toggle("is-open");
});

/* 初期アニメーション */
window.addEventListener("load", () => {
    setTimeout(() => {
        document.body.classList.remove("is-intro");
        document.body.classList.add("is-loaded");
    }, 400);
});
