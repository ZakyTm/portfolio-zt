import type { Metadata } from "next";
import SimFrame from "@/components/atlas/SimFrame";

export const metadata: Metadata = {
    title: "ATLAS — Algeria in 3D",
    description:
        "A 3D atlas of Algeria: orbit the map, hover a wilaya and read the client footprint across all 69 regions.",
    alternates: { canonical: "/algeria" },
    openGraph: {
        title: "ATLAS — Algeria in 3D",
        description:
            "A country as a terrain. Orbit the map, read every wilaya, follow the client footprint.",
        url: "/algeria",
        type: "website",
    },
};

export default function AlgeriaPage() {
    return (
        <main className="relative h-[100svh] w-full overflow-hidden bg-[#070d16]">
            <SimFrame src="/algeria-sim/algeria.html" title="Interactive 3D atlas of Algeria" />
        </main>
    );
}
