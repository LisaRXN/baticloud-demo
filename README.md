BatiCloud

BatiCloud is a demo web application designed for artisans, allowing them to efficiently manage interventions, teams, quotes, and invoices. It features a modern dashboard and follows a clean, scalable architecture.

🚀 Main Features

Centralized dashboard to monitor interventions and team activity.

Intervention scheduling with task tracking and team member assignment.

Team management for collaborators and staff.

Quotes and invoices creation and management.

Authentication and session management.

Reusable UI components to speed up development.

🛠️ Tech Stack

Frontend: Next.js (React)

Form & data validation: Zod

Architecture: Clean architecture with Ports & Adapters and Use-Cases

State management: Zustand (for auth and session persistence)

Reusable components: Designed for scalability and maintainability

🏗️ Architecture

The project follows a Clean Architecture approach:

Domain: Core entities and business rules (e.g., Quote, Customer).

Ports / Adapters: Interfaces and repositories abstracting API calls or in-memory storage.

Use-Cases: Application logic orchestrating domain entities and repositories.

UI / Components: Reusable React components for forms, tables, modals, etc.

# Clone the repo
git clone https://github.com/yourusername/baticloud.git

# Install dependencies
npm install

# Run development server
npm run dev

to view the app.

📝 Notes

Demo only: Uses in-memory mock data, no real backend

Focused on clean code, reusability, and maintainability

A proof-of-concept for artisan management platforms

💡 Future Improvements

Connect to a real backend API with database persistence

Implement real authentication (JWT, OAuth)

Add notifications for scheduled interventions

Improve mobile responsiveness and UI/UX

👩‍💻 Author

Lisa Eriksen – GitHub