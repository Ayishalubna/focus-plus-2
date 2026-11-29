
/* =====================================
   CONIC QUEST - CIRCLE PAGE
===================================== */


/* 1. CIRCLE PARTS EXPLORER */

const circleDescriptions = {

    centre: {
        title: "Centre",
        description:
            "The fixed point inside a circle from which every point on the circumference is equally distant."
    },

    radius: {
        title: "Radius",
        description:
            "A line segment joining the centre to any point on the circumference. All radii have equal length."
    },

    diameter: {
        title: "Diameter",
        description:
            "A chord that passes through the centre. Its length is twice the radius."
    },

    chord: {
        title: "Chord",
        description:
            "A line segment joining any two points on the circumference."
    },

    circumference: {
        title: "Circumference",
        description:
            "The complete boundary or perimeter of a circle."
    }

};


const partButtons = document.querySelectorAll(
    ".circle-part-button"
);

partButtons.forEach(button => {

    button.addEventListener("click", () => {

        const part = button.dataset.circlePart;
        const information = circleDescriptions[part];

        if (!information) return;

        partButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(
            "circle-part-description"
        ).innerHTML = `
            <h3>${information.title}</h3>
            <p>${information.description}</p>
        `;

    });

});


/* 2. CIRCLE EQUATION EXPLORER */

const canvas = document.getElementById("circle-canvas");
const ctx = canvas.getContext("2d");

const inputH = document.getElementById("circle-h");
const inputK = document.getElementById("circle-k");
const inputR = document.getElementById("circle-r");


function formatCoordinate(value) {

    if (value === 0) return "";

    return value > 0
        ? `− ${value}`
        : `+ ${Math.abs(value)}`;

}


function updateCircle() {

    const h = Number(inputH.value);
    const k = Number(inputK.value);
    const r = Number(inputR.value);

    document.getElementById("circle-h-value").textContent = h;
    document.getElementById("circle-k-value").textContent = k;
    document.getElementById("circle-r-value").textContent = r;

    let xPart = h === 0 ? "x²" : `(x ${formatCoordinate(h)})²`;
    let yPart = k === 0 ? "y²" : `(y ${formatCoordinate(k)})²`;

    document.getElementById(
        "circle-live-equation"
    ).textContent = `${xPart} + ${yPart} = ${r * r}`;

    drawCircle(h, k, r);

}


function drawCircle(h, k, r) {

    const width = canvas.width;
    const height = canvas.height;

    const centerX = width / 2;
    const centerY = height / 2;

    const scale = 22;

    ctx.clearRect(0, 0, width, height);

    /* GRID */

    ctx.strokeStyle = "#D9E1E4";
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += scale) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();

    }

    for (let y = 0; y <= height; y += scale) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();

    }

    /* AXES */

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

    /* CIRCLE */

    const pixelX = centerX + h * scale;
    const pixelY = centerY - k * scale;
    const pixelRadius = r * scale;

    ctx.beginPath();

    ctx.arc(
        pixelX,
        pixelY,
        pixelRadius,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "#398C91";
    ctx.lineWidth = 4;
    ctx.stroke();

    /* CENTRE POINT */

    ctx.beginPath();

    ctx.arc(
        pixelX,
        pixelY,
        5,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#C97868";
    ctx.fill();

    /* CENTRE LABEL */

    ctx.fillStyle = "#172C46";
    ctx.font = "14px Arial";

    ctx.fillText(
        `(${h}, ${k})`,
        pixelX + 10,
        pixelY - 10
    );

}


/* 3. INPUT EVENTS */

[inputH, inputK, inputR].forEach(input => {

    input.addEventListener("input", updateCircle);

});


/* 4. INITIAL DISPLAY */

updateCircle();
