/* =========================================================
   CONIC QUEST — ESWL CHALLENGE ARENA
========================================================= */


/* =========================================================
   RANDOM FOCUS CHALLENGE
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
        combinations[
            Math.floor(Math.random() * combinations.length)
        ];

    const orientation =
        Math.random() < 0.5
            ? "horizontal"
            : "vertical";

    return {
        a: selected.a,
        b: selected.b,

        c: Math.sqrt(
            selected.a ** 2 -
            selected.b ** 2
        ),

        orientation
    };
}


let focusChallenge =
    generateFocusChallenge();


/* =========================================================
   MISSION DATA
========================================================= */

const missions = [

    /* =====================================================
       MISSION 1
    ===================================================== */

    {
        title: "Focus Finder",

        subtitle:
            "Find the foci and construct the ellipse equation.",

        icon: "🎯",

        xp: 120,

        briefing:
            "The treatment system uses an idealised ellipsoidal reflector. Before you can direct the shock wave, you must identify its focal geometry.",

        instructions: [
            "Identify whether the major axis is horizontal or vertical.",
            "Calculate c using c² = a² − b².",
            "Enter the coordinates of both foci.",
            "Complete the standard equation of the ellipse."
        ],

        hint: `
            First calculate c = √(a² − b²).
            The foci lie along the major axis.
        `,

        render: () => {

            const a =
                focusChallenge.a;

            const b =
                focusChallenge.b;

            const horizontal =
                focusChallenge.orientation === "horizontal";

            const rx =
                horizontal ? 165 : 105;

            const ry =
                horizontal ? 105 : 165;

            const axisLabel =
                horizontal
                    ? "HORIZONTAL MAJOR AXIS"
                    : "VERTICAL MAJOR AXIS";

            return `

                <div class="game-workspace">

                    <h3>
                        Stage 1 — Map the treatment ellipse
                    </h3>

                    <p>
                        The ellipse is centred at the origin.
                        Determine its focal geometry before moving
                        to the ESWL targeting stages.
                    </p>

                    <div class="equation-display">

                        a = ${a}
                        &nbsp;&nbsp;&nbsp;
                        b = ${b}

                        <br>

                        <span style="
                            font-size:11px;
                            color:#E5A64B;
                        ">
                            ${axisLabel}
                        </span>

                    </div>


                    <div class="game-visual">

                        <svg
                            viewBox="0 0 500 270">

                            <line
                                x1="35"
                                y1="135"
                                x2="465"
                                y2="135"
                                stroke="#AAB6C2"/>

                            <line
                                x1="250"
                                y1="20"
                                x2="250"
                                y2="250"
                                stroke="#AAB6C2"/>

                            <ellipse
                                cx="250"
                                cy="135"
                                rx="${rx}"
                                ry="${ry}"
                                fill="#DCE8E8"
                                fill-opacity=".55"
                                stroke="#398C91"
                                stroke-width="3"/>

                            <circle
                                cx="250"
                                cy="135"
                                r="5"
                                fill="#172C46"/>

                            <text
                                x="263"
                                y="151"
                                fill="#172C46"
                                font-size="12">
                                O
                            </text>

                            <text
                                x="470"
                                y="130"
                                fill="#718092"
                                font-size="11">
                                X
                            </text>

                            <text
                                x="262"
                                y="18"
                                fill="#718092"
                                font-size="11">
                                Y
                            </text>

                            <text
                                x="250"
                                y="263"
                                fill="#718092"
                                font-size="11"
                                text-anchor="middle">
                                Ellipsoidal reflector model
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
                        step="0.01">


                    <p>
                        <strong>
                            2. Enter both focal coordinates.
                        </strong>
                    </p>


                    <div class="focus-input-grid">

                        <input
                            type="number"
                            id="focusF1X"
                            placeholder="F₁ x">

                        <input
                            type="number"
                            id="focusF1Y"
                            placeholder="F₁ y">

                        <input
                            type="number"
                            id="focusF2X"
                            placeholder="F₂ x">

                        <input
                            type="number"
                            id="focusF2Y"
                            placeholder="F₂ y">

                    </div>


                    <p>
                        <strong>
                            3. Complete the ellipse equation.
                        </strong>
                    </p>


                    <div class="equation-display">

                        x² /

                        <input
                            type="number"
                            id="focusXDenom"
                            class="equation-input"
                            placeholder="?">

                        +

                        y² /

                        <input
                            type="number"
                            id="focusYDenom"
                            class="equation-input"
                            placeholder="?">

                        = 1

                    </div>

                </div>
            `;
        },

        check: () => {

            const c =
                Number(
                    document.getElementById(
                        "focusC"
                    ).value
                );

            const f1x =
                Number(
                    document.getElementById(
                        "focusF1X"
                    ).value
                );

            const f1y =
                Number(
                    document.getElementById(
                        "focusF1Y"
                    ).value
                );

            const f2x =
                Number(
                    document.getElementById(
                        "focusF2X"
                    ).value
                );

            const f2y =
                Number(
                    document.getElementById(
                        "focusF2Y"
                    ).value
                );

            const xDenom =
                Number(
                    document.getElementById(
                        "focusXDenom"
                    ).value
                );

            const yDenom =
                Number(
                    document.getElementById(
                        "focusYDenom"
                    ).value
                );


            const expectedC =
                focusChallenge.c;


            const f1 =
                focusChallenge.orientation === "horizontal"

                    ? [-expectedC, 0]

                    : [0, -expectedC];


            const f2 =
                focusChallenge.orientation === "horizontal"

                    ? [expectedC, 0]

                    : [0, expectedC];


            const fociCorrect =

                (
                    f1x === f1[0] &&
                    f1y === f1[1] &&
                    f2x === f2[0] &&
                    f2y === f2[1]
                )

                ||

                (
                    f1x === f2[0] &&
                    f1y === f2[1] &&
                    f2x === f1[0] &&
                    f2y === f1[1]
                );


            const expectedX =
                focusChallenge.orientation === "horizontal"

                    ? focusChallenge.a ** 2

                    : focusChallenge.b ** 2;


            const expectedY =
                focusChallenge.orientation === "horizontal"

                    ? focusChallenge.b ** 2

                    : focusChallenge.a ** 2;


            return (

                Math.abs(c - expectedC) < 0.01 &&

                fociCorrect &&

                xDenom === expectedX &&

                yDenom === expectedY
            );
        },

        success:
            "Excellent. You have mapped the ellipse and located its two focal regions.",

        error:
            "Recheck c² = a² − b² and remember that the foci lie along the major axis."
    },


    /* =====================================================
       MISSION 2 — SHOCK WAVE PATH
    ===================================================== */

    {
        title: "Shock-Wave Path",

        subtitle:
            "Trace the ideal path from source to treatment focus.",

        icon: "〰️",

        xp: 140,

        briefing:
            "The reflector is now mapped. In this idealised model, the acoustic source is positioned near one focus. Your job is to identify where the reflected energy should be directed.",

        instructions: [
            "Study the source, reflector and two focal regions.",
            "Identify the direction of the reflected wave.",
            "Use the ellipse's reflective property.",
            "Select the correct treatment path."
        ],

        hint:
            "For the ideal ellipse model, a ray starting at one focus reflects towards the other focus.",

        render: () => `

            <div class="game-workspace">

                <h3>
                    Stage 2 — Trace the shock wave
                </h3>

                <p>
                    The source is near F₁.
                    The reflector redirects the idealised wave
                    toward the treatment region.
                </p>


                <div class="game-visual">

                    <svg
                        viewBox="0 0 600 280">

                        <!-- reflector -->
                        <ellipse
                            cx="300"
                            cy="140"
                            rx="235"
                            ry="105"
                            fill="#EAF1F8"
                            stroke="#398C91"
                            stroke-width="4"/>


                        <!-- first focus -->
                        <circle
                            cx="190"
                            cy="140"
                            r="9"
                            fill="#E5A64B"/>

                        <text
                            x="173"
                            y="118"
                            fill="#172C46"
                            font-size="14"
                            font-weight="700">
                            F₁
                        </text>


                        <!-- second focus -->
                        <circle
                            cx="410"
                            cy="140"
                            r="9"
                            fill="#398C91"/>

                        <text
                            x="420"
                            y="118"
                            fill="#172C46"
                            font-size="14"
                            font-weight="700">
                            F₂
                        </text>


                        <!-- incoming wave -->
                        <path
                            d="M190 140
                               Q245 60 315 70"
                            fill="none"
                            stroke="#E5A64B"
                            stroke-width="4"
                            stroke-dasharray="8 6"/>


                        <!-- reflected path -->
                        <path
                            d="M315 70
                               Q350 100 410 140"
                            fill="none"
                            stroke="#398C91"
                            stroke-width="5"
                            stroke-dasharray="8 6"/>


                        <!-- arrow -->
                        <path
                            d="M398 132
                               L410 140
                               L398 148"
                            fill="none"
                            stroke="#398C91"
                            stroke-width="4"/>


                        <text
                            x="300"
                            y="255"
                            text-anchor="middle"
                            fill="#718092"
                            font-size="12">
                            Idealised source → reflector → treatment focus
                        </text>

                    </svg>

                </div>


                <div class="choice-list">

                    <label class="choice-option">

                        <input
                            type="radio"
                            name="shockPath"
                            value="focus2">

                        <span>
                            Reflect the wave toward F₂, the second focal region.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="shockPath"
                            value="random">

                        <span>
                            The wave should scatter randomly after reflection.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="shockPath"
                            value="parallel">

                        <span>
                            The reflected wave must always become parallel to the major axis.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="shockPath"
                            value="origin">

                        <span>
                            The reflected wave should return to the centre of the ellipse.
                        </span>

                    </label>

                </div>

            </div>
        `,

        check: () =>
            document.querySelector(
                'input[name="shockPath"]:checked'
            )?.value === "focus2",

        success:
            "Correct. In the ideal ellipse model, the reflected path from one focus is directed toward the other focal region.",

        error:
            "Think about the defining reflective property of the ellipse: one focal region is linked to the other."
    },


    /* =====================================================
       MISSION 3 — COUPLING CHECK
    ===================================================== */

    {
        title: "Coupling Check",

        subtitle:
            "Diagnose the acoustic transmission problem.",

        icon: "💧",

        xp: 150,

        briefing:
            "The geometry is correct, but the treatment system is losing acoustic energy at the interface. Before continuing, you must diagnose the coupling problem.",

        instructions: [
            "Inspect the simplified treatment setup.",
            "Identify the problem between the treatment head and the body.",
            "Choose the setup that provides a suitable acoustic connection.",
            "Explain why your selected setup is preferable."
        ],

        hint:
            "A trapped air gap can interfere strongly with acoustic transmission. A suitable water-based coupling medium helps maintain contact.",

        render: () => `

            <div class="game-workspace">

                <h3>
                    Stage 3 — Fix the coupling layer
                </h3>

                <p>
                    The reflector is aligned, but the acoustic path
                    contains an interface problem.
                </p>


                <div class="game-visual">

                    <svg viewBox="0 0 600 220">

                        <!-- treatment head -->
                        <rect
                            x="40"
                            y="55"
                            width="130"
                            height="110"
                            rx="16"
                            fill="#DCE8E8"
                            stroke="#398C91"
                            stroke-width="3"/>

                        <text
                            x="105"
                            y="112"
                            text-anchor="middle"
                            fill="#172C46"
                            font-size="13"
                            font-weight="700">
                            Treatment
                            head
                        </text>


                        <!-- bad interface -->
                        <rect
                            x="190"
                            y="55"
                            width="75"
                            height="110"
                            rx="12"
                            fill="#FFF0E9"
                            stroke="#D98E72"
                            stroke-width="3"/>

                        <text
                            x="227"
                            y="102"
                            text-anchor="middle"
                            fill="#914B35"
                            font-size="12">
                            AIR
                        </text>

                        <text
                            x="227"
                            y="125"
                            text-anchor="middle"
                            fill="#914B35"
                            font-size="10">
                            GAP
                        </text>


                        <!-- body -->
                        <rect
                            x="285"
                            y="55"
                            width="270"
                            height="110"
                            rx="16"
                            fill="#F5E7CF"
                            stroke="#E5A64B"
                            stroke-width="3"/>

                        <text
                            x="420"
                            y="112"
                            text-anchor="middle"
                            fill="#172C46"
                            font-size="13"
                            font-weight="700">
                            Target region
                        </text>


                        <!-- wave arrows -->
                        <path
                            d="M170 110
                               L190 110"
                            stroke="#E5A64B"
                            stroke-width="4"/>

                        <path
                            d="M265 110
                               L285 110"
                            stroke="#E5A64B"
                            stroke-width="4"/>

                    </svg>

                </div>


                <p>
                    <strong>
                        Which setup is the most suitable for this simplified model?
                    </strong>
                </p>


                <div class="choice-list">

                    <label class="choice-option">

                        <input
                            type="radio"
                            name="couplingChoice"
                            value="air">

                        <span>
                            Keep the trapped air gap.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="couplingChoice"
                            value="water">

                        <span>
                            Replace the air gap with a suitable water-based coupling medium.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="couplingChoice"
                            value="foam">

                        <span>
                            Insert a thick layer of foam.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="couplingChoice"
                            value="vacuum">

                        <span>
                            Create a vacuum gap between the surfaces.
                        </span>

                    </label>

                </div>

            </div>
        `,

        check: () =>
            document.querySelector(
                'input[name="couplingChoice"]:checked'
            )?.value === "water",

        success:
            "Correct. A suitable water-based coupling medium helps avoid an air gap and supports acoustic transmission in this simplified model.",

        error:
            "Look at the interface. The problem is the trapped air gap between the treatment head and the target region."
    },


    /* =====================================================
       MISSION 4 — FOCAL ALIGNMENT
    ===================================================== */

    {
        title: "Focal Alignment",

        subtitle:
            "Position the treatment target at F₂.",

        icon: "🧭",

        xp: 170,

        briefing:
            "The reflector and coupling system are ready. Now the target must be positioned at the second focal region in the idealised model.",

        instructions: [
            "Use the x-slider to move the target horizontally.",
            "Use the y-slider to move it vertically.",
            "Watch the target marker move on the coordinate plane.",
            "Place the target within 0.5 units of F₂ = (4, 0)."
        ],

        hint:
            "The target needs to approach x = 4 and y = 0.",

        render: () => `

            <div class="game-workspace">

                <h3>
                    Stage 4 — Align the treatment target
                </h3>

                <p>
                    In this idealised model, the second focal region
                    is at <strong>F₂ = (4, 0)</strong>.
                </p>


                <div class="game-visual">

                    <svg
                        id="alignmentGraph"
                        viewBox="0 0 500 260">

                        <!-- grid -->
                        <g
                            stroke="#E3E8EC"
                            stroke-width="1">

                            ${Array.from(
                                {length: 11},
                                (_, i) => `
                                    <line
                                        x1="${50 + i * 40}"
                                        y1="20"
                                        x2="${50 + i * 40}"
                                        y2="220"/>
                                `
                            ).join("")}

                            ${Array.from(
                                {length: 6},
                                (_, i) => `
                                    <line
                                        x1="50"
                                        y1="${20 + i * 40}"
                                        x2="450"
                                        y2="${20 + i * 40}"/>
                                `
                            ).join("")}

                        </g>


                        <!-- axes -->

                        <line
                            x1="50"
                            y1="120"
                            x2="450"
                            y2="120"
                            stroke="#718092"
                            stroke-width="2"/>

                        <line
                            x1="250"
                            y1="20"
                            x2="250"
                            y2="220"
                            stroke="#718092"
                            stroke-width="2"/>


                        <!-- F2 -->

                        <circle
                            cx="330"
                            cy="120"
                            r="9"
                            fill="#398C91"/>

                        <text
                            x="341"
                            y="107"
                            fill="#172C46"
                            font-size="12"
                            font-weight="700">
                            F₂
                        </text>


                        <!-- target -->

                        <circle
                            id="alignmentTarget"
                            cx="250"
                            cy="120"
                            r="8"
                            fill="#E5A64B"
                            stroke="#172C46"
                            stroke-width="2"/>

                    </svg>

                </div>


                <label>
                    Target x-coordinate:

                    <span
                        class="slider-readout"
                        id="alignXReadout">
                        0.0
                    </span>
                </label>

                <input
                    type="range"
                    id="alignX"
                    min="-5"
                    max="5"
                    value="0"
                    step="0.1"
                    oninput="updateAlignment()">


                <label>
                    Target y-coordinate:

                    <span
                        class="slider-readout"
                        id="alignYReadout">
                        0.0
                    </span>
                </label>

                <input
                    type="range"
                    id="alignY"
                    min="-3"
                    max="3"
                    value="0"
                    step="0.1"
                    oninput="updateAlignment()">


                <div
                    class="target-readout"
                    id="alignmentPosition">

                    Target position:
                    (0.0, 0.0)

                </div>

            </div>
        `,

        check: () => {

            const x =
                Number(
                    document.getElementById(
                        "alignX"
                    ).value
                );

            const y =
                Number(
                    document.getElementById(
                        "alignY"
                    ).value
                );

            return (
                Math.sqrt(
                    (x - 4) ** 2 +
                    y ** 2
                ) <= 0.5
            );
        },

        success:
            "Target locked. The treatment marker is within the required distance of F₂.",

        error:
            "The target is still too far from F₂. Move it toward x = 4 and y = 0."
    },


    /* =====================================================
       MISSION 5 — FINAL CONTROL ROOM
    ===================================================== */

    {
        title: "ESWL Control Room",

        subtitle:
            "Complete the full idealised treatment sequence.",

        icon: "🏆",

        xp: 250,

        briefing:
            "Final stage. The treatment system is assembled. Use your knowledge of ellipse geometry, focal reflection, coupling and alignment to complete the simplified ESWL sequence.",

        instructions: [
            "Calculate the focal distance of the reflector.",
            "Enter the two focal x-coordinates.",
            "Identify the correct acoustic path.",
            "Confirm the coupling medium.",
            "Complete the final system check."
        ],

        hint:
            "For a = 5 and b = 3, c² = 25 − 9. The ideal foci are at x = ±c.",

        render: () => `

            <div class="game-workspace">

                <h3>
                    Final Stage — Control Room
                </h3>

                <p>
                    Complete every checkpoint before the idealised
                    treatment system can be activated.
                </p>


                <div class="procedure-board">

                    <div
                        class="procedure-step active">
                        1<br>
                        Geometry
                    </div>

                    <div
                        class="procedure-step">
                        2<br>
                        Reflection
                    </div>

                    <div
                        class="procedure-step">
                        3<br>
                        Coupling
                    </div>

                    <div
                        class="procedure-step">
                        4<br>
                        Alignment
                    </div>

                </div>


                <div class="equation-display">
                    a = 5 &nbsp;&nbsp;&nbsp; b = 3
                </div>


                <label for="masterC">
                    1. Calculate c
                </label>

                <input
                    type="number"
                    id="masterC"
                    placeholder="Enter c"
                    step="0.01">


                <label for="masterF1">
                    2. x-coordinate of F₁
                </label>

                <input
                    type="number"
                    id="masterF1"
                    placeholder="Example: -4">


                <label for="masterF2">
                    3. x-coordinate of F₂
                </label>

                <input
                    type="number"
                    id="masterF2"
                    placeholder="Example: 4">


                <p>
                    <strong>
                        4. Where should the ideal reflected wave travel?
                    </strong>
                </p>


                <div class="choice-list">

                    <label class="choice-option">

                        <input
                            type="radio"
                            name="masterPath"
                            value="f2">

                        <span>
                            Toward the second focal region, F₂.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="masterPath"
                            value="centre">

                        <span>
                            Toward the centre of the ellipse.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="masterPath"
                            value="random">

                        <span>
                            In a random direction.
                        </span>

                    </label>

                </div>


                <p>
                    <strong>
                        5. Which coupling setup should be used
                        in this simplified model?
                    </strong>
                </p>


                <div class="choice-list">

                    <label class="choice-option">

                        <input
                            type="radio"
                            name="masterCoupling"
                            value="water">

                        <span>
                            Suitable water-based coupling medium.
                        </span>

                    </label>


                    <label class="choice-option">

                        <input
                            type="radio"
                            name="masterCoupling"
                            value="air">

                        <span>
                            Trapped air gap.
                        </span>

                    </label>

                </div>

            </div>
        `,

        check: () => {

            const c =
                Number(
                    document.getElementById(
                        "masterC"
                    ).value
                );

            const f1 =
                Number(
                    document.getElementById(
                        "masterF1"
                    ).value
                );

            const f2 =
                Number(
                    document.getElementById(
                        "masterF2"
                    ).value
                );

            const path =
                document.querySelector(
                    'input[name="masterPath"]:checked'
                )?.value;

            const coupling =
                document.querySelector(
                    'input[name="masterCoupling"]:checked'
                )?.value;


            return (

                Math.abs(c - 4) < 0.01 &&

                f1 === -4 &&

                f2 === 4 &&

                path === "f2" &&

                coupling === "water"
            );
        },

        success:
            "CONTROL ROOM COMPLETE! You correctly connected the ellipse geometry, focal reflection, coupling and target alignment in the idealised ESWL model.",

        error:
            "One or more system checkpoints are incorrect. Recheck c² = a² − b², the focal coordinates, the reflective property and the coupling setup."
    }

];


