const passwordTemplate = {
  async sendTemporaryPassword(tempPassword) {
    const template = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Chattiq - Temporary Password</title>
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
            .temp-password {
              background: linear-gradient(135deg, #0078FF 0%, #0056cc 100%);
              color: #ffffff;
              font-size: 36px;
              font-weight: bold;
              padding: 25px;
              border-radius: 12px;
              letter-spacing: 4px;
              margin: 30px 0;
              box-shadow: 0 6px 20px rgba(0, 120, 255, 0.3);
              font-family: 'Courier New', monospace;
            }
            .security-warning {
              background-color: #fee2e2;
              border-left: 4px solid #ef4444;
              padding: 15px;
              border-radius: 6px;
              margin: 20px 0;
              text-align: left;
            }
            .security-warning p {
              margin: 0;
              color: #991b1b;
              font-size: 14px;
              line-height: 1.5;
            }
            .security-warning strong {
              display: block;
              margin-bottom: 8px;
              font-size: 15px;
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
              <h1>🔑 Temporary Password</h1>
            </div>
            <div class="content">
              <div class="message">
                Your temporary password for the Chattiq admin panel is:
              </div>
              <div class="temp-password">${tempPassword}</div>
              <div class="message">
                Use this password to log in to your account.
              </div>
              <div class="security-warning">
                <p><strong>🔒 Important Security Notice</strong></p>
                <p>For your security, please change this temporary password immediately after your first login. This helps protect your account from unauthorized access.</p>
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

export default passwordTemplate;
