# 🔐 Login & Registration System

> A front-end authentication flow with validation, show/hide password and a post-login dashboard redirect.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Built as part of the **OutriX Web Development Internship**.

> ⚠️ **Learning project.** Authentication is simulated with LocalStorage and is **not secure for real users**. A production system needs a server, hashed passwords and sessions.

## Features

- 🔁 Login / sign-up toggle
- ✅ Form validation with clear error messages
- 👁️ Show / hide password
- 💾 LocalStorage-based authentication (simulated)
- 🔐 Password saved as a salted hash (PBKDF2), never as plain text
- 🚪 Dashboard with logout after login
- 📱 Responsive UI

## Run

```bash
git clone https://github.com/ishitarawatt/login-registration-system.git
cd login-registration-system
```

Open `index.html` in your browser.

> This is a practice project. Everything runs in the browser, so anyone using it can change the saved data. A real login needs a server.

## Structure

```
login-registration-system/
├── index.html
├── style.css
├── script.js
└── pages/
    └── dashboard.html
```

## What I learned

Authentication flow · DOM manipulation · LocalStorage · UI/UX best practices
