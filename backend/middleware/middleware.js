import jwtService from "../service/jwtService.js";

const middleware = async (req, res, next) => {
    try {
        const auth = req.headers.authorization || '';
        if (!auth.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }
        const token = auth.slice(7).trim();
        const payload = jwtService.verifyToken(token);
        req.user = payload;
        return next();
    } catch (err) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
};

export default middleware;