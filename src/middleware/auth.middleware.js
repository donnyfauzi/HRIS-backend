const { verifyToken } = require('../utils/jwt');

function authMiddleware(req, res, next) {
  const header = req.headers.authorization; // format: "Bearer <token>"
  if (!header) {
    return res.status(401).json({ error: 'no authorization header' });
  }

  const parts = header.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ error: 'bad auth format' });
  }

  const token = parts[1];

  try {
    const payload = verifyToken(token);
    req.user = payload; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'invalid token' });
  }
}

module.exports = { authMiddleware };
