
const registerAttendanceSocket = (
  io
) => {

  io.on("connection", (socket) => {

    console.log(
      `Attendance Socket Connected: ${socket.id}`
    );

    // Join attendance room
    socket.on(
      "join_attendance_room",
      (classId) => {

        socket.join(
          `attendance_${classId}`
        );

        console.log(
          `Joined attendance_${classId}`
        );

      }
    );

    // Attendance marked
    socket.on(
      "attendance_marked",
      (data) => {

        io.to(
          `attendance_${data.classId}`
        ).emit(
          "attendance_updated",
          {
            title:
              "Attendance Updated",

            message:
              "Attendance has been marked successfully",

            studentId:
              data.studentId,

            status:
              data.status,

            date:
              data.date,

            createdAt:
              new Date(),
          }
        );

      }
    );

    socket.on(
      "disconnect",
      () => {

        console.log(
          `Attendance Socket Disconnected: ${socket.id}`
        );

      }
    );

  });

};

module.exports =
  registerAttendanceSocket;
