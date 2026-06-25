
const enrollmentTemplate = (name, course) => {

  return `
  <!DOCTYPE html>
  <html>

  <head>
    <meta charset="UTF-8">
    <title>Enrollment Confirmation</title>
  </head>

  <body
    style="
      margin:0;
      padding:0;
      background:#f3f4f6;
      font-family:Arial,Helvetica,sans-serif;
    "
  >

    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      style="padding:30px 0;"
    >

      <tr>
        <td align="center">

          <table
            width="700"
            cellpadding="0"
            cellspacing="0"
            style="
              background:#ffffff;
              border-radius:20px;
              overflow:hidden;
              box-shadow:0 15px 35px rgba(0,0,0,0.15);
            "
          >

            <!-- Header -->

            <tr>

              <td
                align="center"
                style="
                  background:linear-gradient(135deg,#16a34a,#22c55e,#4ade80);
                  padding:50px 30px;
                "
              >

                <img
                  src="https://res.cloudinary.com/dzwkenir1/image/upload/v1781007072/Original_Logo_2_q9bgpy.jpg"
                  width="180"
                  alt="DhaTvi Logo"
                  style="
                    display:block;
                    margin-bottom:20px;
                  "
                />

                <h1
                  style="
                    margin:0;
                    color:#ffffff;
                    font-size:42px;
                    font-weight:700;
                  "
                >
                  Enrollment Successful
                </h1>

                <p
                  style="
                    color:#ffffff;
                    font-size:18px;
                    margin-top:15px;
                  "
                >
                  Your Learning Journey Starts Here
                </p>

              </td>

            </tr>

            <!-- Content -->

            <tr>

              <td style="padding:40px;">

                <h2
                  style="
                    color:#111827;
                    margin-top:0;
                  "
                >
                  Hello ${name},
                </h2>

                <p
                  style="
                    color:#4b5563;
                    line-height:1.8;
                    font-size:16px;
                  "
                >
                  Congratulations! You have successfully enrolled in the following course.
                </p>

                <div
                  style="
                    background:#f0fdf4;
                    border-left:5px solid #22c55e;
                    border-radius:10px;
                    padding:25px;
                    margin-top:20px;
                  "
                >

                  <h3
                    style="
                      margin-top:0;
                      color:#166534;
                    "
                  >
                    Course Enrollment Details
                  </h3>

                  <p
                    style="
                      font-size:20px;
                      font-weight:bold;
                      color:#15803d;
                    "
                  >
                    ${course}
                  </p>

                  <p
                    style="
                      margin-bottom:0;
                      color:#374151;
                    "
                  >
                    Your enrollment has been confirmed successfully.
                  </p>

                </div>

                <br>

                <h3 style="color:#15803d;">
                  What You Can Access
                </h3>

                <table
                  width="100%"
                  cellpadding="10"
                  cellspacing="10"
                >

                  <tr>

                    <td
                      align="center"
                      style="
                        background:#f0fdf4;
                        border-radius:12px;
                        padding:20px;
                      "
                    >
                      <div style="font-size:40px;">📚</div>
                      <h4>Course Materials</h4>
                      <p>Study resources & content</p>
                    </td>

                    <td
                      align="center"
                      style="
                        background:#f0fdf4;
                        border-radius:12px;
                        padding:20px;
                      "
                    >
                      <div style="font-size:40px;">📝</div>
                      <h4>Assignments</h4>
                      <p>Practice & submissions</p>
                    </td>

                  </tr>

                  <tr>

                    <td
                      align="center"
                      style="
                        background:#f0fdf4;
                        border-radius:12px;
                        padding:20px;
                      "
                    >
                      <div style="font-size:40px;">📊</div>
                      <h4>Attendance</h4>
                      <p>Track your progress</p>
                    </td>

                    <td
                      align="center"
                      style="
                        background:#f0fdf4;
                        border-radius:12px;
                        padding:20px;
                      "
                    >
                      <div style="font-size:40px;">🏆</div>
                      <h4>Marks & Reports</h4>
                      <p>Monitor your performance</p>
                    </td>

                  </tr>

                </table>

                <br>

                <div align="center">

                  <a
                    href="http://localhost:5174"
                    style="
                      background:#16a34a;
                      color:#ffffff;
                      text-decoration:none;
                      padding:16px 40px;
                      border-radius:8px;
                      font-size:16px;
                      font-weight:bold;
                      display:inline-block;
                    "
                  >
                    Access Course
                  </a>

                </div>

              </td>

            </tr>

            <!-- Footer -->

            <tr>

              <td
                align="center"
                style="
                  background:#0f172a;
                  color:white;
                  padding:30px;
                "
              >

                <h3 style="margin:0;">
                  DhaTvi Business Solutions Pvt Ltd
                </h3>

                <p>
                  Empowering Digital Innovation
                </p>

                <p>
                  📍 Hyderabad, Telangana
                </p>

                <p>
                  📧 support@dhatvi.com
                </p>

                <p>
                  🌐 https://www.dhatvibs.com/
                </p>

             <div style="margin-top:20px;">

  <a
    href="https://www.linkedin.com/company/dhatvi-business-solutions/posts/?feedView=all"
    target="_blank"
    style="text-decoration:none;"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
      alt="LinkedIn"
      width="32"
      height="32"
      style="margin-right:15px;"
    />
  </a>

  <a
    href="https://www.instagram.com/dhatviofficial/"
    target="_blank"
    style="text-decoration:none;"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
      alt="Instagram"
      width="32"
      height="32"
      style="margin-right:15px;"
    />
  </a>

 

</div>
                <p
                  style="
                    color:#94a3b8;
                    font-size:12px;
                  "
                >
                  © 2026 DhaTvi Business Solutions Private Limited.
                  All Rights Reserved.
                </p>

              </td>

            </tr>

          </table>

        </td>
      </tr>

    </table>

  </body>

  </html>
  `;
};

module.exports = enrollmentTemplate;

