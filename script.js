/* ==========================================
   BRICS Challenge 2026
   script.js - PART 1
==========================================*/

// ---------- Screens ----------

const welcomeScreen = document.getElementById("welcomeScreen");
const diceScreen = document.getElementById("diceScreen");
const homeScreen = document.getElementById("homeScreen");
const mapScreen = document.getElementById("mapScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

// ---------- Buttons ----------

const triviaBtn = document.getElementById("triviaBtn");
const nationalityBtn = document.getElementById("nationalityBtn");
const flagBtn = document.getElementById("flagBtn");

const cube = document.getElementById("cube");

// ---------- Quiz ----------

const question = document.getElementById("question");
const options = document.getElementById("options");
const timer = document.getElementById("timer");
const questionNumber = document.getElementById("questionNumber");

const scoreText = document.getElementById("scoreText");

// ---------- Variables ----------

let score = 0;
let currentQuestion = 0;
let currentCountry = "";
let seconds = 10;
let timerInterval;

// Completed countries

let completedCountries = {

Brazil:false,
Russia:false,
India:false,
China:false,
"South Africa": false

};

// ---------- Hide Screens ----------

function hideAll(){

welcomeScreen.style.display="none";
diceScreen.style.display="none";
homeScreen.style.display="none";
mapScreen.style.display="none";
quizScreen.style.display="none";
resultScreen.style.display="none";

}

// ---------- Welcome ----------

hideAll();

welcomeScreen.style.display="flex";

setTimeout(function(){

hideAll();

diceScreen.style.display="flex";

},2500);

// ---------- Dice ----------

cube.addEventListener("click", function () {

    cube.style.animation = "none";

    void cube.offsetWidth;

    cube.classList.add("rollDice");

    setTimeout(function () {

        hideAll();

        homeScreen.style.display = "flex";

    }, 7000);

});
});

// ---------- Home Buttons ----------

triviaBtn.onclick=function(){

hideAll();

mapScreen.style.display="flex";

};

nationalityBtn.onclick=function(){

alert("Guess the Nationality will be added in Part 5.");

};

flagBtn.onclick=function(){

alert("Guess the Flag will be added in Part 6.");

};

// ---------- Country Pins ----------

const pins=document.querySelectorAll(".pin");

pins.forEach(function(pin){

pin.onclick=function(){

currentCountry=pin.dataset.country;

hideAll();

quizScreen.style.display="flex";

startCountryQuiz(currentCountry);

};

});

// ---------- Timer ----------

function startTimer(){

seconds=10;

timer.innerHTML=seconds;

clearInterval(timerInterval);

timerInterval=setInterval(function(){

seconds--;

timer.innerHTML=seconds;

if(seconds<=3){

timer.classList.add("warning");

}else{

timer.classList.remove("warning");

}

if(seconds<=0){

clearInterval(timerInterval);

nextQuestion();

}

},1000);

}
/* ==========================================
   BRICS Challenge 2026
   script.js - PART 2
==========================================*/

// ===============================
// BRICS TRIVIA QUESTIONS
// ===============================

