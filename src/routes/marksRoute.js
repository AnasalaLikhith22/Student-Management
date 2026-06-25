const express = require('express');
const router = express.Router();



const {
  createMarks,
  getMarks,
  getMarksByStudent,
  updateMarks,
  deleteMarks,
  getStudentReport
} = require('../controllers/marksController');

/**
 * @swagger
 * tags:
 *   name: Marks
 *   description: Marks Management APIs
 */

/**
 * @swagger
 * /api/marks/:
 *   post:
 *     summary: Add Student Marks
 *     tags: [Marks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - subject
 *               - marks
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               subject:
 *                 type: string
 *                 example: Mathematics
 *               marks:
 *                 type: integer
 *                 example: 95
 *     responses:
 *       201:
 *         description: Marks added successfully
 */
router.post('/', createMarks);

/**
 * @swagger
 * /api/marks/:
 *   get:
 *     summary: Get All Student Marks
 *     tags: [Marks]
 *     responses:
 *       200:
 *         description: Marks fetched successfully
 */
router.get('/', getMarks);

/**
 * @swagger
 * /api/marks/student/{studentId}:
 *   get:
 *     summary: Get Marks By Student ID
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student marks fetched successfully
 */
router.get('/student/:studentId', getMarksByStudent);

/**
 * @swagger
 * /api/marks/report/{studentId}:
 *   get:
 *     summary: Get Student Marks Report
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student report generated successfully
 */
router.get('/report/:studentId', getStudentReport);

/**
 * @swagger
 * /api/marks/{id}:
 *   put:
 *     summary: Update Student Marks
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               subject:
 *                 type: string
 *                 example: Physics
 *               marks:
 *                 type: integer
 *                 example: 88
 *     responses:
 *       200:
 *         description: Marks updated successfully
 */
router.put('/:id', updateMarks);

/**
 * @swagger
 * /api/marks/{id}:
 *   delete:
 *     summary: Delete Student Marks
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Marks deleted successfully
 */
router.delete('/:id', deleteMarks);

module.exports = router;