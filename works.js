const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

/* スクロール量で表示制御 */

if (window.innerWidth > 767) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 600) { // ← この数値が「あるところ」
            menuBtn.classList.add("is-visible");
        } else {
            menuBtn.classList.remove("is-visible");
        }
    });
}
/* クリックでメニュー開閉 */
menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("is-open");
    menu.classList.toggle("is-open");
});



const filterButtons = document.querySelectorAll('.category-list a');
const sections = document.querySelectorAll('.works-wrapper section');

filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // active 切り替え
        filterButtons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        const filter = btn.dataset.filter;

        sections.forEach(section => {
            const category = section.dataset.category;

            if (filter === 'all' || category === filter) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });
});



window.addEventListener("load", () => {
    setTimeout(() => {
        document.body.classList.remove("is-intro");
        document.body.classList.add("is-loaded");
    }, 400);
});


const thumbs = document.querySelectorAll('.thumb');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');

thumbs.forEach(img => {
    img.addEventListener('click', () => {
        modal.classList.add('is-open');
        modalImg.src = img.src;
    });
});

// モーダルをクリックしたら閉じる
modal.addEventListener('click', () => {
    modal.classList.remove('is-open');
});


const pagetopBtn = document.getElementById("pagetop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 600) {
        pagetopBtn.classList.add("visible");
    } else {
        pagetopBtn.classList.remove("visible");
    }
});

pagetopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
