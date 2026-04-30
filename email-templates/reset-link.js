import GLOBALS from "../app-config/constants.js";

const resetPasswordTemplate = {
  async sendMail(resetUrl) {
    const template = `
      <html>
        <head>
          <title>Reset Your Password</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f4f4f4;
              margin: 0;
              padding: 0;
              color: #333333;
            }
            .container {
              max-width: 600px;
              margin: 30px auto;
              background: #ffffff;
              padding: 40px;
              border-radius: 10px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }
            .logo {
              text-align: center;
              margin-bottom: 30px;
            }
            .logo img {
              max-width: 150px;
              height: auto;
            }
            .content {
              text-align: center;
            }
            h2 {
              color: #FF5000;
              font-size: 24px;
              margin-bottom: 10px;
            }
            p {
              font-size: 16px;
              color: #555;
              line-height: 1.6;
            }
            .button {
              display: inline-block;
              margin-top: 25px;
              background-color: #FF5000;
              color: white;
              padding: 12px 25px;
              border-radius: 5px;
              text-decoration: none;
              font-weight: bold;
              transition: background-color 0.3s ease;
            }
            .button:hover {
              background-color: #d84400ff;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 14px;
              color: #999999;
            }
            .footer a {
              color: #f63800;
              text-decoration: none;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="logo">
              <img src="logo.png" alt="Fractionate Logo" />
            </div>
            <div class="content">
              <h2>Reset Your Password</h2>
              <p>We received a request to reset your password. Click the button below to set a new password:</p>
              <a class="button" href="${resetUrl}" target="_blank">Reset Password</a>
              <p style="margin-top: 20px;">If you didn’t request this, you can safely ignore this email.</p>
            </div>
            <div class="footer">
              <p>Best regards,</p>
              <p>The Fractionate Team</p>
            </div>
          </div>
        </body>
      </html>
        `;
    return template;
  },
};

export default resetPasswordTemplate;
