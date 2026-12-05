import mongoose from 'mongoose';

// User account model. Plaintext passwords are never saved—only the bcrypt hash in passwordHash.
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be 2 to 100 characters'],
            maxlength: [100, 'Name must be 2 to 100 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            // Creates a unique index in MongoDB, duplicate save throws error code 11000.
            unique: true,
            trim: true,
            // Normalized to lowercase so User@Example.com and user@example.com resolve to the same account.
            lowercase: true,
            maxlength: [254, 'Email must be 254 characters or fewer'],
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email must look like name@example.com'],
        },
        // Stores only the bcrypt hash (e.g. $2b$12$...). Hashing happens before saving in userService.js
        // Hash is a scrambled version that can't be turned back into the password.
        passwordHash: {
            type: String,
            required: true,
        },  
    },
    {
        timestamps: { createdAt: true, updatedAt: false },
        toJSON: {
            // Runs automatically on res.json(user) and populated user docs so passwordHash never leaks to any client.
            transform: function (doc, ret) {
            delete ret.__v;
            delete ret.passwordHash;
            return ret;
            },
        },
    }
);


export const User = mongoose.model('User', userSchema);