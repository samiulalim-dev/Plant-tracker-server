# 🌿 PlantCare Server

This is the **server-side (backend)** of the PlantCare web application. It is built with **Node.js** and **Express.js** and connects to a **MongoDB** database.

---

## 🚀 Features

- 📝 Create, Read, Update, Delete (CRUD) operations for plants

- 👤 User-specific plant data access
- 📦 Sort data by last added 6 plants
- 🌐 CORS enabled for frontend connection

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- dotenv
- cors
- nodemon

---

## 🔗 API Endpoints

- GET (/plants) : Get all plants
- GET (/plants/:id) : Get a single plant by ID
- GET (/latest) : GET latest added 6 plants
- GET (/email/:email) : GET plants by id
- POST (/plants) : Add a new plant
- PUT ( /plants/:id) : Update plant info
- PUT ( /plants/:id) : Delete a plant by ID

---

## ⚙️ Environment Variables

Create a `.env` file in the root .
