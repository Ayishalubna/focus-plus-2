const $ = i => document.getElementById(i),
    cv = $('cv'),
    g = cv.getContext('2d'),
    W = 760,
    H = 420,
    S = 34,
    OX = W / 2,
    OY = H / 2,
    X = x => OX + x * S,
    Y = y => OY - y * S,
    pick = a => a[Math.random() * a.length | 0],
    rnd = (a, b) => a + Math.random() * (b - a),
    f2 = n => (+n).toFixed(2),
    CW = '#e4572e',
    INK = '#12303a',
    STN = '#c99a3b';


/* =========================================================
   PROGRESSION SYSTEM
========================================================= */

const XP_REWARDS = [100, 250, 450, 700, 1000];
const TOTAL_XP = XP_REWARDS.reduce((sum, xp) => sum + xp, 0);
const PROGRESS_KEY = 'conicQuestArenaProgress';

let lv = 0,
    st = {},
    T = 0,
    run = 0;


/* ---------------------------------------------------------
   LOAD / SAVE PROGRESS
--------------------------------------------------------- */

function defaultProgress() {
    return {
        completed: 0,
        xp: 0
    };
}


function loadProgress() {
    try {
        const saved = localStorage.getItem(PROGRESS_KEY);

        if (!saved) {
            return defaultProgress();
        }

        const p = JSON.parse(saved);

        return {
            completed: Math.max(
                0,
                Math.min(5, Number(p.completed) || 0)
            ),

            xp: Math.max(
                0,
                Math.min(TOTAL_XP, Number(p.xp) || 0)
            )
        };

    } catch (e) {
        return defaultProgress();
    }
}


let progress = loadProgress();


function saveProgress() {
    try {
        localStorage.setItem(
            PROGRESS_KEY,
            JSON.stringify(progress)
        );
    } catch (e) {
        /* localStorage may be unavailable */
    }
}


/* ---------------------------------------------------------
   UPDATE PROGRESS PANEL
--------------------------------------------------------- */

function updateProgressUI() {

    const level = Math.min(
        progress.completed + 1,
        5
    );

    const completed = progress.completed;
    const xp = progress.xp;

    const levelEl = $('player-level');
    const xpEl = $('player-xp');
    const totalEl = $('xp-total');
    const completedEl = $('missions-completed');
    const rewardEl = $('next-reward');
    const fillEl = $('xp-fill');

    if (levelEl) {
        levelEl.textContent =
            completed >= 5
                ? 'Level 5 Complete'
                : `Level ${level}`;
    }

    if (xpEl) {
        xpEl.textContent = `${xp} XP`;
    }

    if (totalEl) {
        totalEl.textContent = xp;
    }

    if (completedEl) {
        completedEl.textContent = `${completed} / 5`;
    }

    if (rewardEl) {

        if (completed >= 5) {
            rewardEl.textContent = 'Complete';
        } else {
            rewardEl.textContent =
                `${XP_REWARDS[completed]} XP`;
        }
    }

    if (fillEl) {
        fillEl.style.width =
            `${Math.min(100, (xp / TOTAL_XP) * 100)}%`;
    }
}


/* ---------------------------------------------------------
   RESET PROGRESS
--------------------------------------------------------- */

const resetButton = $('reset-progress');

if (resetButton) {

    resetButton.onclick = () => {

        const confirmed = confirm(
            'Reset all Challenge Arena progress?\n\n' +
            'This will return you to Level 1 with 0 XP.'
        );

        if (!confirmed) return;

        progress = defaultProgress();

        try {
            localStorage.removeItem(PROGRESS_KEY);

            /*
             * Remove the old unlock-system key too.
             * The new progression system no longer uses it.
             */
            localStorage.removeItem('cq');

        } catch (e) {}

        saveProgress();

        lv = 0;
        st = {};

        updateProgressUI();

        start(0);
    };
}


