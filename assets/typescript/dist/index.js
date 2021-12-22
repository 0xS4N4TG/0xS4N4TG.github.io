/*==================== MENU SHOW Y HIDDEN ====================*/
var navMenu = document.getElementById('nav-menu'), navToggle = document.getElementById('nav-toggle'), navClose = document.getElementById('nav-close');
/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', function () {
        navMenu.classList.add('show-menu');
    });
}
/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', function () {
        navMenu.classList.remove('show-menu');
    });
}
/*==================== REMOVE MENU MOBILE ====================*/
var navLink = document.querySelectorAll('.nav-link');
function linkAction() {
    var navMenu = document.getElementById('nav-menu');
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu');
}
navLink.forEach(function (n) { return n.addEventListener('click', linkAction); });
/*==================== ACCORDION SKILLS ====================*/
var skillsContent = document.getElementsByClassName('skills-content'), skillsHeader = document.querySelectorAll('.skills-header');
function toggleSkills() {
    var itemClass = this.parentNode.className;
    for (var i = 0; i < skillsContent.length; i++) {
        skillsContent[i].className = 'skills-content skills-close';
    }
    if (itemClass === 'skills-content skills-close') {
        this.parentNode.className = 'skills-content skills-open';
    }
}
skillsHeader.forEach(function (el) {
    el.addEventListener('click', toggleSkills);
});
/*==================== QUALIFICATION TABS ====================*/
/*==================== SERVICES MODAL ====================*/
/*==================== PORTFOLIO SWIPER  ====================*/
var swiper = new Swiper(".portfolio-container", {
    cssMode: true,
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    }
});
/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
var sections = document.querySelectorAll('section[id]');
function scrollActive() {
    var scrollY = window.pageYOffset;
    sections.forEach(function (current) {
        var sectionHeight = current.offsetHeight;
        var sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id');
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link');
        }
        else {
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link');
        }
    });
}
window.addEventListener('scroll', scrollActive);
/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    var nav = document.getElementById('header');
    // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
    if (this.scrollY >= 80)
        nav.classList.add('scroll-header');
    else
        nav.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);
/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    var scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if (this.scrollY >= 560)
        scrollUp.classList.add('show-scroll');
    else
        scrollUp.classList.remove('show-scroll');
}
window.addEventListener('scroll', scrollUp);
/*==================== DARK LIGHT THEME ====================*/
var themeButton = document.getElementById('theme-button');
var darkTheme = 'dark-theme';
var iconTheme = 'uil-sun';
// Previously selected topic (if user selected)
var selectedTheme = localStorage.getItem('selected-theme');
var selectedIcon = localStorage.getItem('selected-icon');
// We obtain the current theme that the interface has by validating the dark-theme class
var getCurrentTheme = function () { return document.body.classList.contains(darkTheme) ? 'dark' : 'light'; };
var getCurrentIcon = function () { return themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'; };
// We validate if the user previously chose a topic
if (selectedTheme) {
    // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme);
}
// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', function () {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});
/*==================== PREVEMT COPY ========================*/
document.addEventListener("keydown", function (e) {
    if (e.key === 's' && (navigator.platform.match("Mac") ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
    }
}, false);
document.addEventListener("keydown", function (e) {
    if (e.key === 's' && (navigator.platform.match("Windows") ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
    }
}, false);
document.addEventListener("keydown", function (e) {
    if (e.key === 's' && (navigator.platform.match("Linux") ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
    }
}, false);
jQuery('#foot').raindrops({
    canvasHeight: 100,
    rippleSpeed: 0.01,
    frequency: 5,
    density: 0,
    color: '#2f84a8'
});
var delayInMilliseconds = 3000; //1 second
setTimeout(function () {
    //your code to be executed after 1 second
    alert("To play the game use W + A + D keys to move. K to shoot and R to reset");
}, delayInMilliseconds);
