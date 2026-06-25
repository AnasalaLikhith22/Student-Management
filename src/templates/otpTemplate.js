
const otpTemplate = (otp) => {

  return `
  <!DOCTYPE html>
  <html>

  <head>
    <meta charset="UTF-8">
    <title>OTP Verification</title>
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
                />

                <h1
                  style="
                    color:white;
                    margin-top:20px;
                    margin-bottom:0;
                  "
                >
                  OTP Verification
                </h1>

                <p
                  style="
                    color:white;
                    font-size:18px;
                  "
                >
                  Secure Account Authentication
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
                  Verify Your Account
                </h2>

                <p
                  style="
                    color:#4b5563;
                    line-height:1.8;
                  "
                >
                  We received a request to verify your account.
                  Please use the One Time Password (OTP) below.
                </p>

                <!-- OTP Box -->

                <div
                  style="
                    background:#f0fdf4;
                    border:2px dashed #22c55e;
                    border-radius:15px;
                    padding:30px;
                    text-align:center;
                    margin:30px 0;
                  "
                >

                  <p
                    style="
                      margin:0;
                      color:#166534;
                      font-size:16px;
                    "
                  >
                    Your Verification Code
                  </p>

                  <h1
                    style="
                      margin:15px 0 0 0;
                      font-size:42px;
                      color:#16a34a;
                      letter-spacing:10px;
                    "
                  >
                    ${otp}
                  </h1>

                </div>

                <div
                  style="
                    background:#eff6ff;
                    border-left:5px solid #2563eb;
                    padding:20px;
                    border-radius:10px;
                  "
                >

                  <h3
                    style="
                      margin-top:0;
                      color:#1d4ed8;
                    "
                  >
                    Important Information
                  </h3>

                  <ul
                    style="
                      color:#374151;
                      line-height:1.8;
                    "
                  >
                    <li>This OTP is valid for 5 minutes.</li>
                    <li>Do not share this code with anyone.</li>
                    <li>DhaTvi will never ask for your OTP.</li>
                  </ul>

                </div>

                <br>

                <p
                  style="
                    color:#6b7280;
                  "
                >
                  If you did not request this verification,
                  please ignore this email.
                </p>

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

                <div style="margin-top:15px;">

                  <a
                    href="https://www.linkedin.com/company/dhatvi-business-solutions/posts/?feedView=all"
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                      width="30"
                    />
                  </a>

                  &nbsp;&nbsp;

                  <a
                    href="https://www.instagram.com/dhatviofficial/"
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                      width="30"
                    />
                  </a>

                </div>

                <p
                  style="
                    margin-top:20px;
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

module.exports = otpTemplate;

