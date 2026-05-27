# StudySync

StudySync is a collaborative study room platform built for students preparing for exams and interviews. It combines focused rooms, real-time chat, synchronized timers, analytics, and user authentication in a modern full-stack app.

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Socket.io Client
- Recharts

### Backend
- Node.js
- Express
- MongoDB Atlas / MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Socket.io

## Features

- User registration and login
- JWT-based protected routes
- Profile page and profile updates
- Create, join, leave, and delete study rooms
- Invite-code room joining
- Real-time room chat
- Live participant updates
- Shared session timer with Pomodoro/custom modes
- Dashboard with study analytics
- Light and dark theme support
- Responsive layout for desktop, tablet, and mobile

## Project Structure

```text
StudySync/
├── backend/
│   ├── api/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── socket/
│   │   └── utils/
│   ├── .env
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
│   │   └── styles/
│   ├── .env
│   └── package.json
├── .gitignore
└── package.json
```

## Environment Variables

### Backend: `backend/.env`

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### Frontend: `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Installation

Install dependencies in the root, frontend, and backend as needed:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

## Running Locally

### Start backend

```bash
cd backend
npm run dev
```

### Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173` by default.  
Backend runs on `http://localhost:5000` by default.

## Root Scripts

From the project root:

```bash
npm run dev:frontend
npm run dev:backend
npm run build:frontend
npm run start:backend
```

## Main API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Rooms
- `GET /api/rooms`
- `POST /api/rooms`
- `GET /api/rooms/:roomId`
- `POST /api/rooms/:roomId/join`
- `POST /api/rooms/join-by-code`
- `POST /api/rooms/:roomId/leave`
- `DELETE /api/rooms/:roomId`
- `POST /api/rooms/:roomId/invite-code`

### Messages
- `GET /api/messages/:roomId`

### Sessions
- `GET /api/sessions/:roomId/state`
- `POST /api/sessions/:roomId/start`
- `POST /api/sessions/:roomId/pause`
- `POST /api/sessions/:roomId/resume`
- `POST /api/sessions/:roomId/end`

### Dashboard
- `GET /api/dashboard`

## Real-Time Events

Socket events used in the app include:

- `room:join`
- `room:leave`
- `room:participants`
- `chat:message`
- `chat:new-message`
- `chat:typing`
- `session:started`
- `session:paused`
- `session:resumed`
- `session:ended`
- `session:state`

## Database Models

### User
- `name`
- `email`
- `password`
- `avatar`
- `bio`
- `studyHours`
- `streak`

### Room
- `roomName`
- `description`
- `owner`
- `members`
- `maxParticipants`
- `inviteCode`
- `tags`
- `focusModeEnabled`

### Session
- `roomId`
- `startTime`
- `endTime`
- `duration`

### Message
- `roomId`
- `sender`
- `message`
- `timestamp`

## Deployment Notes

### Frontend
- Vercel config is available in [frontend/vercel.json](frontend/vercel.json)

### Backend
- Vercel config is available in [backend/vercel.json](backend/vercel.json)
- REST API can be deployed this way, but Socket.io works better on a long-running backend host like Render or Railway

Recommended production split:
- Frontend on Vercel
- Backend on Render / Railway
- MongoDB on Atlas

## Notes

- Restart the backend after changing `backend/.env`
- Restart the frontend after changing `frontend/.env`
- If dark mode or environment changes do not appear immediately, do a hard refresh

## License

This project is for learning, portfolio, and evaluation purposes.
