const http = require("http");

const app = require("./app");

const {
  initializeSocket,
} = require("./src/config/socket");

const registerNotificationSocket =
  require("./src/sockets/notificationSocket");

const server =
  http.createServer(app);

const io =
  initializeSocket(server);

registerNotificationSocket(io);

server.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});