const jwt = require('jsonwebtoken');
const User = require('./models/User');

async function requireTeacher(req, res, next) {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Login required' });
    }

    try {
        const token = authorization.slice('Bearer '.length);
        const decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ['HS256']
        });
        const user = await User.findById(decoded.sub || decoded.id).select('role');

        if (!user || user.role !== 'teacher') {
            return res.status(403).json({ error: 'Teacher access required' });
        }

        next();
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}

module.exports = requireTeacher;
