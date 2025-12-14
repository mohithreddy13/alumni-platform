<<<<<<< HEAD
# Alumni Management Platform 🎓

A centralized digital platform for managing alumni data, enabling networking, and AI-powered mentorship matching.

## Features

- **AI Mentorship Matching** - Smart algorithm matches students with alumni mentors based on skills and interests
- **Event Management** - Create and manage reunions, webinars, networking sessions
- **Job Board** - Alumni can post job opportunities and internships
- **Alumni Directory** - Searchable database with filters by department, skills, year
- **Admin Dashboard** - Analytics and management tools for administrators
- **Secure Authentication** - JWT-based authentication with role-based access

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **AI/ML**: Content-based recommendation using Jaccard similarity

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
```bash
cd alumni-platform
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env.local` file with:
```env
MONGODB_URI=mongodb://localhost:27017/alumni-platform
JWT_SECRET=your-secret-key-here
```

4. Start MongoDB (if using local)
```bash
mongod
```

5. Run the development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

### Seed Database (Optional)

To populate the database with sample data:
```bash
npx ts-node scripts/seed.ts
```

Test accounts after seeding:
- **Admin**: admin@alumni.edu / admin123
- **Alumni**: john.smith@gmail.com / password123  
- **Student**: alex.kumar@student.edu / password123

## Project Structure

```
alumni-platform/
├── src/
│   ├── app/
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Authentication endpoints
│   │   │   ├── alumni/    # Alumni CRUD
│   │   │   ├── events/    # Events management
│   │   │   ├── jobs/      # Job board
│   │   │   └── mentorship/ # AI matching
│   │   ├── dashboard/     # User dashboard
│   │   ├── admin/         # Admin dashboard
│   │   ├── events/        # Events page
│   │   ├── jobs/          # Jobs page
│   │   ├── alumni/        # Alumni directory
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── lib/
│   │   ├── mongodb.ts     # Database connection
│   │   └── matchingAlgorithm.ts  # AI matching
│   └── models/            # Mongoose models
├── scripts/
│   └── seed.ts            # Database seeding
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Alumni
- `GET /api/alumni` - Get all alumni
- `GET /api/alumni/:id` - Get alumni by ID
- `PUT /api/alumni/:id` - Update profile
- `DELETE /api/alumni/:id` - Delete alumni

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create event
- `POST /api/events/:id/register` - Register for event

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Post new job

### Mentorship (AI-Powered)
- `GET /api/mentorship/matches?userId=` - Get AI mentor recommendations
- `POST /api/mentorship` - Send mentorship request
- `PUT /api/mentorship/:id` - Accept/reject request

## AI Matching Algorithm

The mentorship matching uses content-based filtering:

1. **Jaccard Similarity** for skills and interests matching
2. **Weighted Scoring**:
   - Skills match: 40%
   - Interests match: 30%
   - Department match: 20%
   - Experience bonus: 10%

## License

MIT
=======
# Alumni-Management-System
>>>>>>> 5a831c66ba8bd3f2e5f260fbd8c36ba2fdcd689b
