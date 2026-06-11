// ^ Write your JavaScript code here
// ==========================
// Dark Mode Toggle
// ==========================
let themeBtn = document.getElementById("theme-toggle-button");
let settingsToggle = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettings = document.getElementById("close-settings");

settingsToggle.addEventListener("click", function() {
    settingsSidebar.classList.remove("translate-x-full");
});

closeSettings.addEventListener("click", function() {
    settingsSidebar.classList.add("translate-x-full");
});
document.addEventListener("click", function(e) {

    if (!settingsSidebar.contains(e.target) &&
        !settingsToggle.contains(e.target)
    ) {

        settingsSidebar.classList.add("translate-x-full");

    }

});
themeBtn.addEventListener("click", function() {

    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.setAttribute("aria-pressed", "true");
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.setAttribute("aria-pressed", "false");
    }

});

// تحميل الوضع المحفوظ
if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
    themeBtn.setAttribute("aria-pressed", "true");
}

let navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        let targetSection = document.querySelector(
            this.getAttribute("href")
        );

        targetSection.scrollIntoView({
            behavior: "smooth"
        });

    });

});
let header = document.getElementById("header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {
        header.classList.add("shadow-xl");
    } else {
        header.classList.remove("shadow-xl");
    }

});
let counters = document.querySelectorAll(".counter");

counters.forEach(function(counter) {

    let target = Number(counter.innerHTML);
    let count = 0;

    let interval = setInterval(function() {

        count++;

        counter.innerHTML = count + "+";

        if (count === target) {
            clearInterval(interval);
        }

    }, 50);

});
let progressBars = document.querySelectorAll(".skill-progress");

progressBars.forEach(function(bar) {

    let width = bar.style.width;

    bar.style.width = "0";

    setTimeout(function() {
        bar.style.width = width;
        bar.style.transition = "1.5s";
    }, 300);

});
let reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", reveal);

