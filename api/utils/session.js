// express-session uses callbacks, so these helpers wrap them in Promises for async/await controllers.

// Starts a fresh session after register or login 
export function startUserSession(req, user) {
    return new Promise(function (resolve, reject) {
    // Regenerate creates a brand-new session ID so any pre-existing session ID cannot be reused 
        req.session.regenerate(function (error) {
            if (error) {
                reject(error);
                return;
            }

            // Store only the user's MongoDB ObjectId string in the session; requireAuth loads the full user doc.
            req.session.userId = user._id.toString();

            // Save to MongoDB before sending the response so the session exists before the next request arrives.
            req.session.save(function (saveError) {
                if (saveError) {
                    reject(saveError);
                    return;
                }
                resolve();
            });
        });
    });
}

// Deletes the session document from MongoDB on logout 
export function endUserSession(req) {
    return new Promise(function (resolve, reject) {
        req.session.destroy(function (error) {
            if (error) {
            reject(error);
            return;
            }
            resolve();
        });
    });
}