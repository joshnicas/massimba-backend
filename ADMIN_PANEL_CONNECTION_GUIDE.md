# Admin Panel Connection Guide (For Copilot AI)

## Goal
Connect the Admin Panel frontend to this Campus Navigation backend and PostgreSQL database with minimal setup.

## Runtime Targets
- Backend API base URL: http://localhost:3000
- Database host: localhost
- Database port: 5434
- Database name: campus_navigation

## Development Credentials
Use these exact local development values:

- JWT secret: dev-jwt-secret-change-me
- JWT expires in: 1d
- Default admin username: admin
- Default admin email: admin@campus.local
- Default admin password: ChangeMe123!

Database credentials:

- DB user: postgres
- DB password: postgres
- DB connection string: postgresql://postgres:postgres@localhost:5434/campus_navigation?schema=public

## API Authentication Flow
1. Register admin account (if needed) using POST /auth/register.
2. Login using POST /auth/login.
3. Save accessToken from response.
4. Send Authorization header on protected routes:

Authorization: Bearer <accessToken>

## API Endpoints
Public:
- GET /
- POST /auth/register
- POST /auth/login
- GET /buildings
- GET /buildings/:id
- GET /buildings/search?q=
- GET /categories
- GET /categories/:id

Protected (Admin JWT required):
- GET /admin/me
- POST /buildings
- PATCH /buildings/:id
- DELETE /buildings/:id
- POST /categories
- PATCH /categories/:id
- DELETE /categories/:id
- POST /uploads/image

## Expected API Response Format
Success:
{
  "success": true,
  "message": "Success",
  "data": {},
  "timestamp": "ISO_DATE"
}

Error:
{
  "success": false,
  "statusCode": 400,
  "message": "...",
  "error": "...",
  "path": "...",
  "timestamp": "ISO_DATE"
}

## Frontend Environment Setup
For a React or Vite admin panel, add these env values:

- VITE_API_BASE_URL=http://localhost:3000
- VITE_ADMIN_USERNAME=admin
- VITE_ADMIN_EMAIL=admin@campus.local
- VITE_ADMIN_PASSWORD=ChangeMe123!

## Example Requests
Register:

POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "username": "admin",
  "email": "admin@campus.local",
  "password": "ChangeMe123!"
}

Login:

POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "identifier": "admin",
  "password": "ChangeMe123!"
}

Create category (protected):

POST http://localhost:3000/categories
Content-Type: application/json
Authorization: Bearer <accessToken>

{
  "name": "Academic",
  "icon": "school"
}

## Uploads
- Upload route: POST /uploads/image
- Multipart field name: file
- Returned public path format: /uploads/misc/<filename>

For building create/update image upload:
- Route: POST /buildings and PATCH /buildings/:id
- Multipart field name: image

## Pagination, Search, Filtering
- Pagination params: page, limit
- Search param: q
- Building category filter: categoryId

Examples:
- GET /buildings?page=1&limit=10
- GET /buildings/search?q=library
- GET /buildings?categoryId=<category-uuid>

## CORS
Backend allows:
- http://localhost:3000
- http://localhost:8081

If your admin panel uses another port (for example 5173), add it to CORS_ORIGIN in backend .env.

## Database Access (Optional for Admin Panel Tools)
Use only for admin tooling, not normal user-facing flows:

- Host: localhost
- Port: 5434
- User: postgres
- Password: postgres
- Database: campus_navigation

## Copilot Prompt You Can Reuse
Use this prompt in your admin panel project:

"Connect this Admin Panel to a NestJS backend.
API base URL is http://localhost:3000.
Use JWT auth with POST /auth/login and store accessToken.
Use Authorization Bearer token for protected endpoints.
Public endpoints: buildings list/search/detail and categories list/detail.
Protected endpoints: admin/me, categories write endpoints, buildings write endpoints, uploads/image.
Use these local credentials for quick setup:
username admin, email admin@campus.local, password ChangeMe123!.
Handle API responses using the wrapper { success, message, data, timestamp }.
Implement axios/fetch interceptors for token injection and 401 handling."

## Security Note
These credentials are for local development only. Rotate all secrets and passwords before staging/production.
