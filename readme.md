# Campus Lost and Found Portal

Loop • React/Vite, Express 5, MongoDB and Mongoose. Use Node 24 and npm.
Run from repository root in PowerShell:

    npm --prefix backend ci
    npm --prefix frontend ci
    Copy-Item backend/.env.example backend/.env
    Copy-Item frontend/.env.example frontend/.env

Keep an existing .env instead of overwriting it. Set MONGO_URI in backend/.env to your private Atlas connection string. Allow your network in Atlas. Set VITE_ROLL_NUMBER in frontend/.env. Restart after editing.

Terminal 1: npm start
Terminal 2: npm --prefix frontend run dev
Open the Vite URL. To test production locally run npm run build and open http://localhost:5000 with backend running.

Vercel: import repository root with framework Other. vercel.json builds frontend/dist. Root api functions reuse the Express application and database connection. Set MONGO_URI server-side and VITE_ROLL_NUMBER before building. Configure Atlas network access for the host. Never prefix the URI with VITE_.
Render alternative: use the installCommand from vercel.json followed by && npm run build, start with npm start. The exam rubric names Render.

API: GET/POST /api/items, GET/PUT/DELETE /api/items/:id and GET /api/dashboard.
Database CampusLostFoundDB, collection items. Test by creating Lost and Found reports, searching, filtering, changing status, refreshing and deleting a test report. No login or ownership checks. Use fictional contact data only.
