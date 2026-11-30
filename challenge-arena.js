/* =========================================================
   CONIC QUEST — CHALLENGE ARENA
   Interactive ESWL Simulation
========================================================= */


/* =========================================================
   MISSION 1 — FOCUS FINDER
   THIS GAME REMAINS THE ORIGINAL STYLE
========================================================= */

function generateFocusChallenge() {

    const combinations = [
        { a: 5, b: 3 },
        { a: 5, b: 4 },
        { a: 10, b: 6 },
        { a: 13, b: 5 },
        { a: 10, b: 8 }
    ];

    const selected =
        combinations[Math.floor(Math.random() * combinations.length)];

    const orientation =
        Math.random() < 0.5
            ? "horizontal"
            : "vertical";

    return {
        a: selected.a,
        b: selected.b,
        c: Math.sqrt(
            selected.a ** 2 - selected.b ** 2
        ),
        orientation
    };
}

let focusChallenge = generateFocusChallenge();


/* =========================================================
   MISSIONS
========================================================= */

const missions = [

/* =========================================================
   MISSION 1
========================================================= */

{
    title: "Focus Finder",
    subtitle: "Find the foci and construct the ellipse equation.",
    icon: "🎯",
    xp: 120,

    briefing:
        "A new ellipse has appeared! Its semi-major and semi-minor axes are shown below. Study its orientation, then use the information to find its foci and construct its equation.",

    instructions: [
        "Look at the diagram and identify whether the major axis is horizontal or vertical.",
        "Calculate c using c² = a² − b².",
        "Enter the coordinates of both foci.",
        "Construct the standard equation."
    ],

    hint:
        `First calculate c = √(${focusChallenge.a}² − ${focusChallenge.b}²). The foci lie on the major axis.`,

    render: () => {

        const a = focusChallenge.a;
        const b = focusChallenge.b;

        const horizontal =
            focusChallenge.orientation === "horizontal";

        const rx = horizontal ? 165 : 105;
        const ry = horizontal ? 105 : 165;

        const axisLabel =
            horizontal
                ? "HORIZONTAL MAJOR AXIS"
                : "VERTICAL MAJOR AXIS";

        return `

        <div class="game-workspace">

            <h3>Decode the ellipse</h3>

            <p>
                The ellipse is centred at the origin.
                Determine where its foci must be located.
            </p>

            <div class="equation-display">

                a = ${a}
                &nbsp;&nbsp;&nbsp;
                b = ${b}

                <br>

                <span class="gold-text">
                    ${axisLabel}
                </span>

            </div>


            <div class="game-visual">

                <svg viewBox="0 0 500 270">

                    <line
                        x1="35"
                        y1="135"
                        x2="465"
                        y2="135"
                        stroke="#AAB6C2"
                        stroke-width="1.5"
                    />

                    <line
                        x1="250"
                        y1="20"
                        x2="250"
                        y2="250"
                        stroke="#AAB6C2"
                        stroke-width="1.5"
                    />

                    <ellipse
                        cx="250"
                        cy="135"
                        rx="${rx}"
                        ry="${ry}"
                        fill="#DCE8E8"
                        fill-opacity=".55"
                        stroke="#398C91"
                        stroke-width="3"
                    />

                    <circle
                        cx="250"
                        cy="135"
                        r="5"
                        fill="#172C46"
                    />

                    <text
                        x="263"
                        y="151"
                        fill="#172C46"
                        font-size="12">
                        O
                    </text>

                </svg>

            </div>


            <label>
                1. Calculate c
            </label>

            <input
                type="number"
                id="focusC"
                placeholder="Enter c"
                step="0.01"
            >


            <p class="section-label">
                2. Enter the two focus coordinates
            </p>

            <div class="focus-coordinate-inputs">

                <div>
                    <label>F₁ x</label>
                    <input id="focusF1X" type="number">
                </div>

                <div>
                    <label>F₁ y</label>
                    <input id="focusF1Y" type="number">
                </div>

                <div>
                    <label>F₂ x</label>
                    <input id="focusF2X" type="number">
                </div>

                <div>
                    <label>F₂ y</label>
                    <input id="focusF2Y" type="number">
                </div>

            </div>


            <p class="section-label">
                3. Complete the equation
            </p>

            <div class="equation-entry">

                <span>x² /</span>

                <input
                    id="focusXDenom"
                    type="number"
                >

                <span>+</span>

                <span>y² /</span>

                <input
                    id="focusYDenom"
                    type="number"
                >

                <span>= 1</span>

            </div>

        </div>
        `;
    },

    check: () => {

        const c =
            Number(document.getElementById("focusC").value);

        const f1x =
            Number(document.getElementById("focusF1X").value);

        const f1y =
            Number(document.getElementById("focusF1Y").value);

        const f2x =
            Number(document.getElementById("focusF2X").value);

        const f2y =
            Number(document.getElementById("focusF2Y").value);

        const xDenom =
            Number(document.getElementById("focusXDenom").value);

        const yDenom =
            Number(document.getElementById("focusYDenom").value);

        const expectedC =
            focusChallenge.c;

        const expectedF1 =
            focusChallenge.orientation === "horizontal"
                ? [-expectedC, 0]
                : [0, -expectedC];

        const expectedF2 =
            focusChallenge.orientation === "horizontal"
                ? [expectedC, 0]
                : [0, expectedC];

        const correctOrder =
            Math.abs(f1x - expectedF1[0]) < 0.01 &&
            Math.abs(f1y - expectedF1[1]) < 0.01 &&
            Math.abs(f2x - expectedF2[0]) < 0.01 &&
            Math.abs(f2y - expectedF2[1]) < 0.01;

        const reversedOrder =
            Math.abs(f1x - expectedF2[0]) < 0.01 &&
            Math.abs(f1y - expectedF2[1]) < 0.01 &&
            Math.abs(f2x - expectedF1[0]) < 0.01 &&
            Math.abs(f2y - expectedF1[1]) < 0.01;

        const fociCorrect =
            correctOrder || reversedOrder;

        const expectedXDenom =
            focusChallenge.orientation === "horizontal"
                ? focusChallenge.a ** 2
                : focusChallenge.b ** 2;

        const expectedYDenom =
            focusChallenge.orientation === "horizontal"
                ? focusChallenge.b ** 2
                : focusChallenge.a ** 2;

        return (
            Math.abs(c - expectedC) < 0.01 &&
            fociCorrect &&
            xDenom === expectedXDenom &&
            yDenom === expectedYDenom
        );
    },

    success:
        "Brilliant! You located the foci and constructed the correct ellipse model.",

    error:
        "Check c² = a² − b² and remember that the foci lie along the major axis."
},


/* =========================================================
   MISSION 2 — SHOCK WAVE LAUNCHER
========================================================= */

{
    title: "Shock Wave Launcher",
    subtitle: "Aim an acoustic pulse toward the focal region.",
    icon: "⚡",
    xp: 160,

    briefing:
        "In an idealised ESWL model, the reflector concentrates acoustic energy toward a focal region. Your task is to operate the launcher and find the correct focal alignment.",

    instructions: [
        "Move the launcher angle.",
        "Watch where the simulated shock-wave pulse travels.",
        "Fire when the pulse is aligned with the target focus.",
        "A successful pulse must pass through the target zone."
    ],

    hint:
        "The target is located at the second focus. Adjust the launcher until the pulse line passes through the target.",

    render: () => `

    <div class="game-workspace launcher-game">

        <h3>Acoustic pulse control</h3>

        <p>
            The launcher is positioned at the left.
            Adjust the angle and fire the pulse.
        </p>


        <div class="simulation">

            <svg
                id="launcherSVG"
                viewBox="0 0 600 300">

                <defs>

                    <radialGradient id="pulseGlow">

                        <stop
                            offset="0%"
                            stop-color="#E5A64B"
                            stop-opacity=".9"
                        />

                        <stop
                            offset="100%"
                            stop-color="#E5A64B"
                            stop-opacity="0"
                        />

                    </radialGradient>

                </defs>


                <!-- target field -->

                <ellipse
                    cx="430"
                    cy="150"
                    rx="120"
                    ry="90"
                    fill="#DCE8E8"
                    fill-opacity=".5"
                    stroke="#398C91"
                    stroke-width="3"
                />


                <!-- target focus -->

                <circle
                    id="launcherTarget"
                    cx="430"
                    cy="150"
                    r="12"
                    fill="#E5A64B"
                />

                <text
                    x="444"
                    y="145">
                    F₂
                </text>


                <!-- launcher -->

                <g id="launcher">

                    <circle
                        cx="90"
                        cy="150"
                        r="28"
                        fill="#172C46"
                    />

                    <line
                        id="launcherBarrel"
                        x1="90"
                        y1="150"
                        x2="155"
                        y2="150"
                        stroke="#E5A64B"
                        stroke-width="12"
                        stroke-linecap="round"
                    />

                </g>


                <!-- pulse -->

                <circle
                    id="pulse"
                    cx="155"
                    cy="150"
                    r="9"
                    fill="url(#pulseGlow)"
                    opacity="0"
                />

            </svg>

        </div>


        <div class="control-panel">

            <label>
                Launcher angle

                <span
                    id="launcherAngleReadout"
                    class="slider-readout">
                    0°
                </span>

            </label>

            <input
                type="range"
                id="launcherAngle"
                min="-35"
                max="35"
                value="0"
                step="1"
            >


            <button
                class="arena-button fire-button"
                onclick="firePulse()">

                ⚡ FIRE SHOCK WAVE

            </button>

        </div>


        <div
            id="launcherStatus"
            class="simulation-status">

            System ready. Aim toward F₂.

        </div>

    </div>
    `,

    check: () => {

        return launcherSuccess;

    },

    success:
        "Excellent! The pulse reached the focal region. You successfully aligned the idealised acoustic path.",

    error:
        "The pulse missed the focal region. Adjust the launcher angle and try again."
},


/* =========================================================
   MISSION 3 — STONE FRAGMENTATION LAB
========================================================= */

{
    title: "Stone Fragmentation Lab",
    subtitle: "Control repeated shock-wave pulses.",
    icon: "🪨",
    xp: 180,

    briefing:
        "An idealised ESWL treatment delivers repeated acoustic pulses to a stone. In this educational simulation, each correctly aligned pulse reduces the stone's size.",

    instructions: [
        "Adjust the pulse intensity.",
        "Fire a shock wave.",
        "Observe the effect on the stone.",
        "Use repeated controlled pulses to reduce the stone below the treatment threshold."
    ],

    hint:
        "Very weak pulses have little effect. Extremely strong pulses waste energy in this simplified model. Find an effective treatment setting.",

    render: () => `

    <div class="game-workspace">

        <h3>Fragmentation chamber</h3>

        <p>
            The stone begins intact.
            Use controlled pulses to reduce its size.
        </p>


        <div class="fragmentation-simulation">

            <div class="stone-area">

                <div
                    id="stone"
                    class="stone">
                </div>

                <div class="target-ring"></div>

            </div>


            <div class="wave-display">

                <div
                    id="wave1"
                    class="shock-wave">
                </div>

                <div
                    id="wave2"
                    class="shock-wave">
                </div>

                <div
                    id="wave3"
                    class="shock-wave">
                </div>

            </div>

        </div>


        <div class="treatment-console">

            <div>

                <label>
                    Pulse intensity

                    <span
                        id="intensityReadout"
                        class="slider-readout">
                        50
                    </span>
                </label>

                <input
                    id="pulseIntensity"
                    type="range"
                    min="10"
                    max="90"
                    value="50"
                    step="5"
                >

            </div>


            <div class="treatment-stats">

                <div>
                    <span>Fragments</span>
                    <strong id="fragmentCount">
                        0
                    </strong>
                </div>

                <div>
                    <span>Stone size</span>
                    <strong id="stoneSize">
                        100%
                    </strong>
                </div>

                <div>
                    <span>Pulse count</span>
                    <strong id="pulseCount">
                        0
                    </strong>
                </div>

            </div>


            <button
                class="arena-button"
                onclick="fireTreatmentPulse()">

                ⚡ Deliver Pulse

            </button>

        </div>


        <div
            id="fragmentStatus"
            class="simulation-status">

            Treatment system ready.

        </div>

    </div>
    `,

    check: () => {

        return stoneSizeValue <= 25;

    },

    success:
        "Treatment successful! The simulated stone has been reduced below the treatment threshold through controlled pulse delivery.",

    error:
        "The stone is still too large. Continue adjusting the pulse intensity and delivering controlled pulses."
},


/* =========================================================
   MISSION 4 — COUPLING CHAMBER
========================================================= */

{
    title: "Coupling Chamber",
    subtitle: "Repair the acoustic pathway.",
    icon: "💧",
    xp: 180,

    briefing:
        "A shock wave must cross the interface between the treatment head and the body. Air gaps can strongly interfere with acoustic transmission. Your job is to repair the simplified coupling system.",

    instructions: [
        "Inspect the three interface sections.",
        "Click the interface that contains the problem.",
        "Select the correct coupling solution.",
        "Restore the acoustic pathway."
    ],

    hint:
        "Look for the section where air separates the source from the target surface.",

    render: () => `

    <div class="game-workspace">

        <h3>Acoustic coupling inspection</h3>

        <p>
            Something is interfering with the transmission path.
            Inspect the interface.
        </p>


        <div class="coupling-machine">

            <div class="machine-block source-block">
                <span>SHOCK<br>SOURCE</span>
            </div>


            <div
                class="interface-section"
                data-interface="1"
                onclick="selectInterface(1)">

                <span>ZONE 1</span>
                <small>Coupling</small>

            </div>


            <div
                class="interface-section"
                data-interface="2"
                onclick="selectInterface(2)">

                <span>ZONE 2</span>
                <small>Coupling</small>

            </div>


            <div
                class="interface-section"
                data-interface="3"
                onclick="selectInterface(3)">

                <span>ZONE 3</span>
                <small>Coupling</small>

            </div>


            <div class="target-block">
                <span>TARGET<br>REGION</span>
            </div>

        </div>


        <div
            id="couplingControls"
            class="hidden coupling-controls">

            <h4>
                Interface selected
            </h4>

            <p>
                What should replace the faulty section?
            </p>


            <button
                onclick="repairCoupling('gel')">

                💧 Suitable coupling medium

            </button>


            <button
                onclick="repairCoupling('air')">

                💨 Leave air gap

            </button>


            <button
                onclick="repairCoupling('foam')">

                🧽 Add foam layer

            </button>

        </div>


        <div
            id="couplingStatus"
            class="simulation-status">

            Inspect the three interface zones.

        </div>

    </div>
    `,

    check: () => couplingSuccess,

    success:
        "Excellent! You identified the faulty interface and restored the acoustic coupling pathway.",

    error:
        "The pathway has not been repaired correctly. Inspect the interface again."
},


/* =========================================================
   MISSION 5 — ESWL TREATMENT ROOM
========================================================= */

{
    title: "ESWL Treatment Room",
    subtitle: "Complete the full treatment sequence.",
    icon: "🏆",
    xp: 300,

    briefing:
        "Final simulation. You must prepare an idealised ESWL system from start to finish. Correctly identify the focal geometry, align the treatment target, establish coupling and deliver the final pulse.",

    instructions: [
        "Activate the elliptical reflector.",
        "Align the target with the second focus.",
        "Repair the coupling pathway.",
        "Fire the treatment pulse.",
        "Complete the full sequence."
    ],

    hint:
        "The reflector must be active, the target must be at F₂, and the acoustic pathway must be properly coupled before firing.",

    render: () => `

    <div class="game-workspace final-room">

        <h3>Final treatment sequence</h3>

        <div class="system-status-grid">

            <div
                id="statusReflector"
                class="system-status">
                <span>1</span>
                <strong>Reflector</strong>
                <small>OFFLINE</small>
            </div>

            <div
                id="statusTarget"
                class="system-status">
                <span>2</span>
                <strong>Target</strong>
                <small>UNALIGNED</small>
            </div>

            <div
                id="statusCoupling"
                class="system-status">
                <span>3</span>
                <strong>Coupling</strong>
                <small>CHECK</small>
            </div>

            <div
                id="statusPulse"
                class="system-status">
                <span>4</span>
                <strong>Pulse</strong>
                <small>READY</small>
            </div>

        </div>


        <div class="treatment-room">

            <svg viewBox="0 0 700 300">

                <ellipse
                    cx="350"
                    cy="150"
                    rx="240"
                    ry="105"
                    fill="#DCE8E8"
                    fill-opacity=".35"
                    stroke="#398C91"
                    stroke-width="4"
                />

                <circle
                    cx="210"
                    cy="150"
                    r="12"
                    fill="#E5A64B"
                />

                <text
                    x="190"
                    y="130">
                    F₁
                </text>


                <circle
                    id="finalTarget"
                    cx="490"
                    cy="150"
                    r="14"
                    fill="#E5A64B"
                />

                <text
                    x="505"
                    y="145">
                    TARGET / F₂
                </text>


                <path
                    id="finalPulse"
                    d="M210 150 Q350 50 490 150"
                    fill="none"
                    stroke="#E5A64B"
                    stroke-width="5"
                    stroke-dasharray="10 8"
                    opacity=".3"
                />

            </svg>

        </div>


        <div class="final-controls">

            <button
                class="arena-button"
                onclick="activateReflector()">

                🌀 Activate Reflector

            </button>


            <button
                class="arena-button"
                onclick="alignFinalTarget()">

                🎯 Align Target

            </button>


            <button
                class="arena-button"
                onclick="activateFinalCoupling()">

                💧 Establish Coupling

            </button>


            <button
                class="arena-button fire-button"
                onclick="fireFinalPulse()">

                ⚡ FIRE TREATMENT PULSE

            </button>

        </div>


        <div
            id="finalStatus"
            class="simulation-status">

            Begin the treatment sequence.

        </div>

    </div>
    `,

    check: () => finalTreatmentComplete,

    success:
        "🏆 ESWL MASTER! You successfully completed the complete idealised treatment sequence.",

    error:
        "The treatment sequence is incomplete. Check each system status before firing."
}

];


