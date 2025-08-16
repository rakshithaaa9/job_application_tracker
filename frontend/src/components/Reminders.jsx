import React, { useMemo } from "react";

function daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    const d = new Date(dateStr);
    // normalize to midnight to avoid timezone surprises
    d.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diff = (d - today) / (1000 * 60 * 60 * 24);
    return Math.round(diff);
}

export default function Reminders({ jobs = [] }) {
    const lists = useMemo(() => {
        const upcoming = [];
        const overdue = [];
        jobs.forEach((j, idx) => {
            const d = daysUntil(j.followUp);
            if (d === null) return;
            if (d < 0) overdue.push({ ...j, index: idx, in: d });
            else if (d <= 7) upcoming.push({ ...j, index: idx, in: d });
        });
        return { upcoming, overdue };
    }, [jobs]);

    const badge = (text, bg = "#ff7f50") => (
        <span
            style={{
                background: bg,
                color: "white",
                borderRadius: 12,
                padding: "2px 8px",
                fontSize: 11,
                marginLeft: 8,
            }}
        >
            {text}
        </span>
    );

    const card = (j) => (
        <div
            key={`${j.company}-${j.role}-${j.followUp}`}
            style={{
                background: "#fff3e6",
                border: "1px solid #ffc1a1",
                borderRadius: 12,
                padding: "12px 14px",
                marginBottom: 10,
                boxShadow: "0 6px 14px rgba(255,180,120,0.18)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
            }}
        >
            <div>
                <div style={{ color: "#d46a4c", fontWeight: 700 }}>
                    {j.company} — {j.role}
                </div>
                <div style={{ color: "#a65b3a", fontSize: 13 }}>
                    Follow-up: {j.followUp || "N/A"}
                    {j.in < 0 && badge("Overdue", "#e63946")}
                    {j.in >= 0 && badge(j.in === 0 ? "Today" : `in ${j.in} days`, "#ff7f50")}
                </div>
            </div>
            <div
                title="Mark as done"
                style={{
                    background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
                    padding: "8px 12px",
                    borderRadius: 10,
                    cursor: "default",
                    color: "#9c4e2f",
                    fontWeight: 600,
                    boxShadow: "0 4px 10px rgba(255,180,120,0.25)",
                }}
            >
                🔔
            </div>
        </div>
    );

    return (
        <div className="analytics">
            <h2 style={{ fontSize: "1.8rem", color: "#ff7f50" }}>Reminders</h2>
            <p style={{ marginTop: 6, color: "#a65b3a" }}>
                Upcoming follow-ups in 7 days & overdue items
            </p>

            <div style={{ marginTop: 16, textAlign: "left", width: "100%" }}>
                <h3 style={{ color: "#ff7f50", marginBottom: 8 }}>Overdue</h3>
                {lists.overdue.length === 0 ? (
                    <p style={{ color: "#a65b3a" }}>None 🎉</p>
                ) : (
                    lists.overdue.map(card)
                )}
            </div>

            <div style={{ marginTop: 16, textAlign: "left", width: "100%" }}>
                <h3 style={{ color: "#ff7f50", marginBottom: 8 }}>Upcoming (≤ 7 days)</h3>
                {lists.upcoming.length === 0 ? (
                    <p style={{ color: "#a65b3a" }}>No upcoming reminders.</p>
                ) : (
                    lists.upcoming.map(card)
                )}
            </div>
        </div>
    );
}
