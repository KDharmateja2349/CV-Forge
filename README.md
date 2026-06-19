# CV Builder & Portfolio Builder

Full‑stack web app for creating professional resumes (PDF export) and shareable portfolio websites.

**Stack:** HTML/CSS/JS frontend · Node.js + Express backend · MongoDB · JWT auth · Multer uploads · PDFKit.

---

## 1. Prerequisites

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a MongoDB Atlas connection string

## 2. Setup

```bash
# 1. Install backend deps
cd backend
npm install

# 2. Configure env
cp .env.example .env
# edit .env -> set MONGO_URI, JWT_SECRET

# 3. Start backend (http://localhost:5000)
npm run dev
```

In a second terminal, serve the frontend (any static server works):

```bash
cd frontend
npx serve .         # or:  python3 -m http.server 5500
# open http://localhost:3000  (or whatever port `serve` prints)
```

The frontend talks to the API at `http://localhost:5000/api` (edit `frontend/js/config.js` to change).

## 3. Default admin

The first user you register becomes an admin automatically. Subsequent users are regular users. You can also promote a user manually in Mongo:

```js
db.users.updateOne({ email: "you@x.com" }, { $set: { role: "admin" } })
```

## 4. Folder structure

```
project/
├── backend/
│   ├── config/db.js
│   ├── controllers/         # auth, resume, portfolio, user, admin
│   ├── middleware/          # auth, admin, upload, error
│   ├── models/              # User, Resume, Portfolio
│   ├── routes/              # /api/auth /api/resumes /api/portfolios /api/users /api/admin
│   ├── utils/pdf.js         # PDFKit resume generator
│   ├── uploads/             # profile photos (created at runtime)
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── index.html           # landing
│   ├── pages/               # login, register, dashboard, builders, portfolio view, admin
│   ├── css/styles.css
│   ├── js/                  # config, api, auth, ui, page scripts
│   └── assets/
└── README.md
```

## 5. API summary

| Method | Path | Auth |
| --- | --- | --- |
| POST | `/api/auth/register` | – |
| POST | `/api/auth/login` | – |
| POST | `/api/auth/forgot-password` | – |
| POST | `/api/auth/reset-password` | – |
| GET / PUT | `/api/users/me` | user |
| PUT | `/api/users/me/password` | user |
| POST | `/api/users/me/photo` | user (multipart `photo`) |
| GET / POST | `/api/resumes` | user |
| GET / PUT / DELETE | `/api/resumes/:id` | user |
| GET | `/api/resumes/:id/pdf` | user |
| GET / POST | `/api/portfolios` | user |
| GET / PUT / DELETE | `/api/portfolios/:id` | user |
| GET | `/api/portfolios/public/:slug` | – (public share link) |
| GET | `/api/admin/users` `/api/admin/resumes` `/api/admin/portfolios` | admin |
| DELETE | `/api/admin/users/:id` | admin |

## 6. Features

- JWT auth (register / login / forgot+reset password via token)
- Resume builder: personal info, education, skills, projects, experience, certifications, achievements, languages
- 3 resume templates (Modern, Professional, Creative) with live preview
- One‑click **PDF download** (server‑side PDFKit)
- Portfolio builder: about / skills / education / projects / certifications / experience / contact, theme color, profile photo
- **Public shareable portfolio URL**: `frontend/pages/portfolio.html?slug=<slug>`
- Dashboard: my resumes / my portfolios / profile settings
- Admin dashboard: list & delete users, view resumes & portfolios
- Dark / light mode toggle
- Toast notifications, form validation, responsive design

## 7. Notes

- This project is generated as a standalone codebase you run locally — it does **not** run inside the Lovable preview (Lovable hosts edge/React apps, not Node+Mongo).
- For production: set a strong `JWT_SECRET`, run behind HTTPS, configure CORS origin, and use a managed MongoDB.
