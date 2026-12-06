// api/models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Every registered user has a display name
      trim: true,     // Strips leading/trailing whitespace
    },
    email: {
      type: String,
      required: true,
      unique: true,    // Prevents duplicate accounts at the database index level
      lowercase: true, // Normalizes email addresses to lowercase before saving
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false, // Hides the password hash by default in normal queries
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

export const User = mongoose.model('User', userSchema);