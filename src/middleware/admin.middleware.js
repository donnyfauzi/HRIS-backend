function adminMiddleware(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'forbidden, admin only' });
  }
  next();
}

module.exports = { adminMiddleware };
