# YourNextCar

**Find Your Perfect Drive** — A full-stack used car buy & sell marketplace (CarDekho-style).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React, Tailwind CSS, Zustand |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth + JWT |
| Storage | Supabase Storage |
| Deploy | Vercel (frontend), Render (backend), Supabase (DB) |

## Project Structure

```
YourNextCar/
├── frontend/          # Next.js app
│   ├── app/           # Pages (App Router)
│   ├── components/
│   ├── hooks/
│   ├── store/         # Zustand
│   ├── services/      # API client
│   └── utils/
├── backend/           # Express API
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   └── utils/
└── supabase/          # SQL schema & triggers
```

## Features

- User signup/login, Google OAuth, forgot password
- Home: hero search, featured/latest cars, budget & brand filters, cities
- Car listings with filters & sort
- Car details with gallery, specs, click-to-call
- Sell car with multi-image upload
- Dashboard: profile, listings, wishlist, recently viewed
- Compare up to 3 cars
- Admin: approve listings, feature cars, manage users
- Dark mode, skeleton loaders, toast notifications
- SEO: meta tags, sitemap, robots.txt, SSR home page

## Setup

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in SQL Editor
3. Run `supabase/triggers.sql`
4. Create Storage bucket `car-images` (public)
5. Enable Google provider in Authentication → Providers
6. Copy URL, anon key, and service role key

### 2. Backend

```bash
cd backend
cp .env.example .env
# Fill SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, JWT_SECRET
npm install
npm run dev
```

API runs at `http://localhost:5000`

### 3. Frontend

```bash
cd frontend
cp .env.example .env.local
# Fill NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_API_URL
npm install
npm run dev
```

App runs at `http://localhost:3000`

### 4. Create Admin User

After registering, update role in Supabase:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

## Deployment (Free)

### Frontend → Vercel

1. Push repo to GitHub
2. Import `frontend` folder in Vercel
3. Set env vars from `.env.example`
4. Deploy

### Backend → Render

1. New Web Service from repo, root: `backend`
2. Use `render.yaml` or set start: `npm start`
3. Add env vars (include `FRONTEND_URL` = your Vercel URL)

### Database → Supabase Free Plan

Already hosted with your Supabase project.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/forgot-password` | Reset email |
| GET | `/api/cars` | List/search cars |
| GET | `/api/cars/:id` | Car details |
| POST | `/api/cars` | Add listing (auth) |
| POST | `/api/wishlist/:carId` | Toggle wishlist |
| GET | `/api/admin/dashboard` | Admin stats |

## Environment Variables

See `frontend/.env.example` and `backend/.env.example`.

## License

MIT
