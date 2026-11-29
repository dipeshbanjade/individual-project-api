import jwt from 'jsonwebtoken';
import crypt from 'crypto';
export function signToken(payload){
    return jwt.sign({id : payload._id}, process.env.JWT_SECRET, {
        expiresIn : process.env.JWT_EXPIRES_IN || '1d'
    });
}

export function hashToken(token){
    return crypt.createHash('sha256').update(token).digest('hex');
}