/* ---------------------------------------------------------
   HELPER FUNCTIONS
--------------------------------------------------------- */

const brief = s => $('brief').textContent = s,

    ctl = h => {
        $('ctl').onclick = null;
        $('ctl').innerHTML = h;
    },

    fb = (m, bad) => {
        $('fb').textContent = m;
        $('fb').className = bad ? 'bad' : '';
    },

    later = (f, ms) => {
        const r = run;

        setTimeout(() => {
            if (r === run) f();
        }, ms);
    };


/* =========================================================
   GEOMETRY
========================================================= */


/*
 * Ray from (sx,sy) inside the ellipse at angle th:
 * returns hit point and reflected direction.
 */
function bounce(a, b, sx, sy, th) {

    const dx = Math.cos(th),
        dy = Math.sin(th),

        A =
            dx * dx / a / a +
            dy * dy / b / b,

        B =
            2 * (
                sx * dx / a / a +
                sy * dy / b / b
            ),

        C =
            sx * sx / a / a +
            sy * sy / b / b -
            1,

        D = B * B - 4 * A * C;

    if (C >= 0 || D < 0) return null;

    const s =
        (-B + Math.sqrt(D)) /
        (2 * A);

    const px = sx + s * dx,
        py = sy + s * dy,

        nx = px / a / a,
        ny = py / b / b,

        k =
            2 * (
                dx * nx +
                dy * ny
            ) /
            (
                nx * nx +
                ny * ny
            );

    return {
        px,
        py,
        rx: dx - k * nx,
        ry: dy - k * ny
    };
}


/*
 * Fire 28 waves from a source.
 * Count those passing within 0.4 of the stone at (stx,0).
 */
function shoot(a, b, sx, sy, stx, dr) {

    let h = 0;

    for (let i = 0; i < 28; i++) {

        const r =
            bounce(
                a,
                b,
                sx,
                sy,
                i / 28 * 6.2832 + 0.05
            );

        if (!r) continue;

        const m =
            Math.hypot(r.rx, r.ry),

            ux = r.rx / m,
            uy = r.ry / m,

            qx = stx - r.px,
            qy = -r.py,

            t =
                qx * ux +
                qy * uy,

            d =
                Math.abs(
                    qx * uy -
                    qy * ux
                ),

            hit =
                t > 0 &&
                d < 0.4;

        if (hit) h++;

        if (dr) {

            const len =
                hit
                    ? t + 1.2
                    : 9;

            g.lineWidth =
                hit ? 2 : 1;

            g.strokeStyle =
                hit
                    ? CW
                    : 'rgba(228,87,46,.28)';

            g.beginPath();

            g.moveTo(
                X(sx),
                Y(sy)
            );

            g.lineTo(
                X(r.px),
                Y(r.py)
            );

            g.lineTo(
                X(r.px + ux * len),
                Y(r.py + uy * len)
            );

            g.stroke();
        }
    }

    return h;
}


/* =========================================================
   DRAWING HELPERS
========================================================= */

function base(a, b) {

    g.fillStyle = '#fff';
    g.fillRect(0, 0, W, H);

    g.strokeStyle = '#e3ecef';
    g.lineWidth = 1;
    g.beginPath();

    for (let i = -11; i <= 11; i++) {
        g.moveTo(X(i), 0);
        g.lineTo(X(i), H);
    }

    for (let j = -6; j <= 6; j++) {
        g.moveTo(0, Y(j));
        g.lineTo(W, Y(j));
    }

    g.stroke();

    g.strokeStyle = '#9db4bc';
    g.beginPath();

    g.moveTo(0, Y(0));
    g.lineTo(W, Y(0));

    g.moveTo(X(0), 0);
    g.lineTo(X(0), H);

    g.stroke();

    g.beginPath();

    for (let i = 0; i <= 120; i++) {

        const t =
            i / 120 * 6.2832;

        g[
            i
                ? 'lineTo'
                : 'moveTo'
        ](
            X(a * Math.cos(t)),
            Y(b * Math.sin(t))
        );
    }

    g.closePath();

    g.fillStyle = '#e4f0f3';
    g.fill();

    g.strokeStyle = INK;
    g.lineWidth = 3;
    g.stroke();

    g.fillStyle = '#5b7480';
    g.font = '12px Manrope,sans-serif';

    for (let i = -10; i <= 10; i += 2) {

        if (i) {
            g.fillText(
                i,
                X(i) - 4,
                Y(0) + 14
            );
        }
    }
}


