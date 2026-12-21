import type { Metadata } from "next";
import SimFrame from "@/components/atlas/SimFrame";

export const metadata: Metadata = {
    title: "CORTEX — 3D Brain Teardown",
    description:
        "An interactive 3D teardown of the brain: isolate each lobe, cut the model open and read the discipline behind every region.",
    alternates: { canonical: "/brain" },
    openGraph: {
        title: "CORTEX — 3D Brain Teardown",
        description:
            "Isolate a lobe, cut the model open, follow the signal. An interactive 3D map of the disciplines behind the work.",
        url: "/brain",
        type: "website",
    },
};

export default function BrainPage() {
    return (
        <main className="relative h-[100svh] w-full overflow-hidden bg-[#070d16]">
            <SimFrame src="/brain-sim/brain.html" title="Interactive 3D brain teardown" />
        </main>
    );
}
