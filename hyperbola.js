/* =====================================
   CONIC QUEST - HYPERBOLA PAGE
===================================== */


/* =====================================
   1. HYPERBOLA PARTS
===================================== */

const hyperbolaDescriptions = {

    centre: {
        title: "Centre",
        description:
            "The point where the two asymptotes intersect. It is also the midpoint between the two foci."
    },

    foci: {
        title: "Foci",
        description:
            "Two fixed points associated with the hyperbola. The absolute difference of the distances from any point on the curve to the two foci is constant."
    },

    transverse: {
        title: "Transverse Axis",
        description:
            "The axis passing through both vertices and the centre. Its length is 2a."
    },

    conjugate: {
        title: "Conjugate Axis",
        description:
            "The axis perpendicular to the transverse axis and passing through the centre. Its length is 2b."
    },

    vertices: {
        title: "Vertices",
        description:
            "The points where the two branches are closest to the centre."
    },

    asymptotes: {
        title: "Asymptotes",
        description:
            "Straight lines that the branches approach as they extend farther from the centre."
    }

};


const hyperbolaButtons =
    document.querySelectorAll(".hyperbola-part-button");


hyperbolaButtons.forEach(button => {

    button.addEventListener("click", () => {

        const part =
            button.dataset.hyperbolaPart;

        const information =
            hyperbolaDescriptions[part];

        if (!information) return;

        hyperbolaButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const description =
            document.getElementById(
                "hyperbola-part-description"
            );

        if (description) {

            description.innerHTML = `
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
    document.getElementById("hyperbola-canvas");

const inputA =
    document.getElementById("hyperbola-a");

const inputB =
    document.getElementById("hyperbola-b");

const orientation =
    document.getElementById("hyperbola-orientation");


/* =====================================
   3. CHECK GRAPH ELEMENTS
===================================== */

if (!canvas || !inputA || !inputB) {

    console.error(
        "Hyperbola graph: required elements were not found."
    );

} else {

    const ctx =
        canvas.getContext("2d");

    if (!ctx) {

        console.error(
            "Hyperbola graph: canvas context could not be created."
        );

    } else {


        /* =====================================
           4. UPDATE HYPERBOLA
        ===================================== */

        function updateHyperbola() {

            const a =
                Number(inputA.value);

            const b =
                Number(inputB.value);

            const direction =
                orientation
                    ? orientation.value
                    : "horizontal";


            /*
             * Hyperbola relationship:
             *
             * c² = a² + b²
             */

            const c =
                Math.sqrt(
                    a * a + b * b
                );

            const eccentricity =
                c / a;


            /* =================================
               UPDATE SLIDER VALUES
            ================================= */

            const aValue =
                document.getElementById(
                    "hyperbola-a-value"
                );

            const bValue =
                document.getElementById(
                    "hyperbola-b-value"
                );

            if (aValue) {
                aValue.textContent = a;
            }

            if (bValue) {
                bValue.textContent = b;
            }


            /* =================================
               UPDATE EQUATIONS
            ================================= */

            const horizontalEquation =
                `x²/${a * a} − y²/${b * b} = 1`;

            const verticalEquation =
                `y²/${a * a} − x²/${b * b} = 1`;


            const horizontalElement =
                document.getElementById(
                    "hyperbola-horizontal-equation"
                );

            const verticalElement =
                document.getElementById(
                    "hyperbola-vertical-equation"
                );

            const activeElement =
                document.getElementById(
                    "hyperbola-equation"
                );


            if (horizontalElement) {

                horizontalElement.textContent =
                    horizontalEquation;

            }

            if (verticalElement) {

                verticalElement.textContent =
                    verticalEquation;

            }

            if (activeElement) {

                activeElement.textContent =
                    direction === "vertical"
                        ? verticalEquation
                        : horizontalEquation;

            }


            /* =================================
               UPDATE c
            ================================= */

            const cElement =
                document.getElementById(
                    "hyperbola-c"
                );

            if (cElement) {

                cElement.textContent =
                    c.toFixed(2);

            }


            /* =================================
               UPDATE ECCENTRICITY
            ================================= */

            const eElement =
                document.getElementById(
                    "hyperbola-e"
                );

            if (eElement) {

                eElement.textContent =
                    eccentricity.toFixed(2);

            }


            /* =================================
               DRAW
            ================================= */

            drawHyperbola(
                a,
                b,
                c,
                direction
            );

        }


        /* =====================================
           5. DRAW HYPERBOLA
        ===================================== */

        function drawHyperbola(
            a,
            b,
            c,
            direction
        ) {

            const width =
                canvas.width;

            const height =
                canvas.height;

            const centerX =
                width / 2;

            const centerY =
                height / 2;


            /*
             * Dynamic scale.
             *
             * The graph always has enough room
             * for the vertices and foci.
             */

            const largest =
                Math.max(
                    a,
                    b,
                    c,
                    6
                );

            const scale =
                Math.min(
                    width,
                    height
                ) /
                (2 * (largest + 2));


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
               BACKGROUND
            ================================= */

            ctx.fillStyle =
                "#FCFCFA";

            ctx.fillRect(
                0,
                0,
                width,
                height
            );


            /* =================================
               GRID
            ================================= */

            drawGrid(
                centerX,
                centerY,
                scale,
                width,
                height
            );


            /* =================================
               AXES
            ================================= */

            ctx.strokeStyle =
                "#172C46";

            ctx.lineWidth = 2;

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
               ASYMPTOTES
            ================================= */

            drawAsymptotes(
                a,
                b,
                direction,
                centerX,
                centerY,
                width,
                height
            );


            /* =================================
               HYPERBOLA
            ================================= */

            ctx.strokeStyle =
                "#C97868";

            ctx.lineWidth = 4;

            ctx.lineJoin = "round";

            ctx.lineCap = "round";


            if (direction === "horizontal") {

                drawHorizontalHyperbola(
                    a,
                    b,
                    scale,
                    centerX,
                    centerY,
                    width,
                    height
                );

            } else {

                drawVerticalHyperbola(
                    a,
                    b,
                    scale,
                    centerX,
                    centerY,
                    width,
                    height
                );

            }


            /* =================================
               VERTICES
            ================================= */

            ctx.fillStyle =
                "#C97868";

            if (direction === "horizontal") {

                drawPoint(
                    centerX + a * scale,
                    centerY,
                    5
                );

                drawPoint(
                    centerX - a * scale,
                    centerY,
                    5
                );

            } else {

                drawPoint(
                    centerX,
                    centerY - a * scale,
                    5
                );

                drawPoint(
                    centerX,
                    centerY + a * scale,
                    5
                );

            }


            /* =================================
               FOCI
            ================================= */

            ctx.fillStyle =
                "#398C91";

            if (direction === "horizontal") {

                drawPoint(
                    centerX + c * scale,
                    centerY,
                    5
                );

                drawPoint(
                    centerX - c * scale,
                    centerY,
                    5
                );

                drawText(
                    "F₂",
                    centerX + c * scale,
                    centerY - 12
                );

                drawText(
                    "F₁",
                    centerX - c * scale,
                    centerY - 12
                );

            } else {

                drawPoint(
                    centerX,
                    centerY - c * scale,
                    5
                );

                drawPoint(
                    centerX,
                    centerY + c * scale,
                    5
                );

                drawText(
                    "F₁",
                    centerX,
                    centerY - c * scale - 12
                );

                drawText(
                    "F₂",
                    centerX,
                    centerY + c * scale - 12
                );

            }


            /* =================================
               CENTRE
            ================================= */

            ctx.fillStyle =
                "#172C46";

            drawPoint(
                centerX,
                centerY,
                4
            );

        }


        /* =====================================
           6. GRID
        ===================================== */

        function drawGrid(
            centerX,
            centerY,
            scale,
            width,
            height
        ) {

            ctx.strokeStyle =
                "#D9E1E4";

            ctx.lineWidth = 1;

            /*
             * Vertical grid lines
             */

            for (
                let x = centerX;
                x <= width;
                x += scale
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


                if (x !== centerX) {

                    const oppositeX =
                        2 * centerX - x;

                    if (oppositeX >= 0) {

                        ctx.beginPath();

                        ctx.moveTo(
                            oppositeX,
                            0
                        );

                        ctx.lineTo(
                            oppositeX,
                            height
                        );

                        ctx.stroke();

                    }

                }

            }


            /*
             * Horizontal grid lines
             */

            for (
                let y = centerY;
                y <= height;
                y += scale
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


                if (y !== centerY) {

                    const oppositeY =
                        2 * centerY - y;

                    if (oppositeY >= 0) {

                        ctx.beginPath();

                        ctx.moveTo(
                            0,
                            oppositeY
                        );

                        ctx.lineTo(
                            width,
                            oppositeY
                        );

                        ctx.stroke();

                    }

                }

            }

        }


        /* =====================================
           7. ASYMPTOTES
        ===================================== */

        function drawAsymptotes(
            a,
            b,
            direction,
            centerX,
            centerY,
            width,
            height
        ) {

            ctx.strokeStyle =
                "#E5A64B";

            ctx.lineWidth = 2;

            ctx.setLineDash([
                7,
                6
            ]);


            let slope;


            /*
             * Horizontal:
             *
             * x²/a² − y²/b² = 1
             *
             * y = ±(b/a)x
             */

            if (direction === "horizontal") {

                slope =
                    b / a;

            }

            /*
             * Vertical:
             *
             * y²/a² − x²/b² = 1
             *
             * y = ±(a/b)x
             */

            else {

                slope =
                    a / b;

            }


            /* Positive slope */

            ctx.beginPath();

            ctx.moveTo(
                0,
                centerY + centerX * slope
            );

            ctx.lineTo(
                width,
                centerY -
                (width - centerX) * slope
            );

            ctx.stroke();


            /* Negative slope */

            ctx.beginPath();

            ctx.moveTo(
                0,
                centerY - centerX * slope
            );

            ctx.lineTo(
                width,
                centerY +
                (width - centerX) * slope
            );

            ctx.stroke();


            ctx.setLineDash([]);

        }


        /* =====================================
           8. HORIZONTAL HYPERBOLA
        ===================================== */

        function drawHorizontalHyperbola(
            a,
            b,
            scale,
            centerX,
            centerY,
            width,
            height
        ) {

            /*
             * x²/a² − y²/b² = 1
             *
             * x = ±a√(1 + y²/b²)
             */

            const maxY =
                Math.max(
                    height / scale,
                    width / scale
                );


            for (
                const sign of [-1, 1]
            ) {

                ctx.beginPath();

                let started =
                    false;


                /*
                 * Larger step size than the old
                 * version makes drawing much faster.
                 */

                const step =
                    0.02;


                for (
                    let y = -maxY;
                    y <= maxY;
                    y += step
                ) {

                    const x =
                        sign *
                        a *
                        Math.sqrt(
                            1 +
                            (y * y) /
                            (b * b)
                        );


                    const pixelX =
                        centerX +
                        x * scale;

                    const pixelY =
                        centerY -
                        y * scale;


                    /*
                     * Stop drawing once this branch
                     * is outside the canvas.
                     */

                    if (
                        pixelX < -5 ||
                        pixelX > width + 5 ||
                        pixelY < -5 ||
                        pixelY > height + 5
                    ) {

                        continue;

                    }


                    if (!started) {

                        ctx.moveTo(
                            pixelX,
                            pixelY
                        );

                        started = true;

                    } else {

                        ctx.lineTo(
                            pixelX,
                            pixelY
                        );

                    }

                }

                ctx.stroke();

            }

        }


        /* =====================================
           9. VERTICAL HYPERBOLA
        ===================================== */

        function drawVerticalHyperbola(
            a,
            b,
            scale,
            centerX,
            centerY,
            width,
            height
        ) {

            /*
             * y²/a² − x²/b² = 1
             *
             * y = ±a√(1 + x²/b²)
             */

            const maxX =
                Math.max(
                    width / scale,
                    height / scale
                );


            for (
                const sign of [-1, 1]
            ) {

                ctx.beginPath();

                let started =
                    false;


                const step =
                    0.02;


                for (
                    let x = -maxX;
                    x <= maxX;
                    x += step
                ) {

                    const y =
                        sign *
                        a *
                        Math.sqrt(
                            1 +
                            (x * x) /
                            (b * b)
                        );


                    const pixelX =
                        centerX +
                        x * scale;

                    const pixelY =
                        centerY -
                        y * scale;


                    if (
                        pixelX < -5 ||
                        pixelX > width + 5 ||
                        pixelY < -5 ||
                        pixelY > height + 5
                    ) {

                        continue;

                    }


                    if (!started) {

                        ctx.moveTo(
                            pixelX,
                            pixelY
                        );

                        started = true;

                    } else {

                        ctx.lineTo(
                            pixelX,
                            pixelY
                        );

                    }

                }

                ctx.stroke();

            }

        }


        /* =====================================
           10. DRAW POINT
        ===================================== */

        function drawPoint(
            x,
            y,
            radius
        ) {

            ctx.beginPath();

            ctx.arc(
                x,
                y,
                radius,
                0,
                Math.PI * 2
            );

            ctx.fill();

        }


        /* =====================================
           11. DRAW TEXT
        ===================================== */

        function drawText(
            text,
            x,
            y
        ) {

            ctx.fillStyle =
                "#172C46";

            ctx.font =
                "14px Arial";

            ctx.textAlign =
                "center";

            ctx.fillText(
                text,
                x,
                y
            );

            ctx.textAlign =
                "start";

        }


        /* =====================================
           12. EVENT LISTENERS
        ===================================== */

        inputA.addEventListener(
            "input",
            updateHyperbola
        );

        inputB.addEventListener(
            "input",
            updateHyperbola
        );


        if (orientation) {

            orientation.addEventListener(
                "change",
                updateHyperbola
            );

        }


        /* =====================================
           13. INITIALISE
        ===================================== */

        updateHyperbola();

    }

}
