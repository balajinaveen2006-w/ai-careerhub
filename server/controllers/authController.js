import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { jwtConfig } from '../config/jwtConfig.js';

function generateToken(id, email, name) {
  return jwt.sign({ id, email, name }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
}

export async function registerUser(req, res) {
  try {
    const { name, email, password, targetRole } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      passwordHash,
      targetRole: targetRole || 'Frontend Developer',
      skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    });

    const token = generateToken(user._id, user.email, user.name);

    res.status(201).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        targetRole: user.targetRole,
        experienceLevel: user.experienceLevel,
        skills: user.skills,
        bio: user.bio,
        links: user.links,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      const token = generateToken(user._id, user.email, user.name);
      return res.json({
        token,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          targetRole: user.targetRole,
          experienceLevel: user.experienceLevel,
          skills: user.skills,
          bio: user.bio,
          links: user.links,
        },
      });
    }

    res.status(401).json({ message: 'Invalid email or password' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getMe(req, res) {
  res.json(req.user);
}
