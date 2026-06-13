export type ApplicationStatus =
  | "da valutare"
  | "da inviare"
  | "inviata"
  | "colloquio"
  | "follow-up"
  | "rifiutata"
  | "archiviata";

export type Priority = "bassa" | "media" | "alta";

export interface Application {
  id?: number;
  company_name: string;
  role_title: string;
  job_url?: string;
  status: ApplicationStatus;
  application_date?: string;
  follow_up_date?: string;
  priority: Priority;
  location?: string;
  remote_type?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}