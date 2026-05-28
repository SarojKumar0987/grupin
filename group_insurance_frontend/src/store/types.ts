export interface Organization {
  id: number;
  name: string;
  logo_url?: string | null;
  qr_code_url?: string | null;
  status: "active" | "inactive";
  address_line1: string;
  address_line2?: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  contact_person_name: string;
  contact_person_email: string;
  contact_person_phone: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "employee" | "org_admin" | "super_admin" | "support";
  org_id: number;
  organization?: Organization;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: number;
  org_id: number;
  user_id: number;
  policy_id: number;
  employee_code?: string | null;
  coverage_details?: Record<string, any>;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  organization?: Organization;
  user?: User;
  policy?: Policy;
  member_number: string | null;
}

interface Policy {
  id: number;
  org_id: number;
  type: "health" | "pa" | "term" | "affinity";
  document_url: string;
  start_date: string;
  end_date: string;
  status: "active" | "inactive" | "expired";
  created_at: string;
  updated_at: string;
}
