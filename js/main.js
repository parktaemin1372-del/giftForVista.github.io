
/* =====================================
   AFTERLIGHT
   Main JavaScript
===================================== */

// LANGUAGE CONTENT

const translations = {

    en: {
        eyebrow: "A WORLD BEYOND THE ORDINARY",

        subtitle: "Somewhere between all the moments,<br>there is a little world that belongs to us.",

        description:
            "A collection of memories, feelings and little pieces of forever.",

        enter: "ENTER OUR WORLD",

        bottom: "MADE OF MEMORIES · KEPT BETWEEN US",

        welcomeEyebrow: "YOU MADE IT",

        welcomeTitle: "Welcome to our universe.",

        welcomeDescription:
            "This little world is still being written. Every memory has a place here.",

        back: "BACK",

        footer: "AN UNIVERSE OF TWO"
    },

    fa: {
        eyebrow: "دنیایی فراتر از دنیای معمولی",

        subtitle: "جایی میان تمام لحظه‌ها،<br>دنیای کوچکی وجود دارد که متعلق به ماست.",

        description:
            "مجموعه‌ای از خاطرات، احساسات و تکه‌های کوچکی از ابدیت.",

        enter: "ورود به دنیای ما",

        bottom: "ساخته‌شده از خاطرات · محفوظ میان ما",

        welcomeEyebrow: "بالاخره رسیدی",

        welcomeTitle: "به دنیای خودمان خوش آمدی.",

        welcomeDescription:
            "این دنیای کوچک هنوز در حال نوشته شدن است. هر خاطره اینجا جایی دارد.",

        back: "بازگشت",

        footer: "دنیای دونفره ما"
    }

};


// ELEMENTS

const languageButtons = document.querySelectorAll(".lang-btn");

const enterButton = document.getElementById("enterButton");

const backButton = document.getElementById("backButton");

const landing = document.getElementById("landing");

const welcomeScreen = document.getElementById("welcomeScreen");

const starsContainer = document.getElementById("stars");


// LANGUAGE SWITCHER

function changeLanguage(language) {

    const content = translations[language];

    if (!content) return;

    document.documentElement.lang = language;

    document.body.classList.toggle("rtl", language === "fa");

    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (content[key] !== undefined) {
            element.innerHTML = content[key];
        }

    });

    languageButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === language
        );

        button.setAttribute(
            "aria-pressed",
            button.dataset.lang === language ? "true" : "false"
        );

    });

    localStorage.setItem("afterlight-language", language);

}


// LANGUAGE BUTTON EVENTS

languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        changeLanguage(button.dataset.lang);

    });

});


// ENTER THE WORLD


enterButton.addEventListener("click", () => {

    // شروع محو شدن صفحه اول
    landing.classList.add("is-leaving");

    // بعد از پایان انیمیشن، صفحه اول مخفی شود
    setTimeout(() => {

        landing.classList.add("hidden");

        // نمایش صفحه خوشامدگویی
        welcomeScreen.classList.remove("hidden");

        // اجرای انیمیشن ورود
        welcomeScreen.classList.remove("is-entering");

        // ریست انیمیشن برای اجرای مجدد
        void welcomeScreen.offsetWidth;

        welcomeScreen.classList.add("is-entering");

    }, 900);

});



// BACK TO LANDING

backButton?.addEventListener("click", () => {

    // مخفی کردن صفحه خوشامدگویی
    welcomeScreen.classList.remove("is-entering");
    welcomeScreen.classList.add("hidden");

    // آماده‌سازی صفحه اصلی برای نمایش مجدد
    landing.classList.remove("hidden");

    // ثبت وضعیت قبلی صفحه برای اجرای Transition
    landing.offsetWidth;

    // حذف حالت خروج
    landing.classList.remove("is-leaving");

    // ریست انیمیشن نوشته‌های صفحه اصلی
    landing.classList.add("replay-intro");
    landing.offsetWidth;
    landing.classList.remove("replay-intro");

});


// RANDOM STARS

function createStars() {

    const starCount = window.innerWidth < 600 ? 35 : 75;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 8 + 5) + "px";

        star.style.animationDelay =
            (Math.random() * 5) + "s";

        star.style.animationDuration =
            (Math.random() * 4 + 3) + "s";

        fragment.appendChild(star);

    }

    starsContainer.replaceChildren(fragment);

}


// INITIALIZE

function initialize() {

    const savedLanguage = localStorage.getItem("afterlight-language");

    const initialLanguage =
        savedLanguage === "fa" ? "fa" : "en";

    changeLanguage(initialLanguage);

    createStars();

}


// START PROJECT

initialize();
