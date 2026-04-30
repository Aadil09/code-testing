const streakReminderTemplate = {
  async sendStreakReminder(userName, streakCount) {
    const template = `
        <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Don't Break Your Streak!</title>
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
                    .logo {
                        max-width: 150px;
                        height: auto;
                        margin-bottom: 20px;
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
                    .streak-badge {
                        background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%);
                        color: #ffffff;
                        font-size: 48px;
                        font-weight: bold;
                        padding: 30px;
                        border-radius: 50%;
                        width: 120px;
                        height: 120px;
                        margin: 20px auto;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 6px 20px rgba(255, 107, 53, 0.3);
                    }
                    .message {
                        font-size: 18px;
                        line-height: 1.6;
                        color: #555555;
                        margin: 20px 0;
                    }
                    .highlight {
                        color: #0078FF;
                        font-weight: 600;
                    }
                    .cta-button {
                        display: inline-block;
                        background-color: #0078FF;
                        color: #ffffff;
                        padding: 14px 32px;
                        text-decoration: none;
                        border-radius: 8px;
                        font-weight: 600;
                        font-size: 16px;
                        margin: 20px 0;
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
                        <img src="cid:logo" alt="Chattiq Logo" class="logo" />
                        <h1>🔥 Don't Break Your Streak!</h1>
                    </div>
                    
                    <div class="content">
                        <div class="streak-badge">
                            ${streakCount}🔥
                        </div>
                        
                        <div class="message">
                            Hey ${userName || "there"}! 👋<br/><br/>
                            You're on a <span class="highlight">${streakCount}-day streak</span> — that's amazing! 🎉<br/><br/>
                            Don't let it slip away. Just a few minutes of practice today will keep your momentum going!
                        </div>
                        
                        <a href="#" class="cta-button">Continue Learning</a>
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

export default streakReminderTemplate;
