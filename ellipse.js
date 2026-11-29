
/* =====================================
   CONIC QUEST - ELLIPSE PAGE
===================================== */


/* 1. ELLIPSE PARTS */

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
            "The endpoints of the major axis. For a horizontal ellipse centred at the origin, they are (−a, 0) and (a, 0)."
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


/* 2. INTERACTIVE ELLIPSE EXPLORER */

const canvas = document.getElementById("ellipse-canvas");
const ctx = canvas.getContext("2d");

const inputA = document.getElementById("ellipse-a");
const inputB = document.getElementById("ellipse-b");


function updateEllipse() {

    const a = Number(inputA.value);

    // The minor axis cannot exceed the major axis.
    inputB.max = a;

    if (Number(inputB.value) > a) {
        inputB.value = a;
    }

    const b = Number(inputB.value);

    const c = Math.sqrt(a * a - b * b);
    const eccentricity = c / a;

    document.getElementById("ellipse-a-value").textContent = a;
    document.getElementById("ellipse-b-value").textContent = b;

    document.getElementById(
        "ellipse-equation"
    ).textContent =
        `x²/${a * a} + y²/${b * b} = 1`;

    document.getElementById(
        "ellipse-c"
    ).textContent = c.toFixed(2);

    document.getElementById(
        "ellipse-e"
    ).textContent = eccentricity.toFixed(2);

    drawEllipse(a, b, c);

}


/* 3. DRAW THE ELLIPSE */

function drawEllipse(a, b, c) {

    const width = canvas.width;
    const height = canvas.height;

    const centerX = width / 2;
    const centerY = height / 2;

    const scale = 18;

    ctx.clearRect(0, 0, width, height);

    // Draw grid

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

    // Draw coordinate axes

    ctx.strokeStyle = "#172C46";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Draw ellipse

    ctx.beginPath();

    ctx.ellipse(
        centerX,
        centerY,
        a * scale,
        b * scale,
        0,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "#398C91";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw foci

    const focusDistance = c * scale;

    [centerX - focusDistance, centerX + focusDistance]
        .forEach((focusX, index) => {

            ctx.beginPath();

            ctx.arc(
                focusX,
                centerY,
                5,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#C97868";
            ctx.fill();

            ctx.fillStyle = "#172C46";
            ctx.font = "14px Arial";

            ctx.fillText(
                index === 0 ? "F1" : "F2",
                focusX - 10,
                centerY - 12
            );

        });

    // Draw centre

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

}


/* 4. LISTEN FOR SLIDER CHANGES */

inputA.addEventListener("input", updateEllipse);
inputB.addEventListener("input", updateEllipse);


/* 5. INITIALISE */

updateEllipse();
