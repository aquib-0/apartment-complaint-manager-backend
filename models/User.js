import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    googleId: {type: String},
    phone: {
        type: String,
        minlength: [8, 'Phone number must contain atleast 8 digits'],
        maxlength: [10, 'Phone number must not exceed 10 digits'],
    },
    password: {
        type: String,
    },
    role: {
        type: String,
        enum: {
            values: ['resident', 'admin', 'staff'],
            message: '{VALUE} is not a valid role',
        },
        default: 'resident'
    },
    address: {
        building: {type: String, default: ''},
        floor: {type: String, default: ''},
        flat: {type: String, default: ''}
    },
    avatar: {type: String, default: 'https://github.com/shadcn.png'}
}, {timestamps: true},);

// Hash password automatically before saving to the database
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Helper method to verify passwords during login
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;