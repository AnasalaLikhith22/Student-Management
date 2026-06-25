
const express = require('express');

const router = express.Router();

const {
  forgotPassword,
  resetPassword
} = require('../controllers/passwordController');


/**
 * @swagger
 * tags:
 *   name: Password
 *   description: Forgot Password Management APIs
 */


/**
 * @swagger
 * /api/password/forgot-password:
 *   post:
 *     summary: Send OTP For Forgot Password
 *     tags: [Password]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *     responses:
 *       200:
 *         description: OTP Sent Successfully
 *       404:
 *         description: User Not Found
 *       500:
 *         description: Internal Server Error
 */
router.post(
  '/forgot-password',
  forgotPassword
);


/**
 * @swagger
 * /api/password/reset-password:
 *   post:
 *     summary: Reset Password Using OTP
 *     tags: [Password]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *               - newPassword
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *               newPassword:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: Password Reset Successful
 *       400:
 *         description: Invalid OTP Or OTP Expired
 *       500:
 *         description: Internal Server Error
 */
router.post(
  '/reset-password',
  resetPassword
);

module.exports = router;

