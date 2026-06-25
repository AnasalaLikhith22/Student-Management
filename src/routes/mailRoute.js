const express = require('express');

const router = express.Router();

const {
  sendWelcomeEmail,
  sendEnrollmentEmail,
  sendMarksReportEmail
} = require('../controllers/mailController');

/**
 * @swagger
 * tags:
 *   name: Mail
 *   description: Email Notification APIs
 */

/**
 * @swagger
 * /api/mail/welcome:
 *   post:
 *     summary: Send Welcome Email
 *     tags: [Mail]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - name
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *               name:
 *                 type: string
 *                 example: Likhith
 *     responses:
 *       200:
 *         description: Welcome email sent successfully
 */
router.post('/welcome', sendWelcomeEmail);

/**
 * @swagger
 * /api/mail/enrollment:
 *   post:
 *     summary: Send Enrollment Confirmation Email
 *     tags: [Mail]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - name
 *               - courseName
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *               name:
 *                 type: string
 *                 example: Likhith
 *               courseName:
 *                 type: string
 *                 example: Node.js
 *     responses:
 *       200:
 *         description: Enrollment email sent successfully
 */
router.post('/enrollment', sendEnrollmentEmail);

/**
 * @swagger
 * /api/mail/marks-report:
 *   post:
 *     summary: Send Marks Report Email
 *     tags: [Mail]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - name
 *               - totalMarks
 *               - grade
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *               name:
 *                 type: string
 *                 example: Likhith
 *               totalMarks:
 *                 type: integer
 *                 example: 480
 *               grade:
 *                 type: string
 *                 example: A+
 *     responses:
 *       200:
 *         description: Marks report email sent successfully
 */
router.post('/marks-report', sendMarksReportEmail);

module.exports = router;