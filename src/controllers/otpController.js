const prisma = require('../config/prisma');

const generateOTP =
require('../servive/otpService');

const sendEmail =
require('../servive/mailService');

const otpTemplate =
require('../templates/otpTemplate');


const sendOTP = async (req, res) => {

  try {

    const { email } = req.body;

    const otp = generateOTP();

    const expiresAt =
      new Date(Date.now() + 5 * 60 * 1000);

    await prisma.oTP.create({

      data: {
        email,
        otp,
        expiresAt
      }

    });

    await sendEmail(
      email,
      'OTP Verification',
      otpTemplate(otp)
    );

    res.status(200).json({
      message: 'OTP Sent Successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


const verifyOTP = async (req, res) => {

  try {

    const {
      email,
      otp
    } = req.body;

    const otpRecord =
      await prisma.oTP.findFirst({

        where: {
          email,
          otp
        }

      });

    if (!otpRecord) {

      return res.status(400).json({
        message: 'Invalid OTP'
      });

    }

    if (
      otpRecord.expiresAt <
      new Date()
    ) {

      return res.status(400).json({
        message: 'OTP Expired'
      });

    }

    await prisma.oTP.delete({

      where: {
        id: otpRecord.id
      }

    });

    res.status(200).json({
      message: 'OTP Verified Successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  sendOTP,
  verifyOTP
};