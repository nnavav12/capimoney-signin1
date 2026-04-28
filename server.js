const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Simulated user data
const users = [
  { email: 'user@example.com', password: 'password123' }
];

// Generate a 6-digit code
function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// EmailJS Setup
const emailjs = require('emailjs-com');

emailjs.init('YOUR_EMAILJS_USER_ID'); // Replace with your EmailJS user ID

// Send verification code
function sendVerificationCode(email, code) {
  const templateParams = {
    from: 'Your Name <youngkimtae373@gmail.com',
    to: email,
    subject: '6-Digit Verification Code',
    body: `Your 6-digit verification code is: ${code}`
  };

  emailjs.send('service_51t9vo8', 'template_wt0ke84', templateParams)
    .then((result) => {
      console.log('Code sent successfully:', result);
    }, (error) => {
      console.error('Code sending failed:', error);
    });
}

// Send email for login attempt
function sendEmail(email, subject, body) {
  const templateParams = {
    from: 'Your Name <youngkimtae373@gmail.com.>',
    to: email,
    subject: subject,
    body: body
  };

  emailjs.send('service_51t9vo8', 'template_wt0ke84', templateParams)
    .then((result) => {
      console.log('Email sent successfully:', result);
    }, (error) => {
      console.error('Email failed:', error);
    });
}

// Endpoint to send code
app.post('/send-code', (req, res) => {
  const { email } = req.body;
  const code = generateCode();

  sendVerificationCode(email, code);
  res.status(200).send({ message: 'Code sent!', code });
});

// Login endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Check if user exists
  const user = users.find(u => u.email === email);
  if (user && user.password === password) {
    res.status(200).send({ message: 'Login successful!' });
    sendEmail(email, 'Login Successful', 'You have successfully logged in.');
  } else {
    res.status(401).send({ message: 'Invalid email or password.' });
    sendEmail(email, 'Login Attempt', 'Someone tried to log in with your email.');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});