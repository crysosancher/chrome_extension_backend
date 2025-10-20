import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOtpEmail = async (to, otp) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "WhatsLead Extractor <access@crysomedia.com>",
      to,
      subject: "🔓 Your Access Code for WhatsLead Extractor",
      html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
            margin: 0;
            padding: 20px;
        }
        .email-container {
            max-width: 550px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 15px 35px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(45deg, #25D366, #128C7E);
            padding: 40px 30px;
            text-align: center;
            color: white;
        }
        .logo {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .tagline {
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 40px;
            text-align: center;
        }
        .otp-display {
            background: linear-gradient(45deg, #25D366, #128C7E);
            color: white;
            font-size: 48px;
            font-weight: bold;
            padding: 25px;
            margin: 30px 0;
            border-radius: 15px;
            letter-spacing: 10px;
            border: 3px solid #e8f5e8;
        }
        .features {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin: 30px 0;
        }
        .feature {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 10px;
            text-align: center;
        }
        .cta-button {
            display: inline-block;
            background: #25D366;
            color: white;
            padding: 15px 40px;
            text-decoration: none;
            border-radius: 30px;
            font-weight: bold;
            font-size: 18px;
            margin: 20px 0;
            transition: transform 0.2s;
        }
        .cta-button:hover {
            transform: translateY(-2px);
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="logo">🚀 WhatsLead Extractor</div>
            <div class="tagline">Extract WhatsApp Group Contacts in Seconds</div>
        </div>
        
        <div class="content">
            <h2 style="color: #333; margin-bottom: 10px;">Welcome to Professional Contact Extraction!</h2>
            <p style="color: #666; font-size: 16px;">Your verification code to access the most powerful WhatsApp group extractor:</p>
            
            <div class="otp-display">${otp}</div>
            
            <p style="color: #ff6b6b; font-weight: bold;">⏰ Code expires in 10 minutes</p>
            
            <div class="features">
                <div class="feature">
                    <div style="font-size: 24px;">📊</div>
                    <strong>Export to CSV</strong>
                    <p style="margin: 5px 0; font-size: 12px;">Clean, organized exports</p>
                </div>
                <div class="feature">
                    <div style="font-size: 24px;">🛡️</div>
                    <strong>Secure & Private</strong>
                    <p style="margin: 5px 0; font-size: 12px;">Your data stays safe</p>
                </div>
                <div class="feature">
                    <div style="font-size: 24px;">⚡</div>
                    <strong>Lightning Fast</strong>
                    <p style="margin: 5px 0; font-size: 12px;">1000+ contacts in minutes</p>
                </div>
                <div class="feature">
                    <div style="font-size: 24px;">🎯</div>
                    <strong>Precision Extraction</strong>
                    <p style="margin: 5px 0; font-size: 12px;">Accurate phone number detection</p>
                </div>
            </div>
            
            <a href="https://crysomedia.com" class="cta-button">Start Extracting Now</a>
            
            <div style="background: #fff3cd; padding: 20px; border-radius: 10px; margin: 25px 0;">
                <strong>🔒 Security Notice:</strong><br>
                This code grants access to your WhatsLead Extractor account. Never share it with anyone.
            </div>
        </div>
        
        <div style="background: #2d3748; color: white; padding: 25px; text-align: center;">
            <div style="font-size: 20px; font-weight: bold; margin-bottom: 10px;">Cryso Media</div>
            <div style="opacity: 0.8; margin-bottom: 15px;">Professional Tools for Digital Growth</div>
            <div style="font-size: 12px; opacity: 0.6;">
                <a href="https://crysomedia.com" style="color: #25D366; text-decoration: none;">crysomedia.com</a> | 
                <a href="mailto:support@crysomedia.com" style="color: #25D366; text-decoration: none;">Support</a> |
                © 2024 Cryso Media. All rights reserved.
            </div>
        </div>
    </div>
</body>
</html>
      `,
    });

    if (error) throw error;

    console.log("✨ WhatsLead Extractor OTP Email Sent");
    return data;
  } catch (err) {
    console.error("🚨 Email Error:", err.message);
    throw new Error("Failed to send OTP email");
  }
};