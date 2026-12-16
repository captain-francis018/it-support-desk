const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const pool = require("./db");
if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
    throw new Error("SESSION_SECRET must be set and at least 32 characters long");
}
const sessionMiddleware = session({
    store: new pgSession({
        pool: pool,
        tableName: "session",
        createTableIfMissing: false
    }),

    secret: process.env.SESSION_SECRET,

    resave: false,
    saveUninitialized: false,

    cookie: {
        httpOnly: true,
        //secure: process.env.NODE_ENV === "production",
        secure: process.env.COOKIE_SECURE === "true",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 8
    }
});

module.exports = sessionMiddleware;