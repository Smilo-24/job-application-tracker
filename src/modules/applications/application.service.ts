import * as repo from "./application.repository";
import { Application } from "./application.types";

export async function addApplication(data: Application) {
  if (!data.company_name || !data.role_title) {
    throw new Error("Company and role are required");
  }

  return repo.createApplication(data);
}

export async function listApplications() {
  return repo.getAllApplications();
}