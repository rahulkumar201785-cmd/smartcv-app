const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const pool = require('../config/database')

const router = express.Router()

// Get user profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, name, avatar, created_at FROM users WHERE id = ?',
      [req.user.id]
    )

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' })
    }

    // Get resume count
    const [resumeCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM resumes WHERE user_id = ?',
      [req.user.id]
    )

    res.json({
      success: true,
      user: {
        ...users[0],
        resumeCount: resumeCount[0].count
      }
    })
  } catch (error) {
    console.error('Profile error:', error)
    res.status(500).json({ success: false, message: 'Failed to fetch profile' })
  }
})

// Update profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name } = req.body

    await pool.execute(
      'UPDATE users SET name = ? WHERE id = ?',
      [name, req.user.id]
    )

    res.json({ success: true, message: 'Profile updated' })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update profile' })
  }
})

module.exports = router
