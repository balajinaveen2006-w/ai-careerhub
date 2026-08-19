import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/jwtConfig.js';
import { User } from '../models/User.js';

export async function protect(req, res, next) {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, jwtConfig.secret);
      
      // Attempt to load from DB if available
      try {
        req.user = await User.findById(decoded.id).select('-passwordHash');
      } catch (err) {
        req.user = { _id: decoded.id, email: decoded.email, name: decoded.name || 'User' };
      }

      if (!req.user) {
        req.user = { _id: decoded.id, email: decoded.email, name: 'Alex Morgan' };
      }

      return next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no bearer token supplied' });
  }
}
