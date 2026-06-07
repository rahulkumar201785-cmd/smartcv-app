const express = require('express')
const authMiddleware = require('../middleware/auth.middleware')
const pool = require('../config/database')

const router = express.Router()

// Get all resumes for user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [resumes] = await pool.execute(
      'SELECT * FROM resumes WHERE user_id = ? ORDER BY updated_at DESC',
      [req.user.id]
    )
    res.json({ success: true, resumes })
  } catch (error) {
    console.error('Get resumes error:', error)
    res.status(500).json({ success: false, message: 'Failed to fetch resumes' })
  }
})

// Get single resume
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [resumes] = await pool.execute(
      'SELECT * FROM resumes WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    )

    if (resumes.length === 0) {
      return res.status(404).json({ success: false, message: 'Resume not found' })
    }

    const resume = resumes[0]
    resume.data = JSON.parse(resume.data)

    res.json({ success: true, resume })
  } catch (error) {
    console.error('Get resume error:', error)
    res.status(500).json({ success: false, message: 'Failed to fetch resume' })
  }
})

// Create resume
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, template, accentColor, data } = req.body

    const [result] = await pool.execute(
      'INSERT INTO resumes (user_id, title, template, accent_color, data) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, title, template, accentColor, JSON.stringify(data)]
    )

    res.status(201).json({
      success: true,
      message: 'Resume created',
      resumeId: result.insertId
    })
  } catch (error) {
    console.error('Create resume error:', error)
    res.status(500).json({ success: false, message: 'Failed to create resume' })
  }
})

// Update resume
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, template, accentColor, data } = req.body

    const [result] = await pool.execute(
      'UPDATE resumes SET title = ?, template = ?, accent_color = ?, data = ?, updated_at = NOW() WHERE id = ? AND user_id = ?',
      [title, template, accentColor, JSON.stringify(data), req.params.id, req.user.id]
    )

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Resume not found' })
    }

    res.json({ success: true, message: 'Resume updated' })
  } catch (error) {
    console.error('Update resume error:', error)
    res.status(500).json({ success: false, message: 'Failed to update resume' })
  }
})

// Delete resume
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const [result] = await pool.execute(
      'DELETE FROM resumes WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    )

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Resume not found' })
    }

    res.json({ success: true, message: 'Resume deleted' })
  } catch (error) {
    console.error('Delete resume error:', error)
    res.status(500).json({ success: false, message: 'Failed to delete resume' })
  }
})

// Generate AI Summary
router.post('/ai-summary', authMiddleware, async (req, res) => {
  try {
    const { jobTitle, level } = req.body

    const summaries = {
      junior: `Proven ${jobTitle || 'Professional'} with 1-2 years of experience. Skilled in modern technologies and eager to learn and contribute to innovative projects.`,
      mid: `Highly skilled ${jobTitle || 'Professional'} with 3+ years of experience in building complex applications. Proficient in multiple technologies and frameworks.`,
      senior: `Senior ${jobTitle || 'Professional'} with 6+ years of experience. Expert in designing and deploying high-performance, scalable solutions that drive business success.`,
    }

    res.json({
      success: true,
      summary: summaries[level] || summaries.mid
    })
  } catch (error) {
    res.status(500).json({ success: false, message: 'AI generation failed' })
  }
})

module.exports = router
