const express = require('express');

const router = express.Router();

const {
  createCourse,
  getCourses,
} = require('../controllers/courseController');

/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course APIs
 */

/**
 * @swagger
 * /api/courses:
 *   post:
 *     summary: Create Course
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Course'
 *     responses:
 *       201:
 *         description: Course created successfully
 */
router.post('/', createCourse);

/**
 * @swagger
 * /api/courses:
 *   get:
 *     summary: Get All Courses
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: Courses fetched successfully
 */
router.get('/', getCourses);

module.exports = router;