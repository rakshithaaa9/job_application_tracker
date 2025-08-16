// src/api.js
const API_URL = "http://127.0.0.1:5000";

export async function getJobs() {
    const res = await fetch(`${API_URL}/jobs`);
    return res.json();
}

export async function addJob(job) {
    const res = await fetch(`${API_URL}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job),
    });
    return res.json();
}