function dot(x, y, r, col, lab) {

    g.fillStyle = col;

    g.beginPath();

    g.arc(
        X(x),
        Y(y),
        r * S,
        0,
        6.2832
    );

    g.fill();

    if (lab) {

        g.fillStyle = INK;
        g.font = '600 13px Manrope,sans-serif';

        g.fillText(
            lab,
            X(x) - 8,
            Y(y) + r * S + 15
        );
    }
}


function line(x1, y1, x2, y2, col, w, dash) {

    g.strokeStyle = col;
    g.lineWidth = w;
    g.setLineDash(dash || []);

    g.beginPath();

    g.moveTo(
        X(x1),
        Y(y1)
    );

    g.lineTo(
        X(x2),
        Y(y2)
    );

    g.stroke();

    g.setLineDash([]);
}


const txt = (s, x, y) => {

    g.fillStyle = INK;
    g.font = '600 14px Manrope,sans-serif';

    g.fillText(
        s,
        x,
        y
    );
};


/* =========================================================
   LEVEL HELPERS
========================================================= */


/* ---------- Level 2 ---------- */

function nr() {

    const a = pick([6, 7, 8]),
        b = pick([3, 4, 5]);

    st = {
        r: st.r,
        a,
        b,
        c: Math.sqrt(a * a - b * b),
        th: 1,
        lock: 0
    };

    brief(
        `Round ${st.r + 1} of 3. ` +
        `This ellipse has a = ${a} and b = ${b}. ` +
        (
            st.r
                ? 'Only PF₁ is shown. Find PF₂.'
                : 'Move P and read PF₁ and PF₂. What is PF₁ + PF₂?'
        )
    );

    ctl(`
        <input
            type="range"
            id="sl"
            min="0"
            max="6.28"
            step=".01"
            value="1"
            aria-label="Position of P">

        <div class="row">

            <input
                type="number"
                id="ans"
                step=".01"
                placeholder="${st.r ? 'PF₂' : 'PF₁ + PF₂'}"
                aria-label="Your answer">

            <button class="btn" id="go">
                Check
            </button>

        </div>
    `);

    $('sl').oninput = e =>
        st.th = +e.target.value;

    $('go').onclick = () => {

        if (st.lock) return;

        const v =
            parseFloat($('ans').value);

        const p =
            Math.hypot(
                st.a * Math.cos(st.th) + st.c,
                st.b * Math.sin(st.th)
            );

        const tg =
            st.r
                ? 2 * st.a - p
                : 2 * st.a;

        if (isNaN(v)) {
            return fb(
                'Type your answer first.',
                1
            );
        }

        if (Math.abs(v - tg) < 0.15) {

            st.lock = 1;
            $('go').disabled = true;
            st.r++;

            fb(
                `Correct: PF₁ + PF₂ = 2a = ${2 * st.a}.`
            );

            st.r == 3
                ? win(
                    'Three for three. The sum never changes.'
                )
                : later(nr, 1600);

        } else {

            fb(
                st.r
                    ? `Not quite. PF₂ = 2a − PF₁, and here 2a = ${2 * st.a}.`
                    : 'Not quite. Move P to a few places and add the two distances. What stays the same?',
                1
            );
        }
    };
}


/* ---------- Level 4 ---------- */

