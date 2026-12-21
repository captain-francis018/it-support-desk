const express = require("express");
const router = express.Router();
const pool = require("../db");
const { requireAuth, requireRole } = require("../middleware/auth");

// Consulter la liste des clients
router.get(
    "/",
    requireAuth,
    requireRole("technician", "admin"),
    async (req, res) => {
        try {
            const result = await pool.query(
                `SELECT id, full_name, email, created_at
                 FROM users
                 WHERE role = 'client'
                 ORDER BY created_at DESC`
            );

            return res.status(200).json(result.rows);

        } catch (error) {
            console.error(
                "Erreur lors de la récupération des clients :",
                error.message
            );

            return res.status(500).json({
                error: "Impossible de récupérer les clients"
            });
        }
    }
);

module.exports = router;
