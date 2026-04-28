# Project Structure: Medical Network MVP

This project follows a monorepo-style architecture to separate the frontend and backend while keeping everything in a single repository.

## Directory Layout

```text
.
├── backend/                # FastAPI Application
│   ├── app/                # Main application code
│   │   ├── api/            # API Route handlers (v1, v2, etc.)
│   │   ├── core/           # Configuration, security, database setup
│   │   ├── crud/           # CRUD (Create, Read, Update, Delete) logic
│   │   ├── models/         # SQLModel database models
│   │   ├── schemas/        # Pydantic schemas for request/response validation
│   │   └── main.py         # FastAPI entry point
│   ├── alembic/            # Database migrations
│   ├── tests/              # Backend test suite
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
├── frontend/               # Next.js Application
│   ├── src/
│   │   ├── app/            # Next.js App Router (pages and layouts)
│   │   ├── components/     # Reusable React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Shared utilities and API clients
│   │   └── types/          # TypeScript definitions
│   ├── public/             # Static assets
│   ├── package.json        # Frontend dependencies
│   └── .env.local.example  # Frontend environment variables
└── README.md               # General project documentation
```

## Technology Stack

- **Frontend:** Next.js, Tailwind CSS, TypeScript.
- **Backend:** FastAPI, SQLModel (SQLAlchemy + Pydantic).
- **Database:** PostgreSQL.
- **Authentication:** JWT (JSON Web Tokens).
- **Geolocation:** PostGIS (PostgreSQL extension) or Lat/Lng fields in the database.
