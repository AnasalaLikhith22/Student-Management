const registerNotificationSocket = (
  io
) => {

  io.on("connection", (socket) => {

    console.log(
      "User Connected:",
      socket.id
    );

    socket.on(
      "join_notifications",
      (userId) => {

        socket.join(userId);

      }
    );

    socket.on("disconnect", () => {

      console.log(
        "User Disconnected:",
        socket.id
      );

    });

  });

};

module.exports =
  registerNotificationSocket;