const prisma = require('../config/prisma');

const markAttendance = async (req, res) => {

  try {

    const {
      studentId,
      date,
      status
    } = req.body;

    const student =
      await prisma.student.findUnique({
        where: {
          id: studentId
        }
      });

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    const attendance =
      await prisma.attendance.create({

        data: {
          studentId,
          date: new Date(date),
          status
        }

      });

    res.status(201).json({
      message: 'Attendance marked successfully',
      attendance
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


const getAttendances = async (req, res) => {

  try {

    const attendances =
      await prisma.attendance.findMany({

        include: {
          student: {
            include: {
              user: true
            }
          }
        }

      });

    res.status(200).json(attendances);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

const getAttendanceByStudent = async (req, res) => {

  try {

    const studentId =
      Number(req.params.studentId);

    const attendances =
      await prisma.attendance.findMany({

        where: {
          studentId
        }

      });

    res.status(200).json(attendances);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

const updateAttendance = async (req, res) => {

  try {

    const id = Number(req.params.id);

    const { status } = req.body;

    const attendance =
      await prisma.attendance.update({

        where: {
          id
        },

        data: {
          status
        }

      });

    res.status(200).json({
      message: 'Attendance updated',
      attendance
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


const deleteAttendance = async (req, res) => {

  try {

    const id = Number(req.params.id);

    await prisma.attendance.delete({
      where: {
        id
      }
    });

    res.status(200).json({
      message: 'Attendance deleted'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


module.exports  = {
 markAttendance,
  getAttendances,
  getAttendanceByStudent,
  updateAttendance,
  deleteAttendance
}
