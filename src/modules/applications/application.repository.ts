import { pool } from "../../db/pool";
import { Application } from "./application.types";

export async function createApplication(app: Application) {
  const result = await pool.query(
    `INSERT INTO applications 
    (company_name, role_title, job_url, status, application_date, follow_up_date, priority, location, remote_type, notes)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *`,
    [
      app.company_name,
      app.role_title,
      app.job_url,
      app.status,
      app.application_date,
      app.follow_up_date,
      app.priority,
      app.location,
      app.remote_type,
      app.notes,
    ]
  );

  return result.rows[0];
}

export async function getAllApplications() {
  const result = await pool.query(
    "SELECT * FROM applications ORDER BY created_at DESC"
  );

  return result.rows;
}