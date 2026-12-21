import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { createStage } from "teardown-kit/stage3d.js";
import { PATHS, REGIONS, UI } from "./paths.js";

const app = document.getElementById("app");
const lang = new URLSearchParams(location.search).get("lang") === "fr" ? "fr" : "en";
const t = UI[lang];
const forceMotion = new URLSearchParams(location.search).get("motion") === "1";
const reduceMotion = !forceMotion && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------------- stage ---- */

const canvas = document.createElement("canvas");
canvas.id = "gl";
app.appendChild(canvas);

const st = createStage(
    canvas,
    { viewport: () => ({ top: 0, bottom: 0 }) },
    { bg: "#070d16", fov: 32, bloom: { strength: 0.62, radius: 0.55, threshold: 0.55 } }
);
const { scene, camera, renderer } = st;
renderer.localClippingEnabled = true;
scene.fog = new THREE.Fog(0x070d16, 16, 34);

scene.add(new THREE.HemisphereLight(0x9fdcff, 0x071018, 0.85));

const key = new THREE.DirectionalLight(0xd6f2ff, 2.2);
key.position.set(5, 7, 9);
scene.add(key);

const rim = new THREE.DirectionalLight(0x2b8fc4, 1.1);
rim.position.set(-7, -4, -5);
scene.add(rim);

const fill = new THREE.DirectionalLight(0x1a4a66, 0.9);
fill.position.set(0, -8, 4);
scene.add(fill);

/* ------------------------------------------------------------- geometry ---- */

const loader = new SVGLoader();
const DEPTH = 0.62;
const SUB_DEPTH = 0.44;

const shapes = {};
for (const [id, d] of Object.entries(PATHS)) {
    const parsed = loader.parse(
        `<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`
    );
    shapes[id] = parsed.paths[0].toShapes(true)[0];
}

const raw = {};
for (const id of Object.keys(PATHS)) {
    const depth = id === "cerebellum" || id === "stem" ? SUB_DEPTH : DEPTH;
    const geo = new THREE.ExtrudeGeometry(shapes[id], {
        depth,
        curveSegments: 26,
        bevelEnabled: true,
        bevelThickness: 0.1,
        bevelSize: 0.085,
        bevelSegments: 4,
    });
    geo.rotateX(Math.PI);
    raw[id] = geo;
}

const union = new THREE.Box3();
Object.values(raw).forEach((g) => {
    g.computeBoundingBox();
    union.union(g.boundingBox);
});
const origin = union.getCenter(new THREE.Vector3());
const dims = union.getSize(new THREE.Vector3());
const SCALE = 7.7 / dims.x;
const brainHeight = dims.y * SCALE;

const place = (g) => {
    g.translate(-origin.x, -origin.y, -origin.z);
    g.scale(SCALE, SCALE, SCALE);
};

const outline = (id, z) => {
    const pts = shapes[id].getPoints(150).map((p) => new THREE.Vector3(p.x, p.y, z));
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    g.rotateX(Math.PI);
    place(g);
    return g;
};

const clipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 100);
let cut = 0; // 0 = closed, 1 = fully sectioned
let cutTarget = 0;

const pivot = new THREE.Group();
pivot.rotation.set(0.1, -0.55, 0);
scene.add(pivot);

const brain = new THREE.Group();
pivot.add(brain);

const nodes = {};

for (const region of REGIONS) {
    const id = region.id;
    const isSub = id === "cerebellum" || id === "stem";

    const geo = raw[id];
    place(geo);
    geo.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
        color: 0x123049,
        roughness: 0.4,
        metalness: 0.5,
        emissive: new THREE.Color(0x0a2f45),
        emissiveIntensity: 0.5,
        side: THREE.FrontSide,
        transparent: true,
        opacity: 0.7,
        clippingPlanes: [clipPlane],
    });

    const mesh = new THREE.Mesh(geo, material);
    mesh.userData.region = id;

    const lineMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.42,
        clippingPlanes: [clipPlane],
    });

    const group = new THREE.Group();
    group.add(mesh);
    group.add(new THREE.LineLoop(outline(id, -1), lineMat));
    group.add(new THREE.LineLoop(outline(id, (isSub ? SUB_DEPTH : DEPTH) + 1), lineMat));

    const baseZ = isSub ? -0.2 : 0;
    group.position.z = baseZ;
    brain.add(group);

    geo.computeBoundingBox();
    const c = geo.boundingBox.getCenter(new THREE.Vector3());
    const dir = new THREE.Vector2(c.x, c.y);
    if (dir.length() > 0.001) dir.normalize();

    nodes[id] = {
        id,
        group,
        mesh,
        material,
        lineMat,
        baseZ,
        base: new THREE.Vector3(0, 0, baseZ),
        dir,
        lift: 0,
        explode: 0,
        opacity: 1,
    };
}

/* -------------------------------------------------------- neural lattice ---- */

const ctx = document.createElement("canvas").getContext("2d");
const lobePaths = ["frontal", "parietal", "temporal", "occipital"].map(
    (id) => new Path2D(PATHS[id])
);

let seed = 913733;
const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
};

const svgPoints = [];
let guard = 0;
while (svgPoints.length < 120 && guard++ < 80000) {
    const x = 30 + rand() * 520;
    const y = 24 + rand() * 350;
    if (lobePaths.some((p) => ctx.isPointInPath(p, x, y))) svgPoints.push([x, y]);
}

const toWorld = (x, y) =>
    new THREE.Vector3((x - origin.x) * SCALE, (-y - origin.y) * SCALE, 0);

const points = svgPoints.map(([x, y]) => {
    const p = toWorld(x, y);
    p.z = (rand() - 0.5) * 0.5;
    return p;
});

const segments = [];
const latticeByRegion = { frontal: [], parietal: [], temporal: [], occipital: [] };
const lobeIds = ["frontal", "parietal", "temporal", "occipital"];

for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
        const d = points[i].distanceTo(points[j]);
        if (d >= 0.78) continue;
        const mx = (svgPoints[i][0] + svgPoints[j][0]) / 2;
        const my = (svgPoints[i][1] + svgPoints[j][1]) / 2;
        const idx = lobePaths.findIndex((p) => ctx.isPointInPath(p, mx, my));
        if (idx < 0) continue;
        segments.push([points[i], points[j]]);
        latticeByRegion[lobeIds[idx]].push([points[i], points[j]]);
    }
}

const latticeMats = {};
for (const id of lobeIds) {
    const geo = new THREE.BufferGeometry().setFromPoints(
        latticeByRegion[id].flatMap(([a, b]) => [a, b])
    );
    const mat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        clippingPlanes: [clipPlane],
    });
    brain.add(new THREE.LineSegments(geo, mat));
    latticeMats[id] = mat;
}

const dotGeo = new THREE.SphereGeometry(0.028, 8, 8);
const dotMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    clippingPlanes: [clipPlane],
});
for (const p of points) {
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(p);
    brain.add(dot);
}

const pulseMat = new THREE.MeshBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    clippingPlanes: [clipPlane],
});
const pulses = [];
const pulseGeo = new THREE.SphereGeometry(0.045, 8, 8);
for (let i = 0; i < 14; i++) {
    const link = segments[Math.floor(rand() * segments.length)];
    if (!link) continue;
    const mesh = new THREE.Mesh(pulseGeo, pulseMat);
    brain.add(mesh);
    pulses.push({ mesh, a: link[0], b: link[1], phase: rand(), speed: 0.16 + rand() * 0.2 });
}

/* -------------------------------------------------------------- controls ---- */

const FOV = 32;
const fitDistance = () => {
    const aspect = Math.max(0.3, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const tan = Math.tan((FOV * Math.PI) / 360);
    const vFit = (brainHeight * 1.55) / (2 * tan);
    const hFit = (7.7 * 1.08) / (2 * tan * aspect);
    return Math.max(vFit, hFit);
};

const cameraHome = new THREE.Vector3(0, 0.15, fitDistance());
camera.position.copy(cameraHome);
camera.lookAt(0, 0, 0);

let yaw = pivot.rotation.y;
let pitch = pivot.rotation.x;
let targetYaw = yaw;
let targetPitch = pitch;
let distance = cameraHome.z;
let targetDistance = distance;
let dragging = false;
let moved = 0;
let lastX = 0;
let lastY = 0;
let selected = null;
let tourOn = !reduceMotion;
let idle = 0;
let tourStamp = performance.now();
let tourIndex = -1;
let explodeTarget = 0;
let explode = 0;
let userZoom = false;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const pickAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(
        Object.values(nodes).map((n) => n.mesh),
        false
    );
    return hits.length ? hits[0].object.userData.region : null;
};

canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    idle = 0;
    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    targetYaw += dx * 0.006;
    targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -0.6, 0.6);
    idle = 0;
});

const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (moved < 8) {
        const region = pickAt(e.clientX, e.clientY);
        select(region);
    }
    idle = 0;
};
canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", () => {
    dragging = false;
});

canvas.addEventListener(
    "wheel",
    (e) => {
        e.preventDefault();
        targetDistance = THREE.MathUtils.clamp(targetDistance + e.deltaY * 0.01, 8, 26);
        userZoom = true;
        idle = 0;
    },
    { passive: false }
);

let pinch = null;
canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
        pinch = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
    }
});
canvas.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && pinch) {
        const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
        targetDistance = THREE.MathUtils.clamp(targetDistance - (d - pinch) * 0.03, 8, 26);
        pinch = d;
        userZoom = true;
        e.preventDefault();
    }
});

addEventListener("keydown", (e) => {
    if (e.key === "Escape") select(null);
});

/* -------------------------------------------------------------------- HUD ---- */

app.insertAdjacentHTML(
    "beforeend",
    `<div class="b-glow" aria-hidden="true"></div>
    <div class="hud b-hud">
      <div class="b-hdr">
        <div class="b-mark">ZT.</div>
        <div class="b-brand">${t.brand}<span>${t.sub}</span></div>
        <div class="b-kicker">${t.kicker}</div>
        <a class="b-back b-link" href="/algeria" target="_top">${t.atlas}</a>
        <button class="b-back" data-back>${t.about}</button>
      </div>

      <div class="b-intro">
        <h1>${t.title}</h1>
        <p>${t.lead}</p>
      </div>

      <div class="b-rail" role="listbox" aria-label="Brain regions">
        ${REGIONS.map(
            (r) => `<button class="b-rail-btn" data-region="${r.id}">
              <span class="b-i">${r.index}</span>
              <span class="b-n">${r.label[lang]}</span>
              <span class="b-d"></span>
            </button>`
        ).join("")}
      </div>

      <div class="b-card">
        <div class="b-card-k">${t.readout}</div>
        <div class="b-card-t" data-title>${t.idle}</div>
        <div class="b-card-s" data-skill></div>
        <div class="b-card-d" data-desc>${t.idleDesc}</div>
        <div class="b-card-m">
          <div><span>${t.signals}</span><b data-signals>120</b></div>
          <div><span>${t.depth}</span><b data-depth>—</b></div>
        </div>
      </div>

      <div class="b-tools">
        <button class="b-tool" data-explode>${t.tools.explode}</button>
        <button class="b-tool" data-section>${t.tools.section}</button>
        <button class="b-tool" data-tour>${t.tools.tour}</button>
        <button class="b-tool ghost" data-reset>${t.reset}</button>
      </div>

      <div class="b-hint">${t.hint}</div>
    </div>`
);

const $ = (sel) => app.querySelector(sel);
const cardTitle = $("[data-title]");
const cardSkill = $("[data-skill]");
const cardDesc = $("[data-desc]");
const cardDepth = $("[data-depth]");
const signalsOut = $("[data-signals]");
const railButtons = [...app.querySelectorAll(".b-rail-btn")];
const toolExplode = $("[data-explode]");
const toolSection = $("[data-section]");
const toolTour = $("[data-tour]");

signalsOut.textContent = String(segments.length);

const setPressed = (el, on) => el.classList.toggle("on", on);

function select(id) {
    selected = id;
    railButtons.forEach((b) => {
        b.classList.toggle("active", b.dataset.region === id);
        b.setAttribute("aria-selected", String(b.dataset.region === id));
    });

    const r = REGIONS.find((x) => x.id === id);
    if (!r) {
        cardTitle.textContent = t.idle;
        cardSkill.textContent = "";
        cardDesc.textContent = t.idleDesc;
        cardDepth.textContent = "—";
        return;
    }
    cardTitle.textContent = r.title[lang];
    cardSkill.textContent = r.skill[lang];
    cardDesc.textContent = r.desc[lang];
    cardDepth.textContent = r.metacog[lang].toUpperCase();
    idle = 0;
}

railButtons.forEach((b) =>
    b.addEventListener("click", () => {
        tourOn = false;
        setPressed(toolTour, false);
        select(b.dataset.region === selected ? null : b.dataset.region);
    })
);

toolExplode.addEventListener("click", () => {
    explodeTarget = explodeTarget > 0.5 ? 0 : 1;
    setPressed(toolExplode, explodeTarget > 0.5);
    idle = 0;
});

toolSection.addEventListener("click", () => {
    cutTarget = cutTarget > 0.5 ? 0 : 1;
    setPressed(toolSection, cutTarget > 0.5);
    idle = 0;
});

toolTour.addEventListener("click", () => {
    tourOn = !tourOn;
    setPressed(toolTour, tourOn);
    idle = 0;
});

$("[data-reset]").addEventListener("click", () => {
    targetYaw = -0.55;
    targetPitch = 0.1;
    userZoom = false;
    cameraHome.z = fitDistance();
    targetDistance = cameraHome.z;
    select(null);
    idle = 0;
});

$("[data-back]").addEventListener("click", () => {
    try {
        if (window.top !== window) {
            window.top.location.href = "/";
            return;
        }
    } catch {
        /* cross-origin embed: fall through */
    }
    if (history.length > 1) history.back();
    else location.href = "/";
});

select("frontal");
tourIndex = 0;
setPressed(toolTour, tourOn);

/* ------------------------------------------------------------------- loop ---- */

const clock = new THREE.Clock();
const tmp = new THREE.Vector3();

function update(dt) {
    const time = clock.elapsedTime;

    if (!userZoom) targetDistance = fitDistance();

    if (tourOn && !dragging) {
        targetYaw += dt * 0.055;
        if (performance.now() - tourStamp > 4400) {
            tourStamp = performance.now();
            tourIndex = (tourIndex + 1) % REGIONS.length;
            select(REGIONS[tourIndex].id);
        }
    } else if (!dragging && !reduceMotion) {
        idle += dt;
        if (idle > 9 && !tourOn) {
            targetYaw += dt * 0.04;
        }
    }

    yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 6);
    pivot.rotation.set(pitch, yaw, 0);

    distance += (targetDistance - distance) * Math.min(1, dt * 5);
    camera.position.z = distance;

    explode += (explodeTarget - explode) * Math.min(1, dt * 4);
    cut += (cutTarget - cut) * Math.min(1, dt * 3);

    clipPlane.normal.set(1, 0, 0).applyQuaternion(pivot.quaternion);
    clipPlane.constant = THREE.MathUtils.lerp(14, 0, cut);

    for (const n of Object.values(nodes)) {
        const isSel = selected === n.id;
        const liftTarget = isSel ? 0.06 : 0;
        n.lift += (liftTarget - n.lift) * Math.min(1, dt * 6);

        const ex = explode * (n.id === "cerebellum" || n.id === "stem" ? 0.55 : 1);
        n.group.position.set(
            n.dir.x * ex * 0.95,
            n.dir.y * ex * 0.95,
            n.baseZ + n.lift + ex * 0.22
        );

        const opTarget = selected ? (isSel ? 0.92 : 0.16) : 0.62;
        n.opacity += (opTarget - n.opacity) * Math.min(1, dt * 6);
        n.material.opacity = n.opacity;
        n.material.emissiveIntensity = isSel ? 1.7 : 0.5;
        n.lineMat.color.set(isSel ? 0x7dd3fc : 0x38bdf8);
        n.lineMat.opacity = selected ? (isSel ? 1 : 0.24) : 0.5;
    }

    for (const id of lobeIds) {
        const isSel = selected === id;
        const target = selected ? (isSel ? 0.6 : 0.09) : 0.3;
        latticeMats[id].opacity += (target - latticeMats[id].opacity) * Math.min(1, dt * 7);
    }
    dotMat.opacity += ((selected ? 0.32 : 1) - dotMat.opacity) * Math.min(1, dt * 7);

    if (!reduceMotion) {
        for (const p of pulses) {
            const k = (time * p.speed + p.phase) % 1;
            tmp.lerpVectors(p.a, p.b, k < 0.5 ? k * 2 : 2 - k * 2);
            p.mesh.position.copy(tmp);
            p.mesh.visible = !selected;
        }
    }
}

function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    update(dt);
    st.render();
    requestAnimationFrame(frame);
}

addEventListener("resize", () => {
    st.resize();
    cameraHome.z = fitDistance();
    if (!userZoom) targetDistance = cameraHome.z;
});

st.resize();
frame();
