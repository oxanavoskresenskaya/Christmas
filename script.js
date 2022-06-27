function christmasCountdown() {
    const christmasDate = new Date ('June 27, 2022 12:00');
    const today = new Date();
    const diff = christmasDate - today;
console.log(diff);

const msInSecond = 1000;
const msInMinute = 60*1000;
const msInHour = 60*60*1000;
const msInDay = 24*60*60*1000;

const displayDays = Math.floor(diff/msInDay);
document.querySelector('.days').textContent = displayDays;

const displayHours = Math.floor((diff%msInDay)/msInHour);
document.querySelector('.hours').textContent = displayHours;

const displayMinutes = Math.floor((diff%msInHour)/ msInMinute);
document.querySelector('.minutes').textContent = displayMinutes;

const displaySeconds = Math.floor((diff%msInMinute)/ msInSecond);
document.querySelector('.seconds').textContent = displaySeconds;

if (diff <= 0) {
    document.querySelector('.days').textContent=0;
    document.querySelector('.hours').textContent = 0;
    document.querySelector('.minutes').textContent = 0;
    document.querySelector('.seconds').textContent = 0;
    clearInterval(timeID);
    marryChristmas();
} 
}

let timeID = setInterval(christmasCountdown, 1000);

function marryChristmas () {
    const heading = document.querySelector('h1');
    heading.textContent = 'MERRY CHRISTMAS!!!  HO-HO-HO!';
    heading.classList.add ('red');
}
const button = document.querySelector('#myButton');
const audio = document.querySelector('#song');
    button.addEventListener('click', function() {
        document.querySelector('#song').play();
})
button.addEventListener('click', function() {
    if (audio.paused) {
        audio.play();
    }
    else {
        audio.pause();
    }
})