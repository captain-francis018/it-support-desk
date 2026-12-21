import { useEffect, useState } from "react";
import {
  ChartNoAxesCombined,
  CircleAlert,
  Clock3,
  CheckCircle2,
  Ticket,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

import { getReports } from "../../services/reportService";
import type { ReportData } from "../../types/report";

function ReportsPage() {
  const [reports, setReports] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadReports() {
      try {
        setLoading(true);
        setError(null);

        const data = await getReports();
        setReports(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Une erreur inconnue est survenue",
        );
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  const statusLabels: Record<string, string> = {
    pending: "En attente",
    open: "Ouvert",
    in_progress: "En cours",
    resolved: "Résolu",
  };

  const statusColors: Record<string, string> = {
    pending: "#f59e0b",
    open: "#3b82f6",
    in_progress: "#8b5cf6",
    resolved: "#22c55e",
  };

  const statusData = (reports?.byStatus ?? []).map((item) => ({
    name: statusLabels[item.status],
    value: item.count,
    color: statusColors[item.status],
  }));

  const priorityLabels: Record<string, string> = {
    low: "Faible",
    medium: "Moyenne",
    high: "Élevée",
  };

  const priorityColors: Record<string, string> = {
    low: "#22c55e",
    medium: "#f59e0b",
    high: "#ef4444",
  };

  const priorityData = (reports?.byPriority ?? []).map((item) => ({
    name: priorityLabels[item.priority],
    tickets: item.count,
    color: priorityColors[item.priority],
  }));
  const dailyActivityData = (reports?.dailyActivity ?? []).map((item) => {
    const [, month, day] = item.date.slice(0, 10).split("-");

    return {
      date: `${day}/${month}`,
      tickets: item.count,
    };
  });
  const statistics = [
    {
      label: "Total des tickets",
      value: reports?.summary.total ?? 0,
      icon: Ticket,
      color: "blue",
    },
    {
      label: "En attente",
      value: reports?.summary.pending ?? 0,
      icon: CircleAlert,
      color: "orange",
    },
    {
      label: "En cours",
      value: reports?.summary.in_progress ?? 0,
      icon: Clock3,
      color: "purple",
    },
    {
      label: "Résolus",
      value: reports?.summary.resolved ?? 0,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Rapports et statistiques</h2>
          <p>Suivez les performances et l'activité du support informatique.</p>
        </div>
        <ChartNoAxesCombined size={30} />
      </div>

      {loading ? (
        <div className="empty-state">
          <p>Chargement des rapports...</p>
        </div>
      ) : error ? (
        <div className="empty-state">
          <CircleAlert size={30} />
          <h3>Impossible de charger les rapports</h3>
          <p>{error}</p>
        </div>
      ) : reports ? (
        <>
          <section className="statistics-grid">
            {statistics.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="stat-card" key={stat.label}>
                  <div className={`stat-icon ${stat.color}`}>
                    <Icon size={21} />
                  </div>

                  <p>{stat.label}</p>

                  <div className="stat-content">
                    <strong>{stat.value}</strong>
                    <span>Tickets enregistrés</span>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>Répartition des tickets par statut</h2>
                <p>Visualisation des tickets selon leur état actuel.</p>
              </div>
            </div>

            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={60}
                    paddingAngle={3}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>
          <section className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>Tickets par niveau de priorité</h2>
                <p>Comparaison des tickets selon leur niveau d'urgence.</p>
              </div>
            </div>

            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={priorityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="tickets" name="Nombre de tickets">
                    {priorityData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
          <section className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>Activité quotidienne</h2>
                <p>Nombre de tickets créés au cours des 30 derniers jours.</p>
              </div>
            </div>

            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <LineChart data={dailyActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="tickets"
                    name="Tickets créés"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>Activité des techniciens</h2>
                <p>Répartition des tickets pris en charge.</p>
              </div>
            </div>

            <div className="tickets-list">
              <table className="tickets-table">
                <thead>
                  <tr>
                    <th>Technicien</th>
                    <th>Tickets assignés</th>
                    <th>Tickets résolus</th>
                  </tr>
                </thead>

                <tbody>
                  {reports.byTechnician.map((technician) => (
                    <tr key={technician.id}>
                      <td>{technician.full_name}</td>
                      <td>{technician.assigned_total}</td>
                      <td>{technician.resolved_total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}

export default ReportsPage;
