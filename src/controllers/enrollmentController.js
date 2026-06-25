const prisma = require('../config/prisma');

const enrollStudent = async (req, res) => {

  try {

    const { studentId, courseId } = req.body;

    const student = await prisma.student.findUnique({
      where: { id: studentId }
    });

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId }
    });

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      });
    }

    const existingEnrollment =
      await prisma.enrollment.findFirst({
        where: {
          studentId,
          courseId
        }
      });

    if (existingEnrollment) {
      return res.status(400).json({
        message: 'Student already enrolled'
      });
    }

    const enrollment =
      await prisma.enrollment.create({
        data: {
          studentId,
          courseId
        },
        include: {
          student: true,
          course: true
        }
      });

    res.status(201).json({
      message: 'Enrollment successful',
      enrollment
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

module.exports = {
  enrollStudent
};