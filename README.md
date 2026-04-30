# 📋 Kanban Board — Distributed State Management

> **Stack:** MERN — MongoDB · Express · React · Node.js  
> **State Tool:** Context API + useReducer  
> **Course:** SL3003 Web Engineering Lab — Lab 14

---

## 🗂️ Project Structure

```
lab-14/
├── kanban-backend/        # Node + Express REST API
│   ├── models/Task.js
│   ├── server.js
│   ├── .env               # (not committed — see .env.example)
│   └── package.json
└── kanban-frontend/       # React SPA
    ├── src/
    │   ├── context/TaskContext.js     ← centralized state
    │   ├── components/
    │   │   ├── Header.js              ← task badge
    │   │   ├── NotificationBanner.js  ← move/delete alerts
    │   │   ├── Sidebar.js             ← progress summary
    │   │   ├── BoardPanel.js          ← 3-column layout
    │   │   ├── Column.js              ← single column
    │   │   ├── TaskCard.js            ← individual task
    │   │   └── AddTaskModal.js        ← add task popup
    │   ├── App.js
    │   └── App.css
    └── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Community (running locally)
- npm

### 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/kanban-board.git
cd kanban-board
```

### 2 — Backend Setup
```bash
cd kanban-backend
npm install
cp .env.example .env       # fill in your values
node server.js
```
Expected output:
```
MongoDB connected!
Server on port 5000
```

### 3 — Frontend Setup
```bash
cd kanban-frontend
npm install
npm start
```
Opens at `http://localhost:3000`

### 4 — Make sure MongoDB is running
```bash
mongod
```

---

## 🔐 Environment Variables

Create a `.env` file inside `kanban-backend/` using the template below:

```
# .env.example
MONGO_URI=mongodb://localhost:27017/kanbanDB
PORT=5000
```

> ⚠️ Never commit your real `.env` file. The `.env.example` is safe to commit.

---

## 🧩 Distributed Components

| Component | Role |
|---|---|
| `Header` + `TaskBadge` | Shows total task count — updates on every add/delete |
| `NotificationBanner` | Displays move/delete messages — knows nothing about button locations |
| `Sidebar` / `ProgressSummary` | Shows per-column counts and % complete in real time |
| `BoardPanel` | Container for 3 columns + global loading spinner |
| `Column` (×3) | To Do / In Progress / Done — reads from shared state |
| `AddTaskModal` | Popup form — sibling to Header, both share central store |

All components read from and write to a **single TaskContext** — no prop drilling.

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Fetch all tasks (2s delay to test spinner) |
| POST | `/api/tasks` | Add new task |
| PATCH | `/api/tasks/:id` | Move task to new status |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## ✅ Verification Tasks

### Test 1 — Sibling Synchronization
1. Click **＋ Add Task** in the Header
2. Type a task title and click Add
3. ✅ The badge count in the Header increments **immediately** without reload
4. ✅ Proves centralized state — the modal and badge are siblings with no parent-child link

### Test 2 — Cross-Column State Propagation
1. Click **→ In Progress** on any To Do task
2. ✅ Task disappears from To Do column
3. ✅ Task appears in In Progress column
4. ✅ Sidebar progress % updates
5. ✅ Notification banner displays the move message

### Test 3 — Async Loading State
1. Refresh the page
2. ✅ For 2 seconds, a global spinner appears: `⏳ Fetching tasks from server...`
3. ✅ All 3 columns show loading state using only the **global `loading` flag**
4. ✅ No per-column loading state needed — one flag controls everything

---

## 💬 Written Reflection

> The problem was sharing task data between sibling components — Header badge, Sidebar, and Columns — with no common parent. Context API + useReducer gave all of them one store to dispatch to and subscribe from, eliminating prop drilling. The trade-off is boilerplate: more files and actions than simple useState, but worth it at this scale.



## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Context API, useReducer |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| HTTP Client | Axios |
| Styling | Plain CSS |