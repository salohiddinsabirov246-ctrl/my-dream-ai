# My Dream AI — MERN

To'liq MERN loyiha: **MongoDB + Express + React (Vite) + Node.js**.

Ilovada bosh sahifa, AI o'qituvchi, ingliz tili + turnir, uy vazifalari, dars jadvali, yangiliklar, profil va admin panel mavjud. Ma'lumotlar MongoDB'da saqlanadi, kirish kodlari backend tomonida tekshiriladi.

## Talablar

- Node.js (npm bilan)
- MongoDB (lokal): `mongodb://127.0.0.1:27017`

## Tez ishga tushirish (1 ta buyruq)

```bash
# 1) Backend muhit faylini tayyorlang
copy backend\.env.example backend\.env
# macOS/Linux: cp backend/.env.example backend/.env

# 2) Paketlarni o'rnating
npm --prefix backend install
npm --prefix frontend install

# 3) (Ixtiyoriy) demo ma'lumotlarni yuklash
npm --prefix backend run seed

# 4) Backend + frontendni birga ishga tushirish
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

`npm run dev` backend va frontendni birga ishga tushiradi, kerak bo'lsa band portlarni (5000/5173) tozalaydi va frontend tayyor bo'lganda brauzerni ochadi.

## Alohida ishga tushirish

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Muhit o'zgaruvchilari (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/my-dream-ai
OPENAI_API_KEY=          # bo'sh bo'lsa, AI demo rejimda ishlaydi
OPENAI_MODEL=gpt-4o-mini
```

## Tuzilma

```text
.
├─ dev.mjs                  # backend + frontendni birga ishga tushiradi
├─ backend/                 # Express + Mongoose
│  ├─ server.js
│  ├─ routes.js             # /api: data, CRUD, auth, ai, reset
│  ├─ models.js
│  ├─ seedData.js
│  └─ seed.js
└─ frontend/                # React + Vite + TypeScript + Tailwind
   ├─ src/pages/
   ├─ src/components/
   └─ src/lib/
```
