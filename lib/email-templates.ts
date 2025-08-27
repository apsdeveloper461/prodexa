// lib/email-templates.ts
export const verificationEmail = (code: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background-color: #000000;
      color: #ffffff;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #000000;
      border: 1px solid #333333;
      border-radius: 8px;
      overflow: hidden;
    }
    .header {
      background-color: #000000;
      padding: 30px 20px;
      text-align: center;
      border-bottom: 1px solid #333333;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 2px;
      color: #ffffff;
      margin: 0;
      animation: fadeIn 1s ease-in-out;
    }
    .content {
      padding: 30px;
    }
    .code {
      font-size: 32px;
      font-weight: 700;
      letter-spacing: 8px;
      text-align: center;
      margin: 30px 0;
      padding: 15px;
      background-color: #111111;
      border-radius: 6px;
      animation: pulse 2s infinite;
    }
    .footer {
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #888888;
      border-top: 1px solid #333333;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes pulse {
      0% { background-color: #111111; }
      50% { background-color: #222222; }
      100% { background-color: #111111; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="logo">PRODEXA</h1>
    </div>
    <div class="content">
      <h2>Email Verification</h2>
      <p>Thank you for signing up for Prodexa. To complete your registration, please use the following verification code:</p>
      <div class="code">${code}</div>
      <p>This code will expire in 1 hour. If you didn't request this code, please ignore this email.</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Prodexa. All rights reserved.</p>
      <p>Automate your freelance workflow with Kanban boards, client portals, and time tracking</p>
    </div>
  </div>
</body>
</html>
`;

export const passwordResetEmail = (resetLink: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background-color: #000000;
      color: #ffffff;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #000000;
      border: 1px solid #333333;
      border-radius: 8px;
      overflow: hidden;
    }
    .header {
      background-color: #000000;
      padding: 30px 20px;
      text-align: center;
      border-bottom: 1px solid #333333;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 2px;
      color: #ffffff;
      margin: 0;
      animation: fadeIn 1s ease-in-out;
    }
    .content {
      padding: 30px;
    }
    .button {
      display: block;
      width: 200px;
      margin: 30px auto;
      padding: 15px;
      background-color: #ffffff;
      color: #000000;
      text-align: center;
      text-decoration: none;
      font-weight: 700;
      border-radius: 6px;
      transition: all 0.3s ease;
    }
    .button:hover {
      background-color: #eeeeee;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 255, 255, 0.15);
    }
    .footer {
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #888888;
      border-top: 1px solid #333333;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 class="logo">PRODEXA</h1>
    </div>
    <div class="content">
      <h2>Password Reset</h2>
      <p>You requested to reset your password for your Prodexa account. Click the button below to proceed:</p>
      <a href="${resetLink}" class="button">Reset Password</a>
      <p>This link will expire in 1 hour. If you didn't request a password reset, please ignore this email.</p>
    </div>
    <div class="footer">
      <p>&copy; ${new Date().getFullYear()} Prodexa. All rights reserved.</p>
      <p>Automate your freelance workflow with Kanban boards, client portals, and time tracking</p>
    </div>
  </div>
</body>
</html>
`;
