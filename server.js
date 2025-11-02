const path = require('path');
const express = require('express');
const multer = require('multer');
const nodemailer = require('nodemailer');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// Serve static files (your site)
app.use(express.static(path.join(__dirname)));

// POST endpoint to receive order: fields name, email, Reason, and file
app.post('/send-order', upload.single('file'), async (req, res) => {
  try {
    const { name, email, Reason } = req.body || {};
    const file = req.file; // may be undefined

    // Basic validation
    if (!name || !email) {
      return res.status(400).json({ success: false, error: 'Name and email are required' });
    }

    // SMTP configuration via environment variables
    // REQUIRED: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TO_EMAIL
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT || 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.TO_EMAIL || smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !toEmail) {
      return res.status(500).json({ success: false, error: 'SMTP configuration missing. Please set SMTP_HOST, SMTP_USER, SMTP_PASS and TO_EMAIL environment variables.' });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: smtpPort == 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `Print Orders <${smtpUser}>`,
      to: toEmail,
      subject: 'New Print Order',
      text: `New print order received\n\nName: ${name}\nEmail: ${email}\nReason: ${Reason || ''}\n`,
      attachments: [],
    };

    if (file) {
      mailOptions.attachments.push({
        filename: file.originalname || 'attachment',
        content: file.buffer,
      });
    }

    await transporter.sendMail(mailOptions);

    return res.json({ success: true });
  } catch (err) {
    console.error('Error in /send-order:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
