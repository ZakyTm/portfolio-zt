import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { createStage } from "teardown-kit/stage3d.js";
import { WILAYAS, VIEWBOX } from "./wilayas.js";

/* ------------------------------------------------------------------ config --- */

const CLIENTS = { "16": 2, "35": 3, "42": 1, "09": 1 };
const RESIDENCE = new Set(["16", "35", "42"]);

const UI = {
    en: {
        brand: "ATLAS",
        sub: "/ ALGERIA",
        kicker: "69 WILAYAS · CLIENT FOOTPRINT",
        title: "Where the work happens",
        lead: "A country as a terrain. Hover a wilaya to read it, click to pin it.",
        hint: "DRAG TO ORBIT · SCROLL TO ZOOM · HOVER A WILAYA",
        readout: "WILAYA",
        idle: "ALGERIA",
        idleDesc: "Pick a wilaya from the map. Residence and client regions are marked.",
        code: "CODE",
        clients: "CLIENTS",
        residence: "RESIDENCE",
        none: "No clients yet",
        one: "1 active client",
        many: (n) => `${n} active clients`,
        legend: { residence: "RESIDENCE", client: "CLIENTS", other: "OTHER" },
        tools: { tour: "AUTO TOUR", reset: "RESET VIEW" },
        about: "BACK TO PORTFOLIO",
        back: "CORTEX →",
    },
    fr: {
        brand: "ATLAS",
        sub: "/ ALGÉRIE",
        kicker: "69 WILAYAS · PRÉSENCE CLIENTS",
        title: "Là où le travail se passe",
        lead: "Un pays comme un relief. Survolez une wilaya, cliquez pour l'épingler.",
        hint: "GLISSER POUR ORBITER · MOLETTE POUR ZOOMER · SURVOLER UNE WILAYA",
        readout: "WILAYA",
        idle: "ALGÉRIE",
        idleDesc: "Choisissez une wilaya sur la carte. Résidence et clients sont marqués.",
        code: "CODE",
        clients: "CLIENTS",
        residence: "RÉSIDENCE",
        none: "Aucun client",
        one: "1 client actif",
        many: (n) => `${n} clients actifs`,
        legend: { residence: "RÉSIDENCE", client: "CLIENTS", other: "AUTRE" },
        tools: { tour: "VISITE AUTO", reset: "RÉINITIALISER" },
        about: "RETOUR AU PORTFOLIO",
        back: "CORTEX →",
    },
};

const lang = new URLSearchParams(location.search).get("lang") === "fr" ? "fr" : "en";
const t = UI[lang];
const forceMotion = new URLSearchParams(location.search).get("motion") === "1";
const reduceMotion = !forceMotion && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------- stage --- */

const app = document.getElementById("app");
const canvas = document.createElement("canvas");
canvas.id = "gl";
app.appendChild(canvas);

const st = createStage(
    canvas,
    { viewport: () => ({ top: 0, bottom: 0 }) },
    { bg: "#070d16", fov: 32, bloom: { strength: 0.6, radius: 0.55, threshold: 0.5 } }
);
const { scene, camera } = st;
scene.fog = new THREE.Fog(0x070d16, 24, 46);

scene.add(new THREE.HemisphereLight(0x9fdcff, 0x071018, 1.15));
scene.add(new THREE.AmbientLight(0x6fb6d8, 0.4));

const key = new THREE.DirectionalLight(0xd6f2ff, 2.4);
key.position.set(4, 6, 10);
scene.add(key);

const rim = new THREE.DirectionalLight(0x2b8fc4, 1.3);
rim.position.set(-8, -5, -4);
scene.add(rim);

const fill = new THREE.DirectionalLight(0x1a4a66, 0.8);
fill.position.set(0, -8, 5);
scene.add(fill);

/* ---------------------------------------------------------------- geometry --- */

const loader = new SVGLoader();
const svgText = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">${WILAYAS.map(
    (w) => `<path id="${w.id}" d="${w.d}"/>`
).join("")}</svg>`;

const parsed = loader.parse(svgText);
const meta = new Map(WILAYAS.map((w) => [w.id, w]));

const DEPTH = 240;
const raw = new Map();

for (const path of parsed.paths) {
    const id = path.userData?.node?.id;
    if (!id || !meta.has(id)) continue;
    const shapes = path.toShapes(true);
    if (!shapes.length) continue;
    const geo = new THREE.ExtrudeGeometry(shapes, {
        depth: DEPTH,
        curveSegments: 6,
        bevelEnabled: true,
        bevelThickness: 60,
        bevelSize: 34,
        bevelSegments: 2,
    });
    geo.rotateX(Math.PI);
    raw.set(id, { geo, shapes });
}

const union = new THREE.Box3();
for (const { geo } of raw.values()) {
    geo.computeBoundingBox();
    union.union(geo.boundingBox);
}
const origin = union.getCenter(new THREE.Vector3());
const dims = union.getSize(new THREE.Vector3());
const SCALE = 9.4 / dims.x;
const mapHeight = dims.y * SCALE;

const place = (g) => {
    g.translate(-origin.x, -origin.y, 0);
    g.scale(SCALE, SCALE, SCALE);
};

const startAspect = Math.max(0.3, canvas.clientWidth / Math.max(1, canvas.clientHeight));
const HOME_PITCH = startAspect < 0.85 ? -0.8 : -0.98;
const HOME_YAW = -0.16;

const pivot = new THREE.Group();
pivot.rotation.set(HOME_PITCH, HOME_YAW, 0);
scene.add(pivot);

const map = new THREE.Group();
pivot.add(map);

const grid = new THREE.GridHelper(26, 26, 0x173a4e, 0x173a4e);
grid.rotation.x = Math.PI / 2;
grid.position.z = -1.7;
grid.material.transparent = true;
grid.material.opacity = 0.26;
pivot.add(grid);

const BASE = new THREE.Color(0x1b4258);
const BASE_RES = new THREE.Color(0x17494f);
const BASE_CLIENT = new THREE.Color(0x1d4d6e);
const HOT = new THREE.Color(0x1e5d7d);
const SEL = new THREE.Color(0x22708f);
const ACCENT = new THREE.Color(0x38bdf8);

const entries = new Map();
const meshes = [];

for (const [id, { geo, shapes }] of raw) {
    place(geo);
    geo.computeVertexNormals();

    const isRes = RESIDENCE.has(id);
    const hasClients = !!CLIENTS[id];

    const material = new THREE.MeshStandardMaterial({
        color: (isRes ? BASE_RES : hasClients ? BASE_CLIENT : BASE).clone(),
        roughness: 0.52,
        metalness: 0.12,
        emissive: new THREE.Color(0x0f435e),
        emissiveIntensity: 0.5,
        side: THREE.FrontSide,
    });

    const mesh = new THREE.Mesh(geo, material);
    mesh.userData.id = id;
    mesh.userData.base = material.color.clone();
    map.add(mesh);
    meshes.push(mesh);

    const lineMat = new THREE.LineBasicMaterial({
        color: 0x7cc7e6,
        transparent: true,
        opacity: 0.62,
    });
    const lines = new THREE.Group();
    for (const shape of shapes) {
        const pts = shape
            .getPoints(90)
            .map((p) => new THREE.Vector3(p.x, p.y, 2));
        const lg = new THREE.BufferGeometry().setFromPoints(pts);
        lg.rotateX(Math.PI);
        place(lg);
        lines.add(new THREE.Line(lg, lineMat));
    }
    map.add(lines);

    geo.computeBoundingBox();
    const center = geo.boundingBox.getCenter(new THREE.Vector3());

    const entry = {
        id,
        mesh,
        material,
        lineMat,
        center,
        base: mesh.userData.base,
        lift: 0,
        glow: 0,
    };

    if (hasClients) {
        const marker = new THREE.Mesh(
            new THREE.SphereGeometry(0.035, 10, 10),
            new THREE.MeshBasicMaterial({
                color: 0x7dd3fc,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            })
        );
        marker.position.copy(center).setZ(0.16);
        mesh.add(marker);
        entry.marker = marker;
    }

    entries.set(id, entry);
}

/* ---------------------------------------------------------------- controls --- */

const fov = 32;
const fitDistance = () => {
    const aspect = Math.max(0.3, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const tan = Math.tan((fov * Math.PI) / 360);
    const vFit = (mapHeight * 1.35) / (2 * tan);
    const hFit = (9.4 * 1.12) / (2 * tan * aspect);
    return Math.max(13, vFit, hFit);
};

const cameraHome = new THREE.Vector3(0, 0, fitDistance());
camera.position.copy(cameraHome);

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
let hovered = null;
let selected = null;
let tourOn = !reduceMotion;
let idle = 0;
let tourStamp = performance.now();
let tourIndex = -1;
let userZoom = false;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const pickAt = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(meshes, false);
    return hits.length ? hits[0].object.userData.id : null;
};

/* -------------------------------------------------------------------- HUD ---- */

app.insertAdjacentHTML(
    "beforeend",
    `<div class="b-glow" aria-hidden="true"></div>
    <div class="hud b-hud">
      <div class="b-hdr">
        <div class="b-mark">ZT.</div>
        <div class="b-brand">${t.brand}<span>${t.sub}</span></div>
        <div class="b-kicker">${t.kicker}</div>
        <a class="b-back b-link" href="/brain" target="_top">${t.back}</a>
        <button class="b-back" data-back>${t.about}</button>
      </div>

      <div class="b-intro">
        <h1>${t.title}</h1>
        <p>${t.lead}</p>
      </div>

      <div class="b-card">
        <div class="b-card-k">${t.readout}</div>
        <div class="b-card-t" data-title>${t.idle}</div>
        <div class="b-card-s" data-sub></div>
        <div class="b-card-d" data-desc>${t.idleDesc}</div>
        <div class="b-card-m">
          <div><span>${t.code}</span><b data-code>—</b></div>
          <div><span>${t.clients}</span><b data-clients>—</b></div>
        </div>
      </div>

      <div class="b-legend">
        <div><i class="k-res"></i>${t.legend.residence}</div>
        <div><i class="k-cli"></i>${t.legend.client}</div>
        <div><i class="k-oth"></i>${t.legend.other}</div>
      </div>

      <div class="b-tools">
        <button class="b-tool" data-tour>${t.tools.tour}</button>
        <button class="b-tool ghost" data-reset>${t.tools.reset}</button>
      </div>

      <div class="b-hint">${t.hint}</div>
      <div class="b-tip" data-tip></div>
    </div>`
);

const $ = (sel) => app.querySelector(sel);
const cardTitle = $("[data-title]");
const cardSub = $("[data-sub]");
const cardDesc = $("[data-desc]");
const cardCode = $("[data-code]");
const cardClients = $("[data-clients]");
const tip = $("[data-tip]");
const toolTour = $("[data-tour]");

const setPressed = (el, on) => el.classList.toggle("on", on);

function clientsLabel(n) {
    if (!n) return t.none;
    return n === 1 ? t.one : t.many(n);
}

function select(id) {
    selected = id;
    const e = id && entries.get(id);
    if (!e) {
        cardTitle.textContent = t.idle;
        cardSub.textContent = "";
        cardDesc.textContent = t.idleDesc;
        cardCode.textContent = "—";
        cardClients.textContent = "—";
        return;
    }
    const w = meta.get(id);
    const n = CLIENTS[id] || 0;
    cardTitle.textContent = w.latin.toUpperCase();
    cardSub.innerHTML = `<span dir="rtl">${w.arabic}</span> · ${id}`;
    cardDesc.textContent = clientsLabel(n) + (RESIDENCE.has(id) ? ` · ${t.residence}` : "");
    cardCode.textContent = id;
    cardClients.textContent = n ? String(n) : "—";
    idle = 0;
}

canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    idle = 0;
    canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
    if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        targetYaw += dx * 0.006;
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -1.42, -0.3);
        idle = 0;
        canvas.style.cursor = "grabbing";
        return;
    }

    const id = pickAt(e.clientX, e.clientY);
    hovered = id;
    canvas.style.cursor = id ? "pointer" : "grab";

    if (id) {
        const w = meta.get(id);
        const n = CLIENTS[id] || 0;
        tip.innerHTML = `<b>${w.latin.toUpperCase()}</b><span>${id} · ${
            n ? clientsLabel(n) : t.none
        }</span>`;
        tip.classList.add("on");
        const rect = canvas.getBoundingClientRect();
        tip.style.transform = `translate(${e.clientX - rect.left + 16}px, ${
            e.clientY - rect.top + 16
        }px)`;
    } else {
        tip.classList.remove("on");
    }
});

const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    canvas.style.cursor = "grab";
    if (moved < 8) {
        const id = pickAt(e.clientX, e.clientY);
        tourOn = false;
        setPressed(toolTour, false);
        select(id === selected ? null : id);
    }
    idle = 0;
};
canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", () => {
    dragging = false;
});
canvas.addEventListener("pointerleave", () => {
    hovered = null;
    tip.classList.remove("on");
});

canvas.addEventListener(
    "wheel",
    (e) => {
        e.preventDefault();
        targetDistance = THREE.MathUtils.clamp(targetDistance + e.deltaY * 0.012, 11, 32);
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
        targetDistance = THREE.MathUtils.clamp(targetDistance - (d - pinch) * 0.03, 11, 32);
        pinch = d;
        userZoom = true;
        e.preventDefault();
    }
});

addEventListener("keydown", (e) => {
    if (e.key === "Escape") select(null);
});

toolTour.addEventListener("click", () => {
    tourOn = !tourOn;
    setPressed(toolTour, tourOn);
    idle = 0;
});

$("[data-reset]").addEventListener("click", () => {
    targetYaw = HOME_YAW;
    targetPitch = HOME_PITCH;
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

const tourOrder = ["16", "35", "42", "09"];

select(null);
setPressed(toolTour, tourOn);

/* -------------------------------------------------------------------- loop --- */

const clock = new THREE.Clock();

function update(dt) {
    const time = clock.elapsedTime;

    if (!userZoom) targetDistance = fitDistance();

    if (tourOn && !dragging) {
        targetYaw += dt * 0.05;
        if (performance.now() - tourStamp > 4600) {
            tourStamp = performance.now();
            tourIndex = (tourIndex + 1) % tourOrder.length;
            select(tourOrder[tourIndex]);
        }
    } else if (!dragging && !reduceMotion) {
        idle += dt;
        if (idle > 10 && !tourOn) targetYaw += dt * 0.035;
    }

    yaw += (targetYaw - yaw) * Math.min(1, dt * 6);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 6);
    pivot.rotation.set(pitch, yaw, 0);

    distance += (targetDistance - distance) * Math.min(1, dt * 5);
    camera.position.z = distance;

    for (const e of entries.values()) {
        const isSel = selected === e.id;
        const isHov = hovered === e.id;

        const liftTarget = isSel ? 0.16 : isHov ? 0.04 : 0;
        e.lift += (liftTarget - e.lift) * Math.min(1, dt * 8);
        e.mesh.position.z = e.lift;

        const colorTarget = isSel ? SEL : isHov ? HOT : e.base;
        e.material.color.lerp(colorTarget, Math.min(1, dt * 9));
        e.material.emissive.lerp(isSel || isHov ? ACCENT : new THREE.Color(0x0a2f45), Math.min(1, dt * 9));
        e.material.emissiveIntensity +=
            ((isSel ? 0.9 : isHov ? 0.55 : 0.32) - e.material.emissiveIntensity) *
            Math.min(1, dt * 9);

        const lineTarget = isSel ? 1 : isHov ? 0.9 : 0.62;
        e.lineMat.opacity += (lineTarget - e.lineMat.opacity) * Math.min(1, dt * 9);
        e.lineMat.color.lerp(isSel || isHov ? ACCENT : new THREE.Color(0x4f9fc4), Math.min(1, dt * 9));

        if (e.marker && !reduceMotion) {
            const s = 1 + Math.sin(time * 2.2 + Number(e.id)) * 0.28;
            e.marker.scale.setScalar(s);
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
