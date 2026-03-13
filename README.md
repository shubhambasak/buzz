# Buzz

Real-time chat application built with React, Express, Socket.io, and MongoDB.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set your MongoDB connection string:
   - `PORT` - Server port (default: 8000)
   - `MONGO_URL` - MongoDB URI (e.g. `mongodb://localhost:27017/buzz`)
   - `REACT_APP_LOCALHOST_KEY` - Local storage key for user session (default: `chat-user`)

3. **Run the app**

   Start backend and frontend together:
   ```bash
   npm run dev
   ```

   Or run separately:
   ```bash
   # Terminal 1 - Server
   npm run server

   # Terminal 2 - Client
   npm run client
   ```

4. Open http://localhost:3000

## Scripts

| Command | Description |
|---------|-------------|
| `npm run server` | Start backend server |
| `npm run server:dev` | Start backend with nodemon |
| `npm run client` | Start React dev server |
| `npm run dev` | Start both server and client |
| `npm run client:build` | Build React for production |

## License

MIT
