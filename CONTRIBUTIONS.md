# Team Contributions

## M1 Proposal & Setup

### Kuan Yi Li (kuanli-N01640969)
1. Problem and users
2. Features/Later
4. Data model draft
7. Team roles
8. Repo setup

### Abeer Rashid (AbeerRashid)
3. External API
5. Endpoint List

## Owen Fedchenko (Owenfeds)
1. Wireframes
2. Frontend dev
3. Later Features

### Maliki Cornwall-Douglas (MalikiC-D)
No assigned tasks for M1 (joined the group late)

## M2 Express REST API
### Abeer Rashid (AbeerRashid)
**App Core & Routing:** Implemented `api/app.js`, setting up Express, middleware execution order, and mounting modular routers.
- **Error Handling Architecture:** Built the custom `HttpError` class, the 404 fallback middleware (`notFound.js`), and the centralized global error handler (`errorHandler.js`).
- **Routers & Controllers:** Developed modular route groups and controller functions for managing logs, nested meals, and USDA search queries.
- **Pull Request:** [#9]
- **Removed duplicate gitignore file:** There was a root gitignore file and in calorie goal tracker folder. Have reviewed and removed the secondary file.
- **Pull Request:** [#14]

### Maliki Cornwall-Douglas (MalikiC-D)
- **Logs and meals CRUD:** I fixed the crashing meal handler, added the missing meal endpoints (list, get one, update, delete), updated create/update/delete for logs, and wired up the routes. New items get their IDs from `crypto.randomUUID()`.
- **Validation:** I added validation for every POST and PUT body on logs and meals. Bad input returns a 400 that lists each field that failed, and unknown IDs return a 404.
- **Testing and docs:** I ran every endpoint with curl in Git Bash, built the Bruno requests, and wrote the run steps, endpoint table and Testing section in `api/README.md`.
- **USDA fixes:** I fixed the bugs that stopped the USDA search from working so the demo runs.

## M3 Next.js Frontend
### Owen Fedchenko (Owenfeds)
**Wireframes & Navigation:** I set up the wireframes for the app and built a nav bar to navigate to each page, while making sure the sign in is the defualt home page that navigates to the daily log page.
- **API fetch handling:** Built the API service modules to fetch the API from the backend
- **Pages:** Built the front end code for the pages with the functions that call the API and forms to submit the daily logs.
- **CSS:** Added a globals.css to style the app. Could still use improvement.
- **Readme:** Wrote front end readme instructions

## M5 Authentication & Security
### Abeer Rashid — Milestone 5 (Auth API)
- Added `api/models/User.js` (`name`, unique lowercase `email`, `passwordHash` with `select: false`).
- Added `api/middleware/rateLimit.js` (`authLimiter`, `limit: 5` per 15 min, `429` JSON response).
- Implemented `api/controllers/authController.js` (`register`, `login`, `logout`, `me`) using `bcryptjs`, `startUserSession` / `endUserSession`, `calorie.sid` cookie clearing, and identical `401` responses for bad email or password.
- Added `api/routes/authRoutes.js` wiring `authLimiter`, `validateRegister` / `validateLogin`, and auth handlers.
- Wired `sessionMiddleware` and `/api/auth` in `src/app.js` with `credentials: true` CORS, and documented setup + `curl` checks in `api/README.md`.

### Maliki Cornwall-Douglas (MalikiC-D)
- **Helmet:** Added `helmet()` middleware to the Express app so API responses are sent with security headers.
- **Auth validation:** Wrote `validateRegister` and `validateLogin` middleware for the auth routes (valid email, password of at least 8 characters and at most 72 bytes).
- **Protected routes:** Added `requireAuth` to all log and meal create, update and delete routes, so signed-out requests get a 401 (Abeer later extended the middleware to also check the user still exists).
- **Testing and docs:** Added the 401, validation and cookie jar curl examples to `api/README.md`.

### Kuan (kuanli-N01640969) 
#### 3. Sessions and 5. User Model & Ownership
- **Sessions:** Configured `express-session` backed by MongoDB (`connect-mongo`), `httpOnly` / `sameSite: 'lax'` cookie flags, fail-fast `SESSION_SECRET` env check, and `startUserSession` / `endUserSession` helpers.
- **User model & service:** Implemented `User` schema validation and `toJSON` transform stripping `passwordHash` / `__v`, plus `bcryptjs` (cost 12) helpers in `api/services/userService.js`.
- **Record ownership:** Updated `DailyLog` and `MealEntry` `userId` fields to `ObjectId` references, built `checkOwner` (`401`/`403` using `.equals()`), enforced ownership across `logController.js` and `mealController.js`, wired `req.user` in `requireAuth.js` across protected routes, and updated `api/scripts/seed.js` to seed two hashed demo users with split logs and meals.

### Owen Fedchenko (Owenfeds)
#### 6. Frontend Authentication
- **Register and Login** Created a register page that can be accessed from the sign in page with a link to sign in page if the user already has an account.
- **Logout & header** Added logout button to header as well as signed in user display. Logout function directs back to sign in page.
- **User Access** All pages past log in need auth from api to grant access or to load otherwise directed back to sign in page.
- **Edit, Delete, Create roles** Wrote functions to only allow users with auth from api to get permissions to edit, delete, create and use button functionality.

## M6 Deployment, Presentation and Walkthrough
### Maliki Cornwall-Douglas (MalikiC-D)
- **Vercel deployment:** Deployed the Next.js app to Vercel Hobby at https://calorie-goal-tracker.vercel.app and set the `API_URL` environment variable to the Render API URL.
- **API proxy:** Added the `/api` rewrite in `frontend/next.config.mjs` and replaced the hard-coded `http://localhost:4000` URLs in the four service modules with same-origin `/api/...` paths, so the session cookie stays on the Vercel domain and the browser needs no cross-site requests.
- **Next.js upgrade:** Upgraded Next.js from 16.4.3 to 16.5.1 because `npm audit` flags 16.4.3 and the production build would not run on it.
- **Fixes found while testing the live site:** Removed a stray character in `frontend/pages/dailylogs.js` that crashed the Daily Logs page, and changed the owner check to use `user.id` (what the API returns) instead of `user._id`, which had hidden Add Food, Edit, Delete and Save for every user.
- **Documentation:** Added the live URLs, test account, tech stack, deployment notes, local run steps and known problems to the README.
---
### Kuan Yi Li (kuanli-N01640969)
#### 1. API on Render 2. Database on Atlas and 11. Beyond checklist
- **Render API deployment:** Deployed the Express backend to https://cpan212-project-group-1.onrender.com on Node `24.x` and configured production environment variables (`NODE_ENV`, `MONGODB_URI`, `SESSION_SECRET`, `CLIENT_ORIGIN`, and `USDA_API_KEY`).
- **Backend production prep:** Pinned Node `"24.x"` and fixed the `dev`/`start` entry scripts to `src/app.js` in `package.json`, switched `cors()` in `src/app.js` from hard-coded localhost to `process.env.CLIENT_ORIGIN` alongside `trust proxy` for Render HTTPS cookies, and updated `.env.example` with all required placeholder keys.
- **MongoDB Atlas production setup:** Created a dedicated app-only database user with read/write access and a separate production password, configured `0.0.0.0/0` network access for Render's dynamic IPs, and verified the seeded database and `connect-mongo` session store in production.
- **Production verification & branch integration:** Ran end-to-end production tests against both Render and Vercel (public reads, `Helmet` headers, `HttpOnly`/`SameSite=Lax`/`Secure` session cookies, Atlas session persistence, CRUD, `403` ownership checks, and USDA search), resolved `CONTRIBUTIONS.md` merge conflicts, and merged the M6 deployment updates into `dev`.
- **Dark mode (Beyond the Checklist):** Added a persistent Light/Dark Mode toggle in `frontend/components/navbar.js` backed by `localStorage` and a `body.dark-mode` stylesheet override block in `frontend/styles/globals.css`.
- **AI Use**
AI tools were used as a development and debugging assistant for explaining Express/Next.js deployment concepts (such as reverse-proxy `trust proxy` headers, `Secure` cookie behavior, and Render/Atlas configuration), and troubleshooting merge conflicts and startup errors.