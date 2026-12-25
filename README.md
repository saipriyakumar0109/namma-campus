# Namma Campus

**Our Campus. Our Voice. Our Change.**

A full-stack campus issue reporting and student engagement platform.

> An independent portfolio prototype. It is not an official college application and is not used on any campus.

## Screenshots

### Landing page
![Landing page](screenshots/landing.png)

### Student dashboard
![Student dashboard](screenshots/student-dashboard.png)

### Complaint tracking
![Complaint details with progress tracker](screenshots/complaint-details.png)

### Staff complaint management
![Staff complaint management](screenshots/staff.png)

### Campus Voice
![Campus Voice](screenshots/campus-voice.png)

## Features

**Students**
- Report issues with an optional image, or anonymously
- Track complaint status and updates
- Share and support ideas in Campus Voice

**Staff**
- View assigned complaints, update status and add resolution notes
- Anonymous reporters' names are hidden

**Admin**
- Manage students, staff and complaint categories
- Assign complaints and set priority
- Moderate Campus Voice and view basic analytics

## Tech stack
- React, React Router, Vite, CSS
- Node.js, Express
- PostgreSQL
- Cloudinary (images)
- JWT in an HTTP-only cookie, bcrypt password hashing

## Run it locally

1. Create a PostgreSQL database called `namma_campus` and run `server/schema.sql` in it.
2. Create `server/.env`:

```
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=your_password
PGDATABASE=namma_campus
JWT_SECRET=a_long_random_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. Start the backend:

```
cd server
npm install
npm run dev
```

4. In another terminal, start the frontend:

```
cd client
npm install
npm run dev
```

5. Open http://localhost:5173. To create the first admin, register an account, then run:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your_admin_email';
```

## Current limitations
- Not deployed yet
- No email verification, password reset or login rate limiting
- No automated tests
- Anyone with an image's link can open it
- Anonymous complaints keep a private link to the reporter in the database