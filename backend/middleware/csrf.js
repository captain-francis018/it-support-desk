const crypto = require("crypto");

function verifyCsrfToken(req, res, next) {
    // Vérifier que la session possède un jeton
    const sessionToken = req.session?.csrfToken;

    // Récupérer le jeton envoyé par le navigateur
    const clientToken = req.get("X-CSRF-Token");

    // Vérifier la présence et le format des deux jetons
    if (
        typeof sessionToken !== "string" ||
        typeof clientToken !== "string" ||
        !/^[a-f0-9]{64}$/.test(sessionToken) ||
        !/^[a-f0-9]{64}$/.test(clientToken)
    ) {
        return res.status(403).json({
            error: "Jeton CSRF manquant ou invalide"
        });
    }

    // Comparer les jetons de manière sécurisée
    const sessionBuffer = Buffer.from(sessionToken, "hex");
    const clientBuffer = Buffer.from(clientToken, "hex");

    if (!crypto.timingSafeEqual(sessionBuffer, clientBuffer)) {
        return res.status(403).json({
            error: "Vérification CSRF échouée"
        });
    }

    // Le jeton est valide : poursuivre la requête
    next();
}

module.exports = verifyCsrfToken;
