const { getIO } =
  require("../config/socket");

const sendNotification = (
  title,
  message
) => {

  const io = getIO();

  io.emit(
    "new_notification",
    {
      title,
      message,
      createdAt: new Date(),
    }
  );

};

module.exports = {
  sendNotification,
};