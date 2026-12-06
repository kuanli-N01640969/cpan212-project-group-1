import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { HttpError } from '../utils/http-error.js';

// Bcrypt adds a random salt, and it's slow on purpose, about a quarter of a second per hash
// unnoticeable on login but slow enough to resist offline password guessing.
export const BCRYPT_COST = 12;

// MongoDB error code thrown when a save breaks a unique index (e.g. duplicate email).
const DUPLICATE_KEY = 11000;

// Hashes a validated plaintext password, bcrypt generates and embeds a unique random salt inside the hash string.
export async function hashPassword(password) {
    return bcrypt.hash(password, BCRYPT_COST);
}

// Reads the salt and cost from passwordHash, hashes the candidate password the same way, and returns true or false.
export async function verifyPassword(password, passwordHash) {
    return bcrypt.compare(password, passwordHash);
}

// Creates and saves a new User in MongoDB after input/password validation passes.
export async function createUser({ name, email, password }) {
    const passwordHash = await hashPassword(password);

    const user = new User({
    name: name,
    email: email,
    passwordHash: passwordHash,
    });

    // user.save() runs Mongoose schema rules (name/email format). Duplicate email throws code 11000 -> 409 Conflict.
    try {
        await user.save();
        return user;
    } catch (error) {
        if (error.code === DUPLICATE_KEY) {
            const conflictError = new HttpError(409, 'An account with this email already exists');
            conflictError.details = { email: 'Already registered' };
            throw conflictError;
        }
        throw error;
    }
}

// Looks up a user by email for POST /api/auth/login route.
// Returns the User document (including passwordHash for verifyPassword) or null if not found.
export async function findUserByEmail(email) {
    if (typeof email !== 'string') {
        return null;
    }
    return User.findOne({ email: email.trim().toLowerCase()}).select('+passwordHash');
}

// Looks up a user by MongoDB _id for requireAuth middleware (using req.session.userId).
export async function findUserById(userId) {
    if (!userId) {
        return null;
    }
    return User.findById(userId);
}