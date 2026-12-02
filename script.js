const track = document.getElementById('sliderTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotContainer = document.getElementById('dotContainer');

const slides = track.querySelectorAll('img');


const viewSlides = 3;
let currentIndex = 0;

function getGap () {
    const style = getComputedStyle(track)
    return parseFloat(style.gap) || 0;
}

const gap = getGap();

const totalGroups = Math.ceil(slides.length / viewSlides);

for (let index = 0; index < totalGroups; index++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');

    dotContainer.appendChild(dot);
    
}

const allDots = dotContainer.querySelectorAll('.dot');

function updateDots() {
    allDots.forEach((dot, index) => {
        dot.classList.remove('dot--active');  
        if (currentIndex == index) {
            dot.classList.add('dot--active');
        }
    })
}

updateDots();

function updateSlider () {
    const viewportWidth = track.parentElement.clientWidth;
    const offset = currentIndex * (viewportWidth + gap);

    track.style.transform =`translateX(-${offset}px)`;

    updateDots();
}

nextBtn.addEventListener('click', () => {
    if (currentIndex < totalGroups - 1) {
        currentIndex++
    }else {
        currentIndex = 0;
    }
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    if(currentIndex > 0) {
        currentIndex--
    }else {
        currentIndex = totalGroups -1;
    }
    updateSlider();
});

window.addEventListener('resize', updateSlider);