/* =========================================================
   CAMPAIGN STATE
========================================================= */

const STORAGE_KEY =
    "conicQuestArenaProgress";

let completed = [];

let totalXP = 0;

let currentMission = 0;

let hintUsed = false;


/* =========================================================
   LOAD PROGRESS
========================================================= */

function loadProgress() {

    try {

        const saved =
            JSON.parse(
                localStorage.getItem(
                    STORAGE_KEY
                )
            );

        if (
            saved &&
            Array.isArray(
                saved.completed
            )
        ) {

            completed =
                saved.completed.filter(
                    index =>
                        Number.isInteger(index) &&
                        index >= 0 &&
                        index < missions.length
                );
        }

    } catch (error) {

        completed = [];

    }

    totalXP =
        completed.reduce(
            (sum, index) =>
                sum + missions[index].xp,
            0
        );
}


/* =========================================================
   SAVE
========================================================= */

function saveProgress() {

    localStorage.setItem(
        STORAGE_KEY,

        JSON.stringify({
            completed
        })
    );
}


/* =========================================================
   UNLOCK LOGIC
========================================================= */

function isUnlocked(index) {

    return (
        index === 0 ||
        completed.includes(index - 1)
    );
}


/* =========================================================
   UPDATE STATUS
========================================================= */

function updateStatus() {

    const xp =
        document.getElementById(
            "xpDisplay"
        );

    const progress =
        document.getElementById(
            "progressText"
        );

    const fill =
        document.getElementById(
            "progressFill"
        );

    const message =
        document.getElementById(
            "progressMessage"
        );


    xp.textContent =
        totalXP + " XP";


    progress.textContent =
        completed.length +
        " / " +
        missions.length;


    fill.style.width =
        (
            completed.length /
            missions.length *
            100
        ) + "%";


    if (
        completed.length ===
        missions.length
    ) {

        message.textContent =
            "All ESWL training missions completed!";

    } else if (
        completed.length === 0
    ) {

        message.textContent =
            "Your ESWL training mission is waiting.";

    } else {

        message.textContent =
            "System progress detected. Continue to the next stage.";

    }
}


