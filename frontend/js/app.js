/* =========================================
   CELESTIAL SIGNAL WAVEFORM ANIMATION
   ========================================= */

function initializeSignalWaveform() {

    const wave = document.getElementById("signal-wave-path");

    if (!wave) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let startTime = null;

    function animateWave(timestamp) {

        if (reducedMotion.matches) return;

        if (startTime === null) {
            startTime = timestamp;
        }

        const time = (timestamp - startTime) / 1000;

        let path = "";

        for (let x = 0; x <= 600; x += 2) {

            const primaryWave =
                Math.sin(x * 0.045 + time * 4) * 30;

            const secondaryWave =
                Math.sin(x * 0.09 + time * 6) * 15;

            const frequencyWave =
                Math.sin(x * 0.18 + time * 8) * 8;

            const y = 75
                + primaryWave
                + secondaryWave
                + frequencyWave;

            path += `${x === 0 ? "M" : "L"}${x} ${y} `;

        }

        wave.setAttribute("d", path);

        requestAnimationFrame(animateWave);

    }

    requestAnimationFrame(animateWave);

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeSignalWaveform
    );

} else {

    initializeSignalWaveform();

}



/* =========================================================
   NEXUS INFINITY - MULTI-DIMENSIONAL ORBITAL ENGINE
   ========================================================= */

(function () {

    "use strict";

    function initializeInfinity() {

        const canvas = document.getElementById("infinity-canvas");

        if (!canvas || canvas.dataset.initialized === "true") {
            return;
        }

        const ctx = canvas.getContext("2d");

        if (!ctx) return;

        canvas.dataset.initialized = "true";

        const panel = canvas.closest(".infinity-panel");

        const get = id => document.getElementById(id);

        const W = 900;
        const H = 800;

        const CX = W / 2;
        const CY = H / 2;

        const TAU = Math.PI * 2;

        canvas.width = W;
        canvas.height = H;

        let time = 0;
        let lastTime = null;

        let hyperdrive = false;

        let paused = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let rotationX = 0.2;
        let rotationY = 0;

        let targetX = 0.2;
        let targetY = 0;

        let selectedModule = -1;

        let satellitePositions = [];

        let frameCount = 0;
        let fpsTime = performance.now();

        let animationId = null;


        /* =================================================
           01 - TECHNOLOGY MODULES
           ================================================= */

        const modules = [

            {
                id: "java",
                label: "JAVA",
                symbol: "</>",
                color: "#ffbf91",
                icon: "fa-brands fa-java",
                title: "JAVA DEVELOPMENT",
                description:
                    "Java application development, object-oriented programming, JDBC and backend engineering.",
                link: "skills.html",
                linkText: "Explore Java Skills"
            },

            {
                id: "linux",
                label: "LINUX",
                symbol: "$_",
                color: "#ffffff",
                icon: "fa-brands fa-linux",
                title: "LINUX SYSTEMS",
                description:
                    "Enterprise Linux administration, Red Hat technologies and system infrastructure.",
                link: "skills.html",
                linkText: "Explore Linux Skills"
            },

            {
                id: "aws",
                label: "AWS",
                symbol: "AWS",
                color: "#ffd978",
                icon: "fa-brands fa-aws",
                title: "CLOUD INFRASTRUCTURE",
                description:
                    "AWS cloud computing, infrastructure services and cloud technology.",
                link: "skills.html",
                linkText: "Explore Cloud Skills"
            },

            {
                id: "devops",
                label: "DEVOPS",
                symbol: "∞",
                color: "#b9a3ff",
                icon: "fa-solid fa-infinity",
                title: "DEVOPS ENGINEERING",
                description:
                    "Kubernetes, Red Hat OpenShift, Docker, container orchestration and automation.",
                link: "skills.html",
                linkText: "Explore DevOps"
            },

            {
                id: "projects",
                label: "PROJECTS",
                symbol: "<>",
                color: "#a6dcff",
                icon: "fa-solid fa-code",
                title: "PROJECT UNIVERSE",
                description:
                    "Explore Java applications, database systems and software development projects.",
                link: "projects.html",
                linkText: "Explore Projects"
            },

            {
                id: "certifications",
                label: "CERTS",
                symbol: "★",
                color: "#ffffff",
                icon: "fa-solid fa-certificate",
                title: "CERTIFICATION VAULT",
                description:
                    "Red Hat Certified System Administrator, Red Hat Certified OpenShift Administrator and AWS Cloud Practitioner.",
                link: "certifications.html",
                linkText: "Explore Certifications"
            }

        ];


        /* =================================================
           02 - MULTI-DIMENSIONAL ORBITAL PLANES
           ================================================= */

        const planes = [

            {
                radius: 245,
                inclination: 0.25,
                rotation: 0.4,
                color: "#ffffff"
            },

            {
                radius: 275,
                inclination: 1.15,
                rotation: 1.5,
                color: "#a6dcff"
            },

            {
                radius: 295,
                inclination: -1.05,
                rotation: 2.55,
                color: "#b9a3ff"
            }

        ];


        /* =================================================
           03 - COSMIC STARFIELD
           ================================================= */

        const stars = Array.from(
            { length: 300 },
            () => ({
                x: Math.random() * W,
                y: Math.random() * H,
                radius: Math.random() * 1.5 + 0.3,
                phase: Math.random() * TAU
            })
        );


        /* =================================================
           04 - QUANTUM PLANET PARTICLES
           ================================================= */

        const planetParticles = Array.from(
            { length: 900 },
            (_, index) => {

                const latitude = Math.asin(
                    2 * (index + 0.5) / 900 - 1
                );

                return {
                    latitude: latitude,
                    longitude: index * 2.399963,
                    radius: index % 19 === 0 ? 2 : 0.9
                };
            }
        );


        /* =================================================
           05 - THREE-DIMENSIONAL PROJECTION
           ================================================= */

        function project(x, y, z) {

            const y1 =
                y * Math.cos(rotationX) -
                z * Math.sin(rotationX);

            const z1 =
                y * Math.sin(rotationX) +
                z * Math.cos(rotationX);

            const x1 =
                x * Math.cos(rotationY) +
                z1 * Math.sin(rotationY);

            const z2 =
                -x * Math.sin(rotationY) +
                z1 * Math.cos(rotationY);

            const scale = 950 / (950 - z2);

            return {
                x: CX + x1 * scale,
                y: CY + y1 * scale,
                z: z2,
                scale: scale
            };
        }


        function orbitalPosition(plane, angle) {

            const x = plane.radius * Math.cos(angle);

            const y =
                plane.radius *
                Math.sin(angle) *
                Math.cos(plane.inclination);

            const z =
                plane.radius *
                Math.sin(angle) *
                Math.sin(plane.inclination);

            return project(

                x * Math.cos(plane.rotation) -
                y * Math.sin(plane.rotation),

                x * Math.sin(plane.rotation) +
                y * Math.cos(plane.rotation),

                z

            );
        }


        /* =================================================
           06 - DRAWING UTILITIES
           ================================================= */

        function drawParticle(x, y, radius, color, glow = 0) {

            ctx.beginPath();

            ctx.arc(x, y, radius, 0, TAU);

            ctx.fillStyle = color;

            ctx.shadowColor = color;
            ctx.shadowBlur = glow;

            ctx.fill();

            ctx.shadowBlur = 0;
        }


        function drawRing(x, y, radius, color, width = 1, glow = 0) {

            ctx.beginPath();

            ctx.arc(x, y, radius, 0, TAU);

            ctx.strokeStyle = color;
            ctx.lineWidth = width;

            ctx.shadowColor = color;
            ctx.shadowBlur = glow;

            ctx.stroke();

            ctx.shadowBlur = 0;
        }


        function drawLine(a, b, color, width = 1, glow = 0) {

            ctx.beginPath();

            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);

            ctx.strokeStyle = color;
            ctx.lineWidth = width;

            ctx.shadowColor = color;
            ctx.shadowBlur = glow;

            ctx.stroke();

            ctx.shadowBlur = 0;
        }


        function drawText(text, x, y, size, color) {

            ctx.font = `600 ${size}px monospace`;

            ctx.textAlign = "center";

            ctx.fillStyle = color;

            ctx.fillText(text, x, y);
        }


        /* =================================================
           07 - COSMIC BACKGROUND
           ================================================= */

        function drawBackground() {

            const background = ctx.createRadialGradient(
                CX, CY, 20,
                CX, CY, 480
            );

            background.addColorStop(0, "#23476c");
            background.addColorStop(0.3, "#131b42");
            background.addColorStop(0.65, "#080c22");
            background.addColorStop(1, "#02040b");

            ctx.fillStyle = background;

            ctx.fillRect(0, 0, W, H);


            stars.forEach(star => {

                const opacity =
                    0.25 +
                    0.65 *
                    (0.5 + 0.5 * Math.sin(time * 2 + star.phase));

                const color =
                    `rgba(230, 245, 255, ${opacity})`;

                if (hyperdrive) {

                    const dx = star.x - CX;
                    const dy = star.y - CY;

                    const distance =
                        (time * 0.7 + star.phase) % 1;

                    drawLine(

                        {
                            x: CX + dx * distance,
                            y: CY + dy * distance
                        },

                        {
                            x: CX + dx * (distance + 0.1),
                            y: CY + dy * (distance + 0.1)
                        },

                        color,
                        star.radius,
                        3

                    );

                } else {

                    drawParticle(
                        star.x,
                        star.y,
                        star.radius,
                        color
                    );
                }

            });

        }


        /* =================================================
           08 - GALACTIC PARTICLE FIELD
           ================================================= */

        function drawGalaxy() {

            for (let i = 0; i < 180; i++) {

                const angle = i * 2.399 + time * 0.2;

                const radius = 150 + i * 0.95;

                const point = project(

                    radius * Math.cos(angle),

                    radius * Math.sin(angle) * 0.45,

                    Math.sin(angle) * 60

                );

                drawParticle(

                    point.x,
                    point.y,

                    i % 12 === 0 ? 1.8 : 0.7,

                    i % 3 === 0
                        ? "#c5b6ff77"
                        : "#b9eaff55"

                );

            }

        }


        /* =================================================
           09 - EXPANDING QUANTUM ENERGY WAVES
           ================================================= */

        function drawEnergyWaves() {

            for (let i = 0; i < 4; i++) {

                const radius =
                    145 + (time * 60 + i * 70) % 280;

                const opacity =
                    0.25 * (1 - (radius - 145) / 280);

                drawRing(

                    CX,
                    CY,
                    radius,

                    `rgba(210, 240, 255, ${opacity})`,

                    1.5,
                    5

                );

            }

        }


        /* =================================================
           10 - THREE-DIMENSIONAL ORBITAL RINGS
           ================================================= */

        function drawOrbitalLayer(front) {

            planes.forEach((plane, index) => {

                const segments = 100;

                for (let i = 0; i < segments; i++) {

                    const a = orbitalPosition(
                        plane,
                        i * TAU / segments
                    );

                    const b = orbitalPosition(
                        plane,
                        (i + 1) * TAU / segments
                    );

                    if ((a.z >= 0) !== front) {
                        continue;
                    }

                    const energy =
                        0.5 +
                        0.5 *
                        Math.sin(
                            i * 0.15 -
                            time * 5 +
                            index * 2
                        );

                    const opacity = front
                        ? 0.3 + energy * 0.6
                        : 0.08 + energy * 0.2;

                    drawLine(

                        a,
                        b,

                        `rgba(210, 240, 255, ${opacity})`,

                        front ? 2 : 1,

                        front && energy > 0.85 ? 7 : 0

                    );

                }


                /* Moving Energy Comets */

                for (let i = 0; i < 5; i++) {

                    const angle =
                        time * (1.1 + index * 0.3) +
                        i * TAU / 5;

                    const position =
                        orbitalPosition(plane, angle);

                    if ((position.z >= 0) !== front) {
                        continue;
                    }


                    /* Luminous Comet Tail */

                    for (let tail = 12; tail > 0; tail--) {

                        const trail = orbitalPosition(
                            plane,
                            angle - tail * 0.025
                        );

                        drawParticle(

                            trail.x,
                            trail.y,

                            Math.max(
                                0.5,
                                (13 - tail) * 0.2 * trail.scale
                            ),

                            `rgba(220, 245, 255, ${(13 - tail) / 25})`

                        );

                    }


                    /* Brilliant White Comet Head */

                    drawParticle(

                        position.x,
                        position.y,

                        3.5 * position.scale,

                        "#ffffff",

                        15

                    );

                }

            });

        }


        /* =================================================
           11 - QUANTUM PARTICLE PLANET
           ================================================= */

        function drawPlanet() {

            const radius = 135;


            /* Planet Atmosphere */

            const halo = ctx.createRadialGradient(
                CX, CY, 90,
                CX, CY, 205
            );

            halo.addColorStop(0, "#ffffff66");
            halo.addColorStop(0.4, "#a6dcff44");
            halo.addColorStop(1, "#a6dcff00");

            ctx.fillStyle = halo;

            ctx.fillRect(
                CX - 210,
                CY - 210,
                420,
                420
            );


            /* Planet Surface */

            const surface = ctx.createRadialGradient(

                CX - 40,
                CY - 50,
                5,

                CX,
                CY,
                radius

            );

            surface.addColorStop(0, "#c7edff");
            surface.addColorStop(0.3, "#467ba8");
            surface.addColorStop(0.7, "#142d51");
            surface.addColorStop(1, "#030713");

            ctx.beginPath();

            ctx.arc(CX, CY, radius, 0, TAU);

            ctx.fillStyle = surface;

            ctx.fill();


            /* Clip Particles Inside Planet */

            ctx.save();

            ctx.beginPath();

            ctx.arc(CX, CY, radius, 0, TAU);

            ctx.clip();


            planetParticles.forEach(particle => {

                const longitude =
                    particle.longitude + time * 0.8;

                const position = project(

                    125 *
                    Math.cos(particle.latitude) *
                    Math.sin(longitude),

                    125 *
                    Math.sin(particle.latitude),

                    125 *
                    Math.cos(particle.latitude) *
                    Math.cos(longitude)

                );

                if (position.z > 0) {

                    const opacity = Math.min(
                        1,
                        0.2 + 0.65 * position.z / 125
                    );

                    drawParticle(

                        position.x,
                        position.y,
                        particle.radius,

                        `rgba(230, 250, 255, ${opacity})`

                    );

                }

            });

            ctx.restore();


            /* Platinum Planet Rings */

            drawRing(
                CX, CY, radius,
                "#ffffff", 2, 20
            );

            drawRing(
                CX, CY, radius + 12,
                "#a6dcff88", 1, 10
            );

        }


        /* =================================================
           12 - INTERACTIVE TECHNOLOGY SATELLITES
           ================================================= */

        function drawSatellite(position) {

            const module = modules[position.index];

            const radius = 37 * position.scale;

            const gradient = ctx.createRadialGradient(

                position.x - radius * 0.3,
                position.y - radius * 0.4,
                1,

                position.x,
                position.y,
                radius

            );

            gradient.addColorStop(0, "#37516d");
            gradient.addColorStop(1, "#071020");

            ctx.beginPath();

            ctx.arc(
                position.x,
                position.y,
                radius,
                0,
                TAU
            );

            ctx.fillStyle = gradient;

            ctx.fill();


            drawRing(

                position.x,
                position.y,
                radius,
                module.color,

                selectedModule === position.index
                    ? 3.5 : 1.8,

                selectedModule === position.index
                    ? 25 : 12

            );


            drawRing(

                position.x,
                position.y,

                radius + 6 * position.scale,

                module.color + "55"

            );


            drawText(

                module.symbol,

                position.x,

                position.y + 3 * position.scale,

                23 * position.scale,

                module.color

            );


            drawText(

                module.label,

                position.x,

                position.y + 21 * position.scale,

                10 * position.scale,

                "#ffffff"

            );


            satellitePositions.push({

                x: position.x,
                y: position.y,
                z: position.z,

                radius: radius + 7,

                index: position.index

            });

        }


        /* =================================================
           13 - CENTRAL INTELLIGENCE CORE
           ================================================= */

        function drawCore() {

            ctx.fillStyle = "#030713dd";

            ctx.fillRect(
                CX - 120,
                CY - 30,
                240,
                62
            );

            ctx.shadowColor = "#ffffff";

            ctx.shadowBlur = 15;

            drawText(
                "PIAL NEXUS",
                CX,
                CY,
                28,
                "#ffffff"
            );

            ctx.shadowBlur = 0;

            drawText(
                "INFINITY CORE",
                CX,
                CY + 22,
                12,
                "#d9faff"
            );

        }


        /* =================================================
           14 - MAIN RENDERING ENGINE
           ================================================= */

        function renderUniverse() {

            drawBackground();

            drawGalaxy();

            drawEnergyWaves();


            const satellites = modules.map((module, index) => {

                const plane = planes[index % planes.length];

                const direction =
                    index % 3 === 1 ? -1 : 1;

                const angle =
                    time * 0.42 * direction +
                    index * TAU / modules.length;

                return {

                    ...orbitalPosition(plane, angle),

                    index: index

                };

            }).sort((a, b) => a.z - b.z);


            satellitePositions = [];


            /* Background Orbital Planes */

            drawOrbitalLayer(false);


            /* Satellites Behind Planet */

            satellites
                .filter(satellite => satellite.z < 0)
                .forEach(drawSatellite);


            /* Central Quantum Planet */

            drawPlanet();


            /* Foreground Orbital Planes */

            drawOrbitalLayer(true);


            /* Satellites In Front Of Planet */

            satellites
                .filter(satellite => satellite.z >= 0)
                .forEach(drawSatellite);


            drawCore();

        }


        /* =================================================
           15 - LIVE TELEMETRY
           ================================================= */

        function updateTelemetry(timestamp) {

            frameCount++;

            if (timestamp - fpsTime >= 1000) {

                const fps = Math.round(

                    frameCount * 1000 /
                    (timestamp - fpsTime)

                );

                get("infinity-fps").textContent = fps;

                frameCount = 0;

                fpsTime = timestamp;


                const energy = hyperdrive
                    ? 100
                    : Math.round(
                        85 + Math.sin(time) * 5
                    );

                get("infinity-energy-value").textContent =
                    energy + "%";

                get("infinity-energy-fill").style.width =
                    energy + "%";

            }

        }


        /* =================================================
           16 - ANIMATION LOOP
           ================================================= */

        function animate(timestamp) {

            animationId = null;

            if (paused || document.hidden) {

                lastTime = null;

                return;
            }

            if (lastTime === null) {
                lastTime = timestamp;
            }

            const delta = Math.min(
                (timestamp - lastTime) / 1000,
                0.05
            );

            lastTime = timestamp;


            /* Hyperdrive Speed */

            time += delta * 0.6 * (
                hyperdrive ? 6 : 1
            );


            /* Smooth Mouse-Controlled Rotation */

            rotationX +=
                (targetX - rotationX) * 0.045;

            rotationY +=
                (targetY - rotationY) * 0.045;


            renderUniverse();

            updateTelemetry(timestamp);

            animationId = requestAnimationFrame(animate);

        }


        function startAnimation() {

            if (
                animationId !== null ||
                paused ||
                document.hidden
            ) {
                return;
            }

            lastTime = null;

            frameCount = 0;

            fpsTime = performance.now();

            animationId = requestAnimationFrame(animate);

        }


        function stopAnimation() {

            if (animationId !== null) {

                cancelAnimationFrame(animationId);

                animationId = null;

            }

            lastTime = null;

        }


        /* =================================================
           17 - MODULE SELECTION
           ================================================= */

        function selectModule(index) {

            selectedModule = index;

            const module = modules[index];

            get("infinity-module-title").textContent =
                module.title;

            get("infinity-module-description").textContent =
                module.description;

            const icon = document.createElement("i");

            icon.className = module.icon;

            get("infinity-module-icon").replaceChildren(icon);

            get("infinity-module-icon").style.color =
                module.color;


            const link = get("infinity-module-link");

            link.href = module.link;

            link.textContent = module.linkText + " ";

            const arrow = document.createElement("i");

            arrow.className = "fa-solid fa-arrow-right";

            link.appendChild(arrow);


            panel.querySelectorAll(
                ".infinity-module-button"
            ).forEach(button => {

                button.setAttribute(

                    "aria-pressed",

                    String(button.dataset.module === module.id)

                );

            });

            renderUniverse();

        }


        /* =================================================
           18 - MOUSE INTERACTION
           ================================================= */

        function pointerPosition(event) {

            const rect = canvas.getBoundingClientRect();

            const scale = Math.min(
                rect.width / W,
                rect.height / H
            );

            const offsetX =
                (rect.width - W * scale) / 2;

            const offsetY =
                (rect.height - H * scale) / 2;

            return {

                x: (
                    event.clientX - rect.left - offsetX
                ) / scale,

                y: (
                    event.clientY - rect.top - offsetY
                ) / scale

            };

        }


        function findSatellite(point) {

            return [...satellitePositions]
                .reverse()
                .find(satellite => {

                    const distance = Math.hypot(

                        satellite.x - point.x,

                        satellite.y - point.y

                    );

                    const outsidePlanet = Math.hypot(

                        point.x - CX,

                        point.y - CY

                    ) > 135;

                    return (

                        distance < satellite.radius &&

                        (satellite.z >= 0 || outsidePlanet)

                    );

                });

        }


        canvas.addEventListener("pointermove", event => {

            const point = pointerPosition(event);

            targetY = (point.x / W - 0.5) * 1.6;

            targetX = 0.2 +
                (point.y / H - 0.5) * 1.4;

            canvas.style.cursor = findSatellite(point)
                ? "pointer"
                : "grab";

        });


        canvas.addEventListener("pointerleave", () => {

            targetX = 0.2;

            targetY = 0;

        });


        canvas.addEventListener("click", event => {

            const satellite = findSatellite(
                pointerPosition(event)
            );

            if (satellite) {

                selectModule(satellite.index);

            }

        });


        /* =================================================
           19 - TECHNOLOGY SELECTOR BUTTONS
           ================================================= */

        panel.querySelectorAll(
            ".infinity-module-button"
        ).forEach(button => {

            button.addEventListener("click", () => {

                const index = modules.findIndex(

                    module =>
                        module.id === button.dataset.module

                );

                if (index !== -1) {

                    selectModule(index);

                }

            });

        });


        /* =================================================
           20 - HYPERDRIVE CONTROL
           ================================================= */

        function updateControls() {

            panel.classList.toggle(
                "hyperdrive-active",
                hyperdrive
            );

            panel.classList.toggle(
                "infinity-paused",
                paused
            );

            const boostButton = get("infinity-hyperdrive");

            boostButton.setAttribute(
                "aria-pressed",
                String(hyperdrive)
            );

            boostButton.querySelector("span").textContent =
                hyperdrive ? "Normal Mode" : "Hyperdrive";


            const pauseButton = get("infinity-pause");

            pauseButton.setAttribute(
                "aria-pressed",
                String(paused)
            );

            pauseButton.querySelector("span").textContent =
                paused ? "Resume" : "Pause";

            pauseButton.querySelector("i").className =
                paused
                    ? "fa-solid fa-play"
                    : "fa-solid fa-pause";


            get("infinity-speed").textContent =
                paused ? "0.0x" : hyperdrive ? "6.0x" : "1.0x";


            get("infinity-field-status").textContent =
                paused
                    ? "PAUSED"
                    : hyperdrive
                        ? "HYPERDRIVE"
                        : "STABLE";


            get("infinity-status-text").textContent =
                paused
                    ? "QUANTUM SYSTEM PAUSED"
                    : hyperdrive
                        ? "HYPERDRIVE ENGAGED"
                        : "QUANTUM INTELLIGENCE ACTIVE";


            const energy = hyperdrive ? 100 : 85;

            get("infinity-energy-value").textContent =
                energy + "%";

            get("infinity-energy-fill").style.width =
                energy + "%";

            if (paused) {

                get("infinity-fps").textContent = "0";

            }

        }


        get("infinity-hyperdrive")
            .addEventListener("click", () => {

                hyperdrive = !hyperdrive;

                updateControls();

                renderUniverse();

            });


        /* =================================================
           21 - PAUSE AND RESUME
           ================================================= */

        get("infinity-pause")
            .addEventListener("click", () => {

                paused = !paused;

                updateControls();

                if (paused) {

                    stopAnimation();

                } else {

                    startAnimation();

                }

            });


        /* =================================================
           22 - RESET UNIVERSE
           ================================================= */

        get("infinity-reset")
            .addEventListener("click", () => {

                time = 0;

                hyperdrive = false;

                selectedModule = -1;

                rotationX = targetX = 0.2;

                rotationY = targetY = 0;


                get("infinity-module-title").textContent =
                    "NEXUS INFINITY";


                get("infinity-module-description").textContent =
                    "Explore the multidimensional universe. Move your pointer to influence the orbital field and select a technology satellite.";


                const icon = document.createElement("i");

                icon.className = "fa-solid fa-atom";

                get("infinity-module-icon").replaceChildren(icon);

                get("infinity-module-icon").style.color =
                    "#ffffff";


                const link = get("infinity-module-link");

                link.href = "skills.html";

                link.textContent = "Explore Technology →";


                panel.querySelectorAll(
                    ".infinity-module-button"
                ).forEach(button => {

                    button.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });


                updateControls();

                renderUniverse();

            });


        /* =================================================
           23 - FULLSCREEN MODE
           ================================================= */

        const fullscreenButton = get("infinity-fullscreen");

        if (!panel.requestFullscreen) {

            fullscreenButton.disabled = true;

            fullscreenButton.title =
                "Fullscreen is unavailable in this browser";

        } else {

            fullscreenButton.addEventListener(
                "click",
                async () => {

                    try {

                        if (document.fullscreenElement === panel) {

                            await document.exitFullscreen();

                        } else {

                            await panel.requestFullscreen();

                        }

                    } catch (error) {

                        console.warn(
                            "Fullscreen unavailable:",
                            error
                        );

                    }

                }
            );

        }


        document.addEventListener(
            "fullscreenchange",
            () => {

                const expanded =
                    document.fullscreenElement === panel;

                fullscreenButton.querySelector("span")
                    .textContent =
                    expanded ? "Exit" : "Expand";

                fullscreenButton.querySelector("i")
                    .className =
                    expanded
                        ? "fa-solid fa-compress"
                        : "fa-solid fa-expand";

            }
        );


        /* =================================================
           24 - PERFORMANCE OPTIMIZATION
           ================================================= */

        document.addEventListener(
            "visibilitychange",
            () => {

                if (document.hidden) {

                    stopAnimation();

                } else {

                    startAnimation();

                }

            }
        );


        /* =================================================
           25 - INITIALIZE NEXUS INFINITY
           ================================================= */

        updateControls();

        renderUniverse();

        startAnimation();

        console.log(
            "NEXUS Infinity Orbital Engine Initialized"
        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeInfinity
        );

    } else {

        initializeInfinity();

    }

})();


/* =========================================================
   END OF NEXUS INFINITY ORBITAL ENGINE
   ========================================================= */


/* =========================================================
   GITHUB INTELLIGENCE AND LIVE SYSTEM CLOCK
   ========================================================= */
(function () {
    'use strict';
    const owner = 'YearUpUnited-LTCA-Fall26-G07-shiwlaraz';
    const api = 'https://api.github.com';
    const get = id => document.getElementById(id);
    function init() {
        const clock = get('live-clock');
        if (clock) {
            const tick = () => clock.textContent = new Date().toLocaleTimeString('en-US', {hour12:false});
            tick(); setInterval(tick, 1000);
        }
        const activity = get('github-activity');
        if (!activity || activity.dataset.githubInitialized) return;
        activity.dataset.githubInitialized = 'true';
        const repoCount = get('repository-count'), commitCount = get('commit-count');
        const label = (el, value) => { if (el) el.textContent = value; };
        const legend = activity.parentElement.querySelector('.activity-legend');
        if (legend) legend.hidden = true;
        const commitLabel = commitCount?.parentElement?.querySelector('p');
        if (commitLabel) commitLabel.textContent = 'Recent Push Events';
        const repoLabel = repoCount?.parentElement?.querySelector('p');
        if (repoLabel) repoLabel.textContent = 'Public Repositories';
        const make = (tag, text) => { const el = document.createElement(tag); if (text !== undefined) el.textContent = text; return el; };
        const status = make('p', 'Connecting to GitHub…');
        status.setAttribute('role','status');
        const content = make('div');
        const refresh = make('button','Refresh GitHub data');
        refresh.type = 'button'; refresh.className = 'infinity-control';
        refresh.style.minHeight = '36px'; refresh.style.marginTop = '12px';
        activity.replaceChildren(status, content, refresh);
        async function request(path) {
            const response = await fetch(api + path, {headers:{Accept:'application/vnd.github+json'}, ...(typeof AbortSignal.timeout === 'function' ? {signal:AbortSignal.timeout(15000)} : {})});
            if (!response.ok) throw new Error('GitHub HTTP ' + response.status);
            return response;
        }
        async function pages(path, limit = 10) {
            const all = [];
            for (let page = 1; page <= limit; page++) {
                const res = await request(path + (path.includes('?')?'&':'?') + 'per_page=100&page=' + page);
                const data = await res.json();
                if (!Array.isArray(data)) throw new Error('Unexpected GitHub response');
                all.push(...data);
                if (!(res.headers.get('Link') || '').includes('rel="next"') && data.length < 100) return {all, capped:false};
                if (data.length < 100) return {all,capped:false};
            }
            return {all,capped:true};
        }
        let busy = false;
        async function sync() {
            if (busy) return;
            busy = true; refresh.disabled = true;
            status.textContent = 'Synchronizing public GitHub data…';
            const results = await Promise.allSettled([
                pages('/orgs/' + owner + '/repos?sort=updated&type=public').catch(() => pages('/users/' + owner + '/repos?sort=updated&type=owner')),
                pages('/orgs/' + owner + '/events', 3).catch(() => pages('/users/' + owner + '/events/public', 3))
            ]);
            content.replaceChildren();
            const [repos, events] = results;
            if (repos.status === 'fulfilled') {
                const {all,capped} = repos.value;
                label(repoCount, all.length + (capped?'+':''));
                content.append(make('h3','Recently updated public repositories'));
                if (!all.length) content.append(make('p','No public repositories returned.'));
                const list = make('ul');
                all.slice(0,5).forEach(repo => {
                    const li = make('li'); const a = make('a',repo.name);
                    a.href = 'https://github.com/' + encodeURIComponent(owner) + '/' + encodeURIComponent(repo.name);
                    a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = 'view-all-link';
                    li.append(a, document.createTextNode(repo.language ? ' — ' + repo.language : '')); list.append(li);
                }); content.append(list);
                const counts = new Map();
                all.forEach(r => {if(r.language) counts.set(r.language,(counts.get(r.language)||0)+1);});
                if(counts.size) content.append(make('p','Primary languages by repository: '+ [...counts].sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' ('+v+')').join(' · ')));
            } else { label(repoCount,'--'); content.append(make('p','Repository data unavailable: '+repos.reason.message)); }
            if (events.status === 'fulfilled') {
                const pushes = events.value.all.filter(e=>e.type==='PushEvent');
                label(commitCount,String(pushes.length));
                content.append(make('h3','Public push activity — last 28 UTC days'));
                const counts = new Map();
                pushes.forEach(e=>{const d=e.created_at?.slice(0,10);if(d)counts.set(d,(counts.get(d)||0)+1);});
                const grid = make('div'); grid.className='contribution-grid';
                const today = new Date(); today.setUTCHours(0,0,0,0);
                for(let i=27;i>=0;i--){
                    const d=new Date(today.getTime()-i*86400000).toISOString().slice(0,10);
                    const n=counts.get(d)||0; const cell=make('span');
                    cell.className='contribution-day level-'+Math.min(4,n);
                    cell.title=d+': '+n+' observed public push events'; cell.setAttribute('aria-label',cell.title); grid.append(cell);
                }
                grid.setAttribute('role','img'); grid.setAttribute('aria-label','28-day observed public push activity');
                content.append(grid,make('p','Only events returned by GitHub are shown. Empty days mean no observed events, not necessarily no work. Push events are not commit counts.'));
            } else {label(commitCount,'--');content.append(make('p','Public activity unavailable: '+events.reason.message));}
            status.textContent = (results.every(r=>r.status==='fulfilled')?'Last synchronized: ':'Sync incomplete — attempted: ')+new Date().toLocaleString();
            busy=false; refresh.disabled=false;
        }
        refresh.addEventListener('click',sync);
        sync();
        setInterval(()=>{if(!document.hidden)sync();},15*60*1000);
    }
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
