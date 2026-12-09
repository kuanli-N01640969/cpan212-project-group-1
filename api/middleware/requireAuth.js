import { HttpError } from '../utils/http-error.js';
import { findUserById } from '../services/userService.js';

// Blocks signed-out users with a 401.
// Expects the session to hold req.session.userId after register or login.
export async function requireAuth(req, res, next) {
    try {
        const userId = req.session?.userId;
        if (!userId) {
            return next(new HttpError(401, 'You must be signed in to do that'));
        }

        // Reject stale sessions if the account no longer exists 
        const user = await findUserById(userId);
        if (!user) {
            return next(new HttpError(401, 'You must be signed in to do that'));
        }

        req.user = user;
        next();
    } catch (err) {
        next(err);
    }
}
