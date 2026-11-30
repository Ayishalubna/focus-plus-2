/* ==========================================
   CHALLENGE ARENA - GAME DATA
========================================== */

// Focus Finder gets a new ellipse when the campaign is reset or the page is loaded.
function generateFocusChallenge() {
    const combinations = [
        { a: 5, b: 3 },
        { a: 5, b: 4 },
        { a: 10, b: 6 },
        { a: 13, b: 5 },
        { a: 10, b: 8 }
    ];

    const selected = combinations[
        Math.floor(Math.random() * combinations.length)
    ];

    const orientation = Math.random() < 0.5 ? "horizontal" : "vertical";

    return {
        a: selected.a,
        b: selected.b,
        c: Math.sqrt(selected.a ** 2 - selected.b ** 2),
        orientation: orientation
    };
}

let focusChallenge = generateFocusChallenge();

const missions = [

    {
        title: "Focus Finder",
        subtitle: "Find the foci and construct the ellipse equation.",
        icon: "🎯",
        xp: 120,
        briefing: "A new ellipse has appeared! Its semi-major and semi-minor axes are shown below. Study its orientation, then use the information to find its foci and construct its equation.",
        instructions: [
            "Look at the diagram and identify whether the major axis is horizontal or vertical.",
            "Calculate c using c² = a² − b².",
            "Enter the coordinates of both foci.",
            "Construct the standard equation by entering the correct denominators under x² and y²."
        ],
        hint: `First calculate c = √(${focusChallenge.a}² − ${focusChallenge.b}²). For a horizontal ellipse, the foci lie on the x-axis. For a vertical ellipse, they lie on the y-axis. The larger denominator belongs under the variable along the major axis.`,
        render: () => {
            const a = focusChallenge.a;
            const b = focusChallenge.b;
            const horizontal = focusChallenge.orientation === "horizontal";
            const rx = horizontal ? 165 : 105;
            const ry = horizontal ? 105 : 165;
            const axisLabel = horizontal ? "HORIZONTAL MAJOR AXIS" : "VERTICAL MAJOR AXIS";

            return `
                <div class="game-workspace">
                    <h3>Mission briefing: Decode the ellipse</h3>
                    <p>The ellipse is centred at the origin. Study its orientation before entering your answers.</p>

                    <div class="equation-display">
                        a = ${a} &nbsp;&nbsp; b = ${b}
                        <br><span style="font-size:12px; font-weight:700; color:#E5A64B;">${axisLabel}</span>
                    </div>

                    <div class="game-visual">
                        <svg viewBox="0 0 500 270" role="img" aria-label="${axisLabel.toLowerCase()} ellipse on coordinate axes">
                            <line x1="35" y1="135" x2="465" y2="135" stroke="#AAB6C2" stroke-width="1.5"/>
                            <line x1="250" y1="20" x2="250" y2="250" stroke="#AAB6C2" stroke-width="1.5"/>
                            <path d="M455 130 L465 135 L455 140" fill="none" stroke="#AAB6C2" stroke-width="1.5"/>
                            <path d="M245 30 L250 20 L255 30" fill="none" stroke="#AAB6C2" stroke-width="1.5"/>
                            <ellipse cx="250" cy="135" rx="${rx}" ry="${ry}" fill="#DCE8E8" fill-opacity=".55" stroke="#398C91" stroke-width="3"/>
                            <circle cx="250" cy="135" r="5" fill="#172C46"/>
                            <text x="263" y="151" fill="#172C46" font-size="12">O</text>
                            <text x="470" y="130" fill="#718092" font-size="11">X</text>
                            <text x="262" y="18" fill="#718092" font-size="11">Y</text>
                            <text x="250" y="263" fill="#718092" font-size="11" text-anchor="middle">Find both foci and complete the equation</text>
                        </svg>
                    </div>

                    <label for="focusC">1. Calculate the focal distance, c.</label>
                    <input type="number" id="focusC" placeholder="Enter c" step="1">

                    <p style="margin-top:18px;"><strong>2. Enter the coordinates of the two foci.</strong></p>
                    <div class="focus-coordinate-inputs">
                        <div>
                            <label for="focusF1X">F₁ x-coordinate</label>
                            <input type="number" id="focusF1X" placeholder="x₁">
                        </div>
                        <div>
                            <label for="focusF1Y">F₁ y-coordinate</label>
                            <input type="number" id="focusF1Y" placeholder="y₁">
                        </div>
                        <div>
                            <label for="focusF2X">F₂ x-coordinate</label>
                            <input type="number" id="focusF2X" placeholder="x₂">
                        </div>
                        <div>
                            <label for="focusF2Y">F₂ y-coordinate</label>
                            <input type="number" id="focusF2Y" placeholder="y₂">
                        </div>
                    </div>

                    <p style="margin-top:20px;"><strong>3. Complete the standard equation.</strong></p>
                    <div class="equation-display equation-entry">
                        <span>x² /</span>
                        <input type="number" id="focusXDenom" placeholder="?">
                        <span>+</span>
                        <span>y² /</span>
                        <input type="number" id="focusYDenom" placeholder="?">
                        <span>= 1</span>
                    </div>
                    <p class="input-note">Enter the denominators only. For example, if the equation contains x²/25, enter 25.</p>
                </div>
            `;
        },
        
check: () => {
    const c = Number(document.getElementById("focusC").value);

    const f1x = Number(document.getElementById("focusF1X").value);
    const f1y = Number(document.getElementById("focusF1Y").value);

    const f2x = Number(document.getElementById("focusF2X").value);
    const f2y = Number(document.getElementById("focusF2Y").value);

    const xDenom = Number(document.getElementById("focusXDenom").value);
    const yDenom = Number(document.getElementById("focusYDenom").value);

    const expectedC = focusChallenge.c;

    const expectedF1 = focusChallenge.orientation === "horizontal"
        ? [-expectedC, 0]
        : [0, -expectedC];

    const expectedF2 = focusChallenge.orientation === "horizontal"
        ? [expectedC, 0]
        : [0, expectedC];

    const correctOrder =
        f1x === expectedF1[0] &&
        f1y === expectedF1[1] &&
        f2x === expectedF2[0] &&
        f2y === expectedF2[1];

    const reversedOrder =
        f1x === expectedF2[0] &&
        f1y === expectedF2[1] &&
        f2x === expectedF1[0] &&
        f2y === expectedF1[1];

    const fociCorrect = correctOrder || reversedOrder;

    const expectedXDenom = focusChallenge.orientation === "horizontal"
        ? focusChallenge.a ** 2
        : focusChallenge.b ** 2;

    const expectedYDenom = focusChallenge.orientation === "horizontal"
        ? focusChallenge.b ** 2
        : focusChallenge.a ** 2;

    return Math.abs(c - expectedC) < 0.001 &&
        fociCorrect &&
        xDenom === expectedXDenom &&
        yDenom === expectedYDenom;
},

        success: "Brilliant! You found the focal points and constructed the correct equation. You have identified how the equation changes when the major axis switches between the x-axis and y-axis.",
        error: "Not quite! Recheck c² = a² − b². Then place the foci along the major axis. The larger squared semi-axis belongs under the variable along that same axis."
    },

    {
        title: "Reflector Designer",
        subtitle: "Design an ellipse and calculate its focal distance.",
        icon: "📐",
        xp: 120,
        briefing: "You are designing a mathematical model of an ellipsoidal reflector. Change its dimensions and investigate how the distance between its foci changes.",
        instructions: [
            "Adjust a using the first slider.",
            "Adjust b using the second slider.",
            "Use the displayed formula to calculate c.",
            "Calculate c using c² = a² − b².",
            "Enter your answer to two decimal places."
        ],
        hint: "Subtract b² from a², then take the square root. For example, if a = 6 and b = 4, c = √20 ≈ 4.47.",
        render: () => `
            <div class="game-workspace">
                <h3>Build your ellipse</h3>
                <p>Adjust the dimensions of the ellipse. Watch the focal distance change!</p>

                <label>
                    Semi-major axis (a)
                    <span class="slider-readout" id="aReadout">6</span>
                </label>
                <input type="range" id="designerA" min="5" max="10" value="6" step="1" oninput="updateDesigner()">

                <label>
                    Semi-minor axis (b)
                    <span class="slider-readout" id="bReadout">4</span>
                </label>
                <input type="range" id="designerB" min="2" max="5" value="4" step="1" oninput="updateDesigner()">

                <div class="game-visual">
                    <svg viewBox="0 0 500 220">
                        <line x1="25" y1="110" x2="475" y2="110" stroke="#AAB6C2"/>
                        <ellipse id="designerEllipse" cx="250" cy="110" rx="135" ry="90" fill="#DCE8E8" fill-opacity=".55" stroke="#398C91" stroke-width="3"/>
                        <circle id="designerF1" cx="160" cy="110" r="6" fill="#E5A64B"/>
                        <circle id="designerF2" cx="340" cy="110" r="6" fill="#E5A64B"/>
                        <text x="150" y="94" fill="#172C46" font-size="12">F₁</text>
                        <text x="345" y="94" fill="#172C46" font-size="12">F₂</text>
                    </svg>
                </div>

                <div class="equation-display" id="designerFormula">
                    Calculate the focal distance using:
                             c² = a² − b²
                </div>

                <label for="designerAnswer">Calculate c (round to 2 decimal places)</label>
                <input type="number" id="designerAnswer" placeholder="Your calculated value" step="0.01">
            </div>
        `,
        check: () => {
            const a = Number(document.getElementById("designerA").value);
            const b = Number(document.getElementById("designerB").value);
            const answer = Number(document.getElementById("designerAnswer").value);
            const correct = Math.sqrt(a*a - b*b);
            return Math.abs(answer - correct) < 0.015;
        },
        success: "Great design! You correctly calculated the focal distance. Notice how changing the axes changes the positions of the foci.",
        error: "Your answer doesn't match the calculated focal distance. Check that you squared both axes before subtracting."
    },

    {
        title: "Shock Wave Navigator",
        subtitle: "Understand the reflective property of an ellipse.",
        icon: "〰️",
        xp: 130,
        briefing: "In certain ESWL systems, an ellipsoidal reflector helps direct acoustic shock-wave energy from a region near one focus towards the other focal region. Your job is to understand the path.",
        instructions: [
            "Study the ellipse and its two foci.",
            "Imagine a wave travelling from the first focus.",
            "Choose the path that follows the ideal reflective property.",
            "Remember: the angle of incidence equals the angle of reflection."
        ],
        hint: "For an ideal ellipse, a ray or wave starting at one focus reflects from the ellipse towards the other focus.",
        render: () => `
            <div class="game-workspace">
                <h3>Choose the correct wave path</h3>
                <p>The source is located near F₁. Which direction does the reflected wave travel in the ideal ellipse model?</p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 230">
                        <ellipse cx="250" cy="112" rx="185" ry="90" fill="#EAF1F8" stroke="#398C91" stroke-width="3"/>
                        <circle cx="155" cy="112" r="7" fill="#E5A64B"/>
                        <circle cx="345" cy="112" r="7" fill="#E5A64B"/>
                        <text x="142" y="95" fill="#172C46" font-size="13">F₁</text>
                        <text x="352" y="95" fill="#172C46" font-size="13">F₂</text>
                        <path d="M155 112 Q250 15 345 112" fill="none" stroke="#E5A64B" stroke-width="3" stroke-dasharray="7 5"/>
                        <path d="M335 105 L345 112 L335 119" fill="none" stroke="#E5A64B" stroke-width="3"/>
                        <text x="250" y="215" text-anchor="middle" fill="#718092" font-size="11">Idealised ellipse reflection model</text>
                    </svg>
                </div>

                <div class="choice-list">
                    <label class="choice-option">
                        <input type="radio" name="wavePath" value="a">
                        The wave reflects randomly in any direction.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="wavePath" value="b">
                        The wave reflects towards the second focus, F₂.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="wavePath" value="c">
                        The wave always travels parallel to the major axis.
                    </label>

                    <label class="choice-option">
                        <input type="radio" name="wavePath" value="d">
                        The wave returns to the first focus, F₁.
                    </label>
                </div>
            </div>
        `,
        check: () => document.querySelector('input[name="wavePath"]:checked')?.value === "b",
        success: "Correct! The ideal reflective property of an ellipse directs a ray from one focus towards the other focus.",
        error: "Think about the special property of an ellipse: a ray originating at one focus reflects towards the other."
    },

    {
        title: "Target Locator",
        subtitle: "Calculate the distance between a target and a focus.",
        icon: "🔎",
        xp: 140,
        briefing: "A mathematical model places the second focus at (4, 0). A target marker is located at (3, 4). Find how far the target is from the focus.",
        instructions: [
            "Identify the coordinates of the focus and target.",
            "Use the distance formula.",
            "Substitute the coordinates carefully.",
            "Enter the answer rounded to two decimal places."
        ],
        hint: "Use d = √[(x₂ − x₁)² + (y₂ − y₁)²]. Here, d = √[(3 − 4)² + (4 − 0)²].",
        render: () => `
            <div class="game-workspace">
                <h3>Locate the target</h3>
                <p>Find the distance from the second focus F₂ to the target marker.</p>

                <div class="equation-display">
                    F₂ = (4, 0) &nbsp; | &nbsp; Target = (3, 4)
                </div>

                <div class="game-visual">
                    <svg viewBox="0 0 500 260">
                        <g stroke="#E3E8EC" stroke-width="1">
                            ${Array.from({length:11},(_,i)=>`<line x1="${50+i*40}" y1="20" x2="${50+i*40}" y2="220"/>`).join("")}
                            ${Array.from({length:6},(_,i)=>`<line x1="50" y1="${20+i*40}" x2="450" y2="${20+i*40}"/>`).join("")}
                        </g>
                        <line x1="50" y1="220" x2="450" y2="220" stroke="#718092" stroke-width="2"/>
                        <line x1="50" y1="20" x2="50" y2="220" stroke="#718092" stroke-width="2"/>
                        <line x1="210" y1="60" x2="250" y2="220" stroke="#E5A64B" stroke-width="3" stroke-dasharray="6 5"/>
                        <circle cx="210" cy="220" r="7" fill="#398C91"/>
                        <circle cx="250" cy="60" r="7" fill="#E5A64B"/>
                        <text x="220" y="240" fill="#172C46" font-size="12">F₂</text>
                        <text x="263" y="58" fill="#172C46" font-size="12">Target</text>
                    </svg>
                </div>

                <label for="targetDistance">What is the distance between F₂ and the target?</label>
                <input type="number" id="targetDistance" step="0.01" placeholder="Round to 2 decimal places">
            </div>
        `,
        check: () => Math.abs(Number(document.getElementById("targetDistance").value) - Math.sqrt(17)) < 0.015,
        success: "Correct! The distance is √17 ≈ 4.12 units. You used the coordinate distance formula successfully.",
        error: "Not quite. Remember to subtract the x-coordinates and y-coordinates separately, square both differences, add them and take the square root."
    },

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
        hint: "Air gaps can reflect and scatter much of the acoustic energy. A suitable coupling medium helps sound waves pass across the interface.",
        render: () => `
            <div class="game-workspace">
                <h3>The transmission challenge</h3>
                <p>A simplified model needs a suitable coupling layer between an acoustic source and the surface it is transmitting through.</p>

                <div class="game-visual">
                    <svg viewBox="0 0 500 160">
                        <rect x="35" y="35" width="100" height="85" rx="12" fill="#DCE8E8" stroke="#398C91" stroke-width="2"/>
                        <text x="85" y="83" text-anchor="middle" fill="#172C46" font-size="13" font-weight="bold">Source</text>
                        <path d="M135 78 L185 48 L185 108 Z" fill="#E5A64B" opacity=".6"/>
                        <rect x="185" y="35" width="115" height="85" rx="10" fill="#EAF1F8" stroke="#263F5D" stroke-width="2"/>
                        <text x="242" y="83" text-anchor="middle" fill="#172C46" font-size="12">Coupling</text>
                        <path d="M300 78 L350 48 L350 108 Z" fill="#398C91" opacity=".35"/>
                        <rect x="350" y="35" width="115" height="85" rx="10" fill="#F5E7CF" stroke="#E5A64B" stroke-width="2"/>
                        <text x="407" y="83" text-anchor="middle" fill="#172C46" font-size="12">Surface</text>
                    </svg>
                </div>

                <p><strong>Which option is generally suitable as an acoustic coupling medium in a simplified ESWL model?</strong></p>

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
        check: () => document.querySelector('input[name="coupling"]:checked')?.value === "gel",
        success: "Well done! A suitable water-based coupling medium helps reduce air gaps and improves acoustic transmission across the interface.",
        error: "Think about which option avoids trapped air and provides a better acoustic connection between surfaces."
    },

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
                <p>Move the orange target marker as close as possible to F₂ = (4, 0).</p>

                <div class="game-visual">
                    <svg id="alignmentGraph" viewBox="0 0 500 250">
                        <g stroke="#E3E8EC">
                            ${Array.from({length:11},(_,i)=>`<line x1="${50+i*40}" y1="20" x2="${50+i*40}" y2="220"/>`).join("")}
                            ${Array.from({length:6},(_,i)=>`<line x1="50" y1="${20+i*40}" x2="450" y2="${20+i*40}"/>`).join("")}
                        </g>
                        <line x1="50" y1="120" x2="450" y2="120" stroke="#718092" stroke-width="2"/>
                        <line x1="250" y1="20" x2="250" y2="220" stroke="#718092" stroke-width="2"/>
                        <circle cx="330" cy="120" r="9" fill="#398C91"/>
                        <text x="340" y="108" fill="#172C46" font-size="12">F₂</text>
                        <circle id="alignmentTarget" cx="250" cy="120" r="8" fill="#E5A64B" stroke="#172C46" stroke-width="2"/>
                    </svg>
                </div>

                <label>
                    Target x-coordinate:
                    <span class="slider-readout" id="alignXReadout">0</span>
                </label>
                <input type="range" id="alignX" min="-5" max="5" value="0" step="0.1" oninput="updateAlignment()">

                <label>
                    Target y-coordinate:
                    <span class="slider-readout" id="alignYReadout">0</span>
                </label>
                <input type="range" id="alignY" min="-3" max="3" value="0" step="0.1" oninput="updateAlignment()">

                <div class="equation-display" id="alignmentPosition">
                    Target position: (0, 0)
                </div>
            </div>
        `,
        check: () => {
            const x = Number(document.getElementById("alignX").value);
            const y = Number(document.getElementById("alignY").value);
            return Math.sqrt((x-4)**2 + y**2) <= 0.5;
        },
        success: "Perfect alignment! Your target is within 0.5 units of the second focus in this simplified model.",
        error: "The target is not close enough yet. Keep adjusting the two sliders until the target is within 0.5 units of (4, 0)."
    },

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
                        <ellipse cx="250" cy="105" rx="180" ry="85" fill="#EAF1F8" stroke="#398C91" stroke-width="3"/>
                        <circle cx="160" cy="105" r="7" fill="#E5A64B"/>
                        <circle cx="340" cy="105" r="7" fill="#E5A64B"/>
                        <text x="145" y="87" fill="#172C46" font-size="12">Displayed F₁</text>
                        <text x="343" y="87" fill="#172C46" font-size="12">Displayed F₂</text>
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
        check: () => document.querySelector('input[name="diagnosis"]:checked')?.value === "a",
        success: "Excellent diagnosis! c = √(25 − 9) = 4. The correct foci are (−4, 0) and (4, 0).",
        error: "Check the focal-distance formula. The displayed foci must be consistent with the values of a and b."
    },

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

                <label for="masterLeft">2. Enter the x-coordinate of F₁.</label>
                <input type="number" id="masterLeft" placeholder="Left focus">

                <label for="masterRight">3. Enter the x-coordinate of F₂.</label>
                <input type="number" id="masterRight" placeholder="Right focus">

                <p style="margin-top:20px;"><strong>4. In the ideal reflective property of an ellipse, a wave starting near F₁ is directed towards:</strong></p>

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
            const c = Number(document.getElementById("masterC").value);
            const left = Number(document.getElementById("masterLeft").value);
            const right = Number(document.getElementById("masterRight").value);
            const path = document.querySelector('input[name="masterPath"]:checked')?.value;

            return c === 4 && left === -4 && right === 4 && path === "b";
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

    // Update the slider readouts
    document.getElementById("aReadout").textContent = a;
    document.getElementById("bReadout").textContent = b;

    // Calculate c internally for the ellipse/foci.
    // DO NOT display the answer here.
    const c = Math.sqrt(a * a - b * b);

    // Keep the formula visible without revealing the numerical answer.
    document.getElementById("designerFormula").textContent =
        "Calculate the focal distance using:
                  c² = a² − b²";

    const ellipse = document.getElementById("designerEllipse");
    const f1 = document.getElementById("designerF1");
    const f2 = document.getElementById("designerF2");

    const scaleX = 17;
    const scaleY = 17;

    // Update ellipse dimensions
    ellipse.setAttribute("rx", a * scaleX);
    ellipse.setAttribute("ry", b * scaleY);

    // Update focal positions
    f1.setAttribute(
        "cx",
        250 - (c / a) * a * scaleX
    );

    f2.setAttribute(
        "cx",
        250 + (c / a) * a * scaleX
    );
}
/* ==========================================
   MISSION 6 - FOCAL ALIGNMENT
========================================== */

function updateAlignment() {
    const x = Number(document.getElementById("alignX").value);
    const y = Number(document.getElementById("alignY").value);

    document.getElementById("alignXReadout").textContent = x.toFixed(1);
    document.getElementById("alignYReadout").textContent = y.toFixed(1);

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
    (mission, index) => isUnlocked(index) && !completed.includes(index)
);

if (firstAvailable !== -1) {
    openMission(firstAvailable);
} else if (completed.length === missions.length) {
    openMission(missions.length - 1);
} else {
    openMission(0);
}
