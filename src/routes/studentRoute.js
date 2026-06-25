
const express = require("express");

const router = express.Router();

const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student Management APIs
 */

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create Student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - age
 *               - department
 *               - phone
 *               - userId
 *             properties:
 *               age:
 *                 type: integer
 *                 example: 22
 *               department:
 *                 type: string
 *                 example: CSE
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               userId:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Student created successfully
 *       400:
 *         description: Student already exists
 *       500:
 *         description: Internal Server Error
 */
router.post("/", createStudent);

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get All Students
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 5
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: CSE
 *     responses:
 *       200:
 *         description: Students fetched successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/", getStudents);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get Student By ID
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Student fetched successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal Server Error
 */
router.get("/:id", getStudentById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update Student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               age:
 *                 type: integer
 *                 example: 23
 *               department:
 *                 type: string
 *                 example: ECE
 *               phone:
 *                 type: string
 *                 example: "9999999999"
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete Student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Internal Server Error
 */
router.delete("/:id", deleteStudent);

module.exports = router;

