const sendEmail = require('../servive/mailService');
const prisma = require('../config/prisma');

const welcomeTemplate = require('../templates/welcomeTemplate');
const enrollmentTemplate = require('../templates/enrollmentTemplate');
const marksReportTemplate = require('../templates/marksReportTemplate');

const sendWelcomeEmail = async (req, res) => {
  try {

    const { email, name } = req.body;

    await sendEmail(
      email,
      'Welcome To DhaTvi Bussiness Soluctions',
      welcomeTemplate(name)
    );

    res.status(200).json({
      message: 'Welcome email sent successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

const sendEnrollmentEmail = async (req, res) => {
  try {

    const {
      email,
      name,
      courseName
    } = req.body;

    await sendEmail(
      email,
      'Course Enrollment Confirmation',
      enrollmentTemplate(
        name,
        courseName
      )
    );

    res.status(200).json({
      message: 'Enrollment email sent successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

const sendMarksReportEmail = async (req, res) => {
  try {

    const {
      email,
      name,
      totalMarks,
      grade
    } = req.body;

    await sendEmail(
      email,
      'Marks Report',
      marksReportTemplate(
        name,
        totalMarks,
        grade
      )
    );

    res.status(200).json({
      message: 'Marks report email sent successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  sendWelcomeEmail,
  sendEnrollmentEmail,
  sendMarksReportEmail
};