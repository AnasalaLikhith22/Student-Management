const express = require('express');

const router = express.Router();


const {
  enrollStudent
} = require('../controllers/enrollmentController');






/**
 * @swagger
 * /api/enrollment/:
 *   post:
 *     summary: Enroll Student into Course
 *     tags: [Enrollments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: integer
 *               courseId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Enrollment successful
 *       400:
 *         description: Student already enrolled
 *       404:
 *         description: Student or Course not found
 */
router.post('/', enrollStudent);

module.exports = router;