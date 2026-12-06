// Validation for register and login bodies. Sends 400 with a list of every bad field.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72; // bcrypt ignores everything after 72 bytes

function checkEmail(email, details) {
    if (typeof email !== 'string' || !EMAIL_PATTERN.test(email)) {
        details.push({ field: 'email', message: 'email must be a valid email address' });
    }
}

function checkPassword(password, details) {
    if (typeof password !== 'string' || password === '') {
        details.push({ field: 'password', message: 'password is required' });
    } else if (Buffer.byteLength(password, 'utf8') > MAX_PASSWORD_BYTES) {
        details.push({ field: 'password', message: `password must be at most ${MAX_PASSWORD_BYTES} bytes` });
    }
}

function sendOrContinue(details, res, next) {
    if (details.length) {
        return res.status(400).json({ error: { message: 'Validation failed', details } });
    }
    next();
}

// POST /api/auth/register
export function validateRegister(req, res, next) {
    const body = req.body ?? {}; // Express 5: req.body is undefined if no JSON was sent
    const details = [];

    checkEmail(body.email, details);
    checkPassword(body.password, details);
    if (typeof body.password === 'string' && body.password !== '' && body.password.length < MIN_PASSWORD_LENGTH) {
        details.push({ field: 'password', message: `password must be at least ${MIN_PASSWORD_LENGTH} characters` });
    }
    // The register form sends a name; if it is there it has to be real text
    if (body.name !== undefined && (typeof body.name !== 'string' || body.name.trim() === '')) {
        details.push({ field: 'name', message: 'name must be a non-empty string' });
    }

    sendOrContinue(details, res, next);
}

// POST /api/auth/login
// No minimum length here: a wrong password should reach the 401 check, same as a wrong email
export function validateLogin(req, res, next) {
    const body = req.body ?? {};
    const details = [];

    checkEmail(body.email, details);
    checkPassword(body.password, details);

    sendOrContinue(details, res, next);
}
