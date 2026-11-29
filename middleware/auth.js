import jwt from 'jsonwebtoken';
import User from '../model/user.js';
import { hashToken } from '../utils/token.js';

export default async function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // checks signature + expiry
        const tokenHash = hashToken(token);

        const session = await User.exists({ _id: decoded.id, 'tokens.hash': tokenHash });
        if (!session) {
            return res.status(401).json({ success: false, message: "Session expired, please log in again" });
        }

        req.userId = decoded.id;
        req.tokenHash = tokenHash; // logout uses this
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}
