// JobList.jsx
import React, { useState } from "react";

export default function JobList({ jobs, onDelete, onEdit }) {
    const [reminders, setReminders] = useState({}); // store reminders for each job

    // Update reminder date for a specific job
    const handleReminderChange = (index, value) => {
        setReminders((prev) => ({ ...prev, [index]: value }));
    };

    // Trigger a notification (for now: alert, can be replaced with real notifications)
    const handleNotify = (index) => {
        const reminderDate = reminders[index];
        if (!reminderDate) {
            alert("⚠️ Please select a reminder date first!");
            return;
        }
        alert(`🔔 Reminder set for ${jobs[index].company} on ${reminderDate}`);
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
            <table
                style={{
                    borderCollapse: "collapse",
                    width: "90%",
                    textAlign: "center",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                    borderRadius: "10px",
                    overflow: "hidden",
                }}
            >
                <thead style={{ backgroundColor: "#4CAF50", color: "white" }}>
                    <tr>
                        <th style={{ padding: "10px" }}>Company</th>
                        <th style={{ padding: "10px" }}>Role</th>
                        <th style={{ padding: "10px" }}>Applied Date</th>
                        <th style={{ padding: "10px" }}>Status</th>
                        <th style={{ padding: "10px" }}>Follow-Up</th>
                        <th style={{ padding: "10px" }}>Notes</th>
                        <th style={{ padding: "10px" }}>Reminder</th>
                        <th style={{ padding: "10px" }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {jobs.map((job, index) => (
                        <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
                            <td style={{ padding: "10px" }}>{job.company}</td>
                            <td style={{ padding: "10px" }}>{job.role}</td>
                            <td style={{ padding: "10px" }}>{job.date}</td>
                            <td style={{ padding: "10px" }}>{job.status}</td>
                            <td style={{ padding: "10px" }}>{job.followUp}</td>
                            <td style={{ padding: "10px" }}>{job.notes}</td>
                            <td style={{ padding: "10px" }}>
                                <input
                                    type="date"
                                    value={reminders[index] || ""}
                                    onChange={(e) =>
                                        handleReminderChange(index, e.target.value)
                                    }
                                    style={{
                                        padding: "5px",
                                        borderRadius: "5px",
                                        border: "1px solid #ccc",
                                        marginRight: "5px",
                                    }}
                                />
                                <button
                                    onClick={() => handleNotify(index)}
                                    style={{
                                        backgroundColor: "#ff9800",
                                        color: "white",
                                        border: "none",
                                        borderRadius: "5px",
                                        padding: "5px 10px",
                                        cursor: "pointer",
                                    }}
                                >
                                    🔔
                                </button>
                            </td>
                            <td style={{ padding: "10px" }}>
                                <button
                                    onClick={() => onEdit(index)}
                                    style={{
                                        marginRight: "5px",
                                        padding: "5px 10px",
                                        border: "none",
                                        borderRadius: "5px",
                                        backgroundColor: "#2196F3",
                                        color: "white",
                                        cursor: "pointer",
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => onDelete(index)}
                                    style={{
                                        padding: "5px 10px",
                                        border: "none",
                                        borderRadius: "5px",
                                        backgroundColor: "#f44336",
                                        color: "white",
                                        cursor: "pointer",
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
