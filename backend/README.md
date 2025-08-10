# Whatsapp Web Clone

## 📌 Overview
A simple full-stack chat application built with:
- **Frontend:** React + Axios + TailwindCSS
- **Backend:** FastAPI + MongoDB Atlas

## 🚀 Features
- Upload chat payload via file (`/upload-payload/`)
- View all chats
- View messages by `wa_id`
- Send a message to any `wa_id`

---

## ⚙️ Setup Instructions

### 1️⃣ Backend
```bash
cd backend
pip install -r requirements.txt

Create .env inside backend/app/:

MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority

Run:
uvicorn app.main:app --reload
Backend will run at: http://127.0.0.1:8000/docs