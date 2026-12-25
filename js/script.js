const hum = document.querySelector(".hum");
const menu = document.querySelector(".sp-nav");
hum.addEventListener("click", () => {
    hum.classList.toggle("active");
    menu.classList.toggle("open");
});

window.addEventListener("load", () => {
    const hero = document.querySelector(".hero");
    const opening = document.querySelector(".opening");
    if (!hero) return; // ヒーローがないページは何もしない
    const page = location.pathname.split("/").pop() || "index.html";
    const key = "heroSeen:" + page;
    const seen = sessionStorage.getItem(key);
    sessionStorage.setItem(key, "1");
    if (seen) {
        // 2回目以降：オープニングなし、ヒーローはすぐ表示
        if (opening) opening.style.display = "none";
        hero.classList.add("show", "instant");
    } else if (opening) {
        // 初回でオープニングがあるページ（index）
        setTimeout(() => hero.classList.add("show"), 2600);
    } else {
        // 初回でオープニングがないページ（works・about）：すぐふわっと
        hero.classList.add("show");
    }
});

// トップワークススライドショー
const mainPhoto = document.querySelector(".main-photo");
const thumbs = document.querySelectorAll(".thumbnails button");
const dotsArea = document.querySelector(".dots");

if (mainPhoto && dotsArea) {
    let current = 0;
    let timer;

    // 丸ポッチを作成
    thumbs.forEach((thumb, index) => {
        const dot = document.createElement("button");

        dot.addEventListener("click", () => {
            showSlide(index);
        });

        dotsArea.appendChild(dot);
    });

    const dots = dotsArea.querySelectorAll("button");

    // 写真切り替
    function showSlide(index) {
        current = (index + thumbs.length) % thumbs.length;

        mainPhoto.classList.add("is-fade");

        setTimeout(() => {
            mainPhoto.src = thumbs[current].querySelector("img").src;

            thumbs.forEach((thumb, i) => {
                thumb.classList.toggle("active", i === current);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
            });

            mainPhoto.classList.remove("is-fade");
        }, 300);

        restartTimer();
    }

  

    // サムネイル
    thumbs.forEach((thumb, index) => {
        thumb.addEventListener("click", () => {
            showSlide(index);
        });
    });

    // 自動再生
    function restartTimer() {
        clearInterval(timer);

        timer = setInterval(() => {
            showSlide(current + 1);
        }, 4000);
    }

    showSlide(0);
}
//
// 画面全体の画像や文字がスクロールでふわっと出てくる。

const targets = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
    },
);

targets.forEach((target) => {
    observer.observe(target);
});


// 丸カーソル
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});
document.querySelectorAll(" a, .galley-img, .contact-copy").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-big"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-big"));
});
// コンタクトコピーした後にメールアドレスの色が変わる。

const copyBtn = document.getElementById("copy-btn");
const mailText = document.getElementById("mail-text");

if (copyBtn && mailText) {
    copyBtn.addEventListener("click", () => {
        mailText.classList.add("copied");
        setTimeout(() => mailText.classList.remove("copied"), 2000);

        const range = document.createRange();
        range.selectNodeContents(mailText);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);

        navigator.clipboard.writeText(mailText.textContent);
    });
}
// 別リンクワークス画面拡大する
const lightbox = document.getElementById("lightbox");
if (lightbox) {
    const lbImg = lightbox.querySelector("img");
    document.querySelectorAll("img.zoom").forEach((img) => {
        img.addEventListener("click", () => {
            lbImg.src = img.dataset.large || img.src;
            lbImg.alt = img.alt;
            lightbox.classList.add("open");
        });
    });
    lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") lightbox.classList.remove("open");
    });
}
// home-わーくすのPCスライド。
$(function () {
    $(".pc-thumbnails").slick({
        variableWidth: true,   // 画像の元の形で並べる
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,      // 止まらず流れる
        speed: 4000,           // 大きいほどゆっくり
        cssEase: "linear",
        arrows: false,
        dots: false,
        pauseOnHover: false,
        pauseOnFocus: false,
    });
});
$(window).on("load", function () {
    $(".pc-thumbnails").slick("setPosition");
});

$(".pc-thumbnails").on("beforeChange", function (e, slick, current) {
    const width = $(slick.$slides[current]).outerWidth(true);
    slick.options.speed = width * 12; // 大きいほどゆっくり
});

// tools-contactのリンク飛ばしがうまくいくかもしれないコード
window.addEventListener("load", () => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (!target) return;
    const fix = () => target.scrollIntoView({ behavior: "instant" });
    fix();
    setTimeout(fix, 300);
    setTimeout(fix, 1000);
});
const hero = document.querySelector('.hero');
if (hero) {
  const start = () => document.body.classList.add('hero-ready');
  const match = getComputedStyle(hero).backgroundImage.match(/url\("(.+?)"\)/);
  if (match) {
    const img = new Image();
    img.onload = start;
    img.onerror = start;
    img.src = match[1];
  } else {
    start();
  }
  setTimeout(start, 3000);
}