const triviaQuestions = {

Brazil:[
{
question:"What is the capital city of Brazil?",
options:[
"Rio de Janeiro",
"Brasília",
"São Paulo",
"Salvador"
],
answer:1
},

{
question:"What is Brazil's official language?",
options:[
"Spanish",
"Portuguese",
"English",
"French"
],
answer:1
},

{
question:"Which famous rainforest covers much of northern Brazil?",
options:[
"Congo Rainforest",
"Black Forest",
"Amazon Rainforest",
"Daintree Rainforest"
],
answer:2
},

{
question:"What is Brazil's currency?",
options:[
"Peso",
"Real",
"Dollar",
"Rand"
],
answer:1
}
],

Russia:[

{
question:"What is the capital city of Russia?",
options:[
"St. Petersburg",
"Moscow",
"Kazan",
"Sochi"
],
answer:1
},

{
question:"Which famous square is located in Moscow?",
options:[
"Trafalgar Square",
"Times Square",
"Red Square",
"Tiananmen Square"
],
answer:2
},

{
question:"What currency is used in Russia?",
options:[
"Ruble",
"Rupee",
"Yuan",
"Euro"
],
answer:0
},

{
question:"Which railway is famously the longest in the world and crosses Russia?",
options:[
"Orient Express",
"Trans-Siberian Railway",
"Eurostar",
"Blue Train"
],
answer:1
}

],

India:[

{
question:"What is the capital city of India?",
options:[
"Mumbai",
"Kolkata",
"New Delhi",
"Chennai"
],
answer:2
},

{
question:"What is the currency of India?",
options:[
"Rupee",
"Yen",
"Ruble",
"Real"
],
answer:0
},

{
question:"Which monument in Agra is known as a symbol of love?",
options:[
"Eiffel Tower",
"Taj Mahal",
"Great Wall",
"Colosseum"
],
answer:1
},

{
question:"Which animal is India's national animal?",
options:[
"Lion",
"Elephant",
"Bengal Tiger",
"Peacock"
],
answer:2
}

],

China:[

{
question:"What is the capital city of China?",
options:[
"Shanghai",
"Beijing",
"Hong Kong",
"Guangzhou"
],
answer:1
},

{
question:"What is China's currency called?",
options:[
"Yuan",
"Won",
"Baht",
"Rand"
],
answer:0
},

{
question:"Which ancient structure stretches across northern China?",
options:[
"Great Wall",
"Machu Picchu",
"Pyramids of Giza",
"Stonehenge"
],
answer:0
},

{
question:"Which animal is strongly associated with China?",
options:[
"Kangaroo",
"Giant Panda",
"Polar Bear",
"Giraffe"
],
answer:1
}

],

"South Africa":[

{
question:"Which currency is used in South Africa?",
options:[
"Rand",
"Peso",
"Rupee",
"Ruble"
],
answer:0
},

{
question:"Which famous mountain overlooks Cape Town?",
options:[
"Mount Kilimanjaro",
"Table Mountain",
"Mount Everest",
"Mount Fuji"
],
answer:1
},

{
question:"Which leader became South Africa's first democratically elected president in 1994?",
options:[
"Nelson Mandela",
"Mahatma Gandhi",
"Winston Churchill",
"Martin Luther King Jr."
],
answer:0
},

{
question:"South Africa has how many capital cities?",
options:[
"One",
"Two",
"Three",
"Four"
],
answer:2
}
]
   
};
// =================================
// VARIABLES
// =================================

let currentQuiz = [];
let totalQuestions = 0;
/* ==========================================
   BRICS Challenge 2026
   script.js - PART 3
==========================================*/


// =================================
// START COUNTRY QUIZ
// =================================

function startCountryQuiz(country){

    currentCountry = country;

    currentQuiz = triviaQuestions[country];

    currentQuestion = 0;

    showQuestion();

}


// =================================
// SHOW QUESTION
// =================================

function showQuestion(){

    clearInterval(timerInterval);

    options.innerHTML = "";

    questionNumber.innerHTML =
    "Question " + (currentQuestion + 1) +
    " / " + currentQuiz.length;


    question.innerHTML =
    currentQuiz[currentQuestion].question;


    currentQuiz[currentQuestion].options.forEach(function(option,index){


        let button = document.createElement("button");

        button.className = "option";

        button.innerHTML = option;


        button.onclick=function(){

            checkAnswer(index,button);

        };


        options.appendChild(button);


    });


    startTimer();

}



// =================================
// CHECK ANSWER
// =================================

function checkAnswer(selected,button){


    clearInterval(timerInterval);


    let correctAnswer =
    currentQuiz[currentQuestion].answer;


    let allOptions =
    document.querySelectorAll(".option");


    allOptions.forEach(function(btn){

        btn.disabled=true;

    });



    if(selected === correctAnswer){


        button.classList.add("correct");

        score++;


    }

    else{


        button.classList.add("wrong");


        allOptions[correctAnswer]
        .classList.add("correct");


    }



    setTimeout(function(){

        nextQuestion();

    },1500);


}



// =================================
// NEXT QUESTION
// =================================

function nextQuestion(){


    currentQuestion++;



    if(currentQuestion < currentQuiz.length){


        showQuestion();


    }

    else{


        finishCountry();


    }


}



// =================================
// FINISH COUNTRY
// =================================

function finishCountry(){


    completedCountries[currentCountry]=true;



    // Find completed pin

    pins.forEach(function(pin){


        if(pin.dataset.country === currentCountry){


            pin.classList.add("completed");


            pin.innerHTML="✓";


        }


    });



    setTimeout(function(){


        hideAll();

        mapScreen.style.display="flex";


        checkAllCountries();


    },1200);


}



// =================================
// CHECK ALL COUNTRIES COMPLETED
// =================================

function checkAllCountries(){


    let completed = true;



    for(let country in completedCountries){


        if(completedCountries[country]===false){

            completed=false;

        }

    }



    if(completed){


        setTimeout(function(){


            alert(
            "All BRICS nations completed! Next challenge starting."
            );


            startNationality();


        },1000);


    }


}
/* ==========================================
   BRICS Challenge 2026
   script.js - PART 4
==========================================*/


// =================================
// GUESS MY NATIONALITY
// =================================


const nationalityQuestions = [

{
clue:
"Hello! I'm Olga. I love listening to Matushka Phonk.",

options:[
"Russia",
"Japan",
"South Korea",
"Bangladesh"
],

answer:0

},


{
clue:
"Hello! I'm Ren. I love watching Demon Slayer after school.",

options:[
"China",
"Japan",
"Philippines",
"India"
],

answer:1

},


{
clue:
"Yo! I'm Lee Min. My comfort food after a long day? A hot bowl of ramen.",

options:[
"South Korea",
"Russia",
"Portugal",
"Egypt"
],

answer:0

},


{
clue:
"Hey! I'm Ananya. I just got back from a Durga Puja celebration and the vibes were amazing.",

options:[
"India",
"Bangladesh",
"Nepal",
"Indonesia"
],

answer:1

},


{
clue:
"Hey! I'm Sofia. My favourite comfort food is a plate of crispy lechon at family gatherings.",

options:[
"Portugal",
"Philippines",
"Brazil",
"South Africa"
],

answer:1

}

];



let nationalityIndex=0;

let nationalityScore=0;



// =================================
// START NATIONALITY
// =================================

function startNationality(){


hideAll();


quizScreen.style.display="flex";


nationalityIndex=0;


showNationalityQuestion();


}



// =================================
// SHOW NATIONALITY QUESTION
// =================================

function showNationalityQuestion(){


clearInterval(timerInterval);


options.innerHTML="";


questionNumber.innerHTML=
"Nationality Question "
+(nationalityIndex+1)
+" / "
+nationalityQuestions.length;



question.innerHTML=
nationalityQuestions[nationalityIndex].clue;



nationalityQuestions[nationalityIndex]
.options
.forEach(function(option,index){



let button=document.createElement("button");


button.className="option";


button.innerHTML=option;



button.onclick=function(){


checkNationalityAnswer(index,button);


};



options.appendChild(button);



});



startTimer();


}



// =================================
// CHECK NATIONALITY ANSWER
// =================================

function checkNationalityAnswer(selected,button){


clearInterval(timerInterval);



let correct =
nationalityQuestions[nationalityIndex].answer;



let all =
document.querySelectorAll(".option");



all.forEach(function(btn){

btn.disabled=true;

});



if(selected===correct){


button.classList.add("correct");


nationalityScore++;


}

else{


button.classList.add("wrong");


all[correct].classList.add("correct");


}



setTimeout(function(){


nextNationalityQuestion();


},1500);



}



// =================================
// NEXT NATIONALITY QUESTION
// =================================

function nextNationalityQuestion(){


nationalityIndex++;



if(nationalityIndex < nationalityQuestions.length){


showNationalityQuestion();


}

else{


startFlagChallenge();


}



}
/* ==========================================
   BRICS Challenge 2026
   script.js - PART 5
==========================================*/


// =================================
// GUESS THE FLAG CHALLENGE
// =================================


