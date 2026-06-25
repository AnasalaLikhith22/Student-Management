
const express = require('express');

const router = express.Router();

const {
  sendOTP,
  verifyOTP
} = require('../controllers/otpController');

/**
 * @swagger
 * tags:
 *   name: OTP
 *   description: OTP Verification APIs
 */

/**
 * @swagger
 * /api/otp/send:
 *   post:
 *     summary: Send OTP To Email
 *     tags: [OTP]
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
 *       500:
 *         description: Internal Server Error
 */
router.post('/send', sendOTP);


/**
 * @swagger
 * /api/otp/verify:
 *   post:
 *     summary: Verify OTP
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: student@gmail.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: OTP Verified Successfully
 *       400:
 *         description: Invalid OTP or OTP Expired
 *       500:
 *         description: Internal Server Error
 */
router.post('/verify', verifyOTP);

module.exports = router;