/* =========================================================
   MISSION GRID
========================================================= */

function renderMissionGrid() {

    const grid =
        document.getElementById(
            "missionGrid"
        );


    grid.innerHTML =
        missions
            .map(
                (mission, index) => {

                    const done =
                        completed.includes(
                            index
                        );

                    const unlocked =
                        isUnlocked(
                            index
                        );

                    const active =
                        currentMission ===
                        index;


                    const state =
                        done
                            ? "COMPLETED ✓"
                            : unlocked
                                ? "UNLOCKED"
                                : "LOCKED 🔒";


                    return `

                        <button

                            class="
                                mission-tile
                                ${done ? "completed" : ""}
                                ${active ? "active" : ""}
                            "

                            ${
                                unlocked
                                    ? `onclick="openMission(${index})"`
                                    : "disabled"
                            }

                        >

                            <div
                                class="mission-number">

                                <span>
                                    MISSION
                                    ${String(
                                        index + 1
                                    ).padStart(
                                        2,
                                        "0"
                                    )}
                                </span>

                                <span
                                    class="mission-icon">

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


                            <span
                                class="mission-state">

                                ${state}

                            </span>

                        </button>

                    `;
                }
            )
            .join("");
}


/* =========================================================
   OPEN MISSION
========================================================= */

function openMission(index) {

    if (!isUnlocked(index)) {
        return;
    }


    currentMission =
        index;

    hintUsed =
        false;


    const mission =
        missions[index];


    document.getElementById(
        "missionLabel"
    ).textContent =
        "MISSION " +
        String(
            index + 1
        ).padStart(
            2,
            "0"
        );


    document.getElementById(
        "gameTitle"
    ).textContent =
        mission.title;


    document.getElementById(
        "gameSubtitle"
    ).textContent =
        mission.subtitle;


    document.getElementById(
        "missionReward"
    ).textContent =
        "+" +
        mission.xp +
        " XP";


    const content =
        document.getElementById(
            "gameContent"
        );


    if (
        completed.includes(index)
    ) {

        content.innerHTML = `

            <div class="game-complete">

                <div class="trophy">
                    🏅
                </div>

                <h2>
                    Mission Completed!
                </h2>

                <p>
                    You already completed
                    this stage and earned
                    ${mission.xp} XP.
                </p>


                ${
                    index <
                    missions.length - 1

                        ? `

                            <button
                                class="
                                    arena-button
                                    next-button
                                "
                                onclick="
                                    openMission(${index + 1})
                                ">

                                Go to next mission →

                            </button>

                          `

                        : `

                            <p>
                                <strong>
                                    Full ESWL training sequence complete.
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

                    ${mission.instructions
                        .map(
                            item =>
                                `<li>${item}</li>`
                        )
                        .join("")}

                </ol>

            </div>


            ${mission.render()}


            <div class="game-actions">

                <button
                    class="
                        arena-button
                        check-button
                    "
                    onclick="checkMission()">

                    Check system

                </button>


                <button
                    class="
                        arena-button
                        hint-button
                    "
                    onclick="showHint()">

                    💡 Need a hint?

                </button>

            </div>


            <div
                class="game-feedback"
                id="gameFeedback">
            </div>

        `;
    }


    renderMissionGrid();


    document.getElementById(
        "gamePanel"
    ).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    /*
     * Mission-specific initialisation.
     */
    if (
        index === 4
    ) {

        // No special initialisation required.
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


    if (!feedback) {
        return;
    }


    if (
        mission.check()
    ) {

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
                        mission.xp *
                        0.75
                    )

                    : mission.xp;


            totalXP += earned;


            saveProgress();

            updateStatus();

            renderMissionGrid();

        }


        const nextIndex =
            currentMission + 1;


        const isFinal =
            currentMission ===
            missions.length - 1;


        feedback.className =
            "game-feedback success";


        feedback.innerHTML = `

            <strong>
                ✓ SYSTEM CHECK PASSED
            </strong>

            <br><br>

            ${mission.success}

            <br><br>

            <strong>
                XP earned:
                ${
                    hintUsed
                        ? Math.round(
                            mission.xp * 0.75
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
                isFinal

                    ? `
                        <strong>
                            🏆 ESWL MASTER ACHIEVED!
                        </strong>
                      `

                    : `

                        <button
                            class="
                                arena-button
                                next-button
                            "
                            onclick="
                                openMission(
                                    ${nextIndex}
                                )
                            ">

                            🔓 Continue to next stage →

                        </button>

                      `
            }

        `;

    } else {

        feedback.className =
            "game-feedback error";


        feedback.innerHTML = `

            <strong>
                System check failed.
            </strong>

            <br>

            ${mission.error}

        `;
    }
}


/* =========================================================
   HINT
========================================================= */

function showHint() {

    hintUsed =
        true;


    const feedback =
        document.getElementById(
            "gameFeedback"
        );


    feedback.className =
        "game-feedback hint";


    feedback.innerHTML = `

        <strong>
            💡 SYSTEM HINT
        </strong>

        <br><br>

        ${missions[currentMission].hint}

        <br><br>

        <small>
            Using a hint reduces the XP reward
            for this mission by 25%.
        </small>

    `;
}


/* =========================================================
   MISSION 4 — FOCAL ALIGNMENT
========================================================= */

function updateAlignment() {

    const x =
        Number(
            document.getElementById(
                "alignX"
            ).value
        );

    const y =
        Number(
            document.getElementById(
                "alignY"
            ).value
        );


    document.getElementById(
        "alignXReadout"
    ).textContent =
        x.toFixed(1);


    document.getElementById(
        "alignYReadout"
    ).textContent =
        y.toFixed(1);


    document.getElementById(
        "alignmentPosition"
    ).textContent =

        `Target position: (${x.toFixed(1)}, ${y.toFixed(1)})`;


    const target =
        document.getElementById(
            "alignmentTarget"
        );


    if (!target) {
        return;
    }


    /*
     * Coordinate system:
     * x = 0 → SVG x = 250
     * x = 4 → SVG x = 330
     *
     * y = 0 → SVG y = 120
     */
    target.setAttribute(
        "cx",
        250 + x * 20
    );

    target.setAttribute(
        "cy",
        120 - y * 20
    );
}


/* =========================================================
   RESET
========================================================= */

function resetCampaign() {

    const confirmed =
        confirm(
            "Are you sure you want to reset all mission progress and XP?"
        );


    if (!confirmed) {
        return;
    }


    completed = [];

    totalXP = 0;

    currentMission = 0;

    hintUsed = false;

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

} else if (
    completed.length ===
    missions.length
) {

    openMission(
        missions.length - 1
    );

} else {

    openMission(0);
}
