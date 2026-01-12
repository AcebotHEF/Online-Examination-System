==============================================================================
PROJECT: CSC293 - ONLINE EXAMINATION SYSTEM (CLIENT-SIDE)
==============================================================================

NAME:              AKERELE EMMANUEL
MATRIC NUMBER:     243437
COURSE CODE:       CSC293 (Web Programming)

------------------------------------------------------------------------------
1. PROJECT OVERVIEW
------------------------------------------------------------------------------
This is a Client-Side Online Examination System built strictly using HTML5, 
CSS3, and Vanilla JavaScript. It is designed to simulate a real semester 
examination environment covering 10 lectures of the CSC293, Web Programming course.

The application is a Single Page Application (SPA) that handles navigation, 
timing, and grading dynamically without reloading the browser window.

------------------------------------------------------------------------------
2. FEATURES
------------------------------------------------------------------------------
1. Content: 
   - Contains 60 Multiple Choice Questions extracted from the course PDF.
   - Questions cover WWW, HTML, CSS, JavaScript, PHP, Concurrency, and Maintenance.

2. Randomization:
   - Uses the Fisher-Yates shuffle algorithm to randomize questions every 
     time a new exam session starts.

3. Time Management:
   - 40-minute countdown timer.
   - Auto-submit functionality when time expires.
   - Visual warning (Red Pulse) when less than 5 minutes remain.

4. Data Persistence (Anti-Cheating & Crash Protection):
   - Uses browser 'localStorage' to save progress instantly.
   - If the user refreshes the page or closes the tab, the timer and 
     selected answers are restored exactly where they left off.

5. Analytics:
   - Instant grading upon submission.
   - Calculates Score, Percentage, and assigns a Letter Grade (A-F).

6. Design:
   - Custom "University Theme" (Deep Navy Blue & Gold).
   - Responsive layout using CSS Grid (for questions) and Flexbox (for layout).

------------------------------------------------------------------------------
3. FILE STRUCTURE
------------------------------------------------------------------------------
/ AkereleEmmanuel_243437
   ├── index.html       (Main application structure)
   ├── styles.css       (Custom styling and animations)
   ├── script.js        (Core logic, timer, and storage management)
   ├── questions.js     (Database of 60 questions)
   └── README.txt       (Documentation)

------------------------------------------------------------------------------
4. HOW TO RUN THE APPLICATION
------------------------------------------------------------------------------
1. Unzip the folder and ensure all files (index.html, styles.css, script.js, questions.js) are 
   in the same folder (AkereleEmmanuel_243437).
2. Open the folder in Vscode then click on the index.html and click on Go-live.
3. The application will open in your default web browser (Chrome, Edge, 
   Firefox, or Safari).
4. Click "Start Assessment" to begin the exam.

------------------------------------------------------------------------------
5. BROWSER COMPATIBILITY
------------------------------------------------------------------------------
This project relies on modern ES6 JavaScript features and CSS Grid. 
It is compatible with:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari
