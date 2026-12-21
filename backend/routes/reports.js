const express = require("express");
const router = express.Router();
const pool = require("../db");
const { requireAuth, requireRole } = require("../middleware/auth");

// Rapports réservés aux techniciens et administrateurs
router.get(
    "/",
    requireAuth,
    requireRole("technician", "admin"),
    async (req, res) => {
        try {
            const [
                summaryResult,
                statusResult,
                priorityResult,
                technicianResult,
                activityResult
            ] = await Promise.all([

                // 1. Indicateurs généraux
                pool.query(`
                    SELECT
                        COUNT(*)::int AS total,
                        COUNT(*) FILTER (
                            WHERE status = 'pending'
                        )::int AS pending,
                        COUNT(*) FILTER (
                            WHERE status = 'open'
                        )::int AS open,
                        COUNT(*) FILTER (
                            WHERE status = 'in_progress'
                        )::int AS in_progress,
                        COUNT(*) FILTER (
                            WHERE status = 'resolved'
                        )::int AS resolved,
                        COUNT(*) FILTER (
                            WHERE priority = 'high'
                        )::int AS high_priority
                    FROM tickets
                `),

                // 2. Répartition par statut
                pool.query(`
                    SELECT status, COUNT(*)::int AS count
                    FROM tickets
                    GROUP BY status
                    ORDER BY status
                `),

                // 3. Répartition par priorité
                pool.query(`
                    SELECT priority, COUNT(*)::int AS count
                    FROM tickets
                    GROUP BY priority
                    ORDER BY priority
                `),

                // 4. Activité des techniciens
                pool.query(`
                    SELECT
                        u.id,
                        u.full_name,
                        COUNT(t.id)::int AS assigned_total,
                        COUNT(t.id) FILTER (
                            WHERE t.status = 'resolved'
                        )::int AS resolved_total
                    FROM users u
                    LEFT JOIN tickets t ON t.assigned_to = u.id
                    WHERE u.role = 'technician'
                    GROUP BY u.id, u.full_name
                    ORDER BY assigned_total DESC, u.full_name
                `),

                // 5. Tickets créés sur les 30 derniers jours
                pool.query(`
                    SELECT
                        days.day::date AS date,
                        COUNT(t.id)::int AS count
                    FROM generate_series(
                        CURRENT_DATE - INTERVAL '29 days',
                        CURRENT_DATE,
                        INTERVAL '1 day'
                    ) AS days(day)
                    LEFT JOIN tickets t
                        ON t.created_at >= days.day
                        AND t.created_at < days.day + INTERVAL '1 day'
                    GROUP BY days.day
                    ORDER BY days.day
                `)
            ]);

            return res.status(200).json({
                summary: summaryResult.rows[0],
                byStatus: statusResult.rows,
                byPriority: priorityResult.rows,
                byTechnician: technicianResult.rows,
                dailyActivity: activityResult.rows
            });

        } catch (error) {
            console.error(
                "Erreur lors de la génération des rapports :",
                error.message
            );

            return res.status(500).json({
                error: "Impossible de générer les rapports"
            });
        }
    }
);

module.exports = router;