function reveal() {

    reveals.forEach(function(element) {

        let windowHeight = window.innerHeight;

        let top = element.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}
let fontOptions = document.querySelectorAll(".font-option");

fontOptions.forEach(function(btn) {

    btn.addEventListener("click", function() {

        let fontName = btn.dataset.font;

        if (fontName == "tajawal") {
            document.body.style.fontFamily = "'Tajawal', sans-serif";
        } else if (fontName == "cairo") {
            document.body.style.fontFamily = "'Cairo', sans-serif";
        } else if (fontName == "alexandria") {
            document.body.style.fontFamily = "'Alexandria', sans-serif";
        }

    });

});
let colors = [
    "#8b5cf6",
    "#3b82f6",
    "#10b981",
    "#f59e0b",
    "#ef4444"
];

let colorsGrid = document.getElementById("theme-colors-grid");

colors.forEach(function(color) {

    colorsGrid.innerHTML += `
    
    <button
        class="theme-color w-10 h-10 rounded-full border-2 border-white shadow-md"
        data-color="${color}"
        style="background:${color}"
    ></button>
    
    `;

});
let themeButtons = document.querySelectorAll(".theme-color");



document.querySelectorAll(".theme-color").forEach(function(btn) {

    btn.addEventListener("click", function() {

        let color = btn.dataset.color;

        document.documentElement.style.setProperty(
            "--color-primary",
            color
        );

        document.documentElement.style.setProperty(
            "--color-secondary",
            color
        );

        document.documentElement.style.setProperty(
            "--color-accent",
            color
        );

    });

});
let resetBtn = document.getElementById("reset-settings");

resetBtn.addEventListener("click", function() {

    document.documentElement.style.setProperty(
        "--color-primary",
        "#6366f1"
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        "#8b5cf6"
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        "#a855f7"
    );

    document.body.style.fontFamily = "'Tajawal', sans-serif";

});
let menuButton = document.getElementById("menuButton");


let links = document.querySelectorAll(".nav-link");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        links.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
document.addEventListener("DOMContentLoaded", function() {

    let menuButton = document.getElementById("menuButton");
    let mobileMenu = document.getElementById("mobileMenu");

    menuButton.addEventListener("click", function() {

        mobileMenu.classList.toggle("hidden");

    });

});
document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.getElementById("testimonials-carousel");
    const cards = carousel.querySelectorAll(".testimonial-card");
    const nextBtn = document.getElementById("next-testimonial");
    const prevBtn = document.getElementById("prev-testimonial");
    const indicators = document.querySelectorAll(".carousel-indicator");

    let currentIndex = 0;
    const totalCards = cards.length;

    // دالة لمعرفة كم كارت يظهر في الشاشة حالياً بناءً على كلاسات Tailwind المتواجدة عندك
    function getVisibleCardsCount() {
        if (window.innerWidth >= 1024) return 3; // lg:w-1/3
        if (window.innerWidth >= 640) return 2; // sm:w-1/2
        return 1; // w-full
    }

    // الدالة الأساسية لتحريك السلايدر وتحديث الـ Indicators
    function updateSlider() {
        const visibleCards = getVisibleCardsCount();
        const maxIndex = totalCards - visibleCards;

        // التأكد من أن المؤشر الحالي لا يتخطى الحد الأقصى المسموح به للحركة
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        if (currentIndex < 0) {
            currentIndex = 0;
        }

        // حساب نسبة التحريك بناءً على حجم الكروت
        // بما أن اتجاه الكاروسيل يبدو أنه RTL أو LTR، الـ transform بالـ percentage هو الحل الأضمن والمثالي
        const movePercentage = currentIndex * (100 / visibleCards);

        // إذا كانت الصفحة عربية (RTL) نقوم بعكس القيمة لجعل التحريك في الاتجاه الصحيح
        const isRTL = document.documentElement.dir === "rtl" || document.body.style.direction === "rtl";
        carousel.style.transform = `translateX(${isRTL ? movePercentage : -movePercentage}%)`;

        // تحديث الأزرار (إخفاء/إظهار) عند الوصول للبداية أو النهاية (اختياري، يمنع السحب في الفراغ)
        if (prevBtn && nextBtn) {
            // السهم الأيمن (السابق في RTL يعني العودة للبداية)
            prevBtn.style.opacity = currentIndex === 0 ? "0.5" : "1";
            prevBtn.style.pointerEvents = currentIndex === 0 ? "none" : "auto";

            // السهم الأيسر (التالي في RTL يعني الذهاب للنهاية)
            nextBtn.style.opacity = currentIndex >= maxIndex ? "0.5" : "1";
            nextBtn.style.pointerEvents = currentIndex >= maxIndex ? "none" : "auto";
        }

        // تحديث الـ Indicators والألوان النشطة
        indicators.forEach((indicator, index) => {
            if (index === currentIndex) {
                indicator.setAttribute("aria-selected", "true");
                // الكلاسات النشطة (تأكد من مطابقتها للتصميم لديك)
                indicator.classList.add("bg-accent", "scale-110");
                indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
            } else {
                indicator.setAttribute("aria-selected", "false");
                indicator.classList.remove("bg-accent", "scale-110");
                indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
            }
        });
    }

    // أحداث الضغط على الأزرار الأسهم
    nextBtn.addEventListener("click", () => {
        const visibleCards = getVisibleCardsCount();
        if (currentIndex < totalCards - visibleCards) {
            currentIndex++;
            updateSlider();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    // أحداث الضغط على الدوائر (Indicators)
    indicators.forEach((indicator) => {
        indicator.addEventListener("click", () => {
            const index = parseInt(indicator.getAttribute("data-index"));
            const visibleCards = getVisibleCardsCount();

            // منع الانتقال لمؤشر يجعل السلايدر يعرض مساحة فارغة في النهاية
            if (index <= totalCards - visibleCards) {
                currentIndex = index;
                updateSlider();
            }
        });
    });

    // إعادة الحساب عند تغيير حجم الشاشة (تجنباً للمشاكل عند التدوير في الموبايل)
    let resizeTimeout;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            updateSlider();
        }, 100);
    });

    // تشغيل الدالة لأول مرة عند تحميل الصفحة
    updateSlider();
});
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".portfolio-filter");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // 1. إزالة كلاسات النشاط من كل الأزرار وإرجاع الاستايل الافتراضي لها
            filterButtons.forEach((btn) => {
                btn.classList.remove(
                    "bg-linear-to-r",
                    "from-primary",
                    "to-secondary",
                    "text-white",
                    "hover:shadow-lg",
                    "hover:shadow-primary/50"
                );
                btn.classList.add(
                    "bg-white",
                    "dark:bg-slate-800",
                    "text-slate-600",
                    "dark:text-slate-300",
                    "border",
                    "border-slate-300",
                    "dark:border-slate-700"
                );
                btn.setAttribute("aria-pressed", "false");
            });

            // 2. إضافة كلاسات النشاط للزر الذي تم الضغط عليه حالياً
            button.classList.remove(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            );
            button.classList.add(
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white",
                "hover:shadow-lg",
                "hover:shadow-primary/50"
            );
            button.setAttribute("aria-pressed", "true");

            // 3. منطق الفلترة (إظهار وإخفاء المشاريع)
            const filterValue = button.getAttribute("data-filter");

            portfolioItems.forEach((item) => {
                const itemCategory = item.getAttribute("data-category");

                if (filterValue === "all" || filterValue === itemCategory) {
                    // إظهار العنصر
                    item.style.display = "block";
                    // لإضافة تأثير أنيميشن خفيف عند الظهور
                    setTimeout(() => {
                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";
                    }, 1);
                } else {
                    // إخفاء العنصر
                    item.style.opacity = "0";
                    item.style.transform = "scale(0.95)";
                    item.style.display = "none";
                }
            });
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const rocketBtn = document.getElementById("scroll-to-top");

    // 1. مراقبة السكرول لإظهار أو إخفاء الصاروخ
    window.addEventListener("scroll", () => {
        // إذا نزل المستخدم أكثر من 400 بكسل يظهر الصاروخ
        if (window.scrollY > 400) {
            rocketBtn.classList.remove("translate-y-20", "opacity-0");
            rocketBtn.classList.add("translate-y-0", "opacity-100");
        } else {
            // إذا عاد للأعلى يختفي الصاروخ وينزل لأسفل الشاشة
            rocketBtn.classList.remove("translate-y-0", "opacity-100");
            rocketBtn.classList.add("translate-y-20", "opacity-0");
        }
    });

    // 2. عند الضغط على الصاروخ يصعد بالصفحة لأعلى بنعومة
    rocketBtn.addEventListener("click", () => {
        // إضافة تأثير انطلاق للصاروخ عند الضغط (إضافة حركة سريعة للأعلى قبل الصعود)
        const rocketIcon = rocketBtn.querySelector(".fa-rocket");
        rocketIcon.classList.add("-translate-y-10", "opacity-0");

        window.scrollTo({
            top: 0,
            behavior: "smooth" // صعود ناعم وانسيابي
        });

        // إعادة الأيقونة لوضعها الطبيعي بعد انتهاء الصعود
        setTimeout(() => {
            rocketIcon.classList.remove("-translate-y-10", "opacity-0");
        }, 600);
    });
});