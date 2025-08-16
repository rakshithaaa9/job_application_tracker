import React, { useMemo } from "react";

export default function Analytics({ jobs = [] }) {
    const stats = useMemo(() => {
        const total = jobs.length;
        const byStatus = { Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
        const byCompany = {};

        jobs.forEach((j) => {
            byStatus[j.status] = (byStatus[j.status] || 0) + 1;
            byCompany[j.company] = (byCompany[j.company] || 0) + 1;
        });

        const topCompanies = Object.entries(byCompany)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        const successRate =
            total === 0 ? 0 : Math.round(((byStatus.Offer || 0) / total) * 100);

        return { total, byStatus, topCompanies, successRate };
    }, [jobs]);

    const pill = (label, value) => (
        <div
            key={label}
            style={{
                background: "#fff3e6",
                border: "1px solid #ffc1a1",
                borderRadius: 12,
                padding: "10px 14px",
                minWidth: 140,
                textAlign: "center",
                boxShadow: "0 4px 10px rgba(255,180,120,0.15)",
            }}
        >
            <div style={{ color: "#d46a4c", fontWeight: 700 }}>{value}</div>
            <div style={{ color: "#a65b3a", fontSize: 12 }}>{label}</div>
        </div>
    );

    return (
        <div className="analytics">
            <h2 style={{ fontSize: "1.8rem", color: "#ff7f50" }}>Job Application Analytics</h2>
            <p style={{ marginTop: 6, color: "#a65b3a" }}>Job Application Analysis</p>

            {/* Stat pills */}
            <div
                style={{
                    marginTop: 20,
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                    gap: 12,
                    width: "100%",
                }}
            >
                {pill("Total Applications", stats.total)}
                {pill("Applied", stats.byStatus.Applied || 0)}
                {pill("Interview", stats.byStatus.Interview || 0)}
                {pill("Offers", stats.byStatus.Offer || 0)}
                {pill("Rejected", stats.byStatus.Rejected || 0)}
                {pill("Success Rate", `${stats.successRate}%`)}
            </div>

            {/* Top companies */}
            <div style={{ marginTop: 24, textAlign: "left", width: "100%" }}>
                <h3 style={{ color: "#ff7f50", textAlign: "center", marginBottom: 10 }}>
                    Top Companies Applied
                </h3>
                {stats.topCompanies.length === 0 ? (
                    <p style={{ textAlign: "center", color: "#a65b3a" }}>No data yet.</p>
                ) : (
                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {stats.topCompanies.map(([company, count]) => (
                            <li
                                key={company}
                                style={{
                                    background: "#fff3e6",
                                    border: "1px solid #ffc1a1",
                                    borderRadius: 10,
                                    padding: "10px 12px",
                                    marginBottom: 8,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <span style={{ color: "#a65b3a" }}>{company}</span>
                                <span
                                    style={{
                                        background: "#ffd7b5",
                                        color: "#d46a4c",
                                        borderRadius: 20,
                                        padding: "4px 10px",
                                        fontSize: 12,
                                        fontWeight: 700,
                                    }}
                                >
                                    {count}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
