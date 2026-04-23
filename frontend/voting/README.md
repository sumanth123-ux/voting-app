# 🗳️ Voting App

A full-stack polling application where users can create polls, vote, and view live results with percentage-based progress bars.

---

## 🚀 Features

* Create polls with 2–4 options
* Vote on polls
* Live results with percentage bars
* Total vote count per poll
* Prevent duplicate voting using localStorage
* Delete polls
* Clean and simple UI

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Node.js + Express
* **Database:** In-memory (resets on server restart)

---

## 📡 API Endpoints

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /polls             | Get all polls     |
| POST   | /polls             | Create a new poll |
| POST   | /polls/:id/vote    | Vote on a poll    |
| GET    | /polls/:id/results | Get poll results  |
| DELETE | /polls/:id         | Delete a poll     |

---

## ⚙️ Setup & Run Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-link>
cd voting-app
```

---

### 2️⃣ Run Backend

```bash
cd backend
npm install
node server.js
```

Server runs at:

```
http://localhost:3000
```

---

### 3️⃣ Run Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🧪 How to Use

1. Create a poll with a question and options
2. Click on any option to vote
3. View results instantly with percentage bars
4. Delete polls if needed

---

## 📌 Notes

* Duplicate voting is prevented using browser localStorage
* Data is stored in memory (resets when server restarts)

---

## 👨‍💻 Author
Pentakota Siva Sai Sumanth
