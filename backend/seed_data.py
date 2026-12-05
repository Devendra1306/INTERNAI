import asyncio
from datetime import datetime, timedelta
from app.database.session import connect_to_mongo, close_mongo_connection, get_database
from app.core.security import get_password_hash

INITIAL_INTERNSHIPS = [
    {
        "google_job_id": "job_ai_deepmind_01",
        "title": "AI & Machine Learning Research Intern",
        "company": "DeepMind Technologies",
        "company_domain": "deepmind.google",
        "location": "Bangalore, India",
        "is_remote": True,
        "description": "Join our frontier research team to investigate multimodal foundation models, reinforcement learning from human feedback (RLHF), and high-throughput evaluation. You will design neural architectures, train scalable models using PyTorch on TPU/GPU clusters, and publish cutting-edge findings.",
        "responsibilities": [
            "Implement deep learning architectures in PyTorch and JAX",
            "Benchmark language and multimodal models across standard evaluation suites",
            "Collaborate with senior research scientists to author peer-reviewed papers"
        ],
        "qualifications": [
            "Enrolled in B.Tech, M.Tech, or PhD in Computer Science, AI, or related field",
            "Strong foundation in linear algebra, probability, and optimization",
            "Proficiency in Python and deep learning frameworks"
        ],
        "benefits": ["Competitive stipend", "Hardware allocation", "Mentorship from Principal Scientists"],
        "skills": ["Python", "PyTorch", "Machine Learning", "Deep Learning", "TensorFlow", "NLP", "Mathematics"],
        "salary_min": 75000,
        "salary_max": 100000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=1)).isoformat(),
        "apply_url": "https://deepmind.google/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_fullstack_swiggy_02",
        "title": "Full Stack Engineering Intern (React + Node.js)",
        "company": "Swiggy",
        "company_domain": "swiggy.com",
        "location": "Bangalore, India",
        "is_remote": False,
        "description": "Swiggy is looking for energetic software engineering interns to join our consumer product engineering team. You will build high-traffic web applications in React, Next.js, and TypeScript, backed by microservices in Node.js and Go.",
        "responsibilities": [
            "Develop modern, accessible user interfaces in React and Tailwind CSS",
            "Integrate RESTful and GraphQL APIs for real-time delivery tracking",
            "Write comprehensive automated unit and end-to-end tests"
        ],
        "qualifications": [
            "Pursuing degree in Computer Science, IT, or equivalent",
            "Demonstrated proficiency in JavaScript, TypeScript, and React",
            "Familiarity with Git, REST APIs, and databases"
        ],
        "benefits": ["Free Swiggy meals", "Certificate of completion", "PPO opportunity"],
        "skills": ["React", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS", "REST API", "Git", "MongoDB"],
        "salary_min": 45000,
        "salary_max": 60000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=2)).isoformat(),
        "apply_url": "https://careers.swiggy.com",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_python_razorpay_03",
        "title": "Backend Python Developer Intern",
        "company": "Razorpay",
        "company_domain": "razorpay.com",
        "location": "Bangalore, India",
        "is_remote": True,
        "description": "Build high-reliability financial payment infrastructure that processes millions of transactions daily. You will work on distributed payment gateways using Python, FastAPI, PostgreSQL, Redis, and Kafka.",
        "responsibilities": [
            "Design and scale REST APIs using Python and FastAPI",
            "Optimize SQL queries and database schemas for low latency",
            "Participate in sprint planning and production architecture reviews"
        ],
        "qualifications": [
            "Strong problem-solving abilities and Data Structures & Algorithms knowledge",
            "Proficient in Python and relational database management systems",
            "Graduation year 2025 or 2026"
        ],
        "benefits": ["Health insurance", "Book allowances", "PPO potential"],
        "skills": ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "REST API", "Data Structures"],
        "salary_min": 50000,
        "salary_max": 70000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=3)).isoformat(),
        "apply_url": "https://razorpay.com/jobs",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_data_science_flipkart_04",
        "title": "Data Science & Analytics Intern",
        "company": "Flipkart",
        "company_domain": "flipkart.com",
        "location": "Bangalore, India",
        "is_remote": False,
        "description": "Analyze multi-terabyte consumer behavioral data to generate actionable insights and build recommendation algorithms for Flipkart's e-commerce marketplace.",
        "responsibilities": [
            "Conduct exploratory data analysis using Pandas, NumPy, and SQL",
            "Build predictive churn, retention, and pricing machine learning models",
            "Create executive dashboards in Tableau and Python"
        ],
        "qualifications": [
            "Degree in Statistics, Mathematics, Data Science, or Computer Science",
            "Hands-on expertise with SQL, Pandas, Scikit-Learn, and Seaborn"
        ],
        "benefits": ["Transport allowance", "Gym membership", "Mentorship"],
        "skills": ["Python", "Data Science", "SQL", "Pandas", "NumPy", "Scikit-Learn", "Data Visualization", "Statistics"],
        "salary_min": 40000,
        "salary_max": 55000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=1)).isoformat(),
        "apply_url": "https://flipkartcareers.com",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_frontend_cred_05",
        "title": "Frontend UI/UX Engineering Intern",
        "company": "CRED",
        "company_domain": "cred.club",
        "location": "Bangalore, India",
        "is_remote": False,
        "description": "Create pixel-perfect, fluid web experiences with Framer Motion, React, and CSS for CRED's high-aesthetic fintech platform.",
        "responsibilities": [
            "Craft fluid 60fps animations and micro-interactions",
            "Implement high-fidelity Figma designs with strict visual taste",
            "Collaborate with design and product leads"
        ],
        "qualifications": [
            "Obsession with design details, typography, and motion physics",
            "Proficient in React, TypeScript, CSS keyframes, and Framer Motion"
        ],
        "benefits": ["Uncapped learning stipends", "MacBook Pro", "Full club access"],
        "skills": ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "CSS", "UI/UX", "JavaScript"],
        "salary_min": 60000,
        "salary_max": 80000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=2)).isoformat(),
        "apply_url": "https://cred.club/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_cloud_devops_curefit_06",
        "title": "Cloud & DevOps Engineering Intern",
        "company": "Cult.fit",
        "company_domain": "cult.fit",
        "location": "Bangalore, India",
        "is_remote": True,
        "description": "Maintain and automate AWS cloud infrastructure, Kubernetes clusters, and continuous integration / deployment pipelines for our fitness ecosystem.",
        "responsibilities": [
            "Write Terraform templates for infrastructure as code",
            "Maintain Docker containers and GitHub Actions CI/CD workflows",
            "Monitor production systems with Prometheus and Grafana"
        ],
        "qualifications": [
            "Knowledge of Linux, shell scripting, Docker, and AWS basics",
            "Passion for cloud automation and site reliability"
        ],
        "benefits": ["Cult pass", "Flexible work hours", "Equipment grant"],
        "skills": ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux", "Python", "Cloud Computing"],
        "salary_min": 40000,
        "salary_max": 50000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=4)).isoformat(),
        "apply_url": "https://cult.fit/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_microsoft_swe_07",
        "title": "Software Engineering Intern (Azure & Cloud)",
        "company": "Microsoft",
        "company_domain": "microsoft.com",
        "location": "Hyderabad, India",
        "is_remote": True,
        "description": "Work on world-scale Azure cloud infrastructure and enterprise developer tools. Collaborate with senior architects across Redmond and India Development Centers.",
        "responsibilities": [
            "Develop scalable backend services in C# / .NET and Python",
            "Build automated testing harnesses and monitor distributed telemetry",
            "Contribute to open-source developer tooling"
        ],
        "qualifications": [
            "Enrolled in Computer Science or Software Engineering degree",
            "Strong DSA in C++, Java, or C#",
            "Excellent understanding of operating systems and networking"
        ],
        "benefits": ["High compensation", "Housing allowance", "Health coverage", "Mentorship"],
        "skills": ["C++", "C#", "Python", "Azure", "Distributed Systems", "Data Structures"],
        "salary_min": 80000,
        "salary_max": 125000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=1)).isoformat(),
        "apply_url": "https://careers.microsoft.com",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_postman_api_08",
        "title": "API Platform Developer Intern",
        "company": "Postman",
        "company_domain": "postman.com",
        "location": "Bangalore / Remote",
        "is_remote": True,
        "description": "Help millions of developers build, test, and collaborate on APIs. You will enhance the Postman web and desktop client and develop backend microservices.",
        "responsibilities": [
            "Implement high-performance Electron and React client features",
            "Optimize API request processing engines in Node.js and Rust",
            "Improve developer documentation and SDK examples"
        ],
        "qualifications": [
            "Deep understanding of HTTP, REST, GraphQL, and WebSockets",
            "Proficient in JavaScript, TypeScript, and modern asynchronous patterns"
        ],
        "benefits": ["Remote work budget", "Wellness stipend", "Direct impact on 30M+ developers"],
        "skills": ["JavaScript", "TypeScript", "Node.js", "React", "REST API", "GraphQL", "WebSockets"],
        "salary_min": 60000,
        "salary_max": 75000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=2)).isoformat(),
        "apply_url": "https://postman.com/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_zomato_mobile_09",
        "title": "Mobile App Developer Intern (React Native / iOS)",
        "company": "Zomato",
        "company_domain": "zomato.com",
        "location": "Gurgaon, India",
        "is_remote": False,
        "description": "Design and build engaging mobile features for Zomato and Blinkit consumer apps handling millions of daily hungry diners and quick-commerce orders.",
        "responsibilities": [
            "Build cross-platform screens in React Native and TypeScript",
            "Optimize app bundle size, startup time, and memory footprint",
            "Write smooth gesture animations and offline caching logic"
        ],
        "qualifications": [
            "Experience building React Native or Flutter applications",
            "Familiarity with iOS/Android build tooling and REST APIs"
        ],
        "benefits": ["Food discounts", "Daily chef meals", "PPO potential"],
        "skills": ["React Native", "TypeScript", "JavaScript", "Mobile Development", "iOS", "Android"],
        "salary_min": 45000,
        "salary_max": 65000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=3)).isoformat(),
        "apply_url": "https://zomato.com/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    },
    {
        "google_job_id": "job_hasura_graphql_10",
        "title": "Database & Distributed Systems Intern",
        "company": "Hasura",
        "company_domain": "hasura.io",
        "location": "Bangalore / Remote",
        "is_remote": True,
        "description": "Work on the core Hasura GraphQL Engine. You will optimize SQL query compilers, connection poolers, and distributed schema stitching mechanisms.",
        "responsibilities": [
            "Optimize query generation and database connector plugins",
            "Contribute to open-source engine repositories",
            "Benchmark concurrent query execution under load"
        ],
        "qualifications": [
            "Strong grasp of Database Internals, SQL optimization, and functional programming",
            "Proficient in Haskell, Rust, Go, or Python"
        ],
        "benefits": ["Remote work setup", "Global team collaboration", "Competitive stipend"],
        "skills": ["PostgreSQL", "SQL", "GraphQL", "Rust", "Go", "Distributed Systems", "Docker"],
        "salary_min": 70000,
        "salary_max": 90000,
        "currency": "INR",
        "salary_period": "month",
        "employment_type": "internship",
        "posted_date": (datetime.utcnow() - timedelta(days=1)).isoformat(),
        "apply_url": "https://hasura.io/careers",
        "status": "active",
        "created_at": datetime.utcnow()
    }
]

async def seed():
    await connect_to_mongo()
    db = get_database()

    print("Checking and seeding internships...")
    for item in INITIAL_INTERNSHIPS:
        existing = await db.internships.find_one({"google_job_id": item["google_job_id"]})
        if not existing:
            await db.internships.insert_one(item)
            print(f" + Inserted: {item['title']} at {item['company']}")
        else:
            print(f" = Already present: {item['title']}")

    total_jobs = await db.internships.count_documents({})
    print(f"Total active internships in database: {total_jobs}")
    await close_mongo_connection()

if __name__ == "__main__":
    asyncio.run(seed())
