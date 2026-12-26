let reviews = [];
let currentIndex = 0;
const reviewText = document.querySelector('#review-text');
const reviewAuthor = document.querySelector('#review-author');
const reviewStars = document.querySelector('#review-stars');
const reviewAvatar = document.querySelector('#review-avatar');
const reviewCounter = document.querySelector('#review-counter');
function renderSlide() {
    const review = reviews[currentIndex];
    reviewText.textContent = '«' + review.text + '»';
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    reviewStars.setAttribute('aria-label', 'Оценка: ' + review.rating + ' из 5');
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, '0') + ' / ' +
        String(reviews.length).padStart(2, '0');
}
function nextSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}
function prevSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}
const prevBtn = document.querySelector('#prev-review');
const nextBtn = document.querySelector('#next-review');
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);
const slider = document.querySelector('.reviews-slider');
let intervalId = null;
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 1000);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}
slider.addEventListener('mouseenter', stopSlider);
slider.addEventListener('mouseleave', startSlider);
export function setReviews(data) {
    stopSlider();
    reviews = data;
    currentIndex = 0;
    if (!reviews.length) return;
    renderSlide();
    startSlider();
}
