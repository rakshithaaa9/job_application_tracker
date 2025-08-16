import { useState } from "react";

export default function ApplicationForm({ onAdd }) {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!company || !role) return;
        onAdd({ company, role });
        setCompany("");
        setRole("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ margin: "1rem", padding: "1rem" }}>
            <input
                type="text"
                placeholder="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
            />
            <input
                type="text"
                placeholder="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
            />
            <button type="submit">Add Application</button>
        </form>
    );
}
