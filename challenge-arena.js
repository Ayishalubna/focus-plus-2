```javascript
        render: () => `
            <div class="game-workspace">
                <h3>Locate the target</h3>
                <p>Find the distance between F₂ and the target marker.</p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 250">
                        <line x1="45" y1="210" x2="455" y2="210" stroke="#AAB6C2"/>
                        <line x1="95" y1="25" x2="95" y2="225" stroke="#AAB6C2"/>
                        <circle cx="335" cy="210" r="7" fill="#398C91"/>
                        <circle cx="295" cy="50" r="7" fill="#E5A64B"/>
                        <text x="345" y="215" fill="#172C46" font-size="13">F₂ (4, 0)</text>
                        <text x="305" y="45" fill="#172C46" font-size="13">Target (3, 4)</text>
                        <line x1="335" y1="210" x2="295" y2="50" stroke="#E5A64B" stroke-width="2.5" stroke-dasharray="6 5"/>
                    </svg>
                </div>

                <label for="targetDistance">Distance between F₂ and the target</label>
                <input type="number" id="targetDistance" placeholder="Enter distance" step="0.01">
            </div>
        `,
        check: () => {
            const answer = Number(document.getElementById("targetDistance").value);
            const correct = Math.sqrt((3 - 4) ** 2 + (4 - 0) ** 2);
            return Math.abs(answer - correct) < 0.015;
        },
        success: "Correct! You used the distance formula to calculate the separation between the focus and target.",
        error: "Check the distance formula. Remember to square both coordinate differences before adding them."
    },

    {
        title: "Coupling Puzzle",
        subtitle: "Discover why a coupling medium matters.",
        icon: "💧",
        xp: 130,
        briefing: "In ESWL, a coupling medium helps acoustic energy travel from the source into the body. Air gaps can interfere with the transmission of sound energy. Choose the best explanation.",
        instructions: [
            "Read each option carefully.",
            "Think about how sound travels through different materials.",
            "Choose the option that best explains the role of the coupling medium."
        ],
        hint: "A good coupling medium helps reduce air gaps between the treatment head and the body, allowing acoustic energy to pass more effectively.",
        render: () => `
            <div class="game-workspace">
                <h3>Why is coupling important?</h3>
                <p>Choose the best explanation for using a coupling medium in an ESWL system.</p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="coupling" value="a">
                        It changes the shape of the kidney stone.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="b">
                        It helps reduce air gaps so acoustic energy can pass into the body more effectively.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="c">
                        It makes the ellipse larger.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="d">
                        It changes the mathematical value of the focal distance.
                    </label>
                </div>
            </div>
        `,
        check: () => document.querySelector('input[name="coupling"]:checked')?.value === "b",
        success: "Exactly! The coupling medium helps acoustic energy pass into the body by reducing air gaps at the contact surface.",
        error: "Think about the transmission of sound energy. Air gaps can interfere with the passage of acoustic energy."
    },

    {
        title: "Focal Alignment",
        subtitle: "Move the target towards the second focus.",
        icon: "🎯",
        xp: 150,
        briefing: "In this simplified coordinate model, the second focus is at (3, 0). Move the target marker so that it reaches the second focus.",
        instructions: [
            "Use the horizontal slider to change the target's x-coordinate.",
            "Use the vertical slider to change its y-coordinate.",
            "Watch the target move on the coordinate diagram.",
            "Place the target exactly at F₂ (3, 0).",
            "Press Check my answer."
        ],
        hint: "The target must have an x-coordinate of 3 and a y-coordinate of 0.",
        render: () => `
            <div class="game-workspace">
                <h3>Align the target with F₂</h3>
                <p>Move the target marker to the second focus at (3, 0).</p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 240">
                        <line x1="40" y1="120" x2="460" y2="120" stroke="#AAB6C2"/>
                        <line x1="250" y1="20" x2="250" y2="220" stroke="#AAB6C2"/>
                        <ellipse cx="250" cy="120" rx="165" ry="85" fill="#DCE8E8" fill-opacity=".4" stroke="#398C91" stroke-width="2.5"/>
                        <circle cx="370" cy="120" r="7" fill="#E5A64B"/>
                        <text x="378" y="110" fill="#172C46" font-size="13">F₂ (3, 0)</text>
                        <circle id="alignmentTarget" cx="250" cy="120" r="8" fill="#263F5D" stroke="#FFFFFF" stroke-width="2"/>
                        <text x="250" y="230" text-anchor="middle" fill="#718092" font-size="11">Move the target marker</text>
                    </svg>
                </div>

                <label>
                    Target x-coordinate
                    <span class="slider-readout" id="alignXReadout">0.0</span>
                </label>
                <input type="range" id="alignX" min="-4" max="4" value="0" step="0.5" oninput="updateAlignment()">

                <label>
                    Target y-coordinate
                    <span class="slider-readout" id="alignYReadout">0.0</span>
                </label>
                <input type="range" id="alignY" min="-3" max="3" value="0" step="0.5" oninput="updateAlignment()">

                <p id="alignmentPosition">Target position: (0.0, 0.0)</p>
            </div>
        `,
        check: () => {
            const x = Number(document.getElementById("alignX").value);
            const y = Number(document.getElementById("alignY").value);
            return x === 3 && y === 0;
        },
        success: "Perfect alignment! You placed the target at the second focus in this simplified mathematical model.",
        error: "The target is not at F₂ yet. Adjust the sliders until the coordinates are (3, 0)."
    },

    {
        title: "Diagnose the Reflector",
        subtitle: "Find the mistake in an ellipse calculation.",
        icon: "🧠",
        xp: 150,
        briefing: "A student is checking an ellipse with a = 10 and b = 6. They calculate c = 8, but another student says the focal distance is 16. Which value is correct?",
        instructions: [
            "Use the relationship c² = a² − b².",
            "Substitute a = 10 and b = 6.",
            "Calculate c.",
            "Choose the correct focal distance."
        ],
        hint: "c² = 10² − 6² = 100 − 36 = 64. Remember to take the square root to find c.",
        render: () => `
            <div class="game-workspace">
                <h3>Find the calculation error</h3>

                <div class="equation-display">
                    a = 10 &nbsp;&nbsp; b = 6
                    <br>
                    c² = 10² − 6²
                    <br>
                    c² = 100 − 36 = 64
                </div>

                <p>What is the correct value of c?</p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="diagnose" value="a">
                        c = 6
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnose" value="b">
                        c = 8
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnose" value="c">
                        c = 16
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnose" value="d">
                        c = 64
                    </label>
                </div>
            </div>
        `,
        check: () => document.querySelector('input[name="diagnose"]:checked')?.value === "b",
        success: "Correct diagnosis! Since c² = 64, c = √64 = 8. The value 16 is the distance between the two foci, not the focal distance c.",
        error: "Remember that c is the distance from the centre to one focus. Take the square root of 64."
    },

    {
        title: "ESWL Master Mission",
        subtitle: "Combine ellipse mathematics and its reflective property.",
        icon: "🏆",
        xp: 200,
        briefing: "This is your final challenge. An idealised horizontal ellipse has a = 13 and b = 5. Calculate its focal distance, identify its two foci, and show that you understand the reflective property used in some ESWL systems.",
        instructions: [
            "Calculate c using c² = a² − b².",
            "Enter the positive value of c.",
            "Enter the x-coordinate of the right-hand focus.",
            "Choose the correct description of the reflective property.",
            "Check your answers to complete the campaign."
        ],
        hint: "c = √(13² − 5²) = √(169 − 25) = √144. The foci are on the x-axis because the major axis is horizontal.",
        render: () => `
            <div class="game-workspace">
                <h3>The final ellipse challenge</h3>

                <div class="equation-display">
                    a = 13 &nbsp;&nbsp; b = 5
                    <br>
                    HORIZONTAL MAJOR AXIS
                    <br>
                    c² = a² − b²
                </div>

                <div class="game-visual">
                    <svg viewBox="0 0 500 230">
                        <ellipse cx="250" cy="112" rx="190" ry="75" fill="#DCE8E8" fill-opacity=".55" stroke="#398C91" stroke-width="3"/>
                        <circle cx="250" cy="112" r="5" fill="#172C46"/>
                        <circle cx="150" cy="112" r="7" fill="#E5A64B"/>
                        <circle cx="350" cy="112" r="7" fill="#E5A64B"/>
                        <text x="140" y="95" fill="#172C46" font-size="13">F₁</text>
                        <text x="358" y="95" fill="#172C46" font-size="13">F₂</text>
                    </svg>
                </div>

                <label for="masterC">1. Calculate c</label>
                <input type="number" id="masterC" placeholder="Enter c">

                <label for="masterF2">2. Enter the x-coordinate of the right-hand focus</label>
                <input type="number" id="masterF2" placeholder="Enter x-coordinate">

                <p style="margin-top:20px;"><strong>3. Which statement describes the ideal reflective property of an ellipse?</strong></p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="masterReflection" value="a">
                        A ray from one focus reflects towards the other focus.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="masterReflection" value="b">
                        A ray from one focus always reflects parallel to the major axis.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="masterReflection" value="c">
                        A ray from one focus reflects back to the same focus.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="masterReflection" value="d">
                        The ellipse absorbs every ray that reaches its boundary.
                    </label>
                </div>
            </div>
        `,
        check: () => {
            const c = Number(document.getElementById("masterC").value);
            const f2 = Number(document.getElementById("masterF2").value);
            const reflection = document.querySelector('input[name="masterReflection"]:checked')?.value;

            return c === 12 && f2 === 12 && reflection === "a";
        },
        success: "Outstanding! You completed the final mission by calculating the focal distance, locating the focus and explaining the reflective property of an ellipse.",
        error: "The final mission is not complete yet. Check your focal-distance calculation, coordinates and understanding of the reflective property."
    }

];


/* ==========================================
   CAMPAIGN PROGRESS
========================================== */

const STORAGE_KEY = "conicQuestArenaProgress";

let completed = [];
let totalXP = 0;
let currentMission = 0;
let hintUsed = false;

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (saved && Array.isArray(saved.completed)) {
            completed = saved.completed.filter(
                n => Number.isInteger(n) && n >= 0 && n < missions.length
            );
        }
    } catch (error) {
        completed = [];
    }

    totalXP = completed.reduce((sum, index) => sum + missions[index].xp, 0);
}

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: completed
    }));
}

function isUnlocked(index) {
    return index === 0 || completed.includes(index - 1);
}

function updateStatus() {
    document.getElementById("xpDisplay").textContent = totalXP + " XP";

    document.getElementById("progressText").textContent =
        completed.length + " / " + missions.length;

    document.getElementById("progressFill").style.width =
        (completed.length / missions.length * 100) + "%";

    const message = completed.length === missions.length
        ? "All missions completed! You are an ESWL Master!"
        : completed.length === 0
            ? "Your adventure is waiting!"
            : "Keep going! Your next mission is waiting.";

    document.getElementById("progressMessage").textContent = message;
}

function renderMissionGrid() {
    const grid = document.getElementById("missionGrid");

    grid.innerHTML = missions.map((mission, index) => {
        const done = completed.includes(index);
        const unlocked = isUnlocked(index);
        const active = currentMission === index;

        let state = done ? "COMPLETED ✓" : unlocked ? "UNLOCKED" : "LOCKED 🔒";

        return `
            <button
                class="mission-tile ${done ? "completed" : ""} ${active ? "active" : ""} ${!unlocked ? "locked" : ""}"
                ${unlocked ? `onclick="openMission(${index})"` : "disabled"}
            >
                <div class="mission-number">
                    <span>MISSION ${String(index+1).padStart(2,"0")}</span>
                    <span class="mission-icon">${done ? "✓" : unlocked ? mission.icon : "🔒"}</span>
                </div>

                <h3>${mission.title}</h3>
                <p>${mission.subtitle}</p>
                <span class="mission-state">${state}</span>
            </button>
        `;
    }).join("");
}


/* ==========================================
   OPEN AND DISPLAY A MISSION
========================================== */

function openMission(index) {
    if (!isUnlocked(index)) return;

    currentMission = index;
    hintUsed = false;

    const mission = missions[index];

    document.getElementById("missionLabel").textContent =
        "MISSION " + String(index+1).padStart(2,"0");

    document.getElementById("gameTitle").textContent = mission.title;
    document.getElementById("gameSubtitle").textContent = mission.subtitle;
    document.getElementById("missionReward").textContent = "+" + mission.xp + " XP";

    const alreadyDone = completed.includes(index);

    const content = document.getElementById("gameContent");

    if (alreadyDone) {
        content.innerHTML = `
            <div class="game-complete">
                <div class="trophy">🏅</div>
                <h2>Mission Completed!</h2>
                <p>You have already completed this mission and earned ${mission.xp} XP.</p>
                <p>You can revisit it or continue your campaign.</p>

                ${index < missions.length - 1
                    ? `<button class="arena-button next-button" onclick="openMission(${index+1})">Go to next mission →</button>`
                    : `<p><strong>You have completed the entire campaign!</strong></p>`
                }
            </div>
        `;
    } else {
        content.innerHTML = `
            <div class="mission-briefing">
                <h3>📋 Mission briefing</h3>
                <p>${mission.briefing}</p>
            </div>

            <div class="instruction-box">
                <h3>HOW TO PLAY</h3>
                <ol>
                    ${mission.instructions.map(item => `<li>${item}</li>`).join("")}
                </ol>
            </div>

            ${mission.render()}

            <div class="game-actions">
                <button class="arena-button check-button" onclick="checkMission()">
                    Check my answer
                </button>

                <button class="arena-button hint-button" onclick="showHint()">
                    💡 Need a hint?
                </button>
            </div>

            <div class="game-feedback" id="gameFeedback"></div>
        `;
    }

    renderMissionGrid();

    document.getElementById("gamePanel").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* ==========================================
   CHECK ANSWERS AND UNLOCK MISSIONS
========================================== */

function checkMission() {
    const mission = missions[currentMission];
    const feedback = document.getElementById("gameFeedback");

    if (!feedback) return;

    if (mission.check()) {
        if (!completed.includes(currentMission)) {
            completed.push(currentMission);

            const earned = hintUsed
                ? Math.round(mission.xp * 0.75)
                : mission.xp;

            totalXP += earned;

            saveProgress();
            updateStatus();
            renderMissionGrid();
        }

        const nextIndex = currentMission + 1;
        const isFinal = currentMission === missions.length - 1;

        feedback.className = "game-feedback success";

        feedback.innerHTML = `
            <strong>✓ MISSION COMPLETE!</strong><br>
            ${mission.success}<br><br>
            <strong>XP earned: ${hintUsed ? Math.round(mission.xp * .75) : mission.xp}</strong>
            ${hintUsed ? "<br>Hint used: 25% XP reduction applied." : ""}
            <br><br>
            ${isFinal
                ? "<strong>🏆 Congratulations! You are an ESWL Master!</strong>"
                : `<button class="arena-button next-button" onclick="openMission(${nextIndex})">
                    🔓 Unlock next mission →
                   </button>`
            }
        `;
    } else {
        feedback.className = "game-feedback error";
        feedback.innerHTML = `
            <strong>Not quite! Try again.</strong><br>
            ${mission.error}
        `;
    }
}


/* ==========================================
   HINT SYSTEM
========================================== */

function showHint() {
    hintUsed = true;

    const feedback = document.getElementById("gameFeedback");

    feedback.className = "game-feedback hint";
    feedback.innerHTML = `
        <strong>💡 HINT</strong><br>
        ${missions[currentMission].hint}
        <br><br>
        <small>Using a hint reduces the XP reward for this mission by 25%.</small>
    `;
}


/* ==========================================
   MISSION 2 - REFLECTOR DESIGNER
========================================== */

function updateDesigner() {
    const a = Number(document.getElementById("designerA").value);
    const b = Number(document.getElementById("designerB").value);

    document.getElementById("aReadout").textContent = a;
    document.getElementById("bReadout").textContent = b;

    const c = Math.sqrt(a*a - b*b);

    document.getElementById("designerFormula").textContent =
        `c = √(${a*a} − ${b*b}) = ${c.toFixed(2)}`;

    const ellipse = document.getElementById("designerEllipse");
    const f1 = document.getElementById("designerF1");
    const f2 = document.getElementById("designerF2");

    const scaleX = 17;
    const scaleY = 17;
    const focalX = 250 + (c/a) * 135;

    ellipse.setAttribute("rx", a * scaleX);
    ellipse.setAttribute("ry", b * scaleY);

    f1.setAttribute("cx", 250 - (c/a) * a * scaleX);
    f2.setAttribute("cx", 250 + (c/a) * a * scaleX);
}

    /* ==========================================
       MISSION 4 - TARGET LOCATOR
    ========================================== */

    {
        title: "Target Locator",
        subtitle: "Calculate the distance to the target.",
        icon: "📍",
        xp: 130,

        briefing: "The second focus is at F₂ = (4, 0), while the target is at (3, 4). Calculate the distance between these two points using the distance formula.",

        instructions: [
            "Identify the coordinates of F₂ and the target.",
            "Subtract the x-coordinates.",
            "Subtract the y-coordinates.",
            "Square both differences, add them and take the square root.",
            "Enter your answer to 2 decimal places."
        ],

        hint: "Use d = √[(x₂ − x₁)² + (y₂ − y₁)²].",

        render: () => `
            <div class="game-workspace">
                <h3>Locate the target</h3>
                <p>Find the distance from F₂ to the target marker.</p>

                <div class="equation-display">
                    F₂ = (4, 0) &nbsp; | &nbsp; Target = (3, 4)
                </div>

                <div class="game-visual">
                    <svg viewBox="0 0 500 270">
                        <g stroke="#E3E8EC" stroke-width="1">
                            ${Array.from({length:11},(_,i)=>`
                                <line x1="${50+i*40}" y1="25"
                                      x2="${50+i*40}" y2="225"/>
                            `).join("")}
                            ${Array.from({length:6},(_,i)=>`
                                <line x1="50" y1="${25+i*40}"
                                      x2="450" y2="${25+i*40}"/>
                            `).join("")}
                        </g>

                        <line x1="50" y1="225" x2="450" y2="225"
                              stroke="#718092" stroke-width="2"/>
                        <line x1="50" y1="25" x2="50" y2="225"
                              stroke="#718092" stroke-width="2"/>

                        <line x1="210" y1="225" x2="250" y2="65"
                              stroke="#E5A64B" stroke-width="3"
                              stroke-dasharray="7 5"/>

                        <circle cx="210" cy="225" r="7" fill="#398C91"/>
                        <circle cx="250" cy="65" r="7" fill="#E5A64B"/>

                        <text x="220" y="245" fill="#172C46" font-size="13">
                            F₂ (4, 0)
                        </text>
                        <text x="263" y="62" fill="#172C46" font-size="13">
                            Target (3, 4)
                        </text>
                    </svg>
                </div>

                <label for="targetDistance">
                    Distance between F₂ and the target
                </label>

                <input
                    type="number"
                    id="targetDistance"
                    step="0.01"
                    placeholder="Round to 2 decimal places"
                >
            </div>
        `,

        check: () => {
            const answer = Number(
                document.getElementById("targetDistance").value
            );

            return Math.abs(answer - Math.sqrt(17)) < 0.015;
        },

        success: "Correct! The distance is √17 ≈ 4.12 units. You successfully used the coordinate distance formula.",

        error: "Not quite! Subtract the x-coordinates and y-coordinates separately, square both differences, add them and take the square root."
    },


    /* ==========================================
       MISSION 5 - COUPLING PUZZLE
    ========================================== */

    {
        title: "Coupling Puzzle",
        subtitle: "Discover why acoustic coupling matters.",
        icon: "💧",
        xp: 140,

        briefing: "Shock waves must pass through a suitable acoustic coupling medium between the treatment head and the body. This conceptual puzzle tests your understanding of wave transmission.",

        instructions: [
            "Read the situation below.",
            "Choose the most suitable coupling option.",
            "Think about how trapped air can interfere with sound-wave transmission.",
            "Submit your choice to complete the mission."
        ],

        hint: "Air gaps can interfere with acoustic energy transmission. A suitable water-based coupling medium helps sound waves pass across the interface.",

        render: () => `
            <div class="game-workspace">
                <h3>The transmission challenge</h3>

                <p>
                    A simplified model needs a suitable coupling layer
                    between an acoustic source and the surface it is
                    transmitting through.
                </p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 160">
                        <rect x="35" y="35" width="100" height="85"
                              rx="12" fill="#DCE8E8"
                              stroke="#398C91" stroke-width="2"/>

                        <text x="85" y="83" text-anchor="middle"
                              fill="#172C46" font-size="13"
                              font-weight="bold">Source</text>

                        <path d="M135 78 L185 48 L185 108 Z"
                              fill="#E5A64B" opacity=".6"/>

                        <rect x="185" y="35" width="115" height="85"
                              rx="10" fill="#EAF1F8"
                              stroke="#263F5D" stroke-width="2"/>

                        <text x="242" y="83" text-anchor="middle"
                              fill="#172C46" font-size="12">Coupling</text>

                        <path d="M300 78 L350 48 L350 108 Z"
                              fill="#398C91" opacity=".35"/>

                        <rect x="350" y="35" width="115" height="85"
                              rx="10" fill="#F5E7CF"
                              stroke="#E5A64B" stroke-width="2"/>

                        <text x="407" y="83" text-anchor="middle"
                              fill="#172C46" font-size="12">Surface</text>
                    </svg>
                </div>

                <p>
                    <strong>
                        Which option is generally suitable as an acoustic
                        coupling medium in a simplified ESWL model?
                    </strong>
                </p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="coupling" value="air">
                        A layer of trapped air.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="gel">
                        A suitable water-based coupling gel or water.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="vacuum">
                        A vacuum gap.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="coupling" value="foam">
                        A thick layer of foam.
                    </label>
                </div>
            </div>
        `,

        check: () =>
            document.querySelector(
                'input[name="coupling"]:checked'
            )?.value === "gel",

        success: "Well done! A suitable water-based coupling medium helps reduce air gaps and improves acoustic transmission across the interface.",

        error: "Think about which option avoids trapped air and provides a better acoustic connection between surfaces."
    },


    /* ==========================================
       MISSION 6 - FOCAL ALIGNMENT
    ========================================== */

    {
        title: "Focal Alignment",
        subtitle: "Move the target to the second focus.",
        icon: "🧭",
        xp: 160,

        briefing: "Now it is time to test your coordinate accuracy. In this idealised mathematical model, the target marker should be placed at the second focus.",

        instructions: [
            "Use the horizontal slider to change the target's x-coordinate.",
            "Use the vertical slider to change its y-coordinate.",
            "Watch the marker move on the coordinate plane.",
            "Place it within 0.5 units of F₂ to pass."
        ],

        hint: "The second focus is located at (4, 0). Move the target marker as close as possible to x = 4 and y = 0.",

        render: () => `
            <div class="game-workspace">
                <h3>Align the target marker</h3>

                <p>
                    Move the orange target marker as close as possible
                    to F₂ = (4, 0).
                </p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 250">

                        <g stroke="#E3E8EC">
                            ${Array.from({length:11},(_,i)=>`
                                <line x1="${50+i*40}" y1="20"
                                      x2="${50+i*40}" y2="220"/>
                            `).join("")}

                            ${Array.from({length:6},(_,i)=>`
                                <line x1="50" y1="${20+i*40}"
                                      x2="450" y2="${20+i*40}"/>
                            `).join("")}
                        </g>

                        <line x1="50" y1="120" x2="450" y2="120"
                              stroke="#718092" stroke-width="2"/>

                        <line x1="250" y1="20" x2="250" y2="220"
                              stroke="#718092" stroke-width="2"/>

                        <circle cx="330" cy="120" r="9" fill="#398C91"/>

                        <text x="340" y="108" fill="#172C46"
                              font-size="12">F₂ (4, 0)</text>

                        <circle id="alignmentTarget"
                                cx="250" cy="120" r="8"
                                fill="#E5A64B"
                                stroke="#172C46" stroke-width="2"/>
                    </svg>
                </div>

                <label>
                    Target x-coordinate:
                    <span class="slider-readout" id="alignXReadout">0.0</span>
                </label>

                <input
                    type="range"
                    id="alignX"
                    min="-5"
                    max="5"
                    value="0"
                    step="0.1"
                    oninput="updateAlignment()"
                >

                <label>
                    Target y-coordinate:
                    <span class="slider-readout" id="alignYReadout">0.0</span>
                </label>

                <input
                    type="range"
                    id="alignY"
                    min="-3"
                    max="3"
                    value="0"
                    step="0.1"
                    oninput="updateAlignment()"
                >

                <div class="equation-display" id="alignmentPosition">
                    Target position: (0.0, 0.0)
                </div>
            </div>
        `,

        check: () => {
            const x = Number(
                document.getElementById("alignX").value
            );

            const y = Number(
                document.getElementById("alignY").value
            );

            return Math.sqrt((x - 4) ** 2 + y ** 2) <= 0.5;
        },

        success: "Perfect alignment! Your target is within 0.5 units of the second focus in this simplified model.",

        error: "The target is not close enough yet. Keep adjusting the two sliders until the target is within 0.5 units of (4, 0)."
    },


    /* ==========================================
       MISSION 7 - DIAGNOSE THE REFLECTOR
    ========================================== */

    {
        title: "Diagnose the Reflector",
        subtitle: "Find the mathematical error in the model.",
        icon: "🛠️",
        xp: 180,

        briefing: "A mathematical model of an elliptical reflector has been submitted for inspection. Something is wrong with its focal points. Can you identify the error?",

        instructions: [
            "Read the ellipse dimensions.",
            "Calculate c using c² = a² − b².",
            "Compare the correct focal coordinates with the displayed ones.",
            "Choose the error in the model."
        ],

        hint: "For a = 5 and b = 3, c² = 25 − 9 = 16, so c = 4. The foci should be (−4, 0) and (4, 0).",

        render: () => `
            <div class="game-workspace">
                <h3>System inspection report</h3>

                <div class="equation-display">
                    x²/25 + y²/9 = 1
                </div>

                <p><strong>Given information:</strong></p>

                <ul>
                    <li>Semi-major axis: a = 5</li>
                    <li>Semi-minor axis: b = 3</li>
                    <li>Displayed foci: (−3, 0) and (3, 0)</li>
                </ul>

                <div class="game-visual">
                    <svg viewBox="0 0 500 210">
                        <ellipse cx="250" cy="105" rx="180" ry="85"
                                 fill="#EAF1F8"
                                 stroke="#398C91" stroke-width="3"/>

                        <circle cx="160" cy="105" r="7" fill="#E5A64B"/>
                        <circle cx="340" cy="105" r="7" fill="#E5A64B"/>

                        <text x="145" y="87" fill="#172C46"
                              font-size="12">Displayed F₁</text>

                        <text x="343" y="87" fill="#172C46"
                              font-size="12">Displayed F₂</text>
                    </svg>
                </div>

                <p><strong>What is the mathematical error?</strong></p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="diagnosis" value="a">
                        The value of c should be 4, not 3.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnosis" value="b">
                        The semi-major axis should be 3.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnosis" value="c">
                        The ellipse should have only one focus.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="diagnosis" value="d">
                        The value of b should be 5.
                    </label>
                </div>
            </div>
        `,

        check: () =>
            document.querySelector(
                'input[name="diagnosis"]:checked'
            )?.value === "a",

        success: "Excellent diagnosis! c = √(25 − 9) = 4. The correct foci are (−4, 0) and (4, 0).",

        error: "Check the focal-distance formula. The displayed foci must be consistent with the values of a and b."
    },


    /* ==========================================
       MISSION 8 - ESWL MASTER MISSION
    ========================================== */

    {
        title: "ESWL Master Mission",
        subtitle: "Combine everything you have learned.",
        icon: "🏆",
        xp: 250,

        briefing: "This is your final mission. You must bring together your knowledge of ellipse equations, focal points and the reflective property used in certain ESWL systems.",

        instructions: [
            "Calculate the focal distance.",
            "Enter both focal coordinates.",
            "Identify the ideal reflected wave direction.",
            "Complete all parts correctly to become an ESWL Master."
        ],

        hint: "Use c² = 5² − 3². The foci lie at (−c, 0) and (c, 0). In the ideal ellipse model, a ray from F₁ reflects towards F₂.",

        render: () => `
            <div class="game-workspace">
                <h3>Final mission: The complete ellipse system</h3>

                <p>Your mathematical model has the following dimensions:</p>

                <div class="equation-display">
                    a = 5 &nbsp;&nbsp; b = 3
                </div>

                <label for="masterC">1. Calculate c.</label>
                <input type="number" id="masterC" placeholder="Value of c">

                <label for="masterLeft">
                    2. Enter the x-coordinate of F₁.
                </label>
                <input type="number" id="masterLeft" placeholder="Left focus">

                <label for="masterRight">
                    3. Enter the x-coordinate of F₂.
                </label>
                <input type="number" id="masterRight" placeholder="Right focus">

                <p style="margin-top:20px;">
                    <strong>
                        4. In the ideal reflective property of an ellipse,
                        a wave starting near F₁ is directed towards:
                    </strong>
                </p>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="masterPath" value="a">
                        The centre of the ellipse.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="masterPath" value="b">
                        The second focus, F₂.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="masterPath" value="c">
                        The nearest point on the ellipse.
                    </label>
                </div>
            </div>
        `,

        check: () => {
            const c = Number(
                document.getElementById("masterC").value
            );

            const left = Number(
                document.getElementById("masterLeft").value
            );

            const right = Number(
                document.getElementById("masterRight").value
            );

            const path = document.querySelector(
                'input[name="masterPath"]:checked'
            )?.value;

            return c === 4 &&
                left === -4 &&
                right === 4 &&
                path === "b";
        },

        success: "YOU DID IT! You have completed all eight missions and mastered the mathematical ideas behind the ellipse and its reflective property.",

        error: "The final mission is not complete yet. Check your focal-distance calculation, coordinates and understanding of the reflective property."
    }

];


/* ==========================================
   CAMPAIGN PROGRESS
========================================== */

const STORAGE_KEY = "conicQuestArenaProgress";

let completed = [];
let totalXP = 0;
let currentMission = 0;
let hintUsed = false;


function loadProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        if (saved && Array.isArray(saved.completed)) {
            completed = [...new Set(saved.completed)].filter(
                n => Number.isInteger(n) &&
                     n >= 0 &&
                     n < missions.length
            );
        }

    } catch (error) {
        completed = [];
    }

    totalXP = completed.reduce(
        (sum, index) => sum + missions[index].xp,
        0
    );
}


function saveProgress() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
            completed: completed
        })
    );
}


function isUnlocked(index) {
    return index === 0 || completed.includes(index - 1);
}


/* ==========================================
   UPDATE XP AND PROGRESS DISPLAY
========================================== */

function updateStatus() {
    document.getElementById("xpDisplay").textContent =
        totalXP + " XP";

    document.getElementById("progressText").textContent =
        completed.length + " / " + missions.length;

    document.getElementById("progressFill").style.width =
        (completed.length / missions.length * 100) + "%";

    const message =
        completed.length === missions.length
            ? "All missions completed! You are an ESWL Master!"
            : completed.length === 0
                ? "Your adventure is waiting!"
                : "Keep going! Your next mission is waiting.";

    document.getElementById("progressMessage").textContent =
        message;
}


/* ==========================================
   DISPLAY THE MISSION GRID
========================================== */

function renderMissionGrid() {
    const grid = document.getElementById("missionGrid");

    grid.innerHTML = missions.map((mission, index) => {
        const done = completed.includes(index);
        const unlocked = isUnlocked(index);
        const active = currentMission === index;

        const state = done
            ? "COMPLETED ✓"
            : unlocked
                ? "UNLOCKED"
                : "LOCKED 🔒";

        return `
            <button
                class="mission-tile
                    ${done ? "completed" : ""}
                    ${active ? "active" : ""}
                    ${!unlocked ? "locked" : ""}"
                ${unlocked
                    ? `onclick="openMission(${index})"`
                    : "disabled"}
            >

                <div class="mission-number">
                    <span>
                        MISSION ${String(index + 1).padStart(2, "0")}
                    </span>

                    <span class="mission-icon">
                        ${done ? "✓" : unlocked ? mission.icon : "🔒"}
                    </span>
                </div>

                <h3>${mission.title}</h3>

                <p>${mission.subtitle}</p>

                <span class="mission-state">${state}</span>

            </button>
        `;
    }).join("");
}


/* ==========================================
   OPEN AND DISPLAY A MISSION
========================================== */

function openMission(index) {
    if (!isUnlocked(index)) return;

    currentMission = index;
    hintUsed = false;

    const mission = missions[index];

    document.getElementById("missionLabel").textContent =
        "MISSION " + String(index + 1).padStart(2, "0");

    document.getElementById("gameTitle").textContent =
        mission.title;

    document.getElementById("gameSubtitle").textContent =
        mission.subtitle;

    document.getElementById("missionReward").textContent =
        "+" + mission.xp + " XP";

    const alreadyDone = completed.includes(index);

    const content = document.getElementById("gameContent");

    if (alreadyDone) {

        content.innerHTML = `
            <div class="game-complete">

                <div class="trophy">🏅</div>

                <h2>Mission Completed!</h2>

                <p>
                    You have already completed this mission
                    and earned its XP.
                </p>

                <p>
                    You can revisit it or continue your campaign.
                </p>

                ${index < missions.length - 1
                    ? `
                        <button
                            class="arena-button next-button"
                            onclick="openMission(${index + 1})"
                        >
                            Go to next mission →
                        </button>
                    `
                    : `
                        <p>
                            <strong>
                                You have completed the entire campaign!
                            </strong>
                        </p>
                    `
                }

            </div>
        `;

    } else {

        content.innerHTML = `
            <div class="mission-briefing">
                <h3>📋 Mission briefing</h3>
                <p>${mission.briefing}</p>
            </div>

            <div class="instruction-box">
                <h3>HOW TO PLAY</h3>

                <ol>
                    ${mission.instructions.map(
                        item => `<li>${item}</li>`
                    ).join("")}
                </ol>
            </div>

            ${mission.render()}

            <div class="game-actions">

                <button
                    class="arena-button check-button"
                    onclick="checkMission()"
                >
                    Check my answer
                </button>

                <button
                    class="arena-button hint-button"
                    onclick="showHint()"
                >
                    💡 Need a hint?
                </button>

            </div>

            <div class="game-feedback" id="gameFeedback"></div>
        `;
    }

    renderMissionGrid();

    document.getElementById("gamePanel").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* ==========================================
   CHECK ANSWERS AND UNLOCK MISSIONS
========================================== */

function checkMission() {
    const mission = missions[currentMission];

    const feedback = document.getElementById("gameFeedback");

    if (!feedback) return;

    if (mission.check()) {

        if (!completed.includes(currentMission)) {

            completed.push(currentMission);

            const earned = hintUsed
                ? Math.round(mission.xp * 0.75)
                : mission.xp;

            totalXP += earned;

            saveProgress();
            updateStatus();
            renderMissionGrid();
        }

        const nextIndex = currentMission + 1;

        const isFinal =
            currentMission === missions.length - 1;

        const earnedXP = hintUsed
            ? Math.round(mission.xp * 0.75)
            : mission.xp;

        feedback.className = "game-feedback success";

        feedback.innerHTML = `
            <strong>✓ MISSION COMPLETE!</strong>
            <br><br>

            ${mission.success}

            <br><br>

            <strong>XP earned: ${earnedXP}</strong>

            ${hintUsed
                ? "<br>Hint used: 25% XP reduction applied."
                : ""
            }

            <br><br>

            ${isFinal
                ? `
                    <strong>
                        🏆 Congratulations! You are an ESWL Master!
                    </strong>
                `
                : `
                    <button
                        class="arena-button next-button"
                        onclick="openMission(${nextIndex})"
                    >
                        🔓 Unlock next mission →
                    </button>
                `
            }
        `;

    } else {

        feedback.className = "game-feedback error";

        feedback.innerHTML = `
            <strong>Not quite! Try again.</strong>
            <br><br>
            ${mission.error}
        `;
    }
}


/* ==========================================
   HINT SYSTEM
========================================== */

function showHint() {
    hintUsed = true;

    const feedback = document.getElementById("gameFeedback");

    if (!feedback) return;

    feedback.className = "game-feedback hint";

    feedback.innerHTML = `
        <strong>💡 HINT</strong>
        <br><br>

        ${missions[currentMission].hint}

        <br><br>

        <small>
            Using a hint reduces the XP reward for this mission by 25%.
        </small>
    `;
}


/* ==========================================
   MISSION 2 - REFLECTOR DESIGNER
========================================== */

function updateDesigner() {
    const a = Number(
        document.getElementById("designerA").value
    );

    const b = Number(
        document.getElementById("designerB").value
    );

    document.getElementById("aReadout").textContent = a;
    document.getElementById("bReadout").textContent = b;

    const c = Math.sqrt(a * a - b * b);

    document.getElementById("designerFormula").textContent =
        `c = √(${a * a} − ${b * b}) = ${c.toFixed(2)}`;

    const ellipse = document.getElementById("designerEllipse");
    const f1 = document.getElementById("designerF1");
    const f2 = document.getElementById("designerF2");

    const scaleX = 17;
    const scaleY = 17;

    ellipse.setAttribute("rx", a * scaleX);
    ellipse.setAttribute("ry", b * scaleY);

    f1.setAttribute("cx", 250 - c * scaleX);
    f2.setAttribute("cx", 250 + c * scaleX);
}


/* ==========================================
   MISSION 6 - FOCAL ALIGNMENT
========================================== */

function updateAlignment() {
    const x = Number(
        document.getElementById("alignX").value
    );

    const y = Number(
        document.getElementById("alignY").value
    );

    document.getElementById("alignXReadout").textContent =
        x.toFixed(1);

    document.getElementById("alignYReadout").textContent =
        y.toFixed(1);

    document.getElementById("alignmentPosition").textContent =
        `Target position: (${x.toFixed(1)}, ${y.toFixed(1)})`;

    const target = document.getElementById("alignmentTarget");

    target.setAttribute("cx", 250 + x * 20);
    target.setAttribute("cy", 120 - y * 20);
}


/* ==========================================
   RESET CAMPAIGN
========================================== */

function resetCampaign() {
    const confirmed = confirm(
        "Are you sure you want to reset all your mission progress and XP?"
    );

    if (!confirmed) return;

    completed = [];
    totalXP = 0;
    currentMission = 0;
    hintUsed = false;

    // Regenerate Mission 1 if it uses a random ellipse challenge.
    focusChallenge = generateFocusChallenge();

    localStorage.removeItem(STORAGE_KEY);

    updateStatus();
    renderMissionGrid();
    openMission(0);
}


/* ==========================================
   START THE GAME
========================================== */

loadProgress();

updateStatus();
renderMissionGrid();

const firstAvailable = missions.findIndex(
    (mission, index) =>
        isUnlocked(index) && !completed.includes(index)
);

if (firstAvailable !== -1) {

    openMission(firstAvailable);

} else if (completed.length === missions.length) {

    openMission(missions.length - 1);

} else {

    openMission(0);
}
