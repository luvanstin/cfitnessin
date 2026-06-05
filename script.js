/*=============================================
  C-Fitness Centre - All JavaScript
  Author: Luvan
=============================================*/

(function ($) {
    "use strict";

    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
})(jQuery);

// ===== Preloader =====
window.addEventListener('load', function () {
    var p = document.getElementById('preloader');
    if (p) { p.classList.add('fade-out'); setTimeout(function () { p.style.display = 'none'; }, 500); }
});

// ===== Scroll Progress Bar =====
window.addEventListener('scroll', function () {
    var s = document.documentElement.scrollTop || document.body.scrollTop;
    var h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var bar = document.getElementById('scrollProgress');
    if (bar && h > 0) bar.style.width = (s / h) * 100 + '%';
});

// ===== SPA Navigation =====
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(function (sec) { sec.classList.remove('active'); });
    var target = document.getElementById('section-' + sectionId);
    if (target) { target.classList.add('active'); window.scrollTo(0, 0); }
    document.querySelectorAll('.nav-item .nav-link').forEach(function (link) { link.classList.remove('active'); });
    document.querySelectorAll('.nav-link[data-section="' + sectionId + '"]').forEach(function (link) { link.classList.add('active'); });
    // Collapse mobile navbar after click
    var navbarCollapse = document.getElementById('navbarCollapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) { $(navbarCollapse).collapse('hide'); }
}

// ===== Animated Stats Counter =====
var counted = false;
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(function (counter) {
        var target = parseInt(counter.getAttribute('data-target'));
        var current = 0, increment = target / 60;
        var timer = setInterval(function () {
            current += increment;
            if (current >= target) { counter.textContent = target + '+'; clearInterval(timer); }
            else { counter.textContent = Math.floor(current) + '+'; }
        }, 30);
    });
}
window.addEventListener('scroll', function () {
    var s = document.querySelector('.stats-section');
    if (s && !counted) {
        var r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { counted = true; animateCounters(); }
    }
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
        var t = document.querySelector(this.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

// ===== BMI Calculator =====
function calculateBMI() {
    var weight = parseFloat(document.getElementById('bmiWeight').value);
    var height = parseFloat(document.getElementById('bmiHeight').value);
    var age = parseInt(document.getElementById('bmiAge').value);
    var gender = document.getElementById('bmiGender').value;
    if (!weight || !height || !age || !gender) { alert('Please fill in all fields.'); return; }
    if (weight <= 0 || height <= 0 || age <= 0) { alert('Please enter valid positive numbers.'); return; }
    var heightM = height / 100;
    var bmi = Math.round((weight / (heightM * heightM)) * 10) / 10;
    var category, color, message;
    if (bmi < 18.5) { category = 'Underweight'; color = '#3498db'; message = 'You are underweight. Consider a balanced diet with more calories and strength training at C-Fitness Centre.'; }
    else if (bmi < 25) { category = 'Normal Weight'; color = '#2ecc71'; message = 'Great! You have a healthy BMI. Maintain your fitness with regular workouts at C-Fitness Centre.'; }
    else if (bmi < 30) { category = 'Overweight'; color = '#f39c12'; message = 'You are slightly overweight. Our trainers at C-Fitness Centre can design a program to help you.'; }
    else { category = 'Obese'; color = '#e74c3c'; message = 'Your BMI indicates obesity. Visit C-Fitness Centre for a personalized fitness and nutrition plan.'; }
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('bmiCategory').innerHTML = '<span style="color:' + color + ';font-weight:bold;">' + category + '</span>';
    document.getElementById('bmiMessage').textContent = message;
    document.getElementById('bmiResult').style.display = 'block';
    var percent = ((bmi - 15) / 25) * 100;
    if (percent < 0) percent = 0; if (percent > 100) percent = 100;
    document.getElementById('bmiPointer').style.left = percent + '%';
}

// ===== BMI Calculator 2 (Classes Section) =====
function calculateBMI2() {
    var weight = parseFloat(document.getElementById('bmiWeight2').value);
    var height = parseFloat(document.getElementById('bmiHeight2').value);
    var age = parseInt(document.getElementById('bmiAge2').value);
    var gender = document.getElementById('bmiGender2').value;
    if (!weight || !height || !age || !gender) { alert('Please fill in all fields.'); return; }
    if (weight <= 0 || height <= 0 || age <= 0) { alert('Please enter valid positive numbers.'); return; }
    var heightM = height / 100;
    var bmi = Math.round((weight / (heightM * heightM)) * 10) / 10;
    var category, color, message;
    if (bmi < 18.5) { category = 'Underweight'; color = '#3498db'; message = 'You are underweight. Consider a balanced diet with more calories and strength training at C-Fitness Centre.'; }
    else if (bmi < 25) { category = 'Normal Weight'; color = '#2ecc71'; message = 'Great! You have a healthy BMI. Maintain your fitness with regular workouts at C-Fitness Centre.'; }
    else if (bmi < 30) { category = 'Overweight'; color = '#f39c12'; message = 'You are slightly overweight. Our trainers at C-Fitness Centre can design a program to help you.'; }
    else { category = 'Obese'; color = '#e74c3c'; message = 'Your BMI indicates obesity. Visit C-Fitness Centre for a personalized fitness and nutrition plan.'; }
    document.getElementById('bmiValue2').textContent = bmi;
    document.getElementById('bmiCategory2').innerHTML = '<span style="color:' + color + ';font-weight:bold;">' + category + '</span>';
    document.getElementById('bmiMessage2').textContent = message;
    document.getElementById('bmiResult2').style.display = 'block';
    var percent = ((bmi - 15) / 25) * 100;
    if (percent < 0) percent = 0; if (percent > 100) percent = 100;
    document.getElementById('bmiPointer2').style.left = percent + '%';
}

// ===== Gallery Functions =====
var galleryImages = ['img/carousel-1.jpg','img/carousel-2.jpg','img/about.jpg','img/feature-1.jpg','img/feature-2.jpg','img/feature-3.jpg','img/feature-4.jpg','img/blog-1.jpg','img/blog-2.jpg'];
var currentIndex = 0;

function filterGallery(category, btn) {
    document.querySelectorAll('.gallery-filter .btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    document.querySelectorAll('.gallery-card').forEach(function (card) {
        card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'block' : 'none';
    });
}
function openLightbox(index) {
    currentIndex = index;
    document.getElementById('lightbox-img').src = galleryImages[currentIndex];
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = 'auto';
}
function navigateLightbox(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = galleryImages.length - 1;
    if (currentIndex >= galleryImages.length) currentIndex = 0;
    document.getElementById('lightbox-img').src = galleryImages[currentIndex];
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});
document.addEventListener('click', function (e) {
    var lb = document.getElementById('lightbox');
    if (lb && e.target === lb) closeLightbox();
});
