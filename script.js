
/* =========================================
   CONIC QUEST - MAIN JAVASCRIPT
========================================= */


/* 1. PLAYER PROGRESS */

const player = {
    xp: 0,
    completedMissions: [],
    scores: {}
};


// Award XP to the player
function awardXP(amount) {
    player.xp += amount;
    saveProgress();
    updateProgressDisplay();
}


// Mark a mission as completed
function completeMission(missionName, score = 0) {

    if (!player.completedMissions.includes(missionName)) {
        player.completedMissions.push(missionName);
        awardXP(50);
    }

    player.scores[missionName] = score;

    saveProgress();
    updateProgressDisplay();
}


// Save progress during the browser session
function saveProgress() {
    try {
        sessionStorage.setItem(
            "conicQuestProgress",
            JSON.stringify(player)
        );
    } catch (error) {
        console.warn("Progress could not be saved:", error);
    }
}


// Load saved progress
function loadProgress() {
    try {
        const saved = sessionStorage.getItem("conicQuestProgress");

        if (saved) {
            const data = JSON.parse(saved);

            player.xp = data.xp || 0;
            player.completedMissions = data.completedMissions || [];
            player.scores = data.scores || {};
        }
    } catch (error) {
        console.warn("Progress could not be loaded:", error);
    }

    updateProgressDisplay();
}


// Update XP and mission progress on the page
function updateProgressDisplay() {

    const xpDisplay = document.getElementById("player-xp");
    const missionDisplay = document.getElementById("missions-completed");

    if (xpDisplay) {
        xpDisplay.textContent = player.xp;
    }

    if (missionDisplay) {
        missionDisplay.textContent =
            player.completedMissions.length;
    }
}


/* 2. NAVIGATION HELPERS */

// Navigate to another HTML page
/* PAGE NAVIGATION */

function openPage(pageName) {
    window.location.href = pageName;
}


// Scroll to a section on the current page
function scrollToSection(sectionId) {

    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}


/* 3. ELLIPSE MATHEMATICS */

// Calculate the focal distance of an ellipse
function calculateFocalDistance(a, b) {

    if (a <= 0 || b <= 0 || b > a) {
        return null;
    }

    return Math.sqrt(a * a - b * b);
}


// Calculate the equation of an ellipse
function getEllipseEquation(a, b) {

    if (a <= 0 || b <= 0) {
        return null;
    }

    return `x²/${a * a} + y²/${b * b} = 1`;
}


// Check whether a point lies on an ellipse
function checkEllipsePoint(x, y, a, b) {

    if (a <= 0 || b <= 0) {
        return false;
    }

    const result =
        (x * x) / (a * a) +
        (y * y) / (b * b);

    return Math.abs(result - 1) < 0.05;
}


/* 4. FOCUS FINDER GAME */

function checkFocusAnswer(userAnswer, correctAnswer) {

    const userValue = Number(userAnswer);
    const correctValue = Number(correctAnswer);

    if (!Number.isFinite(userValue)) {
        return false;
    }

    return Math.abs(userValue - correctValue) < 0.05;
}


/* 5. GAME SCORE SYSTEM */

function calculateGameXP(score, totalQuestions) {

    if (
        totalQuestions <= 0 ||
        score < 0 ||
        score > totalQuestions
    ) {
        return 0;
    }

    const accuracy = score / totalQuestions;

    if (accuracy === 1) {
        return 100;
    }

    if (accuracy >= 0.75) {
        return 75;
    }

    if (accuracy >= 0.5) {
        return 50;
    }

    return 25;
}


function submitGameScore(gameName, score, totalQuestions) {

    const xpEarned = calculateGameXP(score, totalQuestions);

    player.scores[gameName] = score;

    awardXP(xpEarned);

    if (score === totalQuestions) {
        completeMission(gameName, score);
    }

    return xpEarned;
}


/* 6. BUTTON INTERACTIONS */

// Add click functionality to elements
// with the data-page attribute

function setupPageButtons() {

    const pageButtons =
        document.querySelectorAll("[data-page]");

    pageButtons.forEach(button => {

        button.addEventListener("click", () => {

            const destination = button.dataset.page;

            if (destination) {
                openPage(destination);
            }

        });

    });
}


// Add click functionality to section links
function setupSectionButtons() {

    const sectionButtons =
        document.querySelectorAll("[data-section]");

    sectionButtons.forEach(button => {

        button.addEventListener("click", () => {

            const destination = button.dataset.section;

            scrollToSection(destination);

        });

    });
}


/* 7. INITIALISE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {

    loadProgress();

    setupPageButtons();

    setupSectionButtons();

    console.log("CONIC QUEST JavaScript loaded successfully!");

});