const flagQuestions = [

{
clue:
"Which country is famous for one of the Seven Wonders of the Ancient World and became a BRICS member in 2024?",

flags:[
"egypt.png",
"india.png",
"brazil.png",
"china.png"
],

answer:0

},


{
clue:
"Which country's flag has two horizontal bands, with red symbolizing courage and white symbolizing purity?",

flags:[
"indonesia.png",
"poland.png",
"russia.png",
"japan.png"
],

answer:0

},


{
clue:
"I am the country having the world's only non-rectangular national flag. Who am I?",

flags:[
"nepal.png",
"china.png",
"india.png",
"bhutan.png"
],

answer:0

},


{
clue:
"Which country's flag is known as the 'Taegeukgi' and represents balance, peace, and harmony?",

flags:[
"southkorea.png",
"japan.png",
"china.png",
"portugal.png"
],

answer:0

},


{
clue:
"Which country's flag is green and red and features a golden armillary sphere at its center?",

flags:[
"portugal.png",
"brazil.png",
"mexico.png",
"south Africa.png"
],

answer:0

}

];


let flagIndex=0;

let flagScore=0;



// =================================
// START FLAG CHALLENGE
// =================================

function startFlagChallenge(){


hideAll();


quizScreen.style.display="flex";


flagIndex=0;


showFlagQuestion();


}



// =================================
// SHOW FLAG QUESTION
// =================================

function showFlagQuestion(){


clearInterval(timerInterval);


options.innerHTML="";


questionNumber.innerHTML=
"Flag Question "
+(flagIndex+1)
+" / "
+flagQuestions.length;



question.innerHTML=
flagQuestions[flagIndex].clue;



flagQuestions[flagIndex].flags
.forEach(function(image,index){



let button=document.createElement("button");


button.className="option flagOption";



let img=document.createElement("img");


img.src=image;


img.style.width="150px";

img.style.height="90px";

img.style.objectFit="cover";



button.appendChild(img);



button.onclick=function(){


checkFlagAnswer(index,button);


};



options.appendChild(button);



});



startTimer();


}



// =================================
// CHECK FLAG ANSWER
// =================================

function checkFlagAnswer(selected,button){


clearInterval(timerInterval);



let correct =
flagQuestions[flagIndex].answer;



let all =
document.querySelectorAll(".flagOption");



all.forEach(function(btn){

btn.disabled=true;

});



if(selected===correct){


button.classList.add("correct");


flagScore++;


}

else{


button.classList.add("wrong");


all[correct].classList.add("correct");


}



setTimeout(function(){


nextFlagQuestion();


},1500);


}



// =================================
// NEXT FLAG QUESTION
// =================================

function nextFlagQuestion(){


flagIndex++;



if(flagIndex < flagQuestions.length){


showFlagQuestion();


}

else{


showResults();


}


}
/* ==========================================
   BRICS Challenge 2026
   script.js - PART 6
==========================================*/


// =================================
// RESULTS SCREEN
// =================================

function showResults(){


hideAll();


resultScreen.style.display="flex";



let totalScore =
score + nationalityScore + flagScore;



let totalQuestions =
20 + nationalityQuestions.length + flagQuestions.length;



let percentage =
Math.round(
(totalScore / totalQuestions) * 100
);



scoreText.innerHTML =

`
Trivia Score: ${score}/20 <br>

Nationality Score: ${nationalityScore}/5 <br>

Flag Score: ${flagScore}/5 <br><br>

Total Score: ${totalScore}/${totalQuestions}<br>

Percentage: ${percentage}%

`;

}



// =================================
// TIMER TIMEOUT SUPPORT
// =================================

function timeFinished(){


if(quizScreen.style.display==="flex"){


nextQuestion();


}

}



// =================================
// HOME BUTTON
// =================================

const homeButton =
document.getElementById("homeButton");


if(homeButton){


homeButton.onclick=function(){


location.reload();


};


}



// =================================
// MAP PIN COMPLETION CHECK
// =================================

function updateCompletedPin(country){


pins.forEach(function(pin){


if(pin.dataset.country===country){


pin.classList.add("completed");


pin.innerHTML="✓";


}


});


}



// =================================
// PREVENT RIGHT CLICK
// =================================

document.addEventListener(
"contextmenu",
function(event){

event.preventDefault();

});



// =================================
// START EFFECT
// =================================

window.onload=function(){


console.log(
"BRICS Challenge 2026 Loaded"
);


};
