const express = require("express");
const argon2 = require("argon2");
const router = express.Router();
const pool = require("../db");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");
// Générer ou récupérer le jeton CSRF
router.get("/csrf-token", (req, res) => {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString("hex");
    }

    req.session.save((error) => {
        if (error) {
            return res.status(500).json({
                error: "Impossible de générer le jeton CSRF"
            });
        }

        return res.status(200).json({
            csrfToken: req.session.csrfToken
        });
    });
});
// Limiter les tentatives de connexion
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        error: "Trop de tentatives. Réessayez dans 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});


// Inscription d'un nouveau client
router.post("/register", async (req, res) => {
    const { full_name, email, password } = req.body;

    // Vérifier les champs obligatoires
    if (!full_name || !email || !password) {
        return res.status(400).json({
            error: "Tous les champs sont obligatoires"
        });
    }

    // Vérifier le mot de passe
    if (typeof password !== "string" || password.length < 12 || password.length > 128) {
        return res.status(400).json({
            error: "Le mot de passe doit contenir entre 12 et 128 caractères"
        });
    }

    // Vérifier le nom complet
    if (typeof full_name !== "string" || full_name.trim().length < 2 || full_name.trim().length > 150) {
        return res.status(400).json({
            error: "Le nom doit contenir entre 2 et 150 caractères"
        });
    }

    // Normaliser et vérifier l'adresse e-mail
    if (typeof email !== "string" || email.trim().length > 255) {
        return res.status(400).json({
            error: "Adresse e-mail invalide"
        });
    }

    const normalizedEmail = email.trim().toLowerCase();
    // Vérifier le format de l'adresse e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({
            error: "Adresse e-mail invalide"
        });
    }

    try {
        // Hacher le mot de passe avec Argon2id
        const passwordHash = await argon2.hash(password, {
            type: argon2.argon2id
        });

        const result = await pool.query(
            `INSERT INTO users (full_name, email, password_hash, role)
             VALUES ($1, $2, $3, 'client')
             RETURNING id, full_name, email, role, created_at`,
            [full_name.trim(), normalizedEmail, passwordHash]
        );

        return res.status(201).json({
            message: "Compte créé avec succès",
            user: result.rows[0]
        });

    } catch (error) {
        // Adresse e-mail déjà utilisée
        if (error.code === "23505") {
            return res.status(409).json({
                error: "Cette adresse e-mail est déjà utilisée"
            });
        }

        console.error("Erreur lors de l'inscription :", error.message);

        return res.status(500).json({
            error: "Impossible de créer le compte"
        });
    }
});

// Connexion d'un utilisateur
router.post("/login", loginLimiter, async (req, res) => {
    const { email, password } = req.body;

    // Vérifier les champs obligatoires
    if (!email || !password) {
        return res.status(400).json({
            error: "Adresse e-mail et mot de passe obligatoires"
        });
    }

    // Vérifier les types
    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            error: "Identifiants invalides"
        });
    }

    // Normaliser l'adresse e-mail
    const normalizedEmail = email.trim().toLowerCase();

    // Vérifier le format de l'adresse e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({
            error: "Identifiants invalides"
        });
    }

    try {
        const result = await pool.query(
            `SELECT id, full_name, email, password_hash, role, is_active
             FROM users
             WHERE email = $1`,
            [normalizedEmail]
        );

        const user = result.rows[0];

        // Vérifier si le compte existe et est actif
        if (!user || !user.is_active) {
            return res.status(401).json({
                error: "Adresse e-mail ou mot de passe incorrect"
            });
        }
        // Vérifier le mot de passe
        const passwordIsValid = await argon2.verify(
            user.password_hash,
            password
        );

        if (!passwordIsValid) {
            return res.status(401).json({
                error: "Adresse e-mail ou mot de passe incorrect"
            });
        }

        // Régénérer la session pour éviter la fixation de session
        req.session.regenerate((error) => {
            if (error) {
                console.error("Erreur de session :", error.message);
                return res.status(500).json({
                    error: "Erreur interne du serveur"
                });
            }

            // Stocker les informations utiles de l'utilisateur
            req.session.user = {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            };
            // Générer un nouveau jeton CSRF pour la nouvelle session
            req.session.csrfToken = crypto.randomBytes(32).toString("hex");
                
            req.session.save((error) => {
                if (error) {
                    console.error("Erreur de sauvegarde de session :", error.message);
                    return res.status(500).json({
                        error: "Erreur interne du serveur"
                    });
                }

                return res.status(200).json({
                    message: "Connexion réussie",
                    user: req.session.user,
                    csrfToken: req.session.csrfToken
                });
            });
        });

    } catch (error) {
        console.error("Erreur lors de la connexion :", error.message);

        return res.status(500).json({
            error: "Erreur interne du serveur"
        });
    }

});

// Récupérer l'utilisateur connecté
router.get("/me", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({
            error: "Authentification requise"
        });
    }

    return res.status(200).json({
        user: req.session.user
    });
});

// Déconnexion de l'utilisateur
router.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Erreur lors de la déconnexion :", error.message);

            return res.status(500).json({
                error: "Impossible de fermer la session"
            });
        }

        res.clearCookie("connect.sid", {
            httpOnly: true,
            secure: process.env.COOKIE_SECURE === "true",
            sameSite: "lax",
            path: "/"
        });

        return res.status(200).json({
            message: "Déconnexion réussie"
        });
    });
});

module.exports = router;