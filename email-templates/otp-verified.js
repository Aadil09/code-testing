import GLOBALS from "../app-config/constants.js";

const otpTemplate = {
  async sendMail(emailOtp) {
    const template = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Chattiq - OTP Verification</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              margin: 0;
              padding: 0;
              background-color: #f5f8fa;
              color: #333333;
            }
            .container {
              max-width: 600px;
              margin: 40px auto;
              background: #ffffff;
              border-radius: 12px;
              overflow: hidden;
              box-shadow: 0 4px 20px rgba(0, 120, 255, 0.1);
            }
            .header {
              background: linear-gradient(135deg, #0078FF 0%, #0056cc 100%);
              padding: 40px 30px;
              text-align: center;
              color: #ffffff;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
              font-weight: 600;
            }
            .content {
              padding: 40px 30px;
              text-align: center;
            }
            .message {
              font-size: 18px;
              line-height: 1.6;
              color: #555555;
              margin: 20px 0;
            }
            .otp-code {
              background: linear-gradient(135deg, #0078FF 0%, #0056cc 100%);
              color: #ffffff;
              font-size: 42px;
              font-weight: bold;
              padding: 25px;
              border-radius: 12px;
              letter-spacing: 8px;
              margin: 30px 0;
              box-shadow: 0 6px 20px rgba(0, 120, 255, 0.3);
              font-family: 'Courier New', monospace;
            }
            .warning {
              background-color: #fff3cd;
              border-left: 4px solid #ffc107;
              padding: 15px;
              border-radius: 6px;
              margin: 20px 0;
              text-align: left;
            }
            .warning p {
              margin: 0;
              color: #856404;
              font-size: 14px;
              line-height: 1.5;
            }
            .footer {
              background-color: #f5f8fa;
              padding: 30px;
              text-align: center;
              font-size: 14px;
              color: #777777;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔐 OTP Verification</h1>
            </div>
            <div class="content">
              <div class="message">
                Your one-time password for verification is:
              </div>
              <div class="otp-code">${emailOtp}</div>
              <div class="warning">
                <p><strong>⚠️ Security Notice:</strong> This OTP will expire in 5 minutes. Never share this code with anyone.</p>
              </div>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Chattiq. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;
    return template;
  },
};

export default otpTemplate;