function nq() {

    const a = pick([5, 6]),
        b = pick([3, 4]),

        th =
            rnd(.4, 1.2) +
            pick([
                0,
                1.5708,
                3.1416,
                4.7124
            ]),

        x = a * Math.cos(th),
        y = b * Math.sin(th),

        mT =
            -b * b * x /
            (a * a * y),

        mN =
            -1 / mT,

        tan = st.q == 0,

        ans =
            tan ? mT : mN,

        o =
            [mT, -mT, mN, -mN]
                .sort(() => Math.random() - 0.5);

    st = {
        q: st.q,
        a,
        b,
        x,
        y,
        c: Math.sqrt(a * a - b * b),
        mT,
        mN,
        show: 0
    };

    brief(
        `Point ${st.q + 1} of 3. ` +
        `P(${f2(x)}, ${f2(y)}) lies on ` +
        `x²/${a * a} + y²/${b * b} = 1, ` +
        `so a² = ${a * a} and b² = ${b * b}. ` +
        `What is the slope of the ${tan ? 'tangent' : 'normal'} at P?`
    );

    ctl(`
        <div class="opts">

            ${o.map(v => `
                <button
                    class="btn"
                    data-v="${v}">
                    ${f2(v)}
                </button>
            `).join('')}

        </div>
    `);

    $('ctl').onclick = e => {

        const v =
            e.target.dataset.v;

        if (v == null || st.show) return;

        if (Math.abs(v - ans) < 1e-6) {

            st.show = 1;
            st.q++;

            fb(
                'Correct. The wave from F₁ hits P and bounces about the normal straight to F₂.'
            );

            st.q > 2
                ? win('All three solved.')
                : later(nq, 3000);

        } else {

            fb(
                `Not quite. m_T = −b²x₁ / (a²y₁) = −${b * b}(${f2(x)}) / (${a * a}(${f2(y)})). The normal slope is −1 / m_T.`,
                1
            );
        }
    };
}


const xs =
    t =>
        st.base +
        1.4 * Math.sin(t / 900);


/* =========================================================
   THE FIVE LEVELS
   GAME CONTENT IS UNCHANGED
========================================================= */

const L = [

{
    n: 'Locate the foci',

    how: [
        'The stone sits at F₂, on the right. Read a and b in the brief.',
        'Work out c using c² = a² − b².',
        'F₁ is the mirror image of F₂, so it is at x = −c on the horizontal axis. Click that spot on the grid. Numbers on the axis show centimetres.',
        'Press Fire shockwave. A click within 0.4 cm of the true F₁ counts.'
    ],

    find:
        'Example: a = 7, b = 4 gives c² = 49 − 16 = 33, so c ≈ 5.74. Click 5.74 squares to the <b>left</b> of the centre, on the horizontal line, because F₁ = (−c, 0).',

    t:
        'c² = a² − b², so the foci sit at (±c, 0). A lithotripter puts the shockwave source at one focus and the stone at the other, and every wave is steered onto the stone.',

    s() {

        const a = pick([7, 8]),
            b = pick([4, 5, 6]);

        st = {
            a,
            b,
            c: Math.sqrt(a * a - b * b),
            src: null,
            fired: 0
        };

        brief(
            `A kidney stone sits at F₂ of a reflector with a = ${a} and b = ${b}. Click the canvas to place the source where F₁ must be, then fire.`
        );

        ctl(`
            <button class="btn" id="go">
                Fire shockwave
            </button>
        `);

        $('go').onclick = () => {

            if (!st.src) {
                return fb(
                    'Click the canvas first to place the source.',
                    1
                );
            }

            st.fired = 1;

            const h =
                shoot(
                    st.a,
                    st.b,
                    st.src[0],
                    st.src[1],
                    st.c,
                    0
                );

            Math.hypot(
                st.src[0] + st.c,
                st.src[1]
            ) < .4

                ? win(
                    `Direct hit: ${h} of 28 waves reach the stone.`
                )

                : fb(
                    `Only ${h} of 28 waves reach the stone. Use c² = a² − b² to find how far F₁ is from the centre.`,
                    1
                );
        };
    },

    d() {

        const s = st;

        base(s.a, s.b);

        dot(
            s.c,
            0,
            .4,
            STN,
            'stone'
        );

        txt(
            'F₂',
            X(s.c) - 8,
            Y(0) - 18
        );

        if (s.src) {

            if (s.fired) {

                shoot(
                    s.a,
                    s.b,
                    s.src[0],
                    s.src[1],
                    s.c,
                    1
                );
            }

            dot(
                s.src[0],
                s.src[1],
                .2,
                CW,
                'source'
            );
        }
    }
},


{
    n: 'The string property',

    how: [
        'Drag the slider to move point P around the ellipse. The two distances PF₁ and PF₂ are measured from P to each focus.',
        'Round 1: read both distances at a few positions and add them. Type the sum.',
        'Rounds 2 and 3: only PF₁ is shown. Use the rule you found to calculate PF₂.',
        'Type your answer and press Check.'
    ],

    find:
        'The sum PF₁ + PF₂ never changes. It equals <b>2a</b>, twice the number a given in the brief. Round 1 answer: 2a. Later rounds: PF₂ = 2a − PF₁. Example: a = 7 and PF₁ = 9.50 gives PF₂ = 14 − 9.50 = 4.50.',

    t:
        'For every point P on an ellipse, PF₁ + PF₂ = 2a. This constant sum is why the focal path length is the same for every wave, so they all arrive at F₂ at the same moment.',

    s() {

        st = {
            r: 0
        };

        nr();
    },

    d() {

        const s = st,

            px =
                s.a * Math.cos(s.th),

            py =
                s.b * Math.sin(s.th),

            d1 =
                Math.hypot(
                    px + s.c,
                    py
                ),

            d2 =
                Math.hypot(
                    px - s.c,
                    py
                );

        base(
            s.a,
            s.b
        );

        line(
            -s.c,
            0,
            px,
            py,
            CW,
            2
        );

        line(
            s.c,
            0,
            px,
            py,
            INK,
            2,
            [6, 4]
        );

        dot(
            -s.c,
            0,
            .2,
            CW,
            'F₁'
        );

        dot(
            s.c,
            0,
            .2,
            INK,
            'F₂'
        );

        dot(
            px,
            py,
            .17,
            STN,
            'P'
        );

        txt(
            `a = ${s.a}, b = ${s.b}`,
            16,
            26
        );

        txt(
            `PF₁ = ${f2(d1)}`,
            16,
            48
        );

        if (!s.r) {

            txt(
                `PF₂ = ${f2(d2)}`,
                16,
                70
            );
        }
    }
},


{
    n: 'Tune the reflector',

    how: [
        'The brief gives a and the stone\'s distance from the centre. F₂ must land on the stone.',
        'F₂ is at x = c, where c = √(a² − b²). So you need c to equal the stone\'s distance.',
        'Solve for b: b = √(a² − c²), using the stone\'s distance as c.',
        'Set the slider to that b (the readout shows c) and press Fire full pulse.'
    ],

    find:
        'Example: a = 7 and the stone is 5 cm away. Then b = √(49 − 25) = √24 ≈ 4.90. Slide until the readout shows c = 5.00. A smaller b pushes F₂ further out, and a bigger b pulls it in. A tolerance of 0.12 cm counts.',

    t:
        'Changing b changes c, and so changes where F₂ sits. Real machines are built so the focal zone lands on the stone, and the patient is positioned using X-ray or ultrasound to make it so.',

    s() {

        const a = pick([7, 8]);

        st = {
            a,
            xs: Math.round(rnd(3, 5.5) * 10) / 10,
            b: a * .85
        };

        brief(
            `The reflector has a = ${a}. The stone is ${st.xs} cm right of centre. The source rides on F₁. Change b until F₂ lands on the stone, then fire a full pulse.`
        );

        ctl(`
            <label for="sl">
                Reflector width b
            </label>

            <input
                type="range"
                id="sl"
                min="1"
                max="${a - .05}"
                step=".01"
                value="${st.b}">

            <div id="rd" class="read"></div>

            <button class="btn" id="go">
                Fire full pulse
            </button>
        `);

        $('sl').oninput =
            e =>
                st.b = +e.target.value;

        $('go').onclick = () => {

            const c =
                Math.sqrt(
                    st.a * st.a -
                    st.b * st.b
                );

            Math.abs(c - st.xs) < .12

                ? win(
                    'F₂ is on the stone. Nearly every wave converges there.'
                )

                : fb(
                    `F₂ is at x = ${f2(c)}, ${c < st.xs ? 'left' : 'right'} of the stone. ${c < st.xs ? 'Lower' : 'Raise'} b to move it.`,
                    1
                );
        };
    },

    d() {

        const s = st,

            c =
                Math.sqrt(
                    s.a * s.a -
                    s.b * s.b
                );

        base(
            s.a,
            s.b
        );

        dot(
            s.xs,
            0,
            .4,
            STN,
            'stone'
        );

        const h =
            shoot(
                s.a,
                s.b,
                -c,
                0,
                s.xs,
                1
            );

        dot(
            -c,
            0,
            .2,
            CW,
            'source'
        );

        $('rd').textContent =
            `b = ${f2(s.b)} · c = ${f2(c)} · e = c/a = ${f2(c / s.a)} · ${h} of 28 waves on the stone`;
    }
},


{
    n: 'Tangent and normal',

    how: [
        'A point P is given on the ellipse, along with a² and b².',
        'The tangent slope is m_T = −b²x₁ / (a²y₁), using P(x₁, y₁).',
        'The normal is perpendicular to the tangent, so m_N = −1 / m_T = a²y₁ / (b²x₁).',
        'Click the matching slope. Three points: first a tangent, then two normals.'
    ],

    find:
        'Example: x²/25 + y²/9 = 1 at P(3, 2.4). Tangent: m_T = −9(3) / (25 × 2.4) = −27/60 = <b>−0.45</b>. Normal: m_N = −1/(−0.45) ≈ <b>2.22</b>. Check the sign first. In the top-right quarter the tangent slopes down (negative).',

    t:
        'The reflector surface acts as a mirror along its tangent. The normal bisects ∠F₁PF₂, so the angle of incidence equals the angle of reflection and the wave is forced through F₂.',

    s() {

        st = {
            q: 0
        };

        nq();
    },

    d() {

        const s = st;

        base(
            s.a,
            s.b
        );

        dot(
            -s.c,
            0,
            .17,
            CW,
            'F₁'
        );

        dot(
            s.c,
            0,
            .17,
            INK,
            'F₂'
        );

        if (s.show) {

            const m =
                Math.hypot(
                    1,
                    s.mT
                ),

                tx =
                    3.4 / m,

                nm =
                    Math.hypot(
                        1,
                        s.mN
                    ),

                nx =
                    3.4 / nm;

            line(
                s.x - tx,
                s.y - tx * s.mT,
                s.x + tx,
                s.y + tx * s.mT,
                INK,
                2
            );

            line(
                s.x - nx,
                s.y - nx * s.mN,
                s.x + nx,
                s.y + nx * s.mN,
                STN,
                2,
                [6, 4]
            );

            line(
                -s.c,
                0,
                s.x,
                s.y,
                CW,
                2
            );

            line(
                s.x,
                s.y,
                s.c,
                0,
                CW,
                2
            );

            txt(
                'tangent (solid), normal (dashed)',
                16,
                26
            );
        }

        dot(
            s.x,
            s.y,
            .17,
            STN,
            'P'
        );
    }
},


{
    n: 'Moving stone',

    how: [
        'The reflector has a = 8. The gold stone drifts left and right as the patient breathes. Its position is shown under the slider.',
        'Move the slider so F₂, where the red waves meet, sits on the stone. Needed: c = stone position, so b = √(64 − c²).',
        'Press Fire shock when the waves converge on the stone. A shot counts if F₂ is within 0.3 cm.',
        'Land 6 hits in 10 shocks to break the stone.'
    ],

    find:
        'Read "Stone at x" and keep c close to it. Example: stone at x = 5 gives b = √(64 − 25) ≈ 6.24. Because the stone keeps moving, follow it with the slider and fire at the moment the red waves bunch onto it. A smaller b moves F₂ further right.',

    t:
        'Breathing moves a kidney stone several centimetres, so treatment is timed or tracked. You just did by hand what a lithotripter does: keep F₂ on the stone and fire only when aligned. Six hits break it into fragments small enough to pass in urine.',

    s() {

        st = {
            a: 8,
            b: 5,
            base: rnd(4, 5.5),
            sh: 0,
            h: 0,
            over: 0
        };

        brief(
            'Breathing makes the stone drift. Keep F₂ on it with the slider and fire. Land 6 hits in 10 shocks to break the stone.'
        );

        ctl(`
            <label for="sl">
                Reflector width b
            </label>

            <input
                type="range"
                id="sl"
                min=".5"
                max="7.95"
                step=".01"
                value="5">

            <div id="rd" class="read"></div>

            <button class="btn" id="go">
                Fire shock
            </button>
        `);

        $('sl').oninput =
            e =>
                st.b = +e.target.value;

        $('go').onclick = () => {

            if (st.over) return;

            const c =
                Math.sqrt(
                    st.a * st.a -
                    st.b * st.b
                );

            const hit =
                Math.abs(
                    c - xs(T)
                ) < .3;

            st.sh++;

            if (hit) {

                st.h++;

                fb(
                    `Hit! ${st.h} of 6.`
                );

            } else {

                fb(
                    'Missed. The stone was outside the focal zone.',
                    1
                );
            }

            if (st.h >= 6) {

                st.over = 1;

                win(
                    'Stone fragmented. Treatment complete.'
                );

            } else if (st.sh >= 10) {

                st.over = 1;

                fb(
                    'Out of shocks. Restarting level…',
                    1
                );

                later(
                    () => start(4),
                    2000
                );
            }
        };
    },

    d(t) {

        const s = st,

            c =
                Math.sqrt(
                    s.a * s.a -
                    s.b * s.b
                ),

            x =
                xs(t);

        base(
            s.a,
            s.b
        );

        dot(
            x,
            0,
            Math.max(
                .18,
                .42 - .04 * s.h
            ),
            STN,
            'stone'
        );

        shoot(
            s.a,
            s.b,
            -c,
            0,
            x,
            1
        );

        dot(
            -c,
            0,
            .2,
            CW,
            'source'
        );

        $('rd').textContent =
            `Stone at x = ${f2(x)} · c = ${f2(c)} · Shocks ${s.sh}/10 · Hits ${s.h}/6`;
    }
}

];


/* =========================================================
   PROGRESSION / TABS
========================================================= */


/*
 * A mission is unlocked when all previous missions
 * have been completed.

 * completed = 0
 *   Mission 1 unlocked
 *
 * completed = 1
 *   Missions 1 + 2 unlocked
 *
 * completed = 2
 *   Missions 1 + 2 + 3 unlocked
 *
 * etc.
 */
function isUnlocked(index) {
    return index <= progress.completed;
}


function tabs() {

    $('tabs').innerHTML = L.map((l, i) => {

        const unlocked =
            isUnlocked(i);

        const completed =
            i < progress.completed;

        const classes = [
            i === lv ? 'on' : '',
            completed ? 'completed' : '',
            unlocked && i !== lv && !completed
                ? 'unlocked'
                : '',
            !unlocked ? 'locked' : ''
        ]
            .filter(Boolean)
            .join(' ');

        return `
            <button
                class="${classes}"
                ${!unlocked ? 'disabled' : ''}
                data-i="${i}">

                ${i + 1}. ${l.n}

            </button>
        `;

    }).join('');
}


/* =========================================================
   START LEVEL
========================================================= */

function start(i) {

    /*
     * Do not allow a player to manually jump
     * to a future locked mission.
     */
    if (i < 0 || i >= L.length) return;

    if (!isUnlocked(i)) {
        return;
    }

    run++;

    lv = i;

    $('learn').hidden = 1;
    $('next').hidden = 1;

    fb('');

    tabs();

    $('t').textContent =
        `Level ${i + 1}: ${L[i].n}`;

    $('steps').innerHTML =
        L[i].how
            .map(x => `<li>${x}</li>`)
            .join('');

    $('find').innerHTML =
        L[i].find;

    $('how')
        .querySelector('details')
        .open = false;

    L[i].s();

    updateProgressUI();
}


/* =========================================================
   MISSION COMPLETION
========================================================= */

function win(m) {

    fb(m);

    /*
     * Only award XP the FIRST time this mission
     * is successfully completed.
     */
    if (lv === progress.completed) {

        const reward = XP_REWARDS[lv];

        progress.completed++;
        progress.xp += reward;

        saveProgress();
    }

    updateProgressUI();
    tabs();

    $('learn').hidden = 0;

    /*
     * Special celebration after completing
     * the final mission.
     */
    if (lv === 4) {

        $('learn').innerHTML = `
            <div class="master-message">
                <div class="master-icon">✦</div>

                <h3>
                    Yeayyy! You completed the entire challenge!
                </h3>

                <p>
                    You are a <strong>master of conic sections!</strong>
                    You successfully connected the mathematics of
                    ellipses to how an ESWL treatment works.
                </p>

                <div class="master-stats">
                    <span>
                        <strong>${progress.xp}</strong>
                        XP earned
                    </span>

                    <span>
                        <strong>5 / 5</strong>
                        missions completed
                    </span>
                </div>
            </div>
        `;

        $('next').hidden = 1;

        return;
    }

    /*
     * Normal mission completion.
     */
    $('learn').textContent =
        L[lv].t +
        ` Mission complete. +${XP_REWARDS[lv]} XP.`;

    if (lv < 4) {

        $('next').hidden = 0;

        $('next').textContent =
            `Next level · +${XP_REWARDS[lv + 1]} XP`;

        $('next').onclick = () => {

            const nextLevel = lv + 1;

            if (isUnlocked(nextLevel)) {
                start(nextLevel);
            }
        };

    } else {

        $('next').hidden = 1;
    }
}


/* =========================================================
   TAB CLICK HANDLER
========================================================= */

$('tabs').onclick = e => {

    const i =
        e.target.dataset.i;

    if (i == null) return;

    const index = +i;

    /*
     * Locked missions can never be opened.
     */
    if (!isUnlocked(index)) {
        return;
    }

    start(index);
};


/* =========================================================
   LEVEL 1 CANVAS CLICK
========================================================= */

cv.onclick = e => {

    /*
     * This interaction belongs only
     * to Mission 1.
     */
    if (lv) return;

    const r =
        cv.getBoundingClientRect();

    st.src = [
        (
            (e.clientX - r.left) /
            r.width *
            W -
            OX
        ) / S,

        (
            OY -
            (e.clientY - r.top) /
            r.height *
            H
        ) / S
    ];

    st.fired = 0;
};


/* =========================================================
   ANIMATION LOOP
========================================================= */

function loop(t) {

    T = t;

    L[lv].d(t);

    requestAnimationFrame(loop);
}


/* =========================================================
   INITIALISE
========================================================= */

updateProgressUI();

start(
    Math.min(
        progress.completed,
        4
    )
);

requestAnimationFrame(loop);
