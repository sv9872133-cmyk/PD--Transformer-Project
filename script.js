// ==========================================
// PARTIAL DISCHARGE SOURCE LOCALIZATION
// Virtual Power Transformer Simulation
// ==========================================

// Transformer coordinate range: 0 to 10
const sensors = [
    { name: "S1", x: 0, y: 0, z: 0 },
    { name: "S2", x: 10, y: 0, z: 0 },
    { name: "S3", x: 0, y: 10, z: 0 },
    { name: "S4", x: 0, y: 0, z: 10 }
];

let actualSource = { x: 5, y: 5, z: 5 };

// HTML elements
const xSlider = document.getElementById("xPosition");
const ySlider = document.getElementById("yPosition");
const zSlider = document.getElementById("zPosition");

const randomButton =
    document.getElementById("randomSourceBtn");

const runButton =
    document.getElementById("runLocalizationBtn");

// Calculate distance between two points
function calculateDistance(a, b) {
    return Math.sqrt(
        Math.pow(a.x - b.x, 2) +
        Math.pow(a.y - b.y, 2) +
        Math.pow(a.z - b.z, 2)
    );
}

// Generate PD source
function generateSource() {
    actualSource = {
        x: Number(xSlider.value),
        y: Number(ySlider.value),
        z: Number(zSlider.value)
    };

    document.getElementById("reportMessage").textContent =
        "PD source generated successfully.";

    document.getElementById("actualSource").textContent =
        `(${actualSource.x.toFixed(2)}, ` +
        `${actualSource.y.toFixed(2)}, ` +
        `${actualSource.z.toFixed(2)})`;

    document.getElementById("estimatedSource").textContent =
        "Waiting for localization";

    sensors.forEach(sensor => {
        document.getElementById(
            "sensor" + sensor.name
        ).textContent = "Waiting";
    });
}

// Random PD source
randomButton.addEventListener("click", function () {
    xSlider.value = (Math.random() * 10).toFixed(1);
    ySlider.value = (Math.random() * 10).toFixed(1);
    zSlider.value = (Math.random() * 10).toFixed(1);

    generateSource();
});

// Solve a 3x3 system using Gaussian elimination
function solveMatrix(A, B) {
    const m = A.map((row, i) => [...row, B[i]]);

    for (let i = 0; i < 3; i++) {
        let maxRow = i;

        for (let j = i + 1; j < 3; j++) {
            if (Math.abs(m[j][i]) >
                Math.abs(m[maxRow][i])) {
                maxRow = j;
            }
        }

        [m[i], m[maxRow]] = [m[maxRow], m[i]];

        if (Math.abs(m[i][i]) < 1e-10) {
            throw new Error("Sensor geometry is invalid.");
        }

        const pivot = m[i][i];

        for (let k = i; k < 4; k++) {
            m[i][k] /= pivot;
        }

        for (let j = 0; j < 3; j++) {
            if (j === i) continue;

            const factor = m[j][i];

            for (let k = i; k < 4; k++) {
                m[j][k] -= factor * m[i][k];
            }
        }
    }

    return [m[0][3], m[1][3], m[2][3]];
}

// Estimate source location from four sensor distances
function localizeSource() {
    const distances = sensors.map(sensor =>
        calculateDistance(actualSource, sensor)
    );

    const s1 = sensors[0];
    const d1 = distances[0];

    const A = [];
    const B = [];

    for (let i = 1; i < 4; i++) {
        const s = sensors[i];
        const d = distances[i];

        A.push([
            2 * (s.x - s1.x),
            2 * (s.y - s1.y),
            2 * (s.z - s1.z)
        ]);

        B.push(
            s.x ** 2 + s.y ** 2 + s.z ** 2 -
            (s1.x ** 2 + s1.y ** 2 + s1.z ** 2) +
            d1 ** 2 - d ** 2
        );
    }

    const result = solveMatrix(A, B);

    return {
        x: result[0],
        y: result[1],
        z: result[2]
    };
}

// Run localization
runButton.addEventListener("click", function () {
    try {
        generateSource();

        sensors.forEach(sensor => {
            document.getElementById(
                "sensor" + sensor.name
            ).textContent = "Detected";
        });

        const estimated = localizeSource();

        document.getElementById("estimatedSource").textContent =
            `(${estimated.x.toFixed(2)}, ` +
            `${estimated.y.toFixed(2)}, ` +
            `${estimated.z.toFixed(2)})`;

        document.getElementById("reportMessage").textContent =
            "PD source successfully localized!";

    } catch (error) {
        document.getElementById("reportMessage").textContent =
            "Localization error: " + error.message;
    }
});

// Initialize simulation
generateSource();
