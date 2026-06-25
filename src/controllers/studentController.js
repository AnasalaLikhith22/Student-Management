

const prisma = require("../config/prisma");

const {
  sendNotification,
} = require("../servive/notificationService");

// CREATE STUDENT

const createStudent = async (req, res) => {
  try {
    const {
      age,
      department,
      phone,
      userId,
    } = req.body;

    const existingStudent =
      await prisma.student.findUnique({
        where: {
          userId,
        },
      });

    if (existingStudent) {
      return res.status(400).json({
        message:
          "Student already exists for this user",
      });
    }

    const student =
      await prisma.student.create({
        data: {
          age,
          department,
          phone,
          userId,
        },
        include: {
          user: true,
        },
      });

    sendNotification(
      "Student Registered",
      `${student.user.name} has been registered successfully`,
      "success"
    );

    res.status(201).json({
      message:
        "Student created successfully",
      student,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// GET ALL STUDENTS

const getStudents = async (req, res) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 5;

    const search =
      req.query.search || "";

    const students =
      await prisma.student.findMany({
        where: {
          department: {
            contains: search,
            mode: "insensitive",
          },
        },

        include: {
          user: true,
        },

        skip: (page - 1) * limit,

        take: limit,

        orderBy: {
          id: "desc",
        },
      });

    const totalStudents =
      await prisma.student.count({
        where: {
          department: {
            contains: search,
            mode: "insensitive",
          },
        },
      });

    res.status(200).json({
      totalStudents,

      currentPage: page,

      totalPages: Math.ceil(
        totalStudents / limit
      ),

      students,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// GET STUDENT BY ID

const getStudentById = async (
  req,
  res
) => {
  try {
    const id = Number(req.params.id);

    const student =
      await prisma.student.findUnique({
        where: {
          id,
        },

        include: {
          user: true,
        },
      });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// UPDATE STUDENT

const updateStudent = async (
  req,
  res
) => {
  try {
    const id = Number(req.params.id);

    const {
      age,
      department,
      phone,
    } = req.body;

    const student =
      await prisma.student.findUnique({
        where: {
          id,
        },

        include: {
          user: true,
        },
      });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const updatedStudent =
      await prisma.student.update({
        where: {
          id,
        },

        data: {
          age,
          department,
          phone,
        },

        include: {
          user: true,
        },
      });

    sendNotification(
      "Student Updated",
      `${updatedStudent.user.name}'s profile has been updated`,
      "info"
    );

    res.status(200).json({
      message:
        "Student updated successfully",

      updatedStudent,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// DELETE STUDENT

const deleteStudent = async (
  req,
  res
) => {
  try {
    const id = Number(req.params.id);

    const student =
      await prisma.student.findUnique({
        where: {
          id,
        },

        include: {
          user: true,
        },
      });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const studentName =
      student.user?.name ||
      "Student";

    await prisma.student.delete({
      where: {
        id,
      },
    });

    sendNotification(
      "Student Deleted",
      `${studentName} has been removed from the system`,
      "warning"
    );

    res.status(200).json({
      message:
        "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};

