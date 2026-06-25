const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const { swaggerUi, specs } = require('./src/swagger/swagger');
const mailRoute = require('./src/servive/mailService');
const otpRoute = require('./src/routes/otpRoute');
const passwordRoute =require('./src/routes/passwordRoute');
const notificationRoure =require('./src/routes/notificationRoutes');


app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(specs)
);

app.use('/api/auth', require('./src/routes/authRoute'));
app.use('/api/students', require('./src/routes/studentRoute'));
app.use('/api/courses', require('./src/routes/courseRoute'));
app.use('/api/enrollment', require ('./src/routes/enrollmentRoute'));
app.use('/api/attendance', require ('./src/routes/attendanceRoute'));
app.use('/api/marks', require ('./src/routes/marksRoute'));
app.use('/api/mail', require ('./src/routes/mailRoute'));
app.use('/api/otp', require ('./src/routes/otpRoute'));
app.use('/api/password', require ('./src/routes/passwordRoute'));
app.use(
  "/api/notifications",
  require("./src/routes/notificationRoutes")
);





 
module.exports = app;