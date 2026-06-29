/* =========================
   ロード時アニメーション
========================= */
window.addEventListener("load", () => {
    setTimeout(() => {
        document.body.classList.remove("is-intro");
        document.body.classList.add("is-loaded");
    }, 400);
});


/* =========================
   フェードイン（IntersectionObserver）
========================= */
const fadeTargets = document.querySelectorAll(".fade-in");

if (fadeTargets.length) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-show");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.7
    });

    fadeTargets.forEach(target => observer.observe(target));
}


/* =========================
   ハンバーガーメニュー
========================= */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("is-open");
        menu.classList.toggle("is-open");
    });
}


/* =========================
   スクロール量でメニュー表示
========================= */
if (menuBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) {
            menuBtn.classList.add("is-visible");
        } else {
            menuBtn.classList.remove("is-visible");
        }
    });
}


/* =========================
   画像モーダル（共通）
========================= */
const thumbs = document.querySelectorAll(".thumb");
const modal = document.querySelector(".modal");

if (thumbs.length && modal) {
    const modalImg = modal.querySelector("img");

    thumbs.forEach(thumb => {
        thumb.addEventListener("click", () => {
            modal.style.display = "flex";
            modalImg.src = thumb.src;
        });
    });

    modal.addEventListener("click", () => {
        modal.style.display = "none";
        modalImg.src = "";
    });
}


/* =========================
   ページトップボタン
========================= */
const pageTopBtn = document.getElementById("pagetop");

if (pageTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            pageTopBtn.classList.add("visible");
        } else {
            pageTopBtn.classList.remove("visible");
        }
    });

    pageTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
