'use strict';
const jwt = require('jsonwebtoken');
const { User } = require('../models');

//buat token jwt
const generateToken = (userId) => jwt.sign(
  { id: userId },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
);

//POST /api/auth/register
const register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password)
      return res.status(400).json({ success: false, message: 'Semua field wajib diisi' });
    const existing = await User.findOne({ where: { email } });
    if (existing)
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar' });
    const user = await User.create({ nama, email, password });
    const token = generateToken(user.id);
    res.status(201).json({ success: true, message: 'Registrasi berhasil', token,
      user: { id: user.id, nama: user.nama, email: user.email, role: user.role } });
  } catch (error) {
    if (error.name === 'SequelizeValidationError')
      return res.status(400).json({ success: false, errors: error.errors.map(e => e.message) });
    res.status(500).json({ success: false, message: error.message });
  }
};

//POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'Email dan password wajib diisi' });
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    const token = generateToken(user.id);
    res.json({ success: true, message: `Selamat datang, ${user.nama}!`, token,
      user: { id: user.id, nama: user.nama, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//GET /api/auth/me
const getMe = async (req, res) => res.json({ success: true, user: req.user });

//POST /api/auth/logout
const logout = async (req, res) => res.json({ success: true,
  message: 'Logout berhasil. Hapus token dari penyimpanan lokal.' });

module.exports = { register, login, getMe, logout };