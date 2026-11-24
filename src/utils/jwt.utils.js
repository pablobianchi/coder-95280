import jwt from 'jsonwebtoken';
import { env } from '../config/config.js';

export const generateToken = (payload) => {
return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.EXPIRATION_TIME });
}

export const verifyToken = (token) => {
    return jwt.verify(token, env.JWT_SECRET);
}