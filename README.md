# PrintMyThing — local server to receive print orders

This repo contains a simple static front-end and a small Express backend so you can upload an image or PDF and send it to your email as a printing order.

How it works
- The site (served from the project root) contains a form with name, email and a file input.
- The front-end sends a POST /send-order request (multipart/form-data) to the server.
- The server uses environment SMTP settings and nodemailer to send the order (with the uploaded file attached) to the address in TO_EMAIL.

Quick start (Windows / cmd.exe)
1. Install Node.js (v16+ recommended).
2. Open a cmd.exe at the project folder.
3. Install dependencies:

```
npm install
```

4. Set environment variables (replace the example values):

```
set SMTP_HOST=smtp.example.com
set SMTP_PORT=587
set SMTP_USER=your-smtp-username@example.com
set SMTP_PASS=your-smtp-password
set TO_EMAIL=your-receive-email@example.com
```

5. Start the server:

```
npm start
```

6. Open http://localhost:3000 in your browser, fill the form, choose a file and click "Send Order".

Notes & security
- Keep SMTP credentials secret. In production use a proper secrets manager.
- This server uses in-memory upload storage (suitable for small files). For large files or production, store uploads in a dedicated store (S3, disk, etc.) and validate file size/type.
- If you can't run a backend, consider services like EmailJS or Formspree that let you send emails from client-side only.

Troubleshooting
- If you get SMTP authentication errors, double-check credentials and port (465 for SSL, 587 for STARTTLS). Check logs printed to the console when sending.
