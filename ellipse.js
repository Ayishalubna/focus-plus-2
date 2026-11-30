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

        const descriptionBox =
            document.getElementById("ellipse-part-description");

        if (descriptionBox) {

            descriptionBox.innerHTML = `
                <h3>${information.title}</h3>
                <p>${information.description}</p>
            `;

        }

    });

});


/* =====================================
   2. GET GRAPH ELEMENTS
===================================== */

const canvas =
    document.getElementById("ellipse-canvas");

const inputA =
    document.getElementById("ellipse-a");

const inputB =
    document.getElementById("ellipse-b");

const orientationInput =
    document.getElementById("ellipse-orientation");


/*
 * If the canvas or sliders do not exist,
 * stop safely instead of breaking the page.
 */

if (canvas && inputA && inputB) {

    const ctx = canvas.getContext("2d");


    /* =====================================
       3. UPDATE ELLIPSE
    ===================================== */

    function updateEllipse() {

        const a = Number(inputA.value);

        /*
         * a is always the semi-major axis.
         * Therefore b cannot be greater than a.
         */

        inputB.max = a;

        if (Number(inputB.value) > a) {
            inputB.value = a;
        }

        const b = Number(inputB.value);

        /*
         * c² = a² - b²
         */

        const c = Math.sqrt(
            Math.max(0, (a * a) - (b * b))
        );

        /*
         * e = c/a
         */

        const eccentricity = c / a;


        /* =================================
           GET ORIENTATION
        ================================= */

        let orientation = "horizontal";

        if (orientationInput) {
            orientation = orientationInput.value;
        }


        /* =================================
           UPDATE SLIDER VALUES
        ================================= */

        const aValue =
            document.getElementById("ellipse-a-value");

        const bValue =
            document.getElementById("ellipse-b-value");

        if (aValue) {
            aValue.textContent = a;
        }

        if (bValue) {
            bValue.textContent = b;
        }


        /* =================================
           CREATE EQUATIONS
        ================================= */

        const horizontalEquation =
            `x²/${a * a} + y²/${b * b} = 1`;

        const verticalEquation =
            `x²/${b * b} + y²/${a * a} = 1`;


        /* =================================
           UPDATE MAIN EQUATION
        ================================= */

        const equation =
            document.getElementById("ellipse-equation");

        if (equation) {

            equation.textContent =
                orientation === "vertical"
                    ? verticalEquation
                    : horizontalEquation;

        }


        /* =================================
           UPDATE BOTH EQUATION BOXES
        ================================= */

        const horizontalEquationElement =
            document.getElementById(
                "ellipse-horizontal-equation"
            );

        const verticalEquationElement =
            document.getElementById(
                "ellipse-vertical-equation"
            );


        if (horizontalEquationElement) {

            horizontalEquationElement.textContent =
                horizontalEquation;

        }


        if (verticalEquationElement) {

            verticalEquationElement.textContent =
                verticalEquation;

        }


        /* =================================
           UPDATE C
        ================================= */

        const cElement =
            document.getElementById("ellipse-c");

        if (cElement) {

            cElement.textContent =
                c.toFixed(2);

        }


        /* =================================
           UPDATE ECCENTRICITY
        ================================= */

        const eElement =
            document.getElementById("ellipse-e");

        if (eElement) {

            eElement.textContent =
                eccentricity.toFixed(2);

        }


        /* =================================
           DRAW GRAPH
        ================================= */

        drawEllipse(
            a,
            b,
            c,
            orientation
        );

    }


    /* =====================================
       4. DRAW ELLIPSE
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


        /*
         * Scale the mathematical coordinates
         * onto the canvas.
         */

        const scale = 18;


        /* =================================
           CLEAR CANVAS
        ================================= */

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

        for (
            let x = 0;
            x <= width;
            x += 36
        ) {

            ctx.beginPath();

            ctx.moveTo(
                x,
                0
            );

            ctx.lineTo(
                x,
                height
            );

            ctx.stroke();

        }


        for (
            let y = 0;
            y <= height;
            y += 36
        ) {

            ctx.beginPath();

            ctx.moveTo(
                0,
                y
            );

            ctx.lineTo(
                width,
                y
            );

            ctx.stroke();

        }


        /* =================================
           COORDINATE AXES
        ================================= */

        ctx.strokeStyle = "#172C46";
        ctx.lineWidth = 2;


        /* x-axis */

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


        /* y-axis */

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
           ELLIPSE DIMENSIONS
        ================================= */

        let radiusX;
        let radiusY;


        if (orientation === "vertical") {

            /*
             * Vertical:
             *
             * x²/b² + y²/a² = 1
             */

            radiusX = b * scale;
            radiusY = a * scale;

        } else {

            /*
             * Horizontal:
             *
             * x²/a² + y²/b² = 1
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
             * foci lie on the y-axis.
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
             * foci lie on the x-axis.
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


        /* Centre label */

        ctx.fillStyle = "#172C46";
        ctx.font = "13px Arial";

        ctx.fillText(
            "O",
            centerX + 8,
            centerY + 16
        );

    }


    /* =====================================
       5. DRAW FOCUS
    ===================================== */

    function drawFocus(
        x,
        y,
        label
    ) {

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


        ctx.fillStyle = "#172C46";
        ctx.font = "14px Arial";

        ctx.fillText(
            label,
            x + 8,
            y - 10
        );

    }


    /* =====================================
       6. SLIDER EVENTS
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
       7. ORIENTATION EVENT
    ===================================== */

    if (orientationInput) {

        orientationInput.addEventListener(
            "change",
            updateEllipse
        );

    }


    /* =====================================
       8. INITIALISE GRAPH
    ===================================== */

    updateEllipse();

}
