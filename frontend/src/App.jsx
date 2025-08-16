import React, { useState, useEffect } from "react";

import JobList from "./components/JobList"; // keep your original file

import Analytics from "./components/Analytics";

import Reminders from "./components/Reminders";

import "./App.css";

export default function App() {

  const [activeSection, setActiveSection] = useState(null);

  // simple local state for jobs

  const [jobs, setJobs] = useState(() => {

    // optional: restore from localStorage so you don't lose entries on refresh

    try {

      const saved = localStorage.getItem("jobs");

      return saved ? JSON.parse(saved) : [];

    } catch {

      return [];

    }

  });

  useEffect(() => {

    localStorage.setItem("jobs", JSON.stringify(jobs));

  }, [jobs]);

  // form fields

  const [form, setForm] = useState({

    company: "",

    role: "",

    date: new Date().toISOString().slice(0, 10), // today

    status: "Applied",

    followUp: "",

    notes: "",

  });

  const [editIndex, setEditIndex] = useState(null);

  const onChange = (e) => {

    const { name, value } = e.target;

    setForm((f) => ({ ...f, [name]: value }));

  };

  const addOrUpdate = (e) => {

    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) return;

    if (editIndex !== null) {

      // update

      setJobs((prev) =>

        prev.map((j, i) => (i === editIndex ? { ...form } : j))

      );

      setEditIndex(null);

    } else {

      // add

      setJobs((prev) => [...prev, { ...form }]);

    }

    setForm({

      company: "",

      role: "",

      date: new Date().toISOString().slice(0, 10),

      status: "Applied",

      followUp: "",

      notes: "",

    });

  };

  const onDelete = (index) => {

    setJobs((prev) => prev.filter((_, i) => i !== index));

    if (editIndex === index) {

      setEditIndex(null);

      setForm({

        company: "",

        role: "",

        date: new Date().toISOString().slice(0, 10),

        status: "Applied",

        followUp: "",

        notes: "",

      });

    }

  };

  const onEdit = (index) => {

    const j = jobs[index];

    setForm({ ...j });

    setEditIndex(index);

    // keep the Applications view visible while editing

    setActiveSection(null);

    window.scrollTo({ top: 0, behavior: "smooth" });

  };

  return (

    <div className="container">

      <h1>📋 Job Application Tracker</h1>

      {/* ENTRY FORM (always shown first) */}

      <form onSubmit={addOrUpdate} style={{ marginTop: 10 }}>

        <input

          name="company"

          placeholder="Company"

          value={form.company}

          onChange={onChange}

        />

        <input

          name="role"

          placeholder="Role"

          value={form.role}

          onChange={onChange}

        />

        <input

          name="date"

          type="date"

          value={form.date}

          onChange={onChange}

        />

        <select name="status" value={form.status} onChange={onChange}>

          <option value="Applied">Applied</option>

          <option value="Interview">Interview</option>

          <option value="Offer">Offer</option>

          <option value="Rejected">Rejected</option>

        </select>

        <input

          name="followUp"

          type="date"

          value={form.followUp}

          onChange={onChange}

          placeholder="Follow-up Date"

        />

        <input

          name="notes"

          placeholder="Notes"

          value={form.notes}

          onChange={onChange}

        />

        <button type="submit">

          {editIndex !== null ? "Update Application" : "Add Application"}

        </button>

      </form>

      {/* JOB LIST (hidden until there are entries) */}

      {jobs.length > 0 && (

        <JobList jobs={jobs} onDelete={onDelete} onEdit={onEdit} />

      )}

      {/* NAV BUTTONS AT CORNERS */}

      <div className="nav-buttons">

        <button

          className="nav-btn"

          onClick={() =>

            setActiveSection((s) => (s === "analytics" ? null : "analytics"))

          }

          style={{ alignSelf: "flex-start" }}

        >

          📊 Analytics

        </button>

        <button

          className="nav-btn"

          onClick={() =>

            setActiveSection((s) => (s === "reminders" ? null : "reminders"))

          }

          style={{ alignSelf: "flex-end" }}

        >

          ⏰ Reminders

        </button>

      </div>

      {/* RENDERS RIGHT BELOW THE BUTTONS — NO REFRESH */}

      <div style={{ marginTop: 20, width: "100%" }}>

        {activeSection === "analytics" && <Analytics jobs={jobs} />}

        {activeSection === "reminders" && <Reminders jobs={jobs} />}

      </div>

    </div>

  );

}

