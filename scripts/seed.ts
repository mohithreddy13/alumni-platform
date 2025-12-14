import dbConnect from '../src/lib/mongodb';
import User from '../src/models/User';
import Event from '../src/models/Event';
import Job from '../src/models/Job';

async function seedDatabase() {
    await dbConnect();
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Event.deleteMany({});
    await Job.deleteMany({});
    console.log('Cleared existing data');

    // Create Admin
    const admin = await User.create({
        name: 'Admin User',
        email: 'admin@alumni.edu',
        password: 'admin123',
        role: 'admin',
        department: 'Administration'
    });
    console.log('Created admin user');

    // Create Alumni
    const alumni = await User.create([
        {
            name: 'John Smith',
            email: 'john.smith@gmail.com',
            password: 'password123',
            role: 'alumni',
            graduationYear: 2020,
            department: 'Computer Science',
            skills: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow'],
            interests: ['AI', 'Startups', 'Education'],
            currentPosition: 'Senior ML Engineer',
            company: 'Google',
            location: 'San Francisco, CA',
            bio: 'Passionate about AI and helping students grow.',
            availableForMentorship: true
        },
        
        {
            name: 'Sarah Johnson',
            email: 'sarah.johnson@gmail.com',
            password: 'password123',
            role: 'alumni',
            graduationYear: 2019,
            department: 'Computer Science',
            skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'AWS'],
            interests: ['Web Development', 'Cloud Computing', 'Open Source'],
            currentPosition: 'Tech Lead',
            company: 'Microsoft',
            location: 'Seattle, WA',
            bio: 'Full-stack developer with expertise in cloud technologies.',
            availableForMentorship: true
        },
        {
            name: 'Mike Chen',
            email: 'mike.chen@gmail.com',
            password: 'password123',
            role: 'alumni',
            graduationYear: 2018,
            department: 'Information Technology',
            skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes'],
            interests: ['DevOps', 'System Design', 'Blockchain'],
            currentPosition: 'Principal Engineer',
            company: 'Amazon',
            location: 'New York, NY',
            bio: 'Building scalable distributed systems.',
            availableForMentorship: true
        },
        {
            name: 'Emily Davis',
            email: 'emily.davis@gmail.com',
            password: 'password123',
            role: 'alumni',
            graduationYear: 2021,
            department: 'Electronics',
            skills: ['Embedded Systems', 'C++', 'IoT', 'FPGA', 'Verilog'],
            interests: ['Hardware', 'Robotics', 'Autonomous Systems'],
            currentPosition: 'Hardware Engineer',
            company: 'Tesla',
            location: 'Austin, TX',
            bio: 'Working on next-gen electric vehicles.',
            availableForMentorship: true
        },
        {
            name: 'David Wilson',
            email: 'david.wilson@gmail.com',
            password: 'password123',
            role: 'alumni',
            graduationYear: 2017,
            department: 'MBA',
            skills: ['Product Management', 'Strategy', 'Analytics', 'Leadership'],
            interests: ['Entrepreneurship', 'Venture Capital', 'Tech Strategy'],
            currentPosition: 'VP of Product',
            company: 'Meta',
            location: 'Menlo Park, CA',
            bio: 'Leading product teams to build the metaverse.',
            availableForMentorship: true
        }
    ]);
    console.log(`Created ${alumni.length} alumni`);

    // Create Students
    const students = await User.create([
        {
            name: 'Alex Kumar',
            email: 'alex.kumar@student.edu',
            password: 'password123',
            role: 'student',
            graduationYear: 2025,
            department: 'Computer Science',
            skills: ['Python', 'JavaScript', 'React'],
            interests: ['Machine Learning', 'Web Development', 'AI']
        },
        {
            name: 'Priya Sharma',
            email: 'priya.sharma@student.edu',
            password: 'password123',
            role: 'student',
            graduationYear: 2024,
            department: 'Information Technology',
            skills: ['Java', 'SQL', 'React', 'Node.js'],
            interests: ['Backend Development', 'Cloud Computing', 'DevOps']
        }
    ]);
    console.log(`Created ${students.length} students`);

    // Create Events
    const events = await Event.create([
        {
            title: 'Annual Alumni Reunion 2024',
            description: 'Join us for the annual alumni reunion! Reconnect with old friends, network with fellow alumni, and celebrate our shared journey. Dinner and entertainment provided.',
            date: new Date('2024-12-28T18:00:00'),
            location: 'University Main Hall',
            type: 'reunion',
            organizer: admin._id,
            maxCapacity: 500
        },
        {
            title: 'AI & Machine Learning Workshop',
            description: 'Hands-on workshop on building ML models with Python and TensorFlow. Learn from industry experts about the latest trends in artificial intelligence.',
            date: new Date('2024-12-20T10:00:00'),
            location: 'Virtual - Zoom',
            type: 'workshop',
            organizer: alumni[0]._id,
            maxCapacity: 100
        },
        {
            title: 'Tech Industry Networking Night',
            description: 'Connect with alumni working in top tech companies. Great opportunity for students and recent graduates to explore career opportunities.',
            date: new Date('2024-12-22T19:00:00'),
            location: 'Downtown Convention Center',
            type: 'networking',
            organizer: alumni[1]._id,
            maxCapacity: 200
        },
        {
            title: 'Career Development Webinar',
            description: 'Learn how to advance your career with tips from successful alumni. Topics include resume building, interview skills, and personal branding.',
            date: new Date('2024-12-18T14:00:00'),
            location: 'Virtual - Microsoft Teams',
            type: 'webinar',
            organizer: alumni[4]._id,
            maxCapacity: 300
        }
    ]);
    console.log(`Created ${events.length} events`);

    // Create Jobs
    const jobs = await Job.create([
        {
            title: 'Machine Learning Engineer',
            company: 'Google',
            description: 'Join our AI team to build next-generation ML models. Work on cutting-edge problems in NLP, computer vision, and recommendation systems.',
            location: 'San Francisco, CA',
            type: 'fulltime',
            skills: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning'],
            postedBy: alumni[0]._id,
            applicationLink: 'https://careers.google.com',
            salary: '$150,000 - $200,000',
            deadline: new Date('2024-12-31')
        },
        {
            title: 'Full Stack Developer',
            company: 'Microsoft',
            description: 'Build innovative web applications using React and Node.js. Collaborate with cross-functional teams to deliver high-quality products.',
            location: 'Seattle, WA',
            type: 'fulltime',
            skills: ['JavaScript', 'React', 'Node.js', 'TypeScript'],
            postedBy: alumni[1]._id,
            applicationLink: 'https://careers.microsoft.com',
            salary: '$120,000 - $160,000',
            deadline: new Date('2024-12-25')
        },
        {
            title: 'Software Engineering Intern',
            company: 'Amazon',
            description: 'Summer internship opportunity for CS students. Work on real-world projects and learn from experienced engineers.',
            location: 'New York, NY',
            type: 'internship',
            skills: ['Java', 'Data Structures', 'Algorithms'],
            postedBy: alumni[2]._id,
            applicationLink: 'https://amazon.jobs',
            salary: '$8,000/month',
            deadline: new Date('2024-12-20')
        },
        {
            title: 'Hardware Engineering Intern',
            company: 'Tesla',
            description: 'Work on embedded systems for electric vehicles. Great opportunity to learn about automotive technology.',
            location: 'Austin, TX',
            type: 'internship',
            skills: ['C++', 'Embedded Systems', 'Electronics'],
            postedBy: alumni[3]._id,
            applicationLink: 'https://tesla.com/careers',
            salary: '$6,500/month',
            deadline: new Date('2024-12-22')
        },
        {
            title: 'Product Manager',
            company: 'Meta',
            description: 'Lead product strategy for our VR/AR initiatives. Define product roadmap and work closely with engineering teams.',
            location: 'Menlo Park, CA',
            type: 'fulltime',
            skills: ['Product Management', 'Analytics', 'Leadership'],
            postedBy: alumni[4]._id,
            applicationLink: 'https://metacareers.com',
            salary: '$180,000 - $250,000',
            deadline: new Date('2024-12-28')
        }
    ]);
    console.log(`Created ${jobs.length} jobs`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nTest Accounts:');
    console.log('Admin: admin@alumni.edu / admin123');
    console.log('Alumni: john.smith@gmail.com / password123');
    console.log('Student: alex.kumar@student.edu / password123');

    process.exit(0);
}

seedDatabase().catch(console.error);
