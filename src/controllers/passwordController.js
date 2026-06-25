
const prisma = require('../config/prisma');
const bcrypt = require('bcrypt');

const generateOTP =
  require('../servive/otpService');

const sendEmail =
  require('../servive/mailService');

const resetPasswordTemplate =
  require('../templates/resetPasswordTemplate');


// SEND OTP FOR FORGOT PASSWORD

const forgotPassword = async (req, res) => {

  try {

    const { email } = req.body;

    const user =
      await prisma.user.findUnique({
        where: {
          email
        }
      });

    if (!user) {

      return res.status(404).json({
        message: 'User not found'
      });

    }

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
      'Reset Password OTP',
      resetPasswordTemplate(otp)
    );

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully'
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }

};


// RESET PASSWORD

const resetPassword = async (req, res) => {

  try {

    const {
      email,
      otp,
      newPassword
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
        success: false,
        message: 'Invalid OTP'
      });

    }

    if (
      otpRecord.expiresAt <
      new Date()
    ) {

      return res.status(400).json({
        success: false,
        message: 'OTP expired'
      });

    }

    const hashedPassword =
      await bcrypt.hash(
        newPassword,
        10
      );

    await prisma.user.update({

      where: {
        email
      },

      data: {
        password: hashedPassword
      }

    });

    await prisma.oTP.delete({

      where: {
        id: otpRecord.id
      }

    });

    res.status(200).json({
      success: true,
      message: 'Password reset successful'
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }

};

module.exports = {
  forgotPassword,
  resetPassword
};

