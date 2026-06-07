const jwt = require('jsonwebtoken')
const pool = require('../config/database')

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ success: false, message: 'No token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const [users] = await pool.execute(
      'SELECT id, email, name, avatar FROM users WHERE id = ?',
      [decoded.id]
    )

    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'User not found' })
    }

    req.user = users[0]
    next()
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid token' })
  }
}

module.exports = authMiddleware
