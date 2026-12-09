# Frontend - Milestone 3

## How to Run the Project

This project consists of two applications:
- Backend: Node.js and Express API
- Frontend: Next.js application

Both applications must be running for the calorie tracker to work properly.

### 1. Install Dependencies

Open a terminal in the root project folder and install the backend dependencies:

```bash
npm install
```

Navigate to the frontend folder and install its dependencies:

```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

In the root project folder, create a `.env` file containing:

```env
PORT=4000
USDA_API_KEY=your_usda_api_key
```

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express backend (default: 4000) |
| `USDA_API_KEY` | API key used to retrieve nutritional information from the USDA FoodData Central API |

A USDA API key can be obtained from https://fdc.nal.usda.gov/api-key-signup.

The `.env` file should not be committed to GitHub because it contains a private API key.

### 3. Start the Backend

Open a terminal in the root project folder and run:

```bash
npm run dev
```

The Express backend will run at:

http://localhost:4000

### 4. Start the Frontend

Open a second terminal, navigate to the frontend folder, and run:

```bash
cd frontend
npm run dev
```

The Next.js frontend will run at:

http://localhost:3000

Open this address in your browser to use the calorie tracker.

### 5. Using the Application

Once both servers are running, users can:

- Sign In to access the Daily Logs page.
- Set or update their daily calorie goal.
- Search for foods using the USDA API.
- Add foods to breakfast, lunch, or dinner by entering quantities in grams.
- Edit or delete existing food entries.
- View their total consumed and remaining calories.
- Search for nutritional information on the Nutritional Information page.
- Read about the app and team

## Milestone 5: Authentication, Sessions, Rate Limiting & CORS
### Abeer Rashid (AbeerRashid)

### Additional environment variables
- `MONGODB_URI`: MongoDB connection string (include the database name before `?` and allowlist your IP in Atlas).
- `SESSION_SECRET`: Long random secret used by `express-session` to sign the `calorie.sid` cookie.
- `CLIENT_ORIGIN`: Frontend origin allowed by CORS with `credentials: true` (defaults to `http://localhost:3000`).

### Auth endpoints & implementation notes
| Method | Path | Description | Success | Errors |
|---|---|---|---|---|
| POST | `/api/auth/register` | Register a user, hash password (`bcryptjs`), start session | 201 | 400, 409, 429 |
| POST | `/api/auth/login` | Authenticate user and start session (identical 401 for bad email/password) | 200 | 400, 401, 429 |
| POST | `/api/auth/logout` | Destroy MongoDB session and clear `calorie.sid` cookie | 200 | 500 |
| GET | `/api/auth/me` | Return current signed-in user from session | 200 | 401 |

- **`User` model (`api/models/User.js`):** Defines `name`, normalized lowercase unique `email`, and `passwordHash` (`select: false` so password hashes stay hidden from standard queries unless selected with `.select('+passwordHash')`).
- **Rate limiting (`api/middleware/rateLimit.js`):** Uses `express-rate-limit` (`limit: 5` per 15 minutes) on auth routes and returns HTTP `429` on excess requests.
- **Session & CORS wiring (`src/app.js`):** Configures `cors` with `credentials: true`, runs `express.json()` and `sessionMiddleware` (`connect-mongo`), and mounts `/api/auth` before `notFound` and error handlers.

### M5 `curl` verification (using cookie jar `jar.txt`)

```bash
{
  rm -f jar.txt

  # 1. Signed-out /me -> 401
  curl -i -s http://localhost:4000/api/auth/me
  printf "\n\n"

  # 2. Register and save session cookie to jar.txt -> 201
  curl -i -s -c jar.txt -b jar.txt \
    -X POST http://localhost:4000/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"name":"Test User","email":"demo_m5_dec6@example.com","password":"Password123!"}'
  printf "\n\n"

  # 3. Signed-in /me using saved cookie -> 200
  curl -i -s -c jar.txt -b jar.txt http://localhost:4000/api/auth/me
  printf "\n\n"

  # 4. Logout and destroy session -> 200
  curl -i -s -c jar.txt -b jar.txt -X POST http://localhost:4000/api/auth/logout
  printf "\n\n"

  # 5. /me after logout -> 401
  curl -i -s -c jar.txt -b jar.txt http://localhost:4000/api/auth/me
  printf "\n\n"

  # 6. Login with bad email vs bad password -> both return 401 with identical message
  curl -i -s -X POST http://localhost:4000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"nobody@example.com","password":"Password123!"}'
  printf "\n\n"

  curl -i -s -X POST http://localhost:4000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"demo_m5_dec6@example.com","password":"WrongPassword!"}'
  printf "\n\n"

  # Clean up temporary cookie file
  rm -f jar.txt
}