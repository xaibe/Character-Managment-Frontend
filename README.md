# Frontend - Next.js Application

This is the Next.js frontend for the Character Management Application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Generate GraphQL types and hooks:
```bash
npm run codegen
```

**Important:** Make sure the backend is running before running codegen, as it needs to fetch the GraphQL schema from `http://localhost:4000/graphql`.

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Environment Variables

Create a `.env.local` file in the root of the frontend directory (optional):

```env
NEXT_PUBLIC_GRAPHQL_URL="http://localhost:4000/graphql"
```

## GraphQL Code Generation

The project uses GraphQL Code Generator to generate type-safe queries and hooks.

- Run `npm run codegen` to generate types once
- Run `npm run codegen:watch` to watch for changes and regenerate automatically

Generated files are stored in the `/gql` directory (gitignored).

## Features

- Character listing with cards
- Filter by status and gender
- Search by name and description
- URL-synced filters (shareable links)
- Responsive design
- Loading and error states
