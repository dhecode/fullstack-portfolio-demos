# TalentFlow recruitment management demo

Next.js App Router + TypeScript + MongoDB + Mongoose full-stack demonstration. Candidate creation, search, status updates and deletion are functional. Without MongoDB the UI runs in an explicitly labelled in-memory demo mode.

## Start

```bash
npm install
cp .env.example .env.local # Add your own MongoDB Atlas connection string
npm run dev
```

Never commit database credentials. Run `npm run build` before deployment. The demo has no authentication and must not be used for real personal candidate data or exposed as a production recruiting system without authentication, authorisation, CSRF/threat review, rate limiting and data protection compliance.
