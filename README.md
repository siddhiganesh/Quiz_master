# 🧠 Quiz Master Application

A full-stack Quiz Management System built using **Flask, Vue.js, Celery, and Redis**.  
The application allows users to attempt quizzes, track performance, and enables asynchronous background processing for tasks like scoring and notifications.

---

## 🚀 Tech Stack

| Layer        | Technology                     |
|-------------|-------------------------------|
| Frontend    | Vue.js, Vuex                  |
| Backend     | Flask (Python), REST APIs     |
| Database    | SQLite / PostgreSQL           |
| Task Queue  | Celery                        |
| Broker      | Redis                         |

---

## 🧠 Features

- User registration and login  
- Attempt quizzes with multiple questions  
- Score calculation and result tracking  
- State management using Vuex  
- Asynchronous task handling with Celery (e.g., scoring, background jobs)  
- Redis used as message broker for task queue  
- Dynamic frontend with Vue.js  

---

## 🏗️ Project Structure
quiz-master/
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── store/ (Vuex)
│ │ └── main.js
│ └── package.json
│
├── backend/
│ ├── app/
│ │ ├── routes/
│ │ ├── models/
│ │ ├── tasks/ (Celery tasks)
│ │ └── init.py
│ ├── celery_worker.py
│ ├── requirements.txt
│ └── run.py
│
└── README.md


---

## ⚙️ Setup Guide

### 1. Clone the Repository

```bash

git clone https://github.com/yourusername/quiz-master.git
cd quiz-master

cd backend
python -m venv venv
source venv/bin/activate       # Windows: venv\Scripts\activate
pip install -r requirements.txt

redis-server

celery -A celery_worker.celery worker --loglevel=info

python run.py

cd frontend
npm install
npm run dev
```

🔧 Future Improvements
Timer-based quizzes
Leaderboard system
Email notifications using Celery
JWT-based authentication
Advanced analytics dashboard
🧠 Notes

This project was built to understand:

Full-stack application development
State management using Vuex
Asynchronous task processing with Celery
Message brokering using Redis


