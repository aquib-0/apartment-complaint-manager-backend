import express from 'express';
import {OAuth2Client} from 'google-auth-library';

import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const clientId = process.env.GOOGLE_CLIENT_ID;
const client = new OAuth2Client(clientId);

// Helper to sign JWT
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

// @route   POST /api/auth/register
// @desc    Register a new customer
// @access  Public
const register = async (req, res) => {
  try {
    const { name, email, phone, password, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered' });
    }

    // Role defaults to 'customer' via schema
    const user = await User.create({ name, email, phone, password, address });
    const token = signToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route   POST /api/auth/login
// @desc    Authenticate user & return JWT
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Explicitly select password since `select: false` is set on the schema
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login' });
  }
};

// @route   GET /api/auth/me
// @desc    Get current logged-in user profile (Any logged-in role)
// @access  Private (Customer & Admin)
const me = (req, res) => {
  res.json({ user: req.user });
};

// @route   GET /api/auth/admin-dashboard
// @desc    Example route restricted strictly to admins
// @access  Private (Admin only)
const adminDashboard = (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
};

//@route POST /api/auth/google
const googleLogin = async(req, res)=>{
  try{
    const { credential } = req.body; // ID token sent from React

    // 1. Verify the token with Google
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { sub: googleId, email, name, picture } = ticket.getPayload();

    // 2. Check if user already exists in MongoDB
    let user = await User.findOne({ email });

    if (user) {
      // Link Google ID if they previously registered with email/password
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
      if(user.avatar === "https://github.com/shadcn.png") {
        user.avatar = picture;
        await user.save();
      }
    } 
    else {
      // Create a new user account
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
        address: {building: '', floor: '', flat: ''}
      });
    }

    // 3. Issue your app's standard JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        address: user.address
      },
    });
  } catch(error){
    console.error('Google auth error:', error.message);
    res.status(401).json({message: 'Invalid Google token'});
  }
}

export {register, login, me, adminDashboard, signToken, googleLogin}