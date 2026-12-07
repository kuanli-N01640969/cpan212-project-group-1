import MongoStore from 'connect-mongo';
import session from 'express-session';

// Cookie name shared by the session middleware and logout route (res.clearCookie).
export const SESSION_COOKIE_NAME = 'calorie.sid';

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

// API refuses to start if SESSION_SECRET or MONGODB_URI is missing.
const secret = process.env.SESSION_SECRET;
if (!secret) {
    console.error(
        'SESSION_SECRET is not set. Copy it from .env.example into .env and add a long random value.'
    );
    process.exit(1);
}

const mongoUrl = process.env.MONGODB_URI;
if (!mongoUrl) {
    console.error(
        'MONGODB_URI is not set. Copy .env.example to .env and add your MongoDB connection string.'
    );
    process.exit(1);
}

// Store sessions in MongoDB instead of server memory so restarting the API does not log users out.
const store = MongoStore.create({
    mongoUrl: mongoUrl,
    collectionName: 'sessions',
});

const cookieSettings = {
    // Blocks browser JavaScript (document.cookie) from reading the session cookie. 
    httpOnly: true,
    // Stops the browser from attaching the cookie on cross-site POST forms.
    sameSite: 'lax',
    // Only requires HTTPS in production so plain http://localhost still works during local development.
    secure: process.env.NODE_ENV === 'production',
    maxAge: SEVEN_DAYS,
};

export const sessionMiddleware = session({
    name: SESSION_COOKIE_NAME,
    // Signs the session cookie so any hand-edited cookie fails verification and is ignored.
    secret: secret,
    store: store,
    // Avoids rewriting unmodified sessions back to MongoDB on every request.
    resave: false,
    // Does not create an empty session or send a cookie until a user actually registers or logs in.
    saveUninitialized: false,
    cookie: cookieSettings,
});