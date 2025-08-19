# Full-Stack Todo (Angular 17 + Node + MongoDB)

## Backend
```
cd backend
npm install
copy .env.example .env   # on Windows, or cp on mac/linux
# edit .env (MONGO_URI, JWT_SECRET)
npm run dev
```
Runs at http://localhost:4000

## Frontend
```
cd frontend
npm install
npm start   # or: ng serve
```
Open http://localhost:4200

Login/Register then manage todos. Token is stored in localStorage and attached via interceptor.
