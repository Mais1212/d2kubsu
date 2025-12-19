document.addEventListener('DOMContentLoaded', function() {
    // Slider functionality
    const track = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.slider-slide');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (!track || !slides.length || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    const slideCount = slides.length;

    function updateSlider() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    });

    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
    });

    // Auto-slide every 5 seconds
    setInterval(function() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    }, 5000);

    // Form submission
    const registrationForm = document.querySelector('#register form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Ваша команда успешно зарегистрирована! Мы свяжемся с вами в ближайшие часы.');
            registrationForm.reset();
        });
    }
});
