const cardContainer = document.getElementById("card-container");
const cards = document.querySelectorAll(".card");
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let activeIndex = 0;

function updateActiveCard(index) {

    cards.forEach((card, idx) => {
        // Set layer cards -> active = center, previous = left, next = right.
        card.style.transform = idx < index && `translateX(${-40}px) scale(0.8)` || idx === index && ' translateX(0px) scale(1)' || 'translateX(40px) scale(0.8)'
        card.style.opacity = idx === index ? "1" : "0.5";
        card.style.zIndex = idx === index ? "10" : "1";
        // Update button colors.
        prevBtn.style.backgroundColor = index > 0 ? "rgb(165, 39, 255)" : "rgb(222, 216, 216)";
        nextBtn.style.backgroundColor = index < cards.length - 1 ? "rgb(165, 39, 255)" : "rgb(222, 216, 216)";
    });

}

function goToNextCard() {
    if (activeIndex < cards.length - 1) {
        activeIndex++;
        updateActiveCard(activeIndex);
    }
}

function goToPrevCard() {
    if (activeIndex > 0) {
        activeIndex--;
        updateActiveCard(activeIndex);
    }
}

nextBtn.addEventListener('click', goToNextCard);
prevBtn.addEventListener('click', goToPrevCard);

// Scroll event set.
cardContainer.addEventListener("wheel", (e) => {
    e.preventDefault();
    // Scroll down and move to next card and don’t go past the last card.
    if (e.deltaY > 0) {
        goToNextCard();
    }
    // Scroll up and move to previous card and don’t go before the first card.
    else if (e.deltaY < 0) {
        goToPrevCard();
    }
});


// On initial load
updateActiveCard(activeIndex);
