// ننتظر حتى يتم تحميل عناصر HTML قبل تشغيل JavaScript
document.addEventListener("DOMContentLoaded", function () {

    // نحدد زر القائمة وروابط التنقل
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    // عند الضغط على زر القائمة نفتحها أو نغلقها
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");

        // نحدّث حالة الزر لتوضيح هل القائمة مفتوحة
        const menuIsOpen = navLinks.classList.contains("open");
        menuButton.setAttribute("aria-expanded", menuIsOpen);
    });

    // نعرض السنة الحالية تلقائياً في أسفل الصفحة
    const yearElement = document.querySelector("#year");
    yearElement.textContent = new Date().getFullYear();

});
