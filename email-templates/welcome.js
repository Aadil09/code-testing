const welcomeTemplate = {
  async sendWelcomeEmail(userName) {
    const template = `
        <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Welcome to Chattiq</title>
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
                        font-size: 32px;
                        font-weight: 600;
                    }
                    .header p {
                        margin: 10px 0 0;
                        font-size: 16px;
                        opacity: 0.95;
                    }
                    .content {
                        padding: 40px 30px;
                    }
                    .greeting {
                        font-size: 20px;
                        color: #333333;
                        margin-bottom: 20px;
                    }
                    .message {
                        font-size: 16px;
                        line-height: 1.6;
                        color: #555555;
                        margin-bottom: 30px;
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
                        transition: background-color 0.3s;
                    }
                    .features {
                        background-color: #f8fbff;
                        border-left: 4px solid #0078FF;
                        padding: 20px;
                        margin: 30px 0;
                        border-radius: 6px;
                    }
                    .features h3 {
                        color: #0078FF;
                        margin: 0 0 15px;
                        font-size: 18px;
                    }
                    .features ul {
                        margin: 0;
                        padding-left: 20px;
                    }
                    .features li {
                        color: #555555;
                        margin: 8px 0;
                        line-height: 1.5;
                    }
                    .footer {
                        background-color: #f5f8fa;
                        padding: 30px;
                        text-align: center;
                        font-size: 14px;
                        color: #777777;
                    }
                    .footer a {
                        color: #0078FF;
                        text-decoration: none;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <img src="logo.png" alt="Chattiq Logo" class="logo" />
                        <h1>🎉 Welcome to Chattiq!</h1>
                        <p>Your journey to language mastery begins now</p>
                    </div>
                    
                    <div class="content">
                        
                        <div class="message">
                            We're thrilled to have you join the Chattiq community! You've just taken the first step towards mastering a new language through interactive conversations and engaging gameplay.
                        </div>
                        
                        <div class="features">
                            <h3>🚀 Get Started with Chattiq:</h3>
                            <ul>
                                <li>Practice real conversations with AI-powered chat partners</li>
                                <li>Earn points and level up as you learn</li>
                                <li>Track your progress with detailed analytics</li>
                                <li>Join challenges and compete with friends</li>
                            </ul>
                        </div>
                        
                        <div class="message">
                            Ready to start your language learning adventure? Log in now and begin your first conversation!
                        </div>
                        
                        <center>
                            <a href="#" class="cta-button">Start Learning Now</a>
                        </center>
                    </div>
                    
                    <div class="footer">
                        <p>Need help? Contact us anytime at <a href="mailto:support@chattiq.com">support@chattiq.com</a></p>
                        <p style="margin-top: 15px;">© ${new Date().getFullYear()} Chattiq. All rights reserved.</p>
                    </div>
                </div>
            </body>
        </html>
        `;
    return template;
  },
};

export default welcomeTemplate;
