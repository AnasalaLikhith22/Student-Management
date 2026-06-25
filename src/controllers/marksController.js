const prisma = require('../config/prisma');

// CREATE MARKS

const createMarks = async (req, res) => {
  try {

    const {
      studentId,
      subject,
      marks
    } = req.body;

    const student = await prisma.student.findUnique({
      where: {
        id: studentId
      }
    });

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    const mark = await prisma.marks.create({
      data: {
        studentId,
        subject,
        marks
      }
    });

    res.status(201).json({
      message: 'Marks added successfully',
      mark
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};


// GET ALL MARKS

const getMarks = async (req, res) => {

  try {

    const marks = await prisma.marks.findMany({

      include: {
        student: {
          include: {
            user: true
          }
        }
      }

    });

    res.status(200).json(marks);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// GET MARKS BY STUDENT

const getMarksByStudent = async (req, res) => {

  try {

    const studentId = Number(req.params.studentId);

    const marks = await prisma.marks.findMany({

      where: {
        studentId
      }

    });

    res.status(200).json(marks);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// UPDATE MARKS

const updateMarks = async (req, res) => {

  try {

    const id = Number(req.params.id);

    const {
      subject,
      marks
    } = req.body;

    const updatedMark = await prisma.marks.update({

      where: {
        id
      },

      data: {
        subject,
        marks
      }

    });

    res.status(200).json({
      message: 'Marks updated successfully',
      updatedMark
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// DELETE MARKS

const deleteMarks = async (req, res) => {

  try {

    const id = Number(req.params.id);

    await prisma.marks.delete({
      where: {
        id
      }
    });

    res.status(200).json({
      message: 'Marks deleted successfully'
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// STUDENT REPORT

const getStudentReport = async (req, res) => {

  try {

    const studentId = Number(req.params.studentId);

    const marksData = await prisma.marks.findMany({

      where: {
        studentId
      }

    });

    if (marksData.length === 0) {

      return res.status(404).json({
        message: 'No marks found'
      });

    }

    const totalMarks = marksData.reduce(
      (sum, item) => sum + item.marks,
      0
    );

    const averageMarks =
      totalMarks / marksData.length;

    let grade = 'F';

    if (averageMarks >= 90) {
      grade = 'A+';
    } else if (averageMarks >= 80) {
      grade = 'A';
    } else if (averageMarks >= 70) {
      grade = 'B';
    } else if (averageMarks >= 60) {
      grade = 'C';
    }

    res.status(200).json({

      studentId,

      totalSubjects: marksData.length,

      totalMarks,

      averageMarks: Number(
        averageMarks.toFixed(2)
      ),

      grade

    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


module.exports = {
  createMarks,
  getMarks,
  getMarksByStudent,
  updateMarks,
  deleteMarks,
  getStudentReport
};