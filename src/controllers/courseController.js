const prisma = require('../config/prisma');


// CREATE COURSE

const createCourse = async (req, res) => {

  try {

    const {
      title,
      description,
    } = req.body;

    const course = await prisma.course.create({

      data: {
        title,
        description,
      },

    });

    res.status(201).json({
      message: 'Course created successfully',
      course,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};


// GET ALL COURSES

const getCourses = async (req, res) => {

  try {

    const courses = await prisma.course.findMany({

      orderBy: {
        id: 'desc',
      },

    });

    res.status(200).json(courses);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};


module.exports = {
  createCourse,
  getCourses,
};