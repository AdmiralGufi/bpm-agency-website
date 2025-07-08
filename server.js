const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 5 // максимум 5 заявок с одного IP за 15 минут
});

app.use('/api/contact', limiter);

// Настройка транспорта для email
const transporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Валидация формы
const validateContactForm = [
  body('name').trim().isLength({ min: 2 }).escape(),
  body('email').isEmail().normalizeEmail(),
  body('phone').optional().isMobilePhone(),
  body('message').optional().trim().escape()
];

// Главная страница
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Обработка формы контактов
app.post('/api/contact', validateContactForm, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { name, email, phone, service, message } = req.body;

    // Email клиенту
    const clientMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Спасибо за обращение в BPM Agency!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #118AB2;">Спасибо за обращение!</h2>
          <p>Здравствуйте, ${name}!</p>
          <p>Мы получили ваше обращение и свяжемся с вами в ближайшее время.</p>
          <div style="background: #F8F9FA; padding: 20px; margin: 20px 0; border-radius: 8px;">
            <h3>Ваши данные:</h3>
            <p><strong>Имя:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Телефон:</strong> ${phone}</p>` : ''}
            ${service ? `<p><strong>Услуга:</strong> ${service}</p>` : ''}
            ${message ? `<p><strong>Сообщение:</strong> ${message}</p>` : ''}
          </div>
          <p>С уважением,<br>Команда BPM Agency</p>
        </div>
      `
    };

    // Email команде
    const teamMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.TEAM_EMAIL || process.env.EMAIL_USER,
      subject: `Новая заявка с сайта от ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #FF6B6B;">Новая заявка с сайта!</h2>
          <div style="background: #F8F9FA; padding: 20px; margin: 20px 0; border-radius: 8px;">
            <p><strong>Имя:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            ${phone ? `<p><strong>Телефон:</strong> <a href="tel:${phone}">${phone}</a></p>` : ''}
            ${service ? `<p><strong>Интересующая услуга:</strong> ${service}</p>` : ''}
            ${message ? `<p><strong>Сообщение:</strong> ${message}</p>` : ''}
          </div>
          <p><strong>Время заявки:</strong> ${new Date().toLocaleString('ru-RU')}</p>
        </div>
      `
    };

    // Отправка emails
    await transporter.sendMail(clientMailOptions);
    await transporter.sendMail(teamMailOptions);

    res.json({
      success: true,
      message: 'Сообщение успешно отправлено!'
    });

  } catch (error) {
    console.error('Ошибка при отправке email:', error);
    res.status(500).json({
      success: false,
      message: 'Произошла ошибка при отправке сообщения'
    });
  }
});

// Обработка 404
app.use((req, res) => {
  res.status(404).sendFile(__dirname + '/404.html');
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`Откройте http://localhost:${PORT} в браузере`);
});
