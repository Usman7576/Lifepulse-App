# LifePulse App - Lab Submission Document

## Student Information
*Please fill out your details before submitting.*
- **Name:** 
- **Roll Number:** 
- **Course:** Web Lab 13

---

## 1. Project Scaffolding & Setup Overview
I used a monorepo structure with a root folder (`lifepulseapp`) containing `client` for the React frontend and `server` for the Node/Express backend. This ensures easy sharing of environment configurations and makes deployment smoother.

**Commands Executed:**
```bash
mkdir lifepulseapp && cd lifepulseapp
mkdir server
npx create-vite@latest client --template react
```

---

## 2. Dependencies & Libraries Used
### Backend (Node/Express)
- `express` (Web server framework)
- `mongoose` (MongoDB object modeling)
- `bcryptjs` (Password hashing)
- `jsonwebtoken` (Authentication tokens)
- `cors` (Cross-origin resource sharing)
- `dotenv` (Environment variables)
- `express-validator` (Request validation)

### Frontend (React/Vite)
- `react-router-dom` (Routing and Navigation)
- `axios` (HTTP client with interceptors)
- `css-doodle` (Generative CSS background art)
- `recharts` (Radar and Bar charts for the Results Page)

---

## 3. Step-by-Step Implementation

### Step 1: Backend Setup & Database Connection
I created a `server/.env` file containing the `MONGO_URI` aiming at `mongodb://127.0.0.1:27017/lifepulse` as required. Inside `config/db.js`, I utilized `mongoose.connect()` inside an async/await block to establish the database connection securely.

### Step 2: User Schema & Authentication
In `models/User.js`, I defined the schema requiring a name, email, and password. I applied a `pre("save")` hook to hash the password securely with `bcrypt.genSalt(12)` before storing it in MongoDB. I then created full JWT-based Register and Login routes in `routes/auth.js` ensuring stateless authentication via a bearer token. The token is appended to the `Authorization` header utilizing an Axios interceptor `src/utils/axiosInstance.js`.

### Step 3: Frontend CSS-Doodle Authentication Backgrounds
In the frontend, I installed `css-doodle`.
- For the `LoginPage.jsx`, I defined a geometric grid `@grid: 12 / 100vw 100vh;` with a pulsing animation block to create rhythmic blocks.
- For the `RegisterPage.jsx`, I utilized `@shape: blob;` and `rotate` keyframes to construct a flowing, organic blob animation backdrop. These components correctly feature the `aria-hidden="true"` accessibility tag.

### Step 4: Survey Schema & Protected Routes
To secure endpoints, I built an `authMiddleware.js` module that verifies the JWT against `JWT_SECRET`. The `Response.js` schema logs user responses mapped flexibly using `Map`. By utilizing `findOneAndUpdate({ user: req.user.id }, ... { upsert: true })`, the submit endpoint successfully inserts a new entry or updates the existing user's response smoothly without duplicates.

### Step 5: The 60-Question Interactive Survey
I compiled `src/data/questions.js` conforming exactly to the task manual criteria:
- **6 Categories:** Social, Educational, Emotional, Cultural, Digital/Tech, Environmental.
- **10 Questions Each:** Equal representation across 60 questions.
- **Input Variety:** Spread dynamically across `slider`, `range`, `emoji-scale`, `image-choice`, and `mcq`.

**Pagination Logic:**
In `SurveyPage.jsx`, questions are divided by `QUESTIONS_PER_PAGE = 10`. Local state manages `currentPage` and iterates through pages 0-5. A progress bar tracks the user's completion incrementally based on `Object.keys(answers).length` against the total `60`. The dynamic `<css-doodle>` header adjusts its grid complexity based on `currentPage`.

### Step 6: Results & Visual Scoring
Upon submission, `ResultsPage.jsx` fetches the saved data array from `/api/survey/me`. I wrote an aggregator function that normalizes the answers from `0` to `100` and calculates a generalized percentage average per category. Finally, I visualized this normalized datagrid natively rendering an impressive Radar Chart and Bar Chart side-by-side using `recharts`.

---

## 4. Screenshots & Artifact Checklist
*Please insert screenshots of the completed screens below inside your Word Document:*
1. [ ] Screenshot 1: LoginPage with Geometric Design
2. [ ] Screenshot 2: RegisterPage with Organic Design
3. [ ] Screenshot 3: Survey Navigation showing Input Types (Slider, Emojis, images)
4. [ ] Screenshot 4: ResultPage demonstrating Radar Chart visualization

**Screen Recording Context:**
The screen recording showcases registering a new user, observing the CSS-doodle visual variations on both Auth screens, navigating iteratively through the 6 question subsets utilizing Next/Previous pagination, and generating the analytical radar chart graph upon hitting Submit.
