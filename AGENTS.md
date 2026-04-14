# LTI Talent Tracking System

## Stack
- Frontend: React (Create React App) at localhost:3000
- Backend: Express + TypeScript at localhost:3010
- ORM: Prisma with PostgreSQL (Docker)

## Commands

### Backend
```sh
cd backend
npm install
npm run build        # Compile TypeScript to dist/
npm run dev          # ts-node-dev with hot reload
npm test             # jest
npm run prisma:generate  # Regenerate Prisma client after schema changes
```

### Frontend
```sh
cd frontend
npm install
npm start           # Dev server on :3000
npm run build       # Production build to build/
npm test            # jest (config: jest.config.js)
```

## Order matters
1. Start Docker: `docker-compose up -d`
2. Backend build before start: `npm run build && npm run dev`
3. Frontend separate terminal: `npm start`

## DB Connection (from .env)
- Host: localhost:5432
- User: LTIdbUser, DB: LTIdb
- Password in backend/.env

## Test files
- Backend: `src/tests/*.test.ts` (supertest + jest)
- Frontend: `src/tests/*.test.tsx`

## Notes
- ESLint extends Prettier (backend)
- Prettier: singleQuote, trailingComma all
- Backend entry: `src/index.ts`

## Prompt tracking
After each session, run: "Append current prompt to prompts-iniciales.md"
