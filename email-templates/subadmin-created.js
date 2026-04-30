const subadminCreatedTemplate = {
  async sendMail(subadminData, permissions) {
    const permissionsHtml = permissions.map(p => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${p.module_name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${p.is_view ? '✓' : '✗'}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${p.is_add ? '✓' : '✗'}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${p.is_edit ? '✓' : '✗'}</td>
        <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: center;">${p.is_remove ? '✓' : '✗'}</td>
      </tr>
    `).join('');

    const template = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Chattiq - New Sub-Admin Created</title>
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
            }
            .info-box {
              background-color: #f7fafc;
              border-radius: 8px;
              padding: 20px;
              margin: 20px 0;
            }
            .info-row {
              padding: 8px 0;
              display: flex;
              justify-content: space-between;
            }
            .info-label {
              color: #718096;
              font-size: 14px;
              font-weight: 600;
            }
            .info-value {
              color: #2d3748;
              font-size: 14px;
            }
            .permissions-table {
              width: 100%;
              border-collapse: collapse;
              border: 1px solid #e2e8f0;
              border-radius: 8px;
              overflow: hidden;
              margin: 20px 0;
            }
            .permissions-table thead {
              background-color: #f7fafc;
            }
            .permissions-table th {
              padding: 12px 8px;
              color: #4a5568;
              font-size: 14px;
              font-weight: 600;
              border-bottom: 2px solid #e2e8f0;
            }
            .note-box {
              background-color: #e6f3ff;
              border-left: 4px solid #0078FF;
              padding: 16px;
              border-radius: 6px;
              margin: 30px 0;
            }
            .note-box p {
              margin: 0;
              color: #004085;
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
              <h1>👤 New Sub-Admin Created</h1>
            </div>
            <div class="content">
              <h2 style="margin: 0 0 20px 0; color: #1a202c; font-size: 24px; font-weight: 600;">Sub-Admin Account Created</h2>
              <p style="margin: 0 0 20px 0; color: #555555; font-size: 16px; line-height: 1.6;">A new sub-admin account has been created with the following details:</p>
              
              <div class="info-box">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding: 8px 0; color: #718096; font-size: 14px; font-weight: 600;">Name:</td>
                    <td style="padding: 8px 0; color: #2d3748; font-size: 14px;">${subadminData.name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #718096; font-size: 14px; font-weight: 600;">Email:</td>
                    <td style="padding: 8px 0; color: #2d3748; font-size: 14px;">${subadminData.email}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #718096; font-size: 14px; font-weight: 600;">Mobile:</td>
                    <td style="padding: 8px 0; color: #2d3748; font-size: 14px;">${subadminData.country_code || ''} ${subadminData.mobile_number || 'N/A'}</td>
                  </tr>
                </table>
              </div>

              <h3 style="margin: 30px 0 15px 0; color: #1a202c; font-size: 18px; font-weight: 600;">Assigned Permissions</h3>
              <div style="overflow-x: auto;">
                <table class="permissions-table">
                  <thead>
                    <tr>
                      <th style="text-align: left;">Module</th>
                      <th style="text-align: center;">View</th>
                      <th style="text-align: center;">Add</th>
                      <th style="text-align: center;">Edit</th>
                      <th style="text-align: center;">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${permissionsHtml}
                  </tbody>
                </table>
              </div>

              <div class="note-box">
                <p><strong>ℹ️ Note:</strong> The sub-admin has been sent a temporary password via email to access their account.</p>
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

export default subadminCreatedTemplate;
