import { addApplication, listApplications } from "./modules/applications/application.service";

async function main() {
  console.log("Creating application...");

  await addApplication({
    company_name: "Google",
    role_title: "Junior Developer",
    status: "inviata",
    priority: "alta",
    job_url: "https://google.com/jobs",
  });

  console.log("Listing applications...");

  const apps = await listApplications();
  console.log(apps);
}

main().catch(console.error);