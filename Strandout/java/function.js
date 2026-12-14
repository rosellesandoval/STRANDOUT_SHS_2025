function Res() {
    let savedAnswers = JSON.parse(localStorage.getItem('quizAnswers')) || { "STEM": 0, "ABM": 0, "HUMSS": 0, "GAS": 0, "HE": 0, "ICT": 0 };
    let questions = document.querySelectorAll('.question-container');
    let allAnswered = true;

    // Loop through each question to check if an option is selected
    questions.forEach((question) => {
        let selectedRadio = question.querySelector('input[type="radio"]:checked');
        if (!selectedRadio) {
            allAnswered = false;
        }
    });

    // Show popup modal if any question is unanswered
    if (!allAnswered) {
        let popup = document.createElement("div");
        popup.className = "popup-container";
        popup.innerHTML = `
            <div class="popup-box">
                <p>Please answer all questions before proceeding.</p>
                <button class="popup-btn" onclick="this.parentElement.parentElement.remove()">OK</button>
            </div>
        `;
        document.body.appendChild(popup);
        return; // Stop the function if not all questions are answered
    }

    let selectedRadios = document.querySelectorAll('input[type="radio"]:checked');

    // Save selected answers to local storage
    selectedRadios.forEach(radio => {
        let valuesArray = radio.value.split(", ");
        valuesArray.forEach(pair => {
            let [strand, points] = pair.split("-");
            savedAnswers[strand] += parseFloat(points);
        });
    });

    localStorage.setItem('quizAnswers', JSON.stringify(savedAnswers));

    // Track the current page
    let currentPage = parseInt(sessionStorage.getItem('currentPage')) || 1;

    if (currentPage < 7) {
        sessionStorage.setItem('currentPage', currentPage + 1);
        window.location.href = `page${currentPage + 1}.html`;
    } else {
        window.location.href = "/html/rresult.html"; // Redirect to results page when quiz ends
    }
}

// Attach event listener to the "NEXT" button
document.querySelector("#try").addEventListener("click", Res);

// Function to restart the test
function startNewTest() {
    localStorage.removeItem('quizAnswers');
    sessionStorage.removeItem('currentPage');
    window.location.href = '/html/page1.html';
}


// Attach event listener to the "NEXT" button
document.querySelector("#try").addEventListener("click", Res);

// Function to restart the test
function startNewTest() {
  localStorage.removeItem('quizAnswers');
  sessionStorage.removeItem('currentPage');
  window.location.href = '/html/page1.html';
}


// Attach event listener
document.querySelector("#try").addEventListener("click", Res);

// Function to restart the test
function startNewTest() {

    localStorage.removeItem('quizAnswers');
    sessionStorage.removeItem('currentPage'); 

    window.location.href = '/html/page1.html';
}


restart = document.getElementById("restart");
 


// button to toppp

let calcScrollValue = () => {
    let scrollProgress = document.getElementById("progress");
    let progressValue = document.getElementById("progress-value");
    let pos = document.documentElement.scrollTop;
    let calcHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    let scrollValue = Math.round((pos * 100) / calcHeight);
    if (pos > 100) {
      scrollProgress.style.display = "grid";
    } else {
      scrollProgress.style.display = "none";
    }
    scrollProgress.addEventListener("click", () => {
      document.documentElement.scrollTop = 0;
    });
    scrollProgress.style.background = `conic-gradient(#091734 ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;
  };
  
  window.onscroll = calcScrollValue;
  window.onload = calcScrollValue;