/* =====================================
   CONIC QUEST - ELLIPSE PAGE
===================================== */


/* =====================================
   1. ELLIPSE PARTS
===================================== */

const ellipseDescriptions = {

    centre: {
        title: "Centre",
        description:
            "The midpoint of an ellipse, located halfway between its two foci."
    },

    foci: {
        title: "Foci",
        description:
            "Two fixed points inside an ellipse. For every point P on the ellipse, PF₁ + PF₂ = 2a."
    },

    major: {
        title: "Major Axis",
        description:
            "The longest diameter of an ellipse. Its length is 2a."
    },

    minor: {
        title: "Minor Axis",
        description:
            "The shortest diameter of an ellipse. Its length is 2b."
    },

    vertices: {
        title: "Vertices",
        description:
            "The endpoints of the major axis. For a horizontal ellipse centred at the origin, they are (−a, 0) and (a, 0). For a vertical ellipse, they are (0, −a) and (0, a)."
    },

    eccentricity: {
        title: "Eccentricity",
        description:
            "A measure of how elongated an ellipse is. It is calculated using e = c/a, where 0 ≤ e < 1."
    }

};


const ellipseButtons = document.querySelectorAll(
    ".ellipse-part-button"
);


ellipseButtons.forEach(button => {

    button.addEventListener("click", () => {

        const part = button.dataset.ellipsePart;
        const information = ellipseDescriptions[part];

        if (!information) return;

        ellipseButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(
            "ellipse-part-description"
        ).innerHTML = `
            <h3>${information.title}</h3>
            <p>${information.description}</p>
        `;

    });

});


/* =====================================
   2. INTERACTIVE ELLIPSE EXPLORER
===================================== */

const canvas = document.getElementById("ellipse-canvas");
const ctx = canvas.getContext("2d");

const inputA = document.getElementById("ellipse-a");
const inputB = document.getElementById("ellipse-b");

const orientationInput =
    document.getElementById("ellipse-orientation");

const horizontalEquation =
    document.getElementById("ellipse-horizontal-equation");

const verticalEquation =
    document.getElementById("ellipse-vertical-equation");


/* =====================================
   3. UPDATE ELLIPSE
===================================== */

function updateEllipse() {

    const a = Number(inputA.value);

    /*
     * a = semi-major axis
     * b = semi-minor axis
     *
     * Therefore b can never be larger than a.
     */

    inputB.max = a;

    if (Number(inputB.value) > a) {
        inputB.value = a;
    }

    const b = Number(inputB.value);

    const aSquared = a * a;
    const bSquared = b * b;

    const c = Math.sqrt(
        Math.max(0, aSquared - bSquared)
    );

    const eccentricity = c / a;

    const orientation =
        orientationInput
            ? orientationInput.value
            : "horizontal";


    /* -----------------------------
       UPDATE VALUE LABELS
    ----------------------------- */

    document.getElementById(
        "ellipse-a-value"
    ).textContent = a;

    document.getElementById(
        "ellipse-b-value"
    ).textContent = b;


    /* -----------------------------
       UPDATE BOTH EQUATIONS
    ----------------------------- */

    if (horizontalEquation) {

        horizontalEquation.textContent =
            `x²/${aSquared} + y²/${bSquared} = 1`;

    }

    if (verticalEquation) {

        verticalEquation.textContent =
            `x²/${bSquared} + y²/${aSquared} = 1`;

    }


    /*
     * Keep the original equation element
     * working as well.
     *
     * It now shows whichever orientation
     * is currently selected.
     */

    const activeEquation =
        orientation === "vertical"
            ? `x²/${bSquared} + y²/${aSquared} = 1`
            : `x²/${aSquared} + y²/${bSquared} = 1`;

    document.getElementById(
        "ellipse-equation"
    ).textContent = activeEquation;


    /* -----------------------------
       UPDATE FOCAL INFORMATION
    ----------------------------- */

    document.getElementById(
        "ellipse-c"
    ).textContent = c.toFixed(2);

    document.getElementById(
        "ellipse-e"
    ).textContent = eccentricity.toFixed(2);


    /* -----------------------------
       DRAW GRAPH
    ----------------------------- */

    drawEllipse(
        a,
        b,
        c,
        orientation
    );

}


/* =====================================
   4. DRAW THE ELLIPSE
===================================== */

function drawEllipse(
    a,
    b,
    c,
    orientation
) {

    const width = canvas.width;
    const height = canvas.height;

    const centerX = width / 2;
    const centerY = height / 2;

    const scale = 18;

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    /* =================================
       GRID
    ================================= */

    ctx.strokeStyle = "#D9E1E4";
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += 36) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();

    }

    for (let y = 0; y <= height; y += 36) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();

    }


    /* =================================
       COORDINATE AXES
    ================================= */

    ctx.strokeStyle = "#172C46";
    ctx.lineWidth = 2;

    // x-axis

    ctx.beginPath();

    ctx.moveTo(
        0,
        centerY
    );

    ctx.lineTo(
        width,
        centerY
    );

    ctx.stroke();


    // y-axis

    ctx.beginPath();

    ctx.moveTo(
        centerX,
        0
    );

    ctx.lineTo(
        centerX,
        height
    );

    ctx.stroke();


    /* =================================
       DETERMINE ELLIPSE DIMENSIONS
    ================================= */

    let radiusX;
    let radiusY;

    if (orientation === "vertical") {

        /*
         * Vertical ellipse:
         *
         * x²/b² + y²/a² = 1
         *
         * Horizontal radius = b
         * Vertical radius   = a
         */

        radiusX = b * scale;
        radiusY = a * scale;

    } else {

        /*
         * Horizontal ellipse:
         *
         * x²/a² + y²/b² = 1
         *
         * Horizontal radius = a
         * Vertical radius   = b
         */

        radiusX = a * scale;
        radiusY = b * scale;

    }


    /* =================================
       DRAW ELLIPSE
    ================================= */

    ctx.beginPath();

    ctx.ellipse(
        centerX,
        centerY,
        radiusX,
        radiusY,
        0,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "#398C91";
    ctx.lineWidth = 4;

    ctx.stroke();


    /* =================================
       DRAW FOCI
    ================================= */

    const focusDistance =
        c * scale;


    if (orientation === "vertical") {

        /*
         * Vertical ellipse:
         * Foci are on the y-axis.
         */

        drawFocus(
            centerX,
            centerY - focusDistance,
            "F₁"
        );

        drawFocus(
            centerX,
            centerY + focusDistance,
            "F₂"
        );

    } else {

        /*
         * Horizontal ellipse:
         * Foci are on the x-axis.
         */

        drawFocus(
            centerX - focusDistance,
            centerY,
            "F₁"
        );

        drawFocus(
            centerX + focusDistance,
            centerY,
            "F₂"
        );

    }


    /* =================================
       DRAW CENTRE
    ================================= */

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        4,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#172C46";
    ctx.fill();


    /*
     * Label the centre.
     */

    ctx.fillStyle = "#172C46";
    ctx.font = "13px Arial";

    ctx.fillText(
        "O",
        centerX + 8,
        centerY + 16
    );

}


/* =====================================
   5. DRAW A FOCUS
===================================== */

function drawFocus(
    x,
    y,
    label
) {

    /* Focus point */

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        5,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#C97868";
    ctx.fill();


    /* Focus label */

    ctx.fillStyle = "#172C46";
    ctx.font = "14px Arial";

    ctx.fillText(
        label,
        x + 8,
        y - 10
    );

}


/* =====================================
   6. LISTEN FOR SLIDER CHANGES
===================================== */

inputA.addEventListener(
    "input",
    updateEllipse
);

inputB.addEventListener(
    "input",
    updateEllipse
);


/* =====================================
   7. LISTEN FOR ORIENTATION CHANGES
===================================== */

if (orientationInput) {

    orientationInput.addEventListener(
        "change",
        updateEllipse
    );

}


/* =====================================
   8. INITIALISE
===================================== */

updateEllipse();
