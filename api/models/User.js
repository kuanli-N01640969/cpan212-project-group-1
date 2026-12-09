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
      // Creates a unique index in MongoDB (not a validator). A duplicate save throws error code 11000.
      unique: true,
      trim: true,
      // Normalized to lowercase so User@Example.com and user@example.com resolve to the same account.
      lowercase: true,
      maxlength: [254, 'Email must be 254 characters or fewer'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email must look like name@example.com'],
    },
    passwordHash: {
      type: String,
      required: true,
      // Hides passwordHash by default in queries; login explicitly requests it with .select('+passwordHash').
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      // Extra safety net: even if passwordHash is selected, res.json(user) never leaks it to clients.
      transform: function (doc, ret) {
        delete ret.__v;
        delete ret.passwordHash;
        return ret;
      },
    },
  }
);

// Model name "User" maps to the "users" collection in MongoDB.
export const User = mongoose.model('User', userSchema);