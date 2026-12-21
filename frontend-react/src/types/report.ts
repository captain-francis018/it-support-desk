
export interface ReportSummary {
  total: number
  pending: number
  open: number
  in_progress: number
  resolved: number
  high_priority: number
}

export interface ReportStatus {
  status: 'pending' | 'open' | 'in_progress' | 'resolved'
  count: number
}

export interface ReportPriority {
  priority: 'low' | 'medium' | 'high'
  count: number
}

export interface ReportTechnician {
  id: number
  full_name: string
  assigned_total: number
  resolved_total: number
}

export interface ReportDailyActivity {
  date: string
  count: number
}

export interface ReportData {
  summary: ReportSummary
  byStatus: ReportStatus[]
  byPriority: ReportPriority[]
  byTechnician: ReportTechnician[]
  dailyActivity: ReportDailyActivity[]
}
