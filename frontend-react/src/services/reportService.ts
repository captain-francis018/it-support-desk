
import type { ReportData } from '../types/report'

const API_BASE_URL = '/api'

export async function getReports(): Promise<ReportData> {
  const response = await fetch(`${API_BASE_URL}/reports`, {
    method: 'GET',
    credentials: 'include',
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Authentification requise')
    }

    if (response.status === 403) {
      throw new Error('Accès réservé aux techniciens et administrateurs')
    }

    throw new Error('Impossible de récupérer les rapports')
  }

  return response.json() as Promise<ReportData>
}
