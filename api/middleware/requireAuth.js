import { HttpError } from '../utils/http-error.js';

// Blocks signed-out users with a 401.
// Expects the session to hold req.session.userId after register or login.
export function requireAuth(req, res, next) {
    if (!req.session?.userId) {
        return next(new HttpError(401, 'You must be signed in to do that'));
    }
    next();
}
