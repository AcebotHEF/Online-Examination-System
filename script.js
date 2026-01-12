// --- Variables Declaration ---
let currentQIndex = 0;
let studentSelections = {}; // Stores answers as { questionId: selectedOptionIndex }
let examTimeLeft = 2400; // 40 minutes in seconds
let timerLoop;
let activeQuestions = []; // Will hold the shuffled subset of questions

// --- DOM ELEMENTS ---
const welcomePanel = document.getElementById('start-screen');
const examPanel = document.getElementById('quiz-screen');
const summaryPanel = document.getElementById('result-screen');

// --- INITIALIZATION ---
// Check if an exam session is already active (persistence)
window.onload = () => {
    if (localStorage.getItem('isExamActive')) {
        recoverSession();
    }
};

function initiateExam() {
    // Randomize questions and select the first 60
    // Fisher-Yates Shuffle algorithm for randomness
    activeQuestions = questionBank.sort(() => Math.random() - 0.5).slice(0, 60);
    
    // Initialize storage for this new session
    localStorage.setItem('activeQuestions', JSON.stringify(activeQuestions));
    localStorage.setItem('isExamActive', 'true');
    localStorage.setItem('startTime', Date.now());
    
    // Switch to exam view
    displayPanel(examPanel);
    runClock();
    displayQuestion();
}

function recoverSession() {
    // Retrieve data from LocalStorage
    activeQuestions = JSON.parse(localStorage.getItem('activeQuestions'));
    studentSelections = JSON.parse(localStorage.getItem('studentSelections')) || {};
    
    const savedTime = parseInt(localStorage.getItem('examTimeLeft'));
    if (savedTime) {
        examTimeLeft = savedTime;
    }

    // Restore the interface
    displayPanel(examPanel);
    runClock();
    displayQuestion();
}

// Helper to toggle visibility of screens
function displayPanel(panel) {
    [welcomePanel, examPanel, summaryPanel].forEach(p => p.classList.add('hidden'));
    panel.classList.remove('hidden');
}

// --- TIMER LOGIC ---
function runClock() {
    refreshTimerUI(); // Update immediately
    
    timerLoop = setInterval(() => {
        examTimeLeft--;
        refreshTimerUI();
        
        // Save time to storage every second (persistence)
        localStorage.setItem('examTimeLeft', examTimeLeft);

        // Auto-submit when time expires
        if (examTimeLeft <= 0) {
            clearInterval(timerLoop);
            finalizeExam();
        }
    }, 1000);
}

function refreshTimerUI() {
    const min = Math.floor(examTimeLeft / 60);
    const sec = examTimeLeft % 60;
    const timerEl = document.getElementById('timer-display');
    
    timerEl.textContent = `Time Remaining: ${min}:${sec < 10 ? '0' : ''}${sec}`;
    
    // Add visual warning if less than 5 minutes remain
    if (examTimeLeft < 300) {
        timerEl.classList.add('urgent'); // This class triggers red text/pulse in CSS
    }
}

// --- QUESTION RENDERING ---
function displayQuestion() {
    const qData = activeQuestions[currentQIndex];
    
    // Update Header Stats
    document.getElementById('q-current').textContent = currentQIndex + 1;
    document.getElementById('q-total').textContent = activeQuestions.length;
    
    // Set Question Text
    document.getElementById('q-text').textContent = `${currentQIndex + 1}. ${qData.question}`;
    
    // Generate Answer Buttons
    const choicesDiv = document.getElementById('choices-area');
    choicesDiv.innerHTML = ''; // Clear previous options
    
    qData.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.classList.add('choice-btn'); // Matches CSS class
        
        // Check if this option was previously selected
        if (studentSelections[currentQIndex] === idx) {
            btn.classList.add('active-choice'); // Matches CSS class for highlighting
        }
        
        btn.onclick = () => recordAnswer(currentQIndex, idx);
        choicesDiv.appendChild(btn);
    });
    
    // Handle Navigation Button Visibility
    document.getElementById('btn-prev').disabled = currentQIndex === 0;
    
    if (currentQIndex === activeQuestions.length - 1) {
        document.getElementById('btn-next').classList.add('hidden');
        document.getElementById('btn-finish').classList.remove('hidden');
    } else {
        document.getElementById('btn-next').classList.remove('hidden');
        document.getElementById('btn-finish').classList.add('hidden');
    }
}

function recordAnswer(qIdx, optIdx) {
    // Save selection to state object
    studentSelections[qIdx] = optIdx;
    
    // Persist immediately to LocalStorage
    localStorage.setItem('studentSelections', JSON.stringify(studentSelections));
    
    // Re-render options to update visual highlighting
    displayQuestion(); 
}

// --- NAVIGATION EVENTS ---
document.getElementById('btn-prev').onclick = () => {
    if (currentQIndex > 0) {
        currentQIndex--;
        displayQuestion();
    }
};

document.getElementById('btn-next').onclick = () => {
    if (currentQIndex < activeQuestions.length - 1) {
        currentQIndex++;
        displayQuestion();
    }
};

document.getElementById('btn-begin').onclick = initiateExam;
document.getElementById('btn-finish').onclick = finalizeExam;

// --- GRADING & SUBMISSION ---
function finalizeExam() {
    clearInterval(timerLoop); // Stop the clock
    
    let totalPoints = 0;
    
    // Calculate Score
    activeQuestions.forEach((q, idx) => {
        if (studentSelections[idx] === q.answer) {
            totalPoints++;
        }
    });

    // Calculate Percentage and Grade
    const percent = (totalPoints / activeQuestions.length) * 100;
    let finalGrade = 'F';
    
    if (percent >= 70) finalGrade = 'A';
    else if (percent >= 60) finalGrade = 'B';
    else if (percent >= 50) finalGrade = 'C';
    else if (percent >= 45) finalGrade = 'D';

    // Update Results UI
    document.getElementById('final-score').textContent = totalPoints;
    document.getElementById('max-score').textContent = activeQuestions.length;
    document.getElementById('final-percent').textContent = percent.toFixed(2) + '%';
    document.getElementById('final-grade').textContent = finalGrade;

    displayPanel(summaryPanel);
    
    // Clear LocalStorage so the user can start fresh next time.
    localStorage.removeItem('isExamActive');
    localStorage.removeItem('examTimeLeft');
    localStorage.removeItem('studentSelections');
    localStorage.removeItem('activeQuestions');
}