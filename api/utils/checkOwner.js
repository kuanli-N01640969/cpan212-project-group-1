import { HttpError } from './http-error.js';

// Checks that the signed-in user owns the given DailyLog or MealEntry document.
export function checkOwner(doc, user) {
    // Defensive guard in case a controller runs before Abeer/Maliki mount requireAuth on the route.
    if (!user || !user._id) {
        throw new HttpError(401, 'Log in to do this'); //"log in first" (handled by requireAuth)
    }

    // Any record without a userId has no owner and is rejected.
    if (!doc.userId || !doc.userId.equals(user._id)) {
        throw new HttpError(403, 'You do not have permission to modify or delete this record'); //"logged in, but this isn't yours"
    }
}