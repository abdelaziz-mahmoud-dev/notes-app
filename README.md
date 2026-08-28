# 📝 Notes App

A full-stack Notes Application built with **Node.js, Express.js, MongoDB, and Vanilla JavaScript**.

The application allows users to create an account, log in securely, and manage their personal notes.

## 🚀 Features

* 🔐 User Registration
* 🔑 User Login with JWT Authentication
* 🚪 Logout
* 🛡️ Protected Notes Page
* 📝 Create Notes
* ✏️ Edit Notes
* 🗑️ Delete Notes
* 👤 User-based Authentication
* 💾 MongoDB Database
* 🌐 RESTful API
* 📱 Responsive Interface
* 🔔 Toast Notifications
* 🎨 Custom Favicon

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla JS)

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* CORS
* dotenv

### Development Tools

* Git & GitHub
* Postman
* MongoDB Compass
* Nodemon
* ngrok

## 📁 Project Structure

```text
Notes_App/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── noteController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRouters.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── assets/
│   │   └── notes-icon.png
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── script.js
│   └── style.css
│
├── .gitignore
└── README.md
```

## 🔐 Authentication

The application uses **JWT (JSON Web Tokens)** to authenticate users.

After a successful login, the server returns a JWT token which is stored on the client side and sent with protected API requests.

Example:

```http
Authorization: Bearer <token>
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |

### Notes

| Method | Endpoint         | Description      |
| ------ | ---------------- | ---------------- |
| GET    | `/api/notes`     | Get user's notes |
| POST   | `/api/notes`     | Create a note    |
| PUT    | `/api/notes/:id` | Update a note    |
| DELETE | `/api/notes/:id` | Delete a note    |

## ⚙️ Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the development server:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

## 🧪 Testing

The application has been tested with multiple users to verify:

* User registration
* User login
* JWT authentication
* Creating notes
* Editing notes
* Deleting notes
* User authentication
* Logout functionality

## 🔒 Security

Sensitive environment variables are stored in `.env` and should **never be committed to GitHub**.

Make sure `.env` is included in `.gitignore`.

## 🚧 Future Improvements

Planned improvements include:

* ☁️ Cloud Deployment
* 🗄️ MongoDB Atlas
* 📧 Email Verification
* 🔄 Password Reset
* 👤 User Profile
* 🎨 Improved UI/UX
* 🌙 Dark Mode
* 🔎 Search and Filter Notes

## 👨‍💻 Author

**Abdelaziz Mahmoud**

Computer Science Student | Software Engineering & AI

---

⭐ If you like this project, feel free to star the repository!
