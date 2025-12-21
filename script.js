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
        const teamName = registrationForm.querySelector('#team-name');
        const university = registrationForm.querySelector('#university');
        const captainName = registrationForm.querySelector('#captain-name');
        const captainPhone = registrationForm.querySelector('#captain-phone');
        const captainEmail = registrationForm.querySelector('#captain-email');
        const teamSize = registrationForm.querySelector('#team-size');
        const agreement = registrationForm.querySelector('input[type="checkbox"]');
        const submitBtn = registrationForm.querySelector('button[type="submit"]');

        function allFilled() {
            return teamName && captainName && captainPhone && captainEmail && teamSize && agreement && submitBtn &&
                teamName.value.trim() !== '' &&
                university.value.trim() !== '' &&
                captainName.value.trim() !== '' &&
                captainPhone.value.trim() !== '' &&
                captainEmail.value.trim() !== '' &&
                teamSize.value.trim() !== '' &&
                agreement.checked;
        }

        function updateSubmitState() {
            if (!submitBtn) return;
            const disabled = !allFilled();
            submitBtn.disabled = disabled;
            submitBtn.classList.toggle('opacity-50', disabled);
            submitBtn.classList.toggle('cursor-not-allowed', disabled);
        }

        // Update button state on input/change
        registrationForm.addEventListener('input', updateSubmitState);
        registrationForm.addEventListener('change', updateSubmitState);
        updateSubmitState();

        registrationForm.addEventListener('submit', function(e) {
            if (!allFilled()) {
                e.preventDefault();
                alert('Пожалуйста, заполните все поля и подтвердите согласие.');
                return;
            }
            e.preventDefault();
            alert('Ваша команда успешно зарегистрирована! Мы свяжемся с вами в ближайшие часы.');
            registrationForm.reset();
            updateSubmitState();
        });
    }
});
