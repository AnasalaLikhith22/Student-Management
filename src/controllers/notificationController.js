
const prisma = require("../config/prisma");

// CREATE NOTIFICATION

const createNotification = async (
  req,
  res
) => {
  try {

    const {
      title,
      message,
      type,
      userId,
    } = req.body;

    const notification =
      await prisma.notification.create({
        data: {
          title,
          message,
          type,
          userId,
        },
      });

    res.status(201).json({
      success: true,
      message:
        "Notification created successfully",
      notification,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

// GET ALL NOTIFICATIONS

const getNotifications =
  async (req, res) => {

    try {

      const notifications =
        await prisma.notification.findMany({

          orderBy: {
            createdAt: "desc",
          },

        });

      res.status(200).json({
        success: true,
        notifications,
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }

  };

// GET NOTIFICATION BY ID

const getNotificationById =
  async (req, res) => {

    try {

      const id = Number(
        req.params.id
      );

      const notification =
        await prisma.notification.findUnique({
          where: {
            id,
          },
        });

      if (!notification) {

        return res.status(404).json({
          message:
            "Notification not found",
        });

      }

      res.status(200).json(
        notification
      );

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }

  };

// MARK AS READ

const markAsRead = async (
  req,
  res
) => {

  try {

    const id = Number(
      req.params.id
    );

    const notification =
      await prisma.notification.update({
        where: {
          id,
        },

        data: {
          isRead: true,
        },
      });

    res.status(200).json({
      success: true,
      message:
        "Notification marked as read",
      notification,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

};

// DELETE NOTIFICATION

const deleteNotification =
  async (req, res) => {

    try {

      const id = Number(
        req.params.id
      );

      await prisma.notification.delete({
        where: {
          id,
        },
      });

      res.status(200).json({
        success: true,
        message:
          "Notification deleted successfully",
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }

  };

module.exports = {
  createNotification,
  getNotifications,
  getNotificationById,
  markAsRead,
  deleteNotification,
};

