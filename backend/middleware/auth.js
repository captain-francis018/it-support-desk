// Vérifier que l'utilisateur est connecté
function requireAuth(req, res, next) {
    if (!req.session?.user) {
        return res.status(401).json({
            error: "Authentification requise"
        });
    }

    next();
}

// Vérifier que l'utilisateur possède un rôle autorisé
function requireRole(...allowedRoles) {
    return (req, res, next) => {
        const user = req.session?.user;

        if (!user) {
            return res.status(401).json({
                error: "Authentification requise"
            });
        }

        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                error: "Accès interdit"
            });
        }

        next();
    };
}

module.exports = {
    requireAuth,
    requireRole
};
