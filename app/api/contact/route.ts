import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
    name?: unknown;
    email?: unknown;
    message?: unknown;
    company?: unknown;
};

const SITE_EMAIL = "zakaria.toumi.zt@gmail.com";

// Best-effort in-memory rate limit (per server instance).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter(
        (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > RATE_LIMIT_MAX;
}

function asString(value: unknown): string {
    return typeof value === "string" ? value.trim() : "";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
    let body: ContactPayload;

    try {
        body = (await request.json()) as ContactPayload;
    } catch {
        return NextResponse.json(
            { ok: false, code: "invalid_json", message: "Invalid request body." },
            { status: 400 }
        );
    }

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (asString(body.company)) {
        return NextResponse.json({ ok: true });
    }

    const name = asString(body.name);
    const email = asString(body.email);
    const message = asString(body.message);

    if (name.length < 2 || name.length > 100) {
        return NextResponse.json(
            { ok: false, code: "invalid_name", message: "Please enter a valid name." },
            { status: 400 }
        );
    }

    if (!EMAIL_RE.test(email) || email.length > 200) {
        return NextResponse.json(
            { ok: false, code: "invalid_email", message: "Please enter a valid email." },
            { status: 400 }
        );
    }

    if (message.length < 10 || message.length > 5000) {
        return NextResponse.json(
            {
                ok: false,
                code: "invalid_message",
                message: "Message must be between 10 and 5000 characters.",
            },
            { status: 400 }
        );
    }

    const ip =
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        "unknown";

    if (isRateLimited(ip)) {
        return NextResponse.json(
            {
                ok: false,
                code: "rate_limited",
                message: "Too many messages. Please try again later.",
            },
            { status: 429 }
        );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO || SITE_EMAIL;
    const from = process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>";

    // If no email provider is configured, tell the client so it can fall back
    // to opening the visitor's mail client instead of silently failing.
    if (!apiKey) {
        return NextResponse.json(
            {
                ok: false,
                code: "not_configured",
                message: "Email delivery is not configured yet.",
                fallbackEmail: SITE_EMAIL,
            },
            { status: 503 }
        );
    }

    const subject = `Portfolio contact — ${name}`;
    const html = `
        <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0f172a">
            <h2 style="margin:0 0 12px">New message from your portfolio</h2>
            <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin:16px 0 4px"><strong>Message:</strong></p>
            <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
        </div>
    `.trim();

    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from,
                to: [to],
                subject,
                html,
                reply_to: email,
            }),
        });

        if (!res.ok) {
            const detail = await res.text().catch(() => "");
            console.error("Resend error:", res.status, detail);
            return NextResponse.json(
                {
                    ok: false,
                    code: "provider_error",
                    message: "The message could not be sent right now.",
                },
                { status: 502 }
            );
        }

        return NextResponse.json({ ok: true });
    } catch (error) {
        console.error("Contact route error:", error);
        return NextResponse.json(
            {
                ok: false,
                code: "send_failed",
                message: "The message could not be sent right now.",
            },
            { status: 500 }
        );
    }
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
