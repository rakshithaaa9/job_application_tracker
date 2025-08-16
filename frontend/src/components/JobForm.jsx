import { useState, useEffect } from "react";

export default function JobForm({ onAddJob, editingJob }) {
    const [job, setJob] = useState({
        company: "",
        role: "",
        date: "",
        status: "Applied",
        notes: "",
        followUp: ""
    });

    useEffect(() => {
        if (editingJob) setJob(editingJob);
    }, [editingJob]);

    const handleChange = (e) => {
        setJob({ ...job, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!job.company || !job.role || !job.date) return;
        onAddJob(job);
        setJob({ company: "", role: "", date: "", status: "Applied", notes: "", followUp: "" });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="company" placeholder="Company" value={job.company} onChange={handleChange} />
            <input name="role" placeholder="Role" value={job.role} onChange={handleChange} />
            <input type="date" name="date" value={job.date} onChange={handleChange} />
            <input name="followUp" type="date" placeholder="Follow-Up Date" value={job.followUp} onChange={handleChange} />
            <select name="status" value={job.status} onChange={handleChange}>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
            </select>
            <input name="notes" placeholder="Notes" value={job.notes} onChange={handleChange} />
            <button type="submit">{editingJob ? "Update Job" : "Add Job"}</button>
        </form>
    );
}
