# SportsKerabari

Professional live sports streaming services platform — football, volleyball, cricket, basketball, futsal, and more.

## Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query
- **Backend:** Spring Boot 3.4.1, Java 21, Spring Security, Spring Data JPA, JWT, Google OAuth2, PostgreSQL, Flyway, Maven
- **Storage:** Cloudinary (profile & gallery images)
- **Email:** Spring Mail + Thymeleaf templates (async)
- **Deployment:** Docker, Docker Compose

## Project Structure

```
sportskerabari/
├── backend/          # Spring Boot API
├── frontend/         # Next.js app
├── docker-compose.yml
└── .env.example
```

## Getting Started (Docker Compose)

1. Copy the environment template and fill in real values:
   ```bash
   cp .env.example .env
   ```
   At minimum, set `JWT_SECRET`, `DB_PASSWORD`, Google OAuth credentials, SMTP credentials, and Cloudinary credentials.

2. Start everything:
   ```bash
   docker compose up --build
   ```

3. Access:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080/api/v1
   - Swagger UI: http://localhost:8080/swagger-ui.html

4. **Default admin login** (change immediately): `admin@sportskerabari.com` / `ChangeMe123!`

## Local Development (without Docker)

**Backend:**
```bash
cd backend
# requires a running PostgreSQL instance matching your .env
mvn spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Key Architectural Decisions

- Team members self-register and require admin approval before their account becomes active.
- Google OAuth2 login is restricted to customer accounts only.
- Bookings support many-to-many crew assignments, each with a per-booking role label.
- `package_type` on bookings is free text, not a normalized pricing table.
- Flyway (not Hibernate `ddl-auto`) owns all schema changes — see `backend/src/main/resources/db/migration`.
- Refresh tokens are stored server-side (hashed) and rotated on every use; the raw refresh token lives only in an httpOnly cookie managed by Next.js route handlers, never exposed to client JS.
