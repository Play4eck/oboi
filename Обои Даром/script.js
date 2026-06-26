const slides = document.querySelectorAll('.slide');
        const indicators = document.querySelectorAll('.indicator');
        let currentIndex = 0;
        let autoSlideInterval;
        let isAutoSliding = true;

        function goToSlide(index) {
            if (index === currentIndex) return;
            
            slides.forEach(slide => {
                slide.classList.remove('active');
            });
            slides[index].classList.add('active');

            indicators.forEach(indicator => {
                indicator.classList.remove('active');
            });
            indicators[index].classList.add('active');

            currentIndex = index;
        }

        function nextSlide() {
            let newIndex = currentIndex + 1;
            if (newIndex >= slides.length) {
                newIndex = 0;
            }
            goToSlide(newIndex);
        }

        function startAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
            autoSlideInterval = setInterval(() => {
                nextSlide();
            }, 3000);
            isAutoSliding = true;
        }

        function stopAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }
            isAutoSliding = false;
        }

        function restartAutoSlide() {
            if (isAutoSliding) {
                if (autoSlideInterval) {
                    clearInterval(autoSlideInterval);
                }
                autoSlideInterval = setInterval(() => {
                    nextSlide();
                }, 3000);
            }
        }

        indicators.forEach(indicator => {
            indicator.addEventListener('click', () => {
                const index = parseInt(indicator.getAttribute('data-index'));
                if (!isNaN(index) && index !== currentIndex) {
                    goToSlide(index);
                    if (autoSlideInterval) {
                        clearInterval(autoSlideInterval);
                        autoSlideInterval = setInterval(() => {
                            nextSlide();
                        }, 3000);
                    }
                }
            });
        });

        startAutoSlide();

        const slider = document.querySelector('.slider-images');
        slider.addEventListener('mouseenter', () => {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
                autoSlideInterval = null;
            }
        });
        
        slider.addEventListener('mouseleave', () => {
            if (!autoSlideInterval && isAutoSliding) {
                autoSlideInterval = setInterval(() => {
                    nextSlide();
                }, 3000);
            }
        });


        let patternChoice = 'no';

        const btns = document.querySelectorAll('.pattern-btn');
        
        function updateActiveButton(choice) {
            btns.forEach(btn => {
                const btnChoice = btn.getAttribute('data-choice');
                if (btnChoice === choice) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
        
        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                patternChoice = btn.getAttribute('data-choice');
                updateActiveButton(patternChoice);
            });
        });
        
        updateActiveButton('no');
        
        
        function rasch() {
            const length = parseFloat(document.getElementById('lengthR').value);
            const width = parseFloat(document.getElementById('widthR').value);
            const height = parseFloat(document.getElementById('heightR').value);
            const windowsCount = parseInt(document.getElementById('collW').value) || 0;
            const windowWidth = parseFloat(document.getElementById('widthW').value) || 0;
            
            if (isNaN(length) || isNaN(width) || isNaN(height)) {
                alert('Пожалуйста, заполните длину, ширину и высоту комнаты');
                return;
            }
            
            let perimeter = (width + length) * 2;
            
            const totalWindowsWidth = windowsCount * windowWidth;
            perimeter = perimeter - totalWindowsWidth;
            
            let divider = 3;
            
            if (height < 2.5) {
                if (patternChoice === 'no') {
                    divider = 4; 
                } else {
                    divider = 3; 
                }
            } else if (height >= 2.5 && height <= 3.1) {
                divider = 3;
            } else {
                divider = 3;
            }
            
            let intermediate = perimeter / divider;
            
            const rollWidth = 1.06;
            let exactRolls = intermediate / rollWidth;
            
            let roundedRolls = Math.ceil(exactRolls);
            
            document.getElementById('tochnee').innerHTML = exactRolls.toFixed(2);
            document.getElementById('collRoll').innerHTML = roundedRolls;
        }

    function burger() {
    const catM = document.querySelector(".catM");
    catM.classList.toggle("show");
}

// Закрытие при клике вне .catM
document.addEventListener('click', function(event) {
    const catM = document.querySelector(".catM");
    const burgerButton = document.querySelector(".BTNHM"); // кнопка, которая открывает меню
    
    // Проверяем: 
    // 1. Меню существует
    // 2. У него есть класс "show" (открыто)
    // 3. Кликнули не по самому меню
    // 4. Кликнули не по кнопке бургера (чтобы меню не закрывалось сразу после открытия)
    if (catM && catM.classList.contains('show') && 
        !catM.contains(event.target) && 
        burgerButton && !burgerButton.contains(event.target)) {
        catM.classList.remove('show');
    }
});