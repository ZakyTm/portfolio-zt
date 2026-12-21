import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Zakaria Toumi — Systems, Full-Stack & AI/ML Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px",
                    background:
                        "linear-gradient(135deg, #0b1220 0%, #0f172a 48%, #082f49 100%)",
                    color: "#e2e8f0",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                        <div
                            style={{
                                display: "flex",
                                width: "64px",
                                height: "64px",
                                borderRadius: "16px",
                                background: "#38bdf8",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#0b1220",
                                fontSize: "28px",
                                fontWeight: 700,
                            }}
                        >
                            ZT
                        </div>
                        <div
                            style={{
                                display: "flex",
                                fontSize: "22px",
                                letterSpacing: "0.18em",
                                color: "#7dd3fc",
                            }}
                        >
                            ZAKARIA TOUMI
                        </div>
                    </div>
                    <div style={{ display: "flex", fontSize: "20px", color: "#64748b" }}>
                        Boumerdes, Algeria
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: "70px",
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: "-0.03em",
                        }}
                    >
                        Systems · Full-Stack
                    </div>
                    <div
                        style={{
                            display: "flex",
                            fontSize: "70px",
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: "-0.03em",
                            color: "#38bdf8",
                        }}
                    >
                        AI/ML Engineer
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "22px",
                        color: "#94a3b8",
                    }}
                >
                    <div style={{ display: "flex" }}>
                        Building reliable systems, automation &amp; intelligent apps.
                    </div>
                    <div style={{ display: "flex" }}>github.com/ZakyTm</div>
                </div>
            </div>
        ),
        size
    );
}
