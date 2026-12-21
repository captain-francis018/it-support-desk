const express = require("express");
const pool = require("./db");
const sessionMiddleware = require("./session");
const app = express();
const PORT = process.env.PORT || 3000;
const authRoutes = require("./routes/auth");
const clientsRoutes = require("./routes/clients");
const verifyCsrfToken = require("./middleware/csrf");
const { requireAuth, requireRole } = require("./middleware/auth");
const reportsRoutes = require("./routes/reports");


// Permet au serveur de lire les données JSON envoyées par le client
app.use(express.json());
app.use(sessionMiddleware);
// Vérification CSRF sur les requêtes sensibles
app.use((req, res, next) => {
    const safeMethods = ["GET", "HEAD", "OPTIONS"];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    return verifyCsrfToken(req, res, next);
});
app.use("/api/auth", authRoutes);
app.use("/api/clients", clientsRoutes);
app.use("/api/reports", reportsRoutes);



app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            status: "OK",
            application: "IT Support Desk API",
            database: "connected"
        });

    } catch (error) {
        console.error("Health check failed:", error.message);

        res.status(503).json({
            status: "ERROR",
            application: "IT Support Desk API",
            database: "disconnected"
        });
    }
});


// Consulter tous les tickets depuis PostgreSQL
// Consulter les tickets selon le rôle de l'utilisateur
app.get("/api/tickets", requireAuth, async (req, res) => {
    try {
        const user = req.session.user;

        let result;

        if (user.role === "client") {
            result = await pool.query(
                "SELECT * FROM tickets WHERE created_by = $1 ORDER BY created_at DESC",
                [user.id]
            );
        } else {
            result = await pool.query(
                "SELECT * FROM tickets ORDER BY created_at DESC"
            );
        }

        res.status(200).json(result.rows);

    } catch (error) {
        console.error("Erreur lors de la récupération des tickets :", error);

        res.status(500).json({
            error: "Erreur interne du serveur"
        });
    }
});

// Créer un ticket dans PostgreSQL
app.post("/api/tickets", requireAuth, requireRole("client"), async (req, res) => {
    let { title, description, priority } = req.body;

    // Vérification des champs obligatoires
    if (!title || !description || !priority) {
        return res.status(400).json({
            error: "Tous les champs sont obligatoires"
        });
    }

    // Vérification du type et de la longueur du titre
    if (
        typeof title !== "string" ||
        title.trim().length === 0 ||
        title.trim().length > 150
    ) {
        return res.status(400).json({
            error: "Le titre doit contenir entre 1 et 150 caractères"
        });
    }

    // Vérification de la description
    if (
        typeof description !== "string" ||
        description.trim().length === 0
    ) {
        return res.status(400).json({
            error: "La description est obligatoire"
        });
    }

    // Normalisation des données
    title = title.trim();
    description = description.trim();

    // Vérification de la priorité
    const validPriorities = ["low", "medium", "high"];

    if (
        typeof priority !== "string" ||
        !validPriorities.includes(priority)
    ) {
        return res.status(400).json({
            error: "La priorité doit être low, medium ou high"
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO tickets (title, description, priority, created_by)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [title, description, priority, req.session.user.id]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error("Erreur lors de la création du ticket :", error.message);

        if (error.code === "23514") {
            return res.status(400).json({
                error: "Les données ne respectent pas les contraintes de la base"
            });
        }

        res.status(500).json({
            error: "Erreur interne du serveur"
        });
    }
});


// Gestion centralisée des erreurs
app.use((error, req, res, next) => {
    // Si une réponse a déjà été envoyée, déléguer à Express
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({
            error: "Le format JSON envoyé est invalide"
        });
    }

    console.error("Erreur serveur :", error.message);

    return res.status(500).json({
        error: "Erreur interne du serveur"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
