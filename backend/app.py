from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)  # allow React frontend to connect

# 🔗 Connect to MySQL
db = mysql.connector.connect(
    host="localhost",
    user="root",        # 👈 your MySQL username
    password="password", # 👈 your MySQL password
    database="jobtracker"
)
cursor = db.cursor(dictionary=True)

# Create table if not exists
cursor.execute("""
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company VARCHAR(255),
    role VARCHAR(255),
    status VARCHAR(50),
    dateApplied DATE
)
""")
db.commit()

# 📌 Routes
@app.route("/jobs", methods=["GET"])
def get_jobs():
    cursor.execute("SELECT * FROM jobs")
    jobs = cursor.fetchall()
    return jsonify(jobs)

@app.route("/jobs", methods=["POST"])
def add_job():
    data = request.json
    query = "INSERT INTO jobs (company, role, status, dateApplied) VALUES (%s, %s, %s, %s)"
    values = (data["company"], data["role"], data["status"], data["dateApplied"])
    cursor.execute(query, values)
    db.commit()
    return jsonify({"id": cursor.lastrowid, **data})

@app.route("/jobs/<int:job_id>", methods=["DELETE"])
def delete_job(job_id):
    cursor.execute("DELETE FROM jobs WHERE id = %s", (job_id,))
    db.commit()
    return jsonify({"success": True})

@app.route("/jobs/<int:job_id>", methods=["PUT"])
def update_job(job_id):
    data = request.json
    query = "UPDATE jobs SET company=%s, role=%s, status=%s, dateApplied=%s WHERE id=%s"
    values = (data["company"], data["role"], data["status"], data["dateApplied"], job_id)
    cursor.execute(query, values)
    db.commit()
    return jsonify({"id": job_id, **data})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
