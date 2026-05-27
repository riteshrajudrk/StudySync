# StudySync

StudySync is a production-style collaborative study room platform for students preparing for exams and interviews. It combines real-time rooms, synchronized study timers, persistent chat, analytics, streaks, and a distraction-conscious UI.

## 1. System Architecture

### Frontend
- React + Vite SPA
- Tailwind CSS for design system and responsive UI
- Context API for auth, theme, and socket lifecycle
- Socket.io client for real-time room collaboration
- Axios API layer
- Recharts for analytics visualization

### Backend
- Node.js + Express REST API
- MongoDB + Mongoose models
- JWT authentication with bcrypt password hashing
- Socket.io for room-level live events
- Modular controllers, routes, middleware, and services

### Realtime Flow
1. User authenticates and receives a JWT.
2. Frontend stores token and opens a Socket.io connection with auth payload.
3. User joins a room over REST and Socket.io.
4. Chat, typing, participant updates, and synchronized session events are broadcast to the room.
5. Completed sessions are persisted and rolled into analytics and streaks.

## 2. Database Schema

### User
```js
{
  _id,
  name,
  email,
  password,
  avatar,
  bio,
  studyHours,
  streak,
  totalSessionsCompleted,
  lastActiveDate,
  badges,
  createdAt,
  updatedAt
}
```

### Room
```js
{
  _id,
  roomName,
  description,
  owner,
  members[],
  maxParticipants,
  inviteCode,
  tags[],
  focusModeEnabled,
  createdAt,
  updatedAt
}
```

### Session
```js
{
  _id,
  roomId,
  participants[],
  startedBy,
  startTime,
  endTime,
  duration,
  mode,
  status,
  targetDuration,
  createdAt,
  updatedAt
}
```

### Message
```js
{
  _id,
  roomId,
  sender,
  message,
  timestamp,
  createdAt,
  updatedAt
}
```

## 3. API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Rooms
- `GET /api/rooms`
- `POST /api/rooms`
- `POST /api/rooms/join-by-code`
- `GET /api/rooms/:roomId`
- `POST /api/rooms/:roomId/join`
- `POST /api/rooms/:roomId/leave`
- `PATCH /api/rooms/:roomId/invite-code`
- `DELETE /api/rooms/:roomId`

### Sessions
- `GET /api/sessions/:roomId/state`
- `POST /api/sessions/:roomId/start`
- `POST /api/sessions/:roomId/pause`
- `POST /api/sessions/:roomId/resume`
- `POST /api/sessions/:roomId/end`

### Messages
- `GET /api/messages/:roomId`

### Dashboard
- `GET /api/dashboard`

## 4. Socket Events

### Client -> Server
- `room:join`
- `room:leave`
- `chat:message`
- `chat:typing`
- `session:started`
- `session:paused`
- `session:resumed`
- `session:ended`

### Server -> Client
- `room:user-joined`
- `room:user-left`
- `room:participants`
- `chat:new-message`
- `chat:typing`
- `session:state`
- `session:started`
- `session:paused`
- `session:resumed`
- `session:ended`
- `presence:update`

## 5. Complete Folder Structure

```text
StudySync/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── socket/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
├── package.json
└── README.md
```

## 6. Frontend Highlights

- Beautiful landing page with premium gradient treatment
- Protected dashboard, rooms, room details, and profile routes
- Reusable cards, buttons, inputs, loading, and empty states
- Search and filter rooms
- Join by invite code
- Real-time room chat with typing indicators and auto-scroll
- Synchronized session timer UI
- Leaderboard and analytics charts
- Theme toggle
- Responsive sidebar shell
- Focus checklist and productivity cues

## 7. Backend Highlights

- Secure auth with JWT + bcrypt
- Mongoose models for users, rooms, sessions, and messages
- Protected room, chat, session, and dashboard APIs
- Invite code generation and regeneration
- Session lifecycle management with in-memory timer sync
- Dashboard aggregation queries
- Socket authentication and room broadcasts
- Consistency streak and badge calculation

## 8. Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB running locally or a cloud MongoDB URI

### Install
1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
3. Copy env files:
   - `backend/.env.example` -> `backend/.env`
   - `frontend/.env.example` -> `frontend/.env`

### Run
1. Start backend:
   ```bash
   cd backend
   npm run dev
   ```
2. Start frontend:
   ```bash
   cd frontend
   npm run dev
   ```
3. Open `http://localhost:5173`

## 9. README Coverage

This README includes:
- system architecture
- database schema
- API routes
- socket events
- folder structure
- setup flow
- deployment guide

## 10. Deployment Steps

### Backend Deployment
1. Provision MongoDB Atlas or another managed MongoDB instance.
2. Deploy the backend to Render, Railway, Fly.io, or a VPS.
3. Set environment variables:
   - `PORT`
   - `CLIENT_URL`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
4. Start command:
   ```bash
   npm run start
   ```

### Frontend Deployment
1. Deploy the Vite app to Vercel, Netlify, or Cloudflare Pages.
2. Set:
   - `VITE_API_URL`
   - `VITE_SOCKET_URL`
3. Build command:
   ```bash
   npm run build
   ```
4. Publish the generated `dist/` directory.

### Production Notes
- For horizontally scaled sockets, replace the in-memory timer store with Redis.
- Add request rate limiting and input validation middleware before launch.
- Move avatar generation to a first-party upload flow if external avatar URLs are restricted.
- Add refresh tokens or secure cookie auth if you need longer-lived enterprise sessions.
