import { User } from '../models/User.js';

export async function getUserProfile(req, res) {
  res.json(req.user);
}

export async function updateUserProfile(req, res) {
  try {
    const { name, targetRole, experienceLevel, bio, skills, links } = req.body;
    
    let user;
    try {
      user = await User.findById(req.user._id);
    } catch (e) {
      user = null;
    }

    if (user) {
      if (name) user.name = name;
      if (targetRole) user.targetRole = targetRole;
      if (experienceLevel) user.experienceLevel = experienceLevel;
      if (bio !== undefined) user.bio = bio;
      if (skills) user.skills = skills;
      if (links) user.links = { ...user.links, ...links };

      await user.save();
      return res.json(user);
    }

    res.json(req.body);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
