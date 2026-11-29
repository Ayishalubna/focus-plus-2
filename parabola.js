// PARABOLA PART DESCRIPTIONS

const parabolaDescriptions = {
    vertex: {
        title: "Vertex",
        text: "The vertex is the turning point of the parabola. It lies halfway between the focus and the directrix along the axis of symmetry."
    },
    focus: {
        title: "Focus",
        text: "The focus is a fixed point inside the parabola. Every point on the curve is equally distant from the focus and the directrix."
    },
    directrix: {
        title: "Directrix",
        text: "The directrix is a fixed straight line outside the parabola. The distance from a point on the curve to this line equals its distance to the focus."
    },
    axis: {
        title: "Axis of symmetry",
        text: "The axis of symmetry passes through the vertex and focus. It divides the parabola into two identical halves."
    },
    latus: {
        title: "Latus rectum",
        text: "The latus rectum is a line segment that passes through the focus and is perpendicular to the axis of symmetry. Its length is 4a."
    },
    eccentricity: {
        title: "Eccentricity",
        text: "Eccentricity describes the shape of a conic. The eccentricity of a parabola is always exactly 1."
    }
};


// PART BUTTONS

const partButtons = document.querySelectorAll(".parabola-part-button");
const partDescription = document.getElementById("parabola-part-description");

partButtons.forEach(button => {
    button.addEventListener("click", () => {
        const part = button.dataset.parabolaPart;
        const info = parabolaDescriptions[part];

        partButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        partDescription.innerHTML = `
            <h3>${info.title}</h3>
            <p>${info.text}</p>
        `;
    });
});


// INTERACTIVE PARABOLA EXPLORER

const aSlider = document.getElementById("parabola-a");
const aValue = document.getElementById("parabola-a-value");
const directionSelect = document.getElementById("parabola-direction");

const focusOutput = document.getElementById("parabola-focus");
const directrixOutput = document.getElementById("parabola-directrix");
const latusOutput = document.getElementById("parabola-latus");
const equationOutput = document.getElementById("parabola-equation");

const canvas = document.getElementById("parabola-canvas");
const ctx = canvas.getContext("2d");

function updateParabola() {
    const a = Number(aSlider.value);
    const direction = directionSelect.value;

    aValue.textContent = a;
    latusOutput.textContent = 4 * a;

    if (direction === "right") {
        focusOutput.textContent = `(${a}, 0)`;
        directrixOutput.textContent = `x = −${a}`;
        equationOutput.textContent = `y² = ${4 * a}x`;
    } else if (direction === "left") {
        focusOutput.textContent = `(-${a}, 0)`;
        directrixOutput.textContent = `x = ${a}`;
        equationOutput.textContent = `y² = −${4 * a}x`;
    } else if (direction === "up") {
        focusOutput.textContent = `(0, ${a})`;
        directrixOutput.textContent = `y = −${a}`;
        equationOutput.textContent = `x² = ${4 * a}y`;
    } else {
        focusOutput.textContent = `(0, −${a})`;
        directrixOutput.textContent = `y = ${a}`;
        equationOutput.textContent = `x² = −${4 * a}y`;
    }

    drawParabola(a, direction);
}


// DRAW THE GRAPH

function drawParabola(a, direction) {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 18;

    ctx.clearRect(0, 0, width, height);

    // Grid
    ctx.strokeStyle = "#dce8e8";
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

    // Axes
    ctx.strokeStyle = "#172c46";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = "#172c46";
    ctx.font = "14px Arial";
    ctx.fillText("x", width - 18, centerY - 10);
    ctx.fillText("y", centerX + 10, 18);
    ctx.fillText("0", centerX + 7, centerY + 17);

    // Parabola curve
    ctx.beginPath();
    ctx.strokeStyle = "#398c91";
    ctx.lineWidth = 4;

    let started = false;

    for (let t = -11; t <= 11; t += 0.04) {
        let x;
        let y;

        if (direction === "right") {
            x = (t * t) / (4 * a);
            y = t;
        } else if (direction === "left") {
            x = -(t * t) / (4 * a);
            y = t;
        } else if (direction === "up") {
            x = t;
            y = (t * t) / (4 * a);
        } else {
            x = t;
            y = -(t * t) / (4 * a);
        }

        const px = centerX + x * scale;
        const py = centerY - y * scale;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
            if (!started) {
                ctx.moveTo(px, py);
                started = true;
            } else {
                ctx.lineTo(px, py);
            }
        } else {
            started = false;
        }
    }

    ctx.stroke();

    // Directrix
    ctx.save();
    ctx.strokeStyle = "#e5a64b";
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);

    if (direction === "right") {
        const x = centerX - a * scale;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    } else if (direction === "left") {
        const x = centerX + a * scale;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    } else if (direction === "up") {
        const y = centerY + a * scale;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    } else {
        const y = centerY - a * scale;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    ctx.restore();

    // Focus coordinates
    let focusX = centerX;
    let focusY = centerY;

    if (direction === "right") focusX += a * scale;
    if (direction === "left") focusX -= a * scale;
    if (direction === "up") focusY -= a * scale;
    if (direction === "down") focusY += a * scale;

    // Draw focus
    ctx.beginPath();
    ctx.arc(focusX, focusY, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#c97868";
    ctx.fill();

    // Draw vertex
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#172c46";
    ctx.fill();

    // Labels
    ctx.font = "13px Arial";
    ctx.fillStyle = "#c97868";
    ctx.fillText("Focus", focusX + 9, focusY - 9);

    ctx.fillStyle = "#172c46";
    ctx.fillText("Vertex", centerX + 9, centerY + 18);
}


// LISTEN FOR CHANGES

aSlider.addEventListener("input", updateParabola);
directionSelect.addEventListener("change", updateParabola);


// INITIAL GRAPH

updateParabola();
