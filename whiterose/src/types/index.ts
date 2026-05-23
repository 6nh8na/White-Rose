export type UserRole = 'owner' | 'admin' | 'member' | 'viewer';
export type ProjectStatus = 'todo' | 'in_progress' | 'review' | 'done' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type CustomerStatus = 'active' | 'inactive' | 'lead';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
export type MessageStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  position: string | null;
  email: string | null;
  phone: string | null;
  bio: string | null;
  skills: string[] | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  avatar_url: string | null;
  status: CustomerStatus;
  source: string | null;
  notes: string | null;
  total_spent: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string | null;
  customer_id: string | null;
  status: ProjectStatus;
  priority: Priority;
  services: string[] | null;
  budget: number | null;
  paid_amount: number;
  start_date: string | null;
  due_date: string | null;
  completed_date: string | null;
  cover_image: string | null;
  assigned_to: string[] | null;
  tags: string[] | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  project_id: string | null;
  assigned_to: string | null;
  status: TaskStatus;
  priority: Priority;
  due_date: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  project?: Project;
  assignee?: Profile;
}

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  full_description: string | null;
  client_name: string | null;
  services: string[] | null;
  category: string | null;
  cover_image: string | null;
  images: string[] | null;
  video_url: string | null;
  tags: string[] | null;
  is_featured: boolean;
  is_published: boolean;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  customer_id: string | null;
  project_id: string | null;
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  currency: string;
  due_date: string | null;
  paid_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  customer?: Customer;
  project?: Project;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface Finance {
  id: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  description: string | null;
  project_id: string | null;
  customer_id: string | null;
  invoice_id: string | null;
  date: string;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  status: MessageStatus;
  source: string;
  created_at: string;
}

export interface FileAsset {
  id: string;
  name: string;
  file_url: string;
  file_type: string | null;
  file_size: number | null;
  project_id: string | null;
  uploaded_by: string | null;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  details: Record<string, any> | null;
  created_at: string;
  user?: Profile;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  totalCustomers: number;
  totalRevenue: number;
  pendingInvoices: number;
  unreadMessages: number;
  completedTasks: number;
  pendingTasks: number;
}
