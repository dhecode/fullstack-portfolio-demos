# Tomorrow's demo checklist

Install Node.js 22 LTS. Open a terminal in recruitment-portal and run `npm install` followed by `npm run dev`. Open http://localhost:3000. The demo works with sample candidates without database credentials. Add a fictional candidate, search for it, move it to Interview and delete it. To demonstrate database persistence locally, copy .env.example to .env.local and set MONGODB_URI for a disposable database, then restart. Never use real candidate information; the API has no authentication.

In a second terminal, open business-dashboard, run `npm install` and `npm run dev -- --port 3001`. Open http://localhost:3001. In a third terminal repeat in education-website with port 3002. These two are frontend demonstrations; the education enquiry does not submit data and the business dashboard does not persist data.

Before presenting, run `npm run build` in each project. Dependency installation was not completed in the preparation environment, so builds and live behaviour are not verified. No live deployment or GitHub publication is included. Use a local demo with fictional data.
