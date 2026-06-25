const express = require('express');
const router = express.Router();

const {
  markAttendance,
  getAttendances,
  getAttendanceByStudent,
  updateAttendance,
  deleteAttendance
} = require('../controllers/attendanceController');

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance Management APIs
 */

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Mark Student Attendance
 *     tags: [Attendance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - date
 *               - status
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-06-09"
 *               status:
 *                 type: string
 *                 enum:
 *                   - PRESENT
 *                   - ABSENT
 *                   - LATE
 *                 example: PRESENT
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 *       404:
 *         description: Student not found
 */
router.post('/', markAttendance);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     summary: Get All Attendance Records
 *     tags: [Attendance]
 *     responses:
 *       200:
 *         description: Attendance records fetched successfully
 */
router.get('/', getAttendances);

/**
 * @swagger
 * /api/attendance/student/{studentId}:
 *   get:
 *     summary: Get Attendance By Student ID
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student attendance fetched successfully
 */
router.get('/student/:studentId', getAttendanceByStudent);

/**
 * @swagger
 * /api/attendance/{id}:
 *   put:
 *     summary: Update Attendance Status
 *     tags: [Attendance]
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
 *               status:
 *                 type: string
 *                 enum:
 *                   - PRESENT
 *                   - ABSENT
 *                   - LATE
 *                 example: ABSENT
 *     responses:
 *       200:
 *         description: Attendance updated successfully
 */
router.put('/:id', updateAttendance);

/**
 * @swagger
 * /api/attendance/{id}:
 *   delete:
 *     summary: Delete Attendance Record
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Attendance deleted successfully
 */
router.delete('/:id', deleteAttendance);

module.exports = router;