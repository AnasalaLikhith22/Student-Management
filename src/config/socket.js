const { Server } =
  require("socket.io");

let io;

const initializeSocket = (
  server
) => {

  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  return io;
};

const getIO = () => io;

module.exports = {
  initializeSocket,
  getIO,
};