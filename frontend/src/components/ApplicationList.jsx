export default function ApplicationList({ applications }) {
    return (
        <div style={{ margin: "1rem" }}>
            <h3>My Applications</h3>
            <ul>
                {applications.map((app, index) => (
                    <li key={index}>
                        {app.company} — {app.role}
                    </li>
                ))}
            </ul>
        </div>
    );
}
