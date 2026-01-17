let nextQuestion = document.getElementById("nextQuestion");
let quizContainer = document.querySelector(".quizContainer");
let startBtn = document.getElementById("startBtn");
let quizStart = document.querySelector(".quizStart");
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 120; // 2 minutes in seconds
let timerInterval;

let questions = [
    {
        question:"Who is the Prime Minister of Pakistan?",
        option:["Imran Khan","Nawaz Sharif","Shehbaz Sharif","Asif Ali Zardari"],
        answer:"Shehbaz Sharif"
    },
    {
        question:"What is the capital of Pakistan?",
        option:["Karachi","Lahore","Islamabad","Peshawar"],
        answer:"Islamabad"
    },
    {
        question:"Who is the Army Chief of Pakistan?",
        option:["Qamar Javed Bajwa","Raheel Sharif","Field Marshal Asim Munir","Pervez Musharraf"],
        answer:"Field Marshal Asim Munir"
    },
    {
        question:"What is the national language of Pakistan?",
        option:["Punjabi","Urdu","English","Sindhi"],
        answer:"Urdu"
    },
    {
        question:"When did Pakistan gain independence?",
        option:["14 August 1947","15 August 1947","23 March 1940","14 August 1948"],
        answer:"14 August 1947"
    },
    {
        question:"What is the national flower of Pakistan?",
        option:["Rose","Jasmine","Lily","Sunflower"],
        answer:"Jasmine"
    },
    {
        question:"Which is the highest mountain peak in Pakistan?",
        option:["Nanga Parbat","K2","Tirich Mir","Broad Peak"],
        answer:"K2"
    },
    {
        question:"What is the currency of Pakistan?",
        option:["Rupee","Dollar","Pound","Dinar"],
        answer:"Rupee"
    },
    {
        question:"Who is known as the Founder of Pakistan?",
        option:["Allama Iqbal","Liaquat Ali Khan","Muhammad Ali Jinnah","Fatima Jinnah"],
        answer:"Muhammad Ali Jinnah"
    },
    {
        question:"What is the national sport of Pakistan?",
        option:["Cricket","Hockey","Football","Squash"],
        answer:"Hockey"
    }
]

function startTimer(){
    // Pehle hi display karo
    updateTimerDisplay();
    
    timerInterval = setInterval(()=>{
        timeLeft--;
        
        if(timeLeft < 0){
            clearInterval(timerInterval);
            endQuiz();
        } else {
            updateTimerDisplay();
        }
    },1000);
}

function updateTimerDisplay(){
    let minutes = Math.floor(timeLeft/60);
    let seconds = timeLeft % 60;
    let timerDisplay = document.getElementById("timer");
    if(timerDisplay){
        timerDisplay.innerText = `Time: ${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
    }
}

function endQuiz(){
    clearInterval(timerInterval);
    quizContainer.innerHTML = `
        <h2>Quiz Completed!</h2> 
        <p>Your Score: ${score} / ${questions.length * 10}</p>
        <button id="resetBtn" class="btn">Reset Quiz</button>
    `;
    
    let resetBtn = document.getElementById("resetBtn");
    resetBtn.addEventListener("click", resetQuiz);
}

function resetQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 120;
    clearInterval(timerInterval);
    quizContainer.style.display = "none";
    quizStart.style.display = "flex";
}

function loadQuestion(){
    quizContainer.style.display = "flex";
    quizStart.style.display = "none";
    
    if(currentQuestionIndex === 0){
        startTimer();
    }
    
    if(currentQuestionIndex < questions.length){
        let currentQuestion = questions[currentQuestionIndex];
        quizContainer.innerHTML = `
            <div id="timer" class="timer">Time: 2:00</div>
            <h4>Question ${currentQuestionIndex + 1}:</h4>
            <p id="questionText">${currentQuestion.question}</p>
            <div class="options">
                ${currentQuestion.option.map((option)=>{
                    return `<button class="optionBtn btn">${option}</button>`
                }).join('')}
            </div>
            <button id="nextQuestion" class="btn">Next Question</button>
        `;
        let optionButtons = document.querySelectorAll(".optionBtn");
        optionButtons.forEach((btn)=>{
           btn.addEventListener("click",(e)=>{
                optionButtons.forEach((b)=>{
                    b.style.backgroundColor = "";
                });
                
                let clickedBtn = e.target
                clickedBtn.style.backgroundColor = "darkblue";
                let selectedOption = e.target.innerText;
                if(selectedOption === currentQuestion.answer){
                    score+=10;;
                }
           })})
        
        let nextBtn = document.getElementById("nextQuestion");
        nextBtn.addEventListener("click", () => {
            currentQuestionIndex++;
            loadQuestion();
        });
    } else {
        endQuiz();
    }
}

startBtn.addEventListener("click", loadQuestion);
