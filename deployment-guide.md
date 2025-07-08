# 🚀 Руководство по развертыванию сайта BPM Agency

## 📋 Что у нас есть

- `index.html` - основной файл сайта с функциональной формой
- `thank-you.html` - страница благодарности после отправки формы
- `bpm-agency-site.html` - оригинальная версия с простой валидацией
- `README.md` - документация

## 🌐 Варианты развертывания

### 1. GitHub Pages (Рекомендуется - БЕСПЛАТНО)

#### Пошаговая инструкция:

1. **Создайте аккаунт на GitHub.com** (если его нет)

2. **Создайте новый репозиторий:**
   - Нажмите "New repository"
   - Назовите его `bpm-agency-website`
   - Сделайте его публичным
   - Создайте репозиторий

3. **Загрузите файлы:**
   - Нажмите "Upload files"
   - Перетащите файлы `index.html` и `thank-you.html`
   - Напишите commit message: "Initial website upload"
   - Нажмите "Commit changes"

4. **Включите GitHub Pages:**
   - Перейдите в Settings репозитория
   - Найдите раздел "Pages"
   - В Source выберите "Deploy from a branch"
   - Выберите ветку "main"
   - Нажмите Save

5. **Ваш сайт будет доступен по адресу:**
   `https://ВАШ_ЛОГИН.github.io/bpm-agency-website`

### 2. Netlify (БЕСПЛАТНО, проще GitHub Pages)

1. **Зайдите на netlify.com**
2. **Создайте аккаунт**
3. **Перетащите папку с файлами** в область "Drag and drop"
4. **Получите уникальный URL** типа `https://amazing-name-123456.netlify.app`
5. **При желании смените URL** в настройках на более читабельный

### 3. Vercel (БЕСПЛАТНО)

1. **Зайдите на vercel.com**
2. **Подключите GitHub аккаунт**
3. **Импортируйте ваш репозиторий**
4. **Автоматическое развертывание**

## 📧 Настройка формы обратной связи

### Способ 1: Formspree (Рекомендуется)

1. **Зайдите на formspree.io**
2. **Создайте аккаунт**
3. **Создайте новую форму:**
   - Укажите ваш email для получения заявок
   - Скопируйте Form ID

4. **Обновите файл index.html:**
   ```html
   <!-- Найдите эту строку: -->
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   
   <!-- Замените YOUR_FORM_ID на ваш реальный ID: -->
   <form id="contactForm" action="https://formspree.io/f/xvgpkjay" method="POST">
   ```

5. **Обновите URL страницы благодарности:**
   ```html
   <!-- Найдите: -->
   <input type="hidden" name="_next" value="https://your-domain.com/thank-you.html">
   
   <!-- Замените на ваш реальный URL: -->
   <input type="hidden" name="_next" value="https://ВАШ_ЛОГИН.github.io/bpm-agency-website/thank-you.html">
   ```

### Способ 2: EmailJS (Без бэкенда)

1. **Зайдите на emailjs.com**
2. **Создайте аккаунт и настройте email сервис**
3. **Добавьте скрипт EmailJS в head:**
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```

## 📊 Настройка аналитики

### Google Analytics 4

1. **Создайте аккаунт в Google Analytics**
2. **Получите ID отслеживания** (типа G-XXXXXXXXXX)
3. **Замените в index.html:**
   ```html
   <!-- Найдите: -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
   
   <!-- Замените YOUR_GA_ID на ваш реальный ID: -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   ```

### Яндекс.Метрика

Добавьте код Яндекс.Метрики перед закрывающим тегом `</body>`.

## 🔧 Дополнительные настройки

### Собственный домен

1. **Купите домен** (например, на reg.ru, godaddy.com)
2. **Настройте DNS записи:**
   - Для GitHub Pages: добавьте CNAME запись
   - Для Netlify: добавьте CNAME или A записи
3. **Обновите настройки** в панели управления хостинга

### SSL сертификат

- На GitHub Pages, Netlify, Vercel SSL включается автоматически
- Для собственного хостинга используйте Let's Encrypt

## 📱 Тестирование

Обязательно протестируйте сайт на:
- ✅ Десктопе (Chrome, Firefox, Safari)
- ✅ Мобильных устройствах
- ✅ Планшетах
- ✅ Отправку форм

## 🚀 Запуск рекламы

После размещения сайта можете запускать:
- Google Ads
- Яндекс.Директ  
- Facebook/Instagram реклама
- Реклама ВКонтакте

## 📞 Поддержка

Если возникли вопросы:
1. Проверьте, что все файлы загружены
2. Убедитесь, что form ID в Formspree правильный
3. Проверьте консоль браузера на ошибки
4. Протестируйте форму в режиме инкогнито

## 🎯 Итоговый чеклист

- [ ] Сайт размещен на хостинге
- [ ] Форма настроена и тестирует отправку
- [ ] Аналитика подключена
- [ ] SSL сертификат активен
- [ ] Сайт работает на мобильных
- [ ] Все ссылки рабочие
- [ ] SEO теги заполнены

**Готово! Ваш сайт полностью функционален и готов принимать заявки! 🎉**