/* =========================================================
   GAME STATE
========================================================= */

let completed = [];
let totalXP = 0;
let currentMission = 0;
let hintUsed = false;


/* Mission 2 */

let launcherSuccess = false;


/* Mission 3 */

let stoneSizeValue = 100;
let fragmentValue = 0;
let treatmentPulses = 0;


/* Mission 4 */

let selectedInterface = null;
let couplingSuccess = false;


/* Mission 5 */

let reflectorActive = false;
let targetAligned = false;
let finalCoupling = false;
let finalTreatmentComplete = false;


/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY =
    "conicQuestArenaProgress";


function loadProgress() {

    try {

        const saved =
            JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

        if (
            saved &&
            Array.isArray(saved.completed)
        ) {

            completed =
                saved.completed.filter(
                    n =>
                        Number.isInteger(n) &&
                        n >= 0 &&
                        n < missions.length
                );

        }

    } catch {

        completed = [];

    }

    totalXP =
        completed.reduce(
            (sum, index) =>
                sum + missions[index].xp,
            0
        );
}


function saveProgress() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
            completed
        })
    );
}


/* =========================================================
   CAMPAIGN
========================================================= */

function isUnlocked(index) {

    return (
        index === 0 ||
        completed.includes(index - 1)
    );

}


function updateStatus() {

    document.getElementById("xpDisplay")
        .textContent =
        totalXP + " XP";

    document.getElementById("progressText")
        .textContent =
        completed.length +
        " / " +
        missions.length;

    document.getElementById("progressFill")
        .style.width =
        (
            completed.length /
            missions.length *
            100
        ) + "%";


    let message;

    if (
        completed.length === missions.length
    ) {

        message =
            "All missions completed! You are an ESWL Master!";

    } else if (
        completed.length === 0
    ) {

        message =
            "Your treatment training is waiting!";

    } else {

        message =
            "Keep going! Your next mission is ready.";

    }

    document.getElementById("progressMessage")
        .textContent = message;
}


/* =========================================================
   MISSION GRID
========================================================= */

function renderMissionGrid() {

    const grid =
        document.getElementById("missionGrid");

    grid.innerHTML =
        missions.map(
            (mission, index) => {

                const done =
                    completed.includes(index);

                const unlocked =
                    isUnlocked(index);

                const active =
                    currentMission === index;

                const state =
                    done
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
                        : "disabled"}>

                    <div class="mission-number">

                        <span>
                            MISSION
                            ${String(index + 1)
                                .padStart(2, "0")}
                        </span>

                        <span class="mission-icon">
                            ${
                                done
                                    ? "✓"
                                    : unlocked
                                        ? mission.icon
                                        : "🔒"
                            }
                        </span>

                    </div>

                    <h3>
                        ${mission.title}
                    </h3>

                    <p>
                        ${mission.subtitle}
                    </p>

                    <span class="mission-state">
                        ${state}
                    </span>

                </button>

                `;

            }
        ).join("");
}


/* =========================================================
   OPEN MISSION
========================================================= */

function openMission(index) {

    if (!isUnlocked(index))
        return;

    currentMission = index;
    hintUsed = false;

    resetInteractiveState(index);

    const mission =
        missions[index];

    document.getElementById("missionLabel")
        .textContent =
        "MISSION " +
        String(index + 1)
            .padStart(2, "0");

    document.getElementById("gameTitle")
        .textContent =
        mission.title;

    document.getElementById("gameSubtitle")
        .textContent =
        mission.subtitle;

    document.getElementById("missionReward")
        .textContent =
        "+" +
        mission.xp +
        " XP";


    const content =
        document.getElementById("gameContent");

    const alreadyDone =
        completed.includes(index);


    if (alreadyDone) {

        content.innerHTML = `

        <div class="game-complete">

            <div class="trophy">
                🏅
            </div>

            <h2>
                Mission Completed!
            </h2>

            <p>
                You already completed this mission
                and earned ${mission.xp} XP.
            </p>

            ${
                index < missions.length - 1
                    ? `
                    <button
                        class="arena-button next-button"
                        onclick="openMission(${index + 1})">

                        Continue →
                    </button>
                    `
                    : `
                    <p>
                        <strong>
                            Campaign complete!
                        </strong>
                    </p>
                    `
            }

        </div>

        `;

    } else {

        content.innerHTML = `

        <div class="mission-briefing">

            <h3>
                📋 Mission briefing
            </h3>

            <p>
                ${mission.briefing}
            </p>

        </div>


        <div class="instruction-box">

            <h3>
                HOW TO PLAY
            </h3>

            <ol>

                ${
                    mission.instructions
                        .map(
                            item =>
                                `<li>${item}</li>`
                        )
                        .join("")
                }

            </ol>

        </div>


        ${mission.render()}


        <div class="game-actions">

            <button
                class="arena-button check-button"
                onclick="checkMission()">

                ✓ Check Mission

            </button>


            <button
                class="arena-button hint-button"
                onclick="showHint()">

                💡 Need a hint?

            </button>

        </div>


        <div
            class="game-feedback"
            id="gameFeedback">
        </div>

        `;

        initialiseInteractiveMission(index);
    }


    renderMissionGrid();

    document.getElementById("gamePanel")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
}


/* =========================================================
   RESET INTERACTIVE STATE
========================================================= */

function resetInteractiveState(index) {

    if (index === 1)
        launcherSuccess = false;

    if (index === 2) {

        stoneSizeValue = 100;
        fragmentValue = 0;
        treatmentPulses = 0;

    }

    if (index === 3) {

        selectedInterface = null;
        couplingSuccess = false;

    }

    if (index === 4) {

        reflectorActive = false;
        targetAligned = false;
        finalCoupling = false;
        finalTreatmentComplete = false;

    }
}


/* =========================================================
   INTERACTIVE INITIALISATION
========================================================= */

function initialiseInteractiveMission(index) {

    if (index === 1) {

        const slider =
            document.getElementById(
                "launcherAngle"
            );

        const readout =
            document.getElementById(
                "launcherAngleReadout"
            );

        slider.addEventListener(
            "input",
            () => {

                readout.textContent =
                    slider.value + "°";

                updateLauncher();

            }
        );

        updateLauncher();
    }


    if (index === 2) {

        const slider =
            document.getElementById(
                "pulseIntensity"
            );

        slider.addEventListener(
            "input",
            () => {

                document.getElementById(
                    "intensityReadout"
                ).textContent =
                    slider.value;

            }
        );

    }

}


/* =========================================================
   MISSION 2
   SHOCK WAVE LAUNCHER
========================================================= */

function updateLauncher() {

    const angle =
        Number(
            document.getElementById(
                "launcherAngle"
            ).value
        );

    const barrel =
        document.getElementById(
            "launcherBarrel"
        );

    const radians =
        angle *
        Math.PI /
        180;

    const length = 65;

    const x =
        90 +
        Math.cos(radians) *
        length;

    const y =
        150 +
        Math.sin(radians) *
        length;

    barrel.setAttribute(
        "x2",
        x
    );

    barrel.setAttribute(
        "y2",
        y
    );
}


function firePulse() {

    const angle =
        Number(
            document.getElementById(
                "launcherAngle"
            ).value
        );

    const pulse =
        document.getElementById(
            "pulse"
        );

    const status =
        document.getElementById(
            "launcherStatus"
        );


    /*
       In this simplified geometry,
       0 degrees points directly toward
       the second focus.
    */

    if (Math.abs(angle) <= 2) {

        launcherSuccess = true;

        pulse.setAttribute(
            "cx",
            "430"
        );

        pulse.setAttribute(
            "cy",
            "150"
        );

        pulse.setAttribute(
            "opacity",
            "1"
        );

        pulse.classList.add(
            "pulse-success"
        );

        status.textContent =
            "✓ Pulse reached the focal region!";

        status.className =
            "simulation-status success-status";

    } else {

        launcherSuccess = false;

        status.textContent =
            "✗ Pulse missed F₂. Adjust the angle and fire again.";

        status.className =
            "simulation-status error-status";

    }
}


/* =========================================================
   MISSION 3
   FRAGMENTATION LAB
========================================================= */

function fireTreatmentPulse() {

    const intensity =
        Number(
            document.getElementById(
                "pulseIntensity"
            ).value
        );

    treatmentPulses++;


    /*
       A simplified educational model:

       40–65 = effective range
       Too weak = small effect
       Too strong = inefficient effect
    */

    let damage = 0;

    if (
        intensity >= 40 &&
        intensity <= 65
    ) {

        damage = 15;

    } else if (
        intensity >= 30 &&
        intensity <= 75
    ) {

        damage = 8;

    } else {

        damage = 3;

    }


    stoneSizeValue =
        Math.max(
            0,
            stoneSizeValue - damage
        );


    if (
        damage >= 15
    ) {

        fragmentValue += 3;

    } else {

        fragmentValue += 1;

    }


    document.getElementById(
        "stoneSize"
    ).textContent =
        stoneSizeValue + "%";

    document.getElementById(
        "fragmentCount"
    ).textContent =
        fragmentValue;

    document.getElementById(
        "pulseCount"
    ).textContent =
        treatmentPulses;


    const stone =
        document.getElementById(
            "stone"
        );

    const scale =
        stoneSizeValue / 100;

    stone.style.transform =
        `scale(${scale})`;


    const status =
        document.getElementById(
            "fragmentStatus"
        );


    if (
        stoneSizeValue <= 25
    ) {

        status.textContent =
            "✓ Treatment threshold reached. The stone is sufficiently fragmented.";

        status.className =
            "simulation-status success-status";

    } else if (
        intensity >= 40 &&
        intensity <= 65
    ) {

        status.textContent =
            "Effective pulse. The stone is fragmenting.";

        status.className =
            "simulation-status success-status";

    } else {

        status.textContent =
            "Pulse delivered, but the energy setting was inefficient.";

        status.className =
            "simulation-status warning-status";

    }
}


/* =========================================================
   MISSION 4
   COUPLING CHAMBER
========================================================= */

function selectInterface(zone) {

    selectedInterface = zone;

    document
        .querySelectorAll(
            ".interface-section"
        )
        .forEach(
            el =>
                el.classList.remove(
                    "selected-interface"
                )
        );


    const selected =
        document.querySelector(
            `[data-interface="${zone}"]`
        );

    selected.classList.add(
        "selected-interface"
    );


    document.getElementById(
        "couplingControls"
    ).classList.remove(
        "hidden"
    );


    document.getElementById(
        "couplingStatus"
    ).textContent =
        `Zone ${zone} selected. Choose a repair method.`;
}


function repairCoupling(method) {

    const status =
        document.getElementById(
            "couplingStatus"
        );


    if (
        selectedInterface === 2 &&
        method === "gel"
    ) {

        couplingSuccess = true;

        status.textContent =
            "✓ Air gap repaired. Acoustic pathway restored.";

        status.className =
            "simulation-status success-status";

    } else {

        couplingSuccess = false;

        status.textContent =
            "✗ That does not restore the acoustic pathway.";

        status.className =
            "simulation-status error-status";

    }
}


/* =========================================================
   MISSION 5
   FINAL TREATMENT ROOM
========================================================= */

function activateReflector() {

    reflectorActive = true;

    const status =
        document.getElementById(
            "statusReflector"
        );

    status.classList.add(
        "system-active"
    );

    status.querySelector(
        "small"
    ).textContent =
        "ACTIVE";


    updateFinalStatus();
}


function alignFinalTarget() {

    if (!reflectorActive) {

        document.getElementById(
            "finalStatus"
        ).textContent =
            "Activate the reflector first.";

        return;

    }


    targetAligned = true;

    const target =
        document.getElementById(
            "finalTarget"
        );

    target.setAttribute(
        "cx",
        "490"
    );


    const status =
        document.getElementById(
            "statusTarget"
        );

    status.classList.add(
        "system-active"
    );

    status.querySelector(
        "small"
    ).textContent =
        "ALIGNED";


    updateFinalStatus();
}


function activateFinalCoupling() {

    if (!targetAligned) {

        document.getElementById(
            "finalStatus"
        ).textContent =
            "Align the target before establishing coupling.";

        return;

    }


    finalCoupling = true;

    const status =
        document.getElementById(
            "statusCoupling"
        );

    status.classList.add(
        "system-active"
    );

    status.querySelector(
        "small"
    ).textContent =
        "READY";


    updateFinalStatus();
}


function fireFinalPulse() {

    if (
        !reflectorActive ||
        !targetAligned ||
        !finalCoupling
    ) {

        document.getElementById(
            "finalStatus"
        ).textContent =
            "⚠ The system is not ready. Complete the previous stages first.";

        return;

    }


    finalTreatmentComplete = true;

    const pulse =
        document.getElementById(
            "finalPulse"
        );

    pulse.style.opacity = "1";

    pulse.classList.add(
        "final-pulse-animation"
    );


    const status =
        document.getElementById(
            "statusPulse"
        );

    status.classList.add(
        "system-active"
    );

    status.querySelector(
        "small"
    ).textContent =
        "DELIVERED";


    const finalStatus =
        document.getElementById(
            "finalStatus"
        );

    finalStatus.textContent =
        "✓ Treatment pulse successfully delivered to the focal target.";

    finalStatus.className =
        "simulation-status success-status";
}


function updateFinalStatus() {

    const finalStatus =
        document.getElementById(
            "finalStatus"
        );

    if (
        reflectorActive &&
        targetAligned &&
        finalCoupling
    ) {

        finalStatus.textContent =
            "System ready. You may now deliver the treatment pulse.";

        finalStatus.className =
            "simulation-status success-status";

    } else {

        finalStatus.textContent =
            "Complete the treatment preparation sequence.";

    }
}


/* =========================================================
   CHECK MISSION
========================================================= */

function checkMission() {

    const mission =
        missions[currentMission];

    const feedback =
        document.getElementById(
            "gameFeedback"
        );

    if (!feedback)
        return;


    if (mission.check()) {

        if (
            !completed.includes(
                currentMission
            )
        ) {

            completed.push(
                currentMission
            );


            const earned =
                hintUsed
                    ? Math.round(
                        mission.xp * 0.75
                    )
                    : mission.xp;


            totalXP += earned;

            saveProgress();

            updateStatus();

            renderMissionGrid();

        }


        const nextIndex =
            currentMission + 1;

        const finalMission =
            currentMission ===
            missions.length - 1;


        feedback.className =
            "game-feedback success";


        feedback.innerHTML = `

            <strong>
                ✓ MISSION COMPLETE!
            </strong>

            <br><br>

            ${mission.success}

            <br><br>

            <strong>
                XP earned:
                ${
                    hintUsed
                        ? Math.round(
                            mission.xp * .75
                        )
                        : mission.xp
                }
            </strong>

            ${
                hintUsed
                    ? "<br>Hint used: 25% XP reduction applied."
                    : ""
            }

            <br><br>

            ${
                finalMission

                    ? `
                    <strong>
                        🏆 CONGRATULATIONS!
                        You are an ESWL Master!
                    </strong>
                    `

                    : `
                    <button
                        class="arena-button next-button"
                        onclick="openMission(${nextIndex})">

                        🔓 Next Mission →

                    </button>
                    `
            }

        `;

    } else {

        feedback.className =
            "game-feedback error";

        feedback.innerHTML = `

            <strong>
                Not complete yet.
            </strong>

            <br><br>

            ${mission.error}

        `;
    }
}


/* =========================================================
   HINT
========================================================= */

function showHint() {

    hintUsed = true;

    const feedback =
        document.getElementById(
            "gameFeedback"
        );

    feedback.className =
        "game-feedback hint";

    feedback.innerHTML = `

        <strong>
            💡 HINT
        </strong>

        <br><br>

        ${missions[currentMission].hint}

        <br><br>

        <small>
            Using a hint reduces the XP reward by 25%.
        </small>

    `;
}


/* =========================================================
   RESET
========================================================= */

function resetCampaign() {

    const confirmed =
        confirm(
            "Reset all mission progress and XP?"
        );

    if (!confirmed)
        return;


    completed = [];

    totalXP = 0;

    currentMission = 0;

    focusChallenge =
        generateFocusChallenge();

    localStorage.removeItem(
        STORAGE_KEY
    );

    updateStatus();

    renderMissionGrid();

    openMission(0);
}


/* =========================================================
   START
========================================================= */

loadProgress();

updateStatus();

renderMissionGrid();


const firstAvailable =
    missions.findIndex(
        (mission, index) =>
            isUnlocked(index) &&
            !completed.includes(index)
    );


if (
    firstAvailable !== -1
) {

    openMission(
        firstAvailable
    );

} else {

    openMission(
        missions.length - 1
    );
}
