$(document).ready(function () {
    $(".select-theme1").click(function () {
        $(".theme1").toggle();
    });

    $(".select-theme2").click(function () {
        $(".theme-2").toggle();
    });

    $(".select-theme3").click(function () {
        $(".theme-3").toggle();
    });

    $(".banana-target").click(function () {
        $(this).toggleClass("bananas");
    });

    function toggleMenu() {
        const menu = document.getElementById("nav-menu");
        if (menu) {
            menu.classList.toggle("open");
        }
    }

    let slides = document.querySelectorAll('.hero-carousel img');
    let index = 0;

    if (slides.length > 0) { 
        slides[index].classList.add('active'); 

        setInterval(() => {
            slides[index].classList.remove('active');
            index = (index + 1) % slides.length;
            slides[index].classList.add('active');
        }, 3000);
    }

    window.toggleMenu = toggleMenu;
});
