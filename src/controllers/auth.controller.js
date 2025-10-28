const { User } = require('../../models');
const bcrypt = require('bcrypt');
const { signToken } = require('../utils/jwt');

const AuthController = {
  register: async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'email & password wajib' });
    }

    const exist = await User.findOne({ where: { email } });
    if (exist) {
      return res.status(400).json({ error: 'email sudah terpakai' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashed,
      role: 'user',
    });

    const token = signToken({ id: user.id, role: user.role });

    return res.json({
      message: 'registered',
      token,
      userId: user.id,
    });
  },

  login: async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'Email atau password salah' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'Email atau password salah' });

    const token = signToken({ id: user.id, role: user.role });

    return res.json({
      message: 'login ok',
      token,
      userId: user.id,
      role: user.role,
    });
  }
};

module.exports = AuthController;
