
const resetPasswordTemplate = (otp) => {

  return `
  <!DOCTYPE html>
  <html>

  <body
    style="
      margin:0;
      background:#f8fafc;
      font-family:Inter,Arial,sans-serif;
    "
  >

    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      style="padding:40px 20px;"
    >

      <tr>
        <td align="center">

          <table
            width="600"
            cellpadding="0"
            cellspacing="0"
            style="
              background:#ffffff;
              border-radius:16px;
              border:1px solid #e5e7eb;
            "
          >

            <tr>
              <td
                align="center"
                style="padding:40px 40px 20px;"
              >

                <img
                  src="https://res.cloudinary.com/dzwkenir1/image/upload/v1781007072/Original_Logo_2_q9bgpy.jpg"
                  width="140"
                  alt="DhaTvi"
                />

              </td>
            </tr>

            <tr>
              <td style="padding:0 40px;">

                <h2
                  style="
                    color:#111827;
                    margin-bottom:10px;
                  "
                >
                  Reset your password
                </h2>

                <p
                  style="
                    color:#6b7280;
                    line-height:1.8;
                    font-size:15px;
                  "
                >
                  We received a request to reset your password.
                  Use the verification code below to continue.
                </p>

              </td>
            </tr>

            <tr>
              <td style="padding:30px 40px;">

                <div
                  style="
                    background:#f0fdf4;
                    border:1px solid #bbf7d0;
                    border-radius:12px;
                    text-align:center;
                    padding:25px;
                  "
                >

                  <div
                    style="
                      color:#6b7280;
                      font-size:14px;
                      margin-bottom:10px;
                    "
                  >
                    Verification Code
                  </div>

                  <div
                    style="
                      font-size:42px;
                      font-weight:700;
                      letter-spacing:10px;
                      color:#16a34a;
                    "
                  >
                    ${otp}
                  </div>

                </div>

              </td>
            </tr>

            <tr>
              <td style="padding:0 40px;">

                <div
                  style="
                    background:#f9fafb;
                    border-radius:10px;
                    padding:20px;
                  "
                >

                  <p style="margin:0;color:#374151;">
                    • OTP valid for 5 minutes
                  </p>

                  <p style="margin-top:10px;color:#374151;">
                    • Do not share this code with anyone
                  </p>

                  <p style="margin-top:10px;color:#374151;">
                    • Ignore this email if you didn't request it
                  </p>

                </div>

              </td>
            </tr>

            <tr>
              <td
                style="
                  padding:35px 40px;
                  text-align:center;
                "
              >

                <p
                  style="
                    color:#9ca3af;
                    font-size:13px;
                    margin:0;
                  "
                >
                  DhaTvi Business Solutions Pvt Ltd
                </p>

                <p
                  style="
                    color:#9ca3af;
                    font-size:13px;
                    margin-top:8px;
                  "
                >
                  support@dhatvi.com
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

module.exports = resetPasswordTemplate;
