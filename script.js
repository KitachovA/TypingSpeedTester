import { generate } from "random-words";

const generatedText = document.querySelector('#sampleText');
const input = document.querySelector('.input-box');
const btn = document.querySelector('#startBtn');
const resetBtn = document.getElementById('resetBtn');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const correctDisplay = document.getElementById('correct');
const totalDisplay = document.getElementById('total');
const messageDisplay = document.getElementById('message');
const timerDisplay = document.getElementById('timer');

let originalText = '';
let timer = null;
let timeLeft = 60;
let randomizer;

btn.addEventListener('click', startTest)
resetBtn.addEventListener('click', resetTest)
input.addEventListener('input', () => {
    const value = input.value;
    const spans = generatedText.children;

    for (let i = 0; i < spans.length; i++) {
        if (i < value.length) {
            if (value[i] != null && value[i].toUpperCase() === originalText[i]) {
                spans[i].classList.add('correct');
                spans[i].classList.remove('incorrect', 'default');
            } else {
                spans[i].classList.add('incorrect');
                spans[i].classList.remove('correct', 'default');
            }
        } else {
            spans[i].classList.remove('correct', 'incorrect', 'active');
            spans[i].classList.add('default');
        }
    }

    const prevActive = generatedText.querySelector('.active');
    if (prevActive) prevActive.classList.remove('active');

    const next = generatedText.querySelector(`[data-index="${value.length}"]`);
    if (next) {
        next.classList.remove('default');
        next.classList.add('active');
    }
});

function startTest() {
    randomizer = generate(30)
    renderText(randomizer);
    input.disabled = false;
    timeLeft = 60;
    startTimer();
    btn.classList.remove('show')
    btn.classList.add('hide')
    messageDisplay.textContent = 'Typing...'
}

function resetTest() {
    accuracyDisplay.textContent = "0%"
    correctDisplay.textContent = '0';
    wpmDisplay.textContent = '0';
    totalDisplay.textContent = '0';
    [...generatedText.children].forEach(item => item.remove());
    console.log(generatedText.children)
    resetBtn.classList.add('hide')
    resetBtn.classList.remove('show')
    btn.classList.remove('hide')
    btn.classList.add('show')
    messageDisplay.textContent = '';
    input.value = ''
}

function renderText(num) {

    for (let i = 0; i < num.length; i++) {
        originalText = num.join(' ').toUpperCase();
    }

    [...originalText].forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char.toUpperCase();
        span.setAttribute('data-index', index);
        generatedText.appendChild(span);
    });
}


function startTimer() {
    updateTimer();

    timer = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);
            finishTest();
            resetBtn.classList.add('show')
            resetBtn.classList.remove('hide')
        }
    }, 1000);
}

function updateTimer() {
    timerDisplay.textContent = timeLeft + 's';
}


function finishTest() {
    const typed = input.value;
    input.disabled = true;
    let correct = 0;

    for (let i = 0; i < typed.length; i++) {
        if (typed[i].toUpperCase() === originalText[i]) correct++;
    }

    const cpm = correct;
    const wpm = Math.round(correct / 5);
    const accuracy = Math.round((correct / typed.length) * 100);

    typed.length === 0 ? accuracyDisplay.textContent = "0%" : accuracyDisplay.textContent = accuracy;
    correctDisplay.textContent = cpm;
    wpmDisplay.textContent = wpm;
    totalDisplay.textContent = generatedText.children.length;
    messageDisplay.textContent = 'Time is up, press Reset to start over.';
}



