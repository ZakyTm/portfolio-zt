// Builds the 3D sims (brain + Algeria atlas) with the locally installed
// teardown skill and copies each standalone page into public/.
//
//   node scripts/build-sims.mjs      (or: npm run build:sims)
//
// The sims are compiled from inside the skill's sims/ folder so that each sim
// and the kit resolve the same copy of three.js.
import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readdirSync,
    statSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
import path from "node:path";

const here = process.cwd();
const skill =
    process.env.TEARDOWN_SKILL || path.join(homedir(), ".claude", "skills", "teardown");
const sims = path.join(skill, "sims");

const SIMS = [
    { dir: "brain-sim", dest: path.join(here, "public", "brain-sim", "brain.html") },
    { dir: "algeria-sim", dest: path.join(here, "public", "algeria-sim", "algeria.html") },
];

if (!existsSync(path.join(sims, "build.mjs"))) {
    console.error(
        `[build:sims] teardown skill not found at ${skill}\n` +
            `Install it with: git clone <teardown repo> "${skill}"`
    );
    process.exit(1);
}

execFileSync(process.execPath, [path.join(here, "scripts", "gen-algeria-paths.mjs")], {
    stdio: "inherit",
});

for (const sim of SIMS) {
    const from = path.join(here, sim.dir);
    const to = path.join(sims, sim.dir);
    mkdirSync(to, { recursive: true });

    for (const file of readdirSync(from)) {
        if (!statSync(path.join(from, file)).isFile()) continue;
        copyFileSync(path.join(from, file), path.join(to, file));
    }
    console.log(`[build:sims] synced ${sim.dir} -> ${to}`);

    execFileSync(process.execPath, [path.join(sims, "build.mjs"), sim.dir], {
        stdio: "inherit",
        cwd: here,
    });

    const out = path.join(here, "teardown-out", "dist", `${sim.dir}.html`);
    if (!existsSync(out)) {
        console.error(`[build:sims] expected ${out}`);
        process.exit(1);
    }
    mkdirSync(path.dirname(sim.dest), { recursive: true });
    copyFileSync(out, sim.dest);
    console.log(`[build:sims] wrote ${sim.dest}`);
}
