"use strict";

/*==================== MENU SHOW Y HIDDEN ====================*/
var navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');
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
  var navMenu = document.getElementById('nav-menu'); // When we click on each nav__link, we remove the show-menu class

  navMenu.classList.remove('show-menu');
}

navLink.forEach(function (n) {
  return n.addEventListener('click', linkAction);
});
/*==================== ACCORDION SKILLS ====================*/

var skillsContent = document.getElementsByClassName('skills-content'),
    skillsHeader = document.querySelectorAll('.skills-header');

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
/*==================== TESTIMONIAL ====================*/

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

/*==================== CHANGE BACKGROUND HEADER ====================*/

/*==================== SHOW SCROLL UP ====================*/

/*==================== DARK LIGHT THEME ====================*/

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
  canvasHeight: 110,
  rippleSpeed: 0.01,
  frequency: 10,
  density: 0,
  color: '#2f84a8'
}); // new fullpage('#fullpage', {
// });
// //methods
// fullpage_api.setAllowScrolling